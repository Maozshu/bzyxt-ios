/* Web boot for the bzyxt Cocos 2.4.9 project.
 *
 * The original native entry (assets/main.js + main bundle startscreen) performs
 * hot-update checks through jsb and then loads donttouchme -> common ->
 * launchscreen -> gamelogo.  This boot skips the native updater and goes
 * straight to the same launch screen.  LogoScreen itself loads the script
 * bundles (proto, scripts, scripts2, scripts3) and runs Bootstrap.setup().
 */
(function () {
  "use strict";

  // Some old Android WebViews (Chrome 110 on Android 15 emulators) reject
  // texImage2D(HTMLImageElement) with GL_INVALID_VALUE. Text still renders
  // (canvas textures work), but every PNG sprite comes out black. Copy image
  // sources through a 2D canvas before upload on those WebViews.
  (function patchImageUpload() {
    if (!cc || !cc.Texture2D) return;
    var ua = navigator.userAgent || "";
    var m = /Chrome\/(\d+)/.exec(ua);
    var chrome = m ? parseInt(m[1], 10) : 999;
    var force = /[?&]imgcanvas=1/.test(location.search);
    var disable = /[?&]imgcanvas=0/.test(location.search);
    // Real phones are not all Chrome 110 like the MuMu emulator.  Some vendor
    // WebViews (and some newer GPU drivers) also reject direct
    // texImage2D(HTMLImageElement) or upload black NPOT textures.  The canvas
    // path is the one we can verify on every Android device, so use it for all
    // Android WebViews; desktop keeps the version check for performance.
    var android = /Android/i.test(ua);
    if (disable || (!android && chrome >= 120 && !force)) return;

    function isImageSource(src) {
      if (!src) return false;
      if (src instanceof HTMLImageElement) return true;
      return typeof ImageBitmap !== "undefined" && src instanceof ImageBitmap;
    }
    function toCanvas(src) {
      var w = src.width || src.naturalWidth || 0;
      var h = src.height || src.naturalHeight || 0;
      if (!w || !h) return src;
      var cv = document.createElement("canvas");
      cv.width = w;
      cv.height = h;
      cv.getContext("2d").drawImage(src, 0, 0, w, h);
      return cv;
    }

    var proto = cc.Texture2D.prototype;
    if (proto.handleLoadedTexture) {
      var origLoaded = proto.handleLoadedTexture;
      proto.handleLoadedTexture = function () {
        try {
          if (isImageSource(this._image)) this._image = toCanvas(this._image);
        } catch (e) { console.warn("[imgpatch]", e && e.message); }
        return origLoaded.call(this);
      };
    }
    if (proto._upload) {
      var origUpload = proto._upload;
      proto._upload = function (options, updateImg) {
        try {
          if (isImageSource(this._image)) this._image = toCanvas(this._image);
          if (options && options.images) {
            for (var i = 0; i < options.images.length; i++) {
              if (isImageSource(options.images[i])) options.images[i] = toCanvas(options.images[i]);
            }
            if (options.image && isImageSource(options.image)) options.image = toCanvas(options.image);
          }
        } catch (e2) { console.warn("[imgpatch]", e2 && e2.message); }
        return origUpload.call(this, options, updateImg);
      };
    }
    console.log("[imgpatch] canvas image upload enabled (chrome " + chrome + ")");
  })();

  // cc 2.4.11 web can recurse into inactive render components while propagating
  // colour/opacity; those have no assembler yet and the thrown TypeError aborts
  // scene setup (the game hangs on its loading screen). Skip them instead.
  (function patchRenderComponent() {
    var RC = cc.RenderComponent && cc.RenderComponent.prototype;
    if (!RC || !RC._updateRenderData) return;
    var orig = RC._updateRenderData;
    RC._updateRenderData = function (enableBatch) {
      if (!this._assembler) return;
      return orig.call(this, enableBatch);
    };
    console.log("[renderpatch] null assembler guarded");
  })();

  var settings = window._CCSettings;
  window._CCSettings = undefined;

  var splash = document.getElementById("splash");
  var splashMsg = document.getElementById("splash-msg");
  var splashBar = splash && splash.querySelector(".progress-bar span");

  function setMsg(text, percent) {
    if (splashMsg) splashMsg.textContent = text;
    if (splashBar && typeof percent === "number") splashBar.style.width = percent.toFixed(1) + "%";
  }

  function loadBundle(name) {
    return new Promise(function (resolve, reject) {
      cc.assetManager.loadBundle(name, function (err, bundle) {
        if (err) {
          console.error("[boot] loadBundle failed:", name, err);
          reject(err);
        } else {
          console.log("[boot] bundle loaded:", name);
          resolve(bundle);
        }
      });
    });
  }

  // The retail client adapts the Canvas to the phone: on tall screens it fits
  // width, on wide screens it fits height, and it never letterboxes.  The old
  // harness forced a 9:16 frame, which left black bars on real phones.
  function applyAdaptiveCanvas(comp) {
    if (!comp) {
      var node = cc.find("Canvas");
      comp = node && node.getComponent(cc.Canvas);
    }
    if (!comp) return;
    try {
      var design = comp._designResolution || cc.view.getDesignResolutionSize();
      var frame = cc.view.getFrameSize();
      if (design && design.width > 0 && design.height > 0 &&
          frame.width > 0 && frame.height > 0) {
        var designRatio = design.width / design.height;
        var screenRatio = frame.width / frame.height;
        // Same rule as the native client on Android SDK >= 28:
        // taller than design -> fixed width; wider -> fixed height.
        if (screenRatio <= designRatio) {
          comp.fitHeight = false;
          comp.fitWidth = true;
        } else {
          comp.fitHeight = true;
          comp.fitWidth = false;
        }
      }
    } catch (e) {
      console.warn("[boot] adaptive canvas", e && e.message);
    }
    comp.applySettings();
  }

  function hideLetterboxMasks() {
    try {
      var LC = cc.js && cc.js.getClassByName && cc.js.getClassByName("LayerMgr");
      var scene = cc.director && cc.director.getScene();
      if (!LC || !scene) return;
      var comps = scene.getComponentsInChildren(LC);
      for (var i = 0; i < comps.length; i++) {
        var c = comps[i];
        // These are the black bars the retail client only enables on
        // Android SDK < 28. In a WebView the SDK probe is unavailable, so
        // they stayed active and covered the top/bottom of the screen.
        if (c.upperMask) c.upperMask.active = false;
        if (c.downMask) c.downMask.active = false;
        if (c.left) c.left.active = false;
        if (c.right) c.right.active = false;
      }
    } catch (e) {}
  }

  function resizeToScreen() {
    var w = Math.max(1, Math.floor(window.innerWidth));
    var h = Math.max(1, Math.floor(window.innerHeight));
    cc.view.setFrameSize(w, h);
    applyAdaptiveCanvas(null);
    hideLetterboxMasks();
  }

  function patchAdaptiveCanvas() {
    var proto = cc.Canvas && cc.Canvas.prototype;
    if (!proto || typeof proto.applySettings !== "function" || proto.__bzyxtAdaptive) return;
    proto.__bzyxtAdaptive = true;
    var orig = proto.applySettings;
    proto.applySettings = function () {
      try {
        var design = this._designResolution || cc.view.getDesignResolutionSize();
        var frame = cc.view.getFrameSize();
        if (design && design.width > 0 && design.height > 0 &&
            frame.width > 0 && frame.height > 0) {
          var designRatio = design.width / design.height;
          var screenRatio = frame.width / frame.height;
          if (screenRatio <= designRatio) {
            this.fitHeight = false;
            this.fitWidth = true;
          } else {
            this.fitHeight = true;
            this.fitWidth = false;
          }
        }
      } catch (e) {}
      return orig.apply(this, arguments);
    };
  }

  function patchMaskComponent() {
    try {
      var LC = cc.js && cc.js.getClassByName && cc.js.getClassByName("LayerMgr");
      var proto = LC && LC.prototype;
      if (!proto || typeof proto.onLoad !== "function" || proto.__bzyxtMaskPatch) return;
      proto.__bzyxtMaskPatch = true;
      var orig = proto.onLoad;
      proto.onLoad = function () {
        var ret = orig.apply(this, arguments);
        if (this.upperMask) this.upperMask.active = false;
        if (this.downMask) this.downMask.active = false;
        if (this.left) this.left.active = false;
        if (this.right) this.right.active = false;
        setTimeout(resizeToScreen, 0);
        return ret;
      };
    } catch (e) {}
  }

  function onStart() {
    cc.view.enableRetina(true);
    cc.view.resizeWithBrowserSize(false);
    try {
      if (cc.debug && typeof cc.debug.setDisplayStats === "function") {
        cc.debug.setDisplayStats(false);
      }
    } catch (e) {}
    patchAdaptiveCanvas();
    patchMaskComponent();
    resizeToScreen();
    window.addEventListener("resize", resizeToScreen);
    window.addEventListener("orientationchange", function () {
      setTimeout(resizeToScreen, 100);
    });
    if (cc.Director && cc.Director.EVENT_AFTER_SCENE_LAUNCH) {
      cc.director.on(cc.Director.EVENT_AFTER_SCENE_LAUNCH, function () {
        setTimeout(resizeToScreen, 0);
      });
    }
    cc.macro.CLEANUP_IMAGE_CACHE = true;
    cc.macro.ENABLE_MULTI_TOUCH = false;

    // The 2.4.9 JSB project was authored against an older renderer.  Its map
    // tiles and character sprites are all packed into a dynamic RenderTexture
    // by 2.4.11's dynamicAtlasManager; in the web runtime that RenderTexture
    // comes out black, which hides the whole map and every NPC.  Disabling the
    // dynamic atlas makes sprites sample their original atlas textures directly.
    if (cc.dynamicAtlasManager) cc.dynamicAtlasManager.enabled = false;

    setMsg("loading game bundles...", 10);

    loadBundle("donttouchme")
      .then(function (bundle) {
        // startscreen normally preloads this before entering gamelogo, and
        // LogoScreen.start() reads it synchronously with bundle.get().
        return new Promise(function (resolve, reject) {
          bundle.load("gameconfigs", cc.JsonAsset, function (err, asset) {
            if (err) {
              console.error("[boot] gameconfigs load failed:", err);
              reject(err);
            } else {
              console.log("[boot] gameconfigs loaded, pkgv=" + (asset.json && asset.json.pkgv));
              resolve();
            }
          });
        });
      })
      .then(function () { return loadBundle("common"); })
      .then(function () { return loadBundle("launchscreen"); })
      .then(function () {
        setMsg("loading launch screen...", 40);
        var bundle = cc.assetManager.getBundle("launchscreen");
        return new Promise(function (resolve, reject) {
          bundle.loadScene("gamelogo", function (err, scene) {
            if (err) {
              console.error("[boot] loadScene gamelogo failed:", err);
              reject(err);
            } else {
              resolve(scene);
            }
          });
        });
      })
      .then(function (scene) {
        setMsg("starting...", 100);
        cc.director.runSceneImmediate(scene);
        setTimeout(resizeToScreen, 0);
        if (splash) splash.style.display = "none";
        console.log("[boot] gamelogo scene running");
      })
      .catch(function (err) {
        console.error("[boot] failed:", err && (err.stack || err));
        setMsg("boot failed: " + (err && (err.message || err)), 100);
      });
  }

  var option = {
    id: "GameCanvas",
    debugMode: cc.debug.DebugMode.NONE,
    showFPS: false,
    frameRate: 60,
    groupList: settings.groupList,
    collisionMatrix: settings.collisionMatrix
  };

  cc.assetManager.init({
    bundleVers: settings.bundleVers || {},
    remoteBundles: settings.remoteBundles || [],
    server: settings.server || ""
  });

  setMsg("loading internal...", 2);
  cc.assetManager.loadBundle("internal", function (err) {
    if (err) {
      console.error("[boot] internal bundle failed:", err);
      setMsg("internal bundle failed", 100);
      return;
    }
    console.log("[boot] bundle loaded: internal");
    setMsg("loading main...", 5);
    cc.assetManager.loadBundle("main", function (err2) {
      if (err2) {
        console.error("[boot] main bundle failed:", err2);
        setMsg("main bundle failed", 100);
        return;
      }
      console.log("[boot] bundle loaded: main");
      cc.game.run(option, onStart);
    });
  });
})();
