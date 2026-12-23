/* Browser harness shims for the Cocos 2.4.9 JSB build. */
(function () {
  "use strict";

  window.__HARNESS__ = true;

  var log = function () {
    var args = Array.prototype.slice.call(arguments);
    args.unshift("[harness]");
    console.log.apply(console, args);
  };
  window.__hlog = log;

  // 暂时关闭“漫画版 / 彩色版”切换。
  // 1) 颜色状态固定为 0（彩色），并清掉之前保存的切换状态；
  // 2) 设置页里的“切换成漫画版”按钮（Bg_2/Button_5）隐藏，
  //    点击处理也直接忽略，避免误触后重新加载场景。
  // 漫画资源、blackRes 映射等文件保留，之后想恢复时只要去掉这里的
  // 强制 0 和按钮隐藏即可。
  (function disableColorMode() {
    if (window.__colorModeDisabled) return;
    window.__colorModeDisabled = true;
    var storagePatched = false;
    // ColorVerModel 会被打包成多个模块实例，只改 __require 拿到的那一份
    // 不一定能影响游戏实际使用的实例。直接在 localStorage 层把两个颜色键
    // 固定为 0，任何实例读取时都只会得到“彩色版”。
    var patchStorage = function () {
      if (storagePatched) return;
      if (typeof cc === "undefined" || !cc.sys || !cc.sys.localStorage) return;
      try {
        var LS = cc.sys.localStorage;
        var originalGet = LS.getItem;
        var originalSet = LS.setItem;
        LS.getItem = function (key) {
          if (key === "colorver" || key === "ColorVerModelenterState") return "0";
          return originalGet.apply(this, arguments);
        };
        LS.setItem = function (key, value) {
          if (key === "colorver" || key === "ColorVerModelenterState") value = "0";
          return originalSet.call(this, key, value);
        };
        storagePatched = true;
      } catch (e) {}
    };
    var forceOff = function () {
      patchStorage();
      try {
        if (typeof cc !== "undefined" && cc.sys && cc.sys.localStorage) {
          cc.sys.localStorage.setItem("colorver", "0");
          cc.sys.localStorage.setItem("ColorVerModelenterState", "0");
        }
      } catch (e) {}
    };
    forceOff();
    var patchedColor = false;
    var patchedSetting = false;
    var timer = setInterval(function () {
      forceOff();
      if (typeof window.__require !== "function") return;
      if (!patchedColor) {
        try {
          var cv = window.__require("ColorVerModel");
          var CVM = cv && (cv.ColorVerModel || cv.default);
          if (CVM && CVM.prototype) {
            // colorState 是 prototype 上的 getter/setter；把读固定为 0，
            // 把写忽略掉，这样任何入口都无法再切到 blackRes/blackavatars。
            Object.defineProperty(CVM.prototype, "colorState", {
              get: function () { return 0; },
              set: function () { forceOff(); },
              enumerable: false,
              configurable: true
            });
            patchedColor = true;
          }
        } catch (e) {}
      }
      if (!patchedSetting) {
        try {
          var su = window.__require("SettingUI");
          var SU = su && (su.SettingUI || su.default);
          if (SU && SU.prototype) {
            if (!SU.prototype.__colorSwitchRemoved) {
              SU.prototype.__colorSwitchRemoved = true;
              var origLoad = SU.prototype.onLoad;
              SU.prototype.onLoad = function () {
                var ret = origLoad.apply(this, arguments);
                try {
                  var btn = this.getPathByNode && this.getPathByNode("Bg_2/Button_5");
                  if (btn) btn.active = false;
                } catch (e) {}
                return ret;
              };
              var origClick = SU.prototype.onClickBtn;
              SU.prototype.onClickBtn = function (evt, data) {
                if (String(data) === "5") return;
                return origClick.apply(this, arguments);
              };
            }
            patchedSetting = true;
          }
        } catch (e) {}
      }
      // localStorage 层的强制 0 才是真正生效的保证；prototype 补丁只是
      // 额外一层，拿不到游戏实际使用的模块实例也没关系。
      if (storagePatched && patchedSetting) clearInterval(timer);
    }, 200);
  })();

  // The offline server multiplexes the world-chat socket and the team-copy
  // socket on the same ws://host:9899/ws endpoint.  Tag only the team socket
  // with ?team=1 so the server knows to send the NotifyLinkID/LoginRes
  // handshake and the fake channel list.
  (function patchTeamSocket() {
    var NativeWebSocket = window.WebSocket;
    if (NativeWebSocket && !NativeWebSocket.__harnessTeamAware) {
      function TeamAwareWebSocket(url, protocols, options) {
        var target = url;
        if (window.__harnessTeamSocket && typeof target === "string") {
          target += (target.indexOf("?") >= 0 ? "&" : "?") + "team=1";
        }
        window.__harnessTeamSocket = false;
        return new NativeWebSocket(target, protocols, options);
      }
      TeamAwareWebSocket.prototype = NativeWebSocket.prototype;
      ["CONNECTING", "OPEN", "CLOSING", "CLOSED"].forEach(function (key) {
        try { TeamAwareWebSocket[key] = NativeWebSocket[key]; } catch (e) {}
      });
      TeamAwareWebSocket.__harnessTeamAware = true;
      window.WebSocket = TeamAwareWebSocket;
    }
    var timer = setInterval(function () {
      if (typeof window.__require !== "function") return;
      var mod;
      try { mod = window.__require("TeamSocketSingle"); } catch (e) { return; }
      var ts = mod && mod.TeamSocketSingle;
      if (!ts) { clearInterval(timer); return; }
      if (ts.__harnessTeamPatched) { clearInterval(timer); return; }
      ts.__harnessTeamPatched = true;
      var orig = ts.connectWork;
      ts.connectWork = function () {
        window.__harnessTeamSocket = true;
        return orig.call(this);
      };
      clearInterval(timer);
    }, 100);
  })();



  // The original game was an Android JSB build.  A handful of code paths call
  // jsb.* unconditionally (notably LogoScreen's project.manifest check), so
  // provide a tiny in-memory file system shim.  cc.sys.isNative stays false.
  var files = Object.create(null);
  window.jsb = window.jsb || {
    fileUtils: {
      getWritablePath: function () { return "/harness/"; },
      getSearchPaths: function () { return [""]; },
      setSearchPaths: function () {},
      isFileExist: function (p) { return Object.prototype.hasOwnProperty.call(files, p); },
      getStringFromFile: function (p) { return files[p] || ""; },
      writeStringToFile: function (s, p) { files[p] = s; return true; },
      removeDirectory: function () {},
      readArrayBuffer: function (p, cb) { cb && cb(new Error("not implemented: " + p)); }
    },
    reflection: {
      callStaticMethod: function () { return ""; }
    }
  };

  // Native-only enums referenced at module-evaluation time by main/UpdateMgr.
  // The updater itself is never used by the harness.
  function enumStub() {
    return new Proxy({}, {
      get: function (t, k) { return Object.prototype.hasOwnProperty.call(t, k) ? t[k] : 0; },
      set: function (t, k, v) { t[k] = v; return true; }
    });
  }

  // A few UI scripts override cc.sys.getSafeAreaRect with a native call to
  // jsb.Device.getSafeAreaEdge().  The web runtime has no such API, and the
  // thrown error aborts cc.SafeArea layout (the main HUD then never appears).
  // Report "no notch" so the full screen is used.
  window.jsb.Device = window.jsb.Device || {
    getSafeAreaEdge: function () { return { x: 0, y: 0, z: 0, w: 0 }; },
    getBatteryLevel: function () { return 1; },
    getNetworkType: function () { return 0; },
    vibrate: function () {}
  };

  window.jsb.EventAssetsManager = window.jsb.EventAssetsManager || enumStub();
  window.jsb.EventAssetsManager.DOWNLOAD_COMPLETE = 11;
  window.jsb.EventAssetsManager.FINALIZING_PROGRESS = 12;
  window.jsb.AssetsManager = window.jsb.AssetsManager || function () {
    this.setVerifyCallback = function () {};
    this.setEventCallback = function () {};
    this.setVersionCompareHandle = function () {};
    this.loadLocalManifest = function () {};
    this.update = function () {};
    this.getState = function () { return 0; };
    this.getTotalBytes = function () { return 0; };
    this.getDownloadedBytes = function () { return 0; };
    this.getTotalFiles = function () { return 0; };
    this.getDownloadedFiles = function () { return 0; };
  };
  window.jsb.Manifest = window.jsb.Manifest || function () {};


  // Skip the 10-part opening comic.  RoleBaseInfo.userAccount is filled in by
  // the poller below as soon as the scripts bundle has been evaluated, so the
  // original LoginModel.start() -> showSvrSelection() path lands on svrselect.
  try {
    localStorage.setItem("firstInBz", "1");
    localStorage.setItem("madHeroFlag", "1");
    localStorage.setItem("license", "1");
  } catch (e) {}

  // 火柴人战斗画风已恢复：不再强制覆盖 actionMode，设置界面正常循环。
  // 该函数保留为空操作，避免旧存档的 actionMode 被改写。
  (function disableStickFigureStyle() {
    return;
    try {
      var raw = localStorage.getItem("settings");
      var settings = raw ? JSON.parse(raw) : {};
      if (!settings || typeof settings !== "object") settings = {};
      if (settings.actionMode === 1 || typeof settings.actionMode !== "number") {
        settings.actionMode = 2;
        localStorage.setItem("settings", JSON.stringify(settings));
      }
    } catch (e) {}

    var timer = setInterval(function () {
      if (typeof window.__require !== "function") return;
      try {
        var gs = window.__require("GameSettings");
        if (gs && gs.default && gs.default.actionMode === 1) gs.default.actionMode = 2;
      } catch (e) {}
      var mod;
      try { mod = window.__require("SettingUI"); } catch (e) { return; }
      var proto = mod && mod.SettingUI && mod.SettingUI.prototype;
      if (!proto) return;
      if (proto.__stickRemovedPatched) { clearInterval(timer); return; }
      proto.__stickRemovedPatched = true;
      var original = proto.onClickBtn;
      proto.onClickBtn = function (event, index) {
        if (parseInt(index, 10) !== 1) return original.call(this, event, index);
        var readMode = function () {
          try { return JSON.parse(localStorage.getItem("settings") || "{}").actionMode; }
          catch (e) { return 2; }
        };
        var guard = 0;
        do {
          original.call(this, event, index);
          guard++;
        } while (guard < 4 && readMode() === 1);
        try {
          var gs = window.__require("GameSettings");
          if (gs && gs.default && gs.default.actionMode === 1) gs.default.actionMode = 2;
        } catch (e) {}
        try {
          var button = event && event.target && event.target.getComponent(cc.Button);
          if (button) button.interactable = true;
        } catch (e) {}
      };
      clearInterval(timer);
    }, 100);
  })();

  var account = localStorage.getItem("harnessAccount") || "offline01";

  function findRoleBaseInfo() {
    if (typeof window.__require !== "function") return null;
    try {
      var mod = window.__require("RoleBaseInfo");
      return mod && mod.RoleBaseInfo;
    } catch (e) {
      return null;
    }
  }

  var tries = 0;
  var timer = setInterval(function () {
    tries++;
    var rbi = findRoleBaseInfo();
    if (rbi) {
      if (!rbi.userAccount) rbi.userAccount = account;
      if (!rbi.userName) rbi.userName = account;
      rbi.psw = "123456";
      if (!rbi.__harnessAccountReady) {
        rbi.__harnessAccountReady = true;
        log("RoleBaseInfo.userAccount =", rbi.userAccount);
      }
    }
    // Keep polling instead of giving up after 30s: loading the script bundles
    // can take longer than that on a cold cache, and the account must be set
    // before LoginModel.showPrologue() checks it.
    if (tries > 6000) {
      clearInterval(timer);
      log("RoleBaseInfo never became available");
    }
  }, 50);

  // LogoScreen waits for the spine "LD_ready" completion callback before it
  // calls LoginModel.start().  In the web runtime that event can be lost,
  // leaving the game stuck on gamelogo while every bundle is already loaded.
  // Once the login model exists, give the original flow a few seconds and then
  // open the server select ourselves.
  var rescueReadyAt = 0;
  var rescueLogoSince = 0;
  var rescueLogoRestarted = false;
  var rescueTimer = setInterval(function () {
    if (typeof cc === "undefined" || !cc.director || !cc.director.getScene) return;
    var scene = cc.director.getScene();
    if (!scene) return;
    var sceneName = scene.getName ? scene.getName() : scene.name;
    if (sceneName !== "gamelogo") {
      // 启动瞬间场景可能还停在默认空场景，不能因此提前关掉救援定时器。
      // 只有真正进入服务器选择/游戏场景后才停止。
      if (sceneName === "svrselect" || sceneName === "gamescene") {
        clearInterval(rescueTimer);
      }
      return;
    }
    if (!rescueLogoSince) rescueLogoSince = Date.now();
    // 有些机型 Web 端会丢掉 LogoScreen 的 spine 完成回调，导致它的
    // start() 根本没被执行（脚本 bundle 一直不加载）。等待几秒后手动
    // 再调用一次 start()，它内部有 releaseAll，不会重复叠 scene。
    try {
      var bundlesReady = cc.assetManager.getBundle("scripts") &&
        cc.assetManager.getBundle("scripts3");
      if (!rescueLogoRestarted && !bundlesReady &&
          Date.now() - rescueLogoSince > 6000) {
        var logoNode = cc.find("Canvas", scene);
        var logo = logoNode && logoNode.getComponent("LogoScreen");
        if (logo && typeof logo.start === "function") {
          rescueLogoRestarted = true;
          log("boot rescue: restarting logo");
          logo.start();
        }
      }
    } catch (e) {}
    var rbi = findRoleBaseInfo();
    var loginModel = null;
    try {
      loginModel = window.__require("LoginModel").loginModel;
    } catch (e) {
      return;
    }
    if (!rbi || !loginModel || typeof loginModel.showSvrSelection !== "function") return;
    // LogoScreen removes the donttouchme bundle only after configs and the
    // common prefabs have finished preloading.  Until then its progress
    // callbacks still touch the scene, so wait for that marker before we tear
    // the gamelogo scene down.
    if (cc.assetManager.getBundle("donttouchme")) return;
    if (!rescueReadyAt) rescueReadyAt = Date.now();
    if (Date.now() - rescueReadyAt < 1000) return;
    clearInterval(rescueTimer);
    if (!rbi.userAccount) rbi.userAccount = account;
    if (!rbi.userName) rbi.userName = account;
    rbi.psw = "123456";
    log("boot rescue: opening server select");
    try {
      loginModel.showSvrSelection();
    } catch (e) {
      console.error("[harness] boot rescue failed:", e && (e.stack || e));
    }
  }, 1000);

  window.addEventListener("error", function (ev) {
    console.error("[harness] uncaught:", ev.message, ev.filename + ":" + ev.lineno, ev.error && ev.error.stack);
  });
  window.addEventListener("unhandledrejection", function (ev) {
    console.error("[harness] unhandled rejection:", ev.reason && (ev.reason.stack || ev.reason));
  });

  // ancientbattle 资源已补齐，原生 AncBattleResLoader 可以直接加载完整骨骼。
  // 该静态替身补丁保留为空操作，避免加载失败时用替代画风掩盖资源问题。
  (function patchAncientBattleFallback() {
    return;
    var timer = setInterval(function () {
      if (typeof window.__require !== "function") return;
      var ancMod, staticMod;
      try {
        ancMod = window.__require("AncBattleResLoader");
        staticMod = window.__require("StaticFigResLoader");
      } catch (e) { return; }
      var proto = ancMod && ancMod.AncBattleResLoader && ancMod.AncBattleResLoader.prototype;
      var Static = staticMod && staticMod.StaticFigResLoader;
      if (!proto || !Static) return;
      if (proto.__webFallbackPatched) { clearInterval(timer); return; }
      proto.__webFallbackPatched = true;

      var originalCheck = proto.checkPartnerRes;
      var originalLoad = proto.loadBattleRes;
      var originalCreate = proto.createFightScene;
      var originalDispose = proto.dispose;
      var originalNext = proto.nextLoadBattleRes;
      var originalNextRogue = proto.nextRogueLoadBattleRes;

      function fallbackFor(self) {
        if (!self.__webStaticFallback) self.__webStaticFallback = new Static();
        return self.__webStaticFallback;
      }

      proto.checkPartnerRes = function () {
        var args = arguments;
        var self = this;
        return Promise.resolve(originalCheck.apply(this, args)).catch(function () {
          return fallbackFor(self).checkPartnerRes.apply(fallbackFor(self), args);
        });
      };
      proto.loadBattleRes = function () {
        var args = arguments;
        var self = this;
        return Promise.resolve(originalLoad.apply(this, args)).catch(function () {
          return fallbackFor(self).loadBattleRes.apply(fallbackFor(self), args);
        });
      };
      proto.createFightScene = function () {
        if (this.__webStaticFallback) return this.__webStaticFallback.createFightScene();
        return originalCreate.apply(this, arguments);
      };
      proto.dispose = function () {
        if (this.__webStaticFallback) return this.__webStaticFallback.dispose();
        if (originalDispose) return originalDispose.apply(this, arguments);
      };
      proto.nextLoadBattleRes = function () {
        if (this.__webStaticFallback) return this.__webStaticFallback.nextLoadBattleRes();
        return originalNext ? originalNext.apply(this, arguments) : Promise.resolve();
      };
      proto.nextRogueLoadBattleRes = function () {
        if (this.__webStaticFallback) return this.__webStaticFallback.nextRogueLoadBattleRes();
        return originalNextRogue ? originalNextRogue.apply(this, arguments) : Promise.resolve();
      };
      clearInterval(timer);
    }, 100);
  })();

  // 原版火柴人骨骼已可用，不再需要在静态战斗场景上绘制替身。保留为空操作。
  (function patchStickFigureFallback() {
    return;
    var timer = setInterval(function () {
      if (typeof window.__require !== "function") return;
      var mod, settings;
      try {
        mod = window.__require("FSceneAvatars");
        settings = window.__require("GameSettings").default;
      } catch (e) { return; }
      var proto = mod && mod.FSceneAvatars && mod.FSceneAvatars.prototype;
      if (!proto || !settings) return;
      if (proto.__stickFallbackPatched) { clearInterval(timer); return; }
      proto.__stickFallbackPatched = true;

      var stickFrames = {};
      function buildStickFrame(entity, sourceFrame) {
        var isNpc = entity && Number(entity.type) === 2;
        var sourceKey = sourceFrame ? (sourceFrame.name || sourceFrame._uuid || "") : "";
        var key = (isNpc ? "npc:" : "player:") + sourceKey;
        if (stickFrames[key]) return stickFrames[key];
        var canvas = document.createElement("canvas");
        canvas.width = 220;
        canvas.height = 260;
        var ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, 220, 260);
        var ink = "#1f1f1f";

        function limb(x1, y1, x2, y2, width) {
          ctx.lineCap = "round";
          ctx.strokeStyle = ink;
          ctx.lineWidth = width + 6;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = width;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }

        // arms / legs
        limb(94, 98, 56, 142, 10);
        limb(126, 98, 164, 142, 10);
        limb(102, 158, 78, 236, 11);
        limb(118, 158, 142, 236, 11);

        // white body with black outline
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = ink;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(90, 84);
        ctx.lineTo(130, 84);
        ctx.quadraticCurveTo(138, 120, 126, 164);
        ctx.lineTo(94, 164);
        ctx.quadraticCurveTo(82, 120, 90, 84);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Use the character's real head/hair from the game's avatar sprite when
        // available.  The normal fallback sprite contains the full body, so
        // crop only its top portion into the simplified stick-figure head.
        var usedSourceHead = false;
        if (sourceFrame) {
          try {
            var texture = sourceFrame.getTexture && sourceFrame.getTexture();
            var image = texture && texture.image;
            var rect = sourceFrame.getRect && sourceFrame.getRect();
            if (image && rect && rect.width > 0 && rect.height > 0) {
              ctx.save();
              ctx.beginPath();
              ctx.arc(110, 54, 31, 0, Math.PI * 2);
              ctx.clip();
              ctx.drawImage(image, rect.x, rect.y, rect.width, rect.height * 0.46,
                76, 18, 68, 82);
              ctx.restore();
              ctx.beginPath();
              ctx.arc(110, 54, 27, 0, Math.PI * 2);
              ctx.strokeStyle = ink;
              ctx.lineWidth = 3;
              ctx.stroke();
              usedSourceHead = true;
            }
          } catch (e) {}
        }

        if (!usedSourceHead) {
          // head
          ctx.beginPath();
          ctx.arc(110, 54, 27, 0, Math.PI * 2);
          ctx.fillStyle = "#ffffff";
          ctx.fill();
          ctx.stroke();

          // hair
          ctx.fillStyle = isNpc ? "#c9c9c9" : "#222222";
          ctx.beginPath();
          if (isNpc) {
            ctx.arc(110, 50, 32, Math.PI * 0.92, Math.PI * 2.08);
            ctx.lineTo(150, 92);
            ctx.quadraticCurveTo(134, 68, 132, 44);
            ctx.lineTo(88, 44);
            ctx.quadraticCurveTo(86, 72, 70, 92);
            ctx.closePath();
          } else {
            ctx.arc(110, 48, 30, Math.PI * 0.95, Math.PI * 2.05);
            ctx.lineTo(142, 102);
            ctx.quadraticCurveTo(132, 72, 126, 47);
            ctx.lineTo(94, 47);
            ctx.quadraticCurveTo(88, 72, 78, 102);
            ctx.closePath();
          }
          ctx.fill();
          ctx.strokeStyle = ink;
          ctx.lineWidth = 3;
          ctx.stroke();

          // face
          ctx.fillStyle = ink;
          ctx.beginPath();
          ctx.arc(101, 55, 2.4, 0, Math.PI * 2);
          ctx.arc(119, 55, 2.4, 0, Math.PI * 2);
          ctx.fill();
          if (isNpc) {
            ctx.fillStyle = "#d3d3d3";
            ctx.beginPath();
            ctx.moveTo(92, 67);
            ctx.quadraticCurveTo(110, 100, 128, 67);
            ctx.quadraticCurveTo(110, 84, 92, 67);
            ctx.fill();
            ctx.strokeStyle = ink;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(96, 68);
            ctx.quadraticCurveTo(110, 98, 124, 68);
            ctx.stroke();
          } else {
            ctx.fillStyle = "#eeeeee";
            ctx.beginPath();
            ctx.moveTo(91, 59);
            ctx.quadraticCurveTo(110, 78, 129, 59);
            ctx.lineTo(126, 70);
            ctx.quadraticCurveTo(110, 82, 94, 70);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = "#bdbdbd";
            ctx.lineWidth = 2;
            ctx.stroke();
          }
        }

        if (!isNpc) {
          // sword
          ctx.strokeStyle = "#8a8a8a";
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.moveTo(166, 136);
          ctx.lineTo(186, 72);
          ctx.stroke();
          ctx.strokeStyle = "#3a3a3a";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(166, 136);
          ctx.lineTo(186, 72);
          ctx.stroke();
        }

        var texture = new cc.Texture2D();
        texture.initWithElement(canvas);
        texture.handleLoadedTexture();
        stickFrames[key] = new cc.SpriteFrame(texture);
        return stickFrames[key];
      }

      function drawStick(node, entity) {
        if (!node || !cc.isValid(node)) return;
        try {
          var sk = node.getComponent(sp.Skeleton);
          if (sk) sk.enabled = false;
          var sprite = node.getComponent(cc.Sprite);
          if (!sprite) sprite = node.addComponent(cc.Sprite);
          if (!node.__stickSourceFrame && sprite.spriteFrame) {
            node.__stickSourceFrame = sprite.spriteFrame;
          }
          sprite.enabled = true;
          sprite.type = cc.Sprite.Type.SIMPLE;
          sprite.sizeMode = cc.Sprite.SizeMode.CUSTOM;
          sprite.trim = false;
          sprite.spriteFrame = buildStickFrame(entity, node.__stickSourceFrame);
          node.setContentSize(220, 260);
        } catch (e) {}
      }

      function paintAll(self) {
        if (Number(settings.actionMode) !== 1 || !self) return;
        drawStick(self.player1, self.player1Sc && self.player1Sc.entity);
        drawStick(self.player2, self.player2Sc && self.player2Sc.entity);
        drawStick(self.waitA, self.waitASc && self.waitASc.entity);
        drawStick(self.waitB, self.waitBSc && self.waitBSc.entity);
      }

      var original = proto.updateDisplayForEntity;
      proto.updateDisplayForEntity = function (node, entity) {
        var result = original.apply(this, arguments);
        if (Number(settings.actionMode) !== 1) return result;
        return Promise.resolve(result).then(function () {
          drawStick(node, entity);
        }).catch(function () {
          drawStick(node, entity);
        });
      };

      var originalInit = proto.init;
      proto.init = function () {
        var self = this;
        var result = originalInit.apply(this, arguments);
        if (Number(settings.actionMode) === 1) {
          setTimeout(function () { paintAll(self); }, 500);
          setTimeout(function () { paintAll(self); }, 1500);
        }
        return result;
      };
      clearInterval(timer);
    }, 100);
  })();

  // With only one active shop entrance the store first lands on a lone
  // featured tile, which looks like an empty mall.  Open that shop's product
  // list automatically so items are visible as soon as the store is opened.
  (function autoOpenSingleShop() {
    var timer = setInterval(function () {
      if (typeof window.__require !== "function") return;
      var mod;
      try { mod = window.__require("ChargeShopUI"); } catch (e) { return; }
      var proto = mod && mod.ChargeShopUI && mod.ChargeShopUI.prototype;
      if (!proto) return;
      if (proto.__singleShopPatched) { clearInterval(timer); return; }
      proto.__singleShopPatched = true;
      var original = proto.onShowActiveList;
      proto.onShowActiveList = function () {
        var self = this;
        var result = original.apply(this, arguments);
        setTimeout(function () {
          if (!self || !self.storeDatas || self.storeDatas.length !== 1) return;
          if (!self.listData || self.listData.length === 0) {
            try { self.onTapEnterShop1(); } catch (e) {}
          }
        }, 800);
        return result;
      };
      clearInterval(timer);
    }, 100);
  })();

  // Selecting the seven-day tab can deliver the same touch to the freshly
  // created sign-in button, which made the board advance on every visit.
  // Ignore sign requests for a short grace period after the page is built.
  (function guardSevenDaySign() {
    var timer = setInterval(function () {
      if (typeof window.__require !== "function") return;
      var mod;
      try { mod = window.__require("sevendays"); } catch (e) { return; }
      var proto = mod && mod.sevendays && mod.sevendays.prototype;
      if (!proto) return;
      if (proto.__signGuardPatched) { clearInterval(timer); return; }
      proto.__signGuardPatched = true;
      var originalStart = proto.start;
      var originalSign = proto.onClickSignBtn;
      proto.start = function () {
        this.__signReadyAt = Date.now() + 1800;
        return originalStart.apply(this, arguments);
      };
      proto.onClickSignBtn = function () {
        if (this.__signReadyAt && Date.now() < this.__signReadyAt) return;
        return originalSign.apply(this, arguments);
      };
      clearInterval(timer);
    }, 100);
  })();

  // Food only sent the current hunger value, so the server capped it at the
  // raw base value (100) instead of the character's real hunger limit (700+).
  // Add the final attribute value to useItem requests.
  (function patchUseItemHungerLimit() {
    var timer = setInterval(function () {
      if (typeof window.__require !== "function") return;
      var mod;
      try { mod = window.__require("NetMgr"); } catch (e) { return; }
      var http = mod && mod.NetMgr && mod.NetMgr.http;
      if (!http) return;
      if (http.__hungerLimitPatched) { clearInterval(timer); return; }
      http.__hungerLimitPatched = true;
      ["sendRequest", "sendReqWithMask"].forEach(function (name) {
        var original = http[name];
        if (typeof original !== "function") return;
        http[name] = function (url, data) {
          if (data && typeof data === "object" &&
              (data.itemID !== undefined || data.itemId !== undefined) &&
              data.maxhg === undefined) {
            try {
              var entity = window.__require("PlayerInfo").playerInfo.entity;
              if (entity && entity.hunger) data.maxhg = entity.hunger.finalValue;
            } catch (e) {}
          }
          return original.apply(this, arguments);
        };
      });
      clearInterval(timer);
    }, 100);
  })();

  // The 2.4.9 SelectAppearanceUI truncates the appearance list down to the
  // player's current appearance.  For reincarnation and create-role that means
  // the first (lowest) appearance can never be changed.  Keep the full list
  // while the picker starts, then restore the old values.
  (function patchAppearancePicker() {
    var timer = setInterval(function () {
      if (typeof window.__require !== "function") return;
      var mod;
      try { mod = window.__require("SelectAppearanceUI"); } catch (e) { return; }
      var proto = mod && mod.SelectAppearanceUI && mod.SelectAppearanceUI.prototype;
      if (!proto) return;
      if (proto.__birthAppearancePatched) { clearInterval(timer); return; }
      proto.__birthAppearancePatched = true;

      var originalSetAppearArr = proto.setAppearArr;
      var originalOnSelectAppear = proto.onSelectAppear;
      var originalStart = proto.start;

      // During the patched start(), ChangeBirthModel.appearId is temporarily
      // 0 so the list is not truncated.  The original onSelectAppear tries to
      // read the price of appearance 0 and would abort start(); fall back to a
      // safe selection when that lookup is invalid.
      proto.onSelectAppear = function (toggle, index) {
        try {
          return originalOnSelectAppear.call(this, toggle, index);
        } catch (e) {
          var itemId = this.appearArr && this.appearArr[Number(index)];
          if (!itemId) return;
          this.former = toggle;
          this.appearId = itemId;
          try {
            var R = window.__require("RoleBaseInfo").RoleBaseInfo;
            if (this.goldText) this.goldText.string = String(R.gold);
          } catch (e2) {}
        }
      };

      proto.setAppearArr = function (t) {
        if (Number(this.type) === 1) {
          try {
            var CB = window.__require("ChangeBirthModel").ChangeBirthModel;
            var birth = CB.nBirthIdId || CB.birthIdId;
            var map = {
              279: [292, 294, 297, 300],
              280: [293, 296, 298, 300],
              281: [295, 297, 299, 301],
              282: [296, 298, 299, 301],
              283: [302, 304, 307, 310],
              284: [303, 306, 308, 310],
              285: [305, 307, 309, 311],
              286: [306, 308, 309, 311]
            };
            if (map[birth]) { this.appearArr = map[birth].slice(); return; }
          } catch (e) {}
        }
        return originalSetAppearArr.call(this, t);
      };

      proto.start = function () {
        var restore = null;
        try {
          var CB = window.__require("ChangeBirthModel").ChangeBirthModel;
          restore = { cb: CB.appearId };
          // Do not zero RoleBaseInfo.appearId: start() uses it to look up the
          // current appearance price.  Only ChangeBirthModel.appearId drives
          // the list-truncation branch.
          CB.appearId = 0;
        } catch (e) {}
        try {
          originalStart.call(this);
        } finally {
          if (restore) {
            try {
              window.__require("ChangeBirthModel").ChangeBirthModel.appearId = restore.cb;
            } catch (e) {}
          }
        }
      };

      clearInterval(timer);
    }, 100);
  })();

  // The original client has no listener for the server's "ecch" economy note,
  // so gold/exp/potential changes from shop/task actions stayed invisible until
  // relog.  Apply them immediately and refresh the top bar.
  (function patchEconomyNote() {
    var timer = setInterval(function () {
      if (typeof window.__require !== "function") return;
      var mc, R;
      try {
        mc = window.__require("MessageCenter").MessageCenter;
        R = window.__require("RoleBaseInfo").RoleBaseInfo;
      } catch (e) { return; }
      if (!mc || !R) return;
      if (window.__ecchPatched) { clearInterval(timer); return; }
      window.__ecchPatched = true;
      mc.on("ecch", function (name, data) {
        if (!data) return;
        if (data.gold !== undefined) R.gold = data.gold;
        if (data.exp !== undefined) R.exp = data.exp;
        if (data.ptt !== undefined) R.potentials = data.ptt;
        if (data.coins !== undefined) R.coins = data.coins;
        try { mc.dispatch("refreshChargeShopGold"); } catch (e) {}
        try { mc.dispatch("refreshYuanBaoEvent"); } catch (e) {}
        // Fashion/mount shops use HDShopBgUI, which only refreshes its top-bar
        // gold/silver labels on shopBuyItemEvent (or the fashion money event).
        try { mc.dispatch("shopBuyItemEvent"); } catch (e) {}
        try { mc.dispatch("changFashionShopMoneyNum", R.coins); } catch (e) {}
      }, null);
      clearInterval(timer);
    }, 100);
  })();

  // Legacy gold is not part of the original OpenBox reward UI.  Apply it to
  // the top-bar gold when the house legacy box is opened, and clear the stale
  // old-role gold before the create-role screen is shown.
  (function patchLegacyBoxGold() {
    var timer = setInterval(function () {
      if (typeof window.__require !== "function") return;
      var gm, sr;
      try {
        gm = window.__require("GameSaveModel").GameSaveModel;
        sr = window.__require("SuicideResultUI").SuicideResultUI;
      } catch (e) { return; }
      if (gm && !gm.__legacyGoldPatched) {
        gm.__legacyGoldPatched = true;
        var originalBox = gm.onBoxSelfEvent;
        gm.onBoxSelfEvent = function (t, e) {
          var result = originalBox.apply(this, arguments);
          if (t && Number(t.gold) > 0) {
            try {
              var R = window.__require("RoleBaseInfo").RoleBaseInfo;
              R.gold = (Number(R.gold) || 0) + Number(t.gold);
              window.__require("MessageCenter").MessageCenter.dispatch(
                window.__require("EvName").EvName.REFRESH_CHARGE_SHOP_GOLD);
            } catch (err) {}
          }
          try {
            if (t && t.titivateObj) {
              window.__require("MakeUpModel").MakeUpModel.read(t.titivateObj);
            }
            if (t && t.mountsObj) {
              var other = window.__require("RoleOtherInfo").RoleOtherInfo;
              other.mountObj = other.mountObj || { e: 0 };
              for (var mid in t.mountsObj) {
                if (mid === "e") continue;
                other.mountObj[mid] = 0;
              }
            }
          } catch (err) {}
          return result;
        };
        var originalKill = gm.onKillOneSelfEvent;
        gm.onKillOneSelfEvent = function () {
          var result = originalKill.apply(this, arguments);
          try {
            var R = window.__require("RoleBaseInfo").RoleBaseInfo;
            R.gold = 0;
            R.coins = 0;
          } catch (e) {}
          return result;
        };
      }
      if (sr && sr.prototype && !sr.prototype.__legacyClearPatched) {
        sr.prototype.__legacyClearPatched = true;
        var originalBack = sr.prototype.backCreateRoleUI;
        sr.prototype.backCreateRoleUI = function () {
          try {
            var R = window.__require("RoleBaseInfo").RoleBaseInfo;
            R.gold = 0;
            R.coins = 0;
          } catch (e) {}
          return originalBack.apply(this, arguments);
        };
      }
      if (gm && gm.__legacyGoldPatched && sr && sr.prototype && sr.prototype.__legacyClearPatched) {
        clearInterval(timer);
      }
    }, 100);
  })();

  // In-game UI integration: the official 公告牌, activity draw buttons and
  // ranking refresh are all Cocos UI.  No DOM overlays are used for gameplay.
  (function setupInGameUI() {
    "use strict";

    function requireFn(name) {
      try { return window.__require ? window.__require(name) : null; } catch (e) { return null; }
    }
    function getAlert() {
      var m = requireFn("Alert");
      return m && (m.default || m.Alert || m);
    }
    function getLang() {
      return requireFn("LangMgr");
    }

    // -----------------------------------------------------------------------
    // 武学 / 绝招改名（gaiming.txt）
    // 映射由 tools/build_gaiming_json.js 生成到 src/gaiming.json。
    // 启动后把 LangMgr.dic 里的旧名字替换成新名字，并包一层 getText，
    // 这样后续 4.x / 慕容 / 续作等配置再合并 lang 时也不会把旧名字带回来。
    // -----------------------------------------------------------------------
    var GAIMING = null;
    var GAIMING_RE = null;
    var GAIMING_APPLIED = false;
    var GAIMING_LOADING = false;

    function loadGaiming() {
      if (GAIMING || GAIMING_LOADING) return;
      GAIMING_LOADING = true;
      fetch("/src/gaiming.json", { cache: "no-store" })
        .then(function (res) { return res.ok ? res.json() : {}; })
        .then(function (json) { GAIMING = json || {}; })
        .catch(function () { GAIMING = {}; });
    }

    function escapeRegExp(text) {
      return String(text).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }

    function gaimingText(value) {
      if (!GAIMING_RE || typeof value !== "string" || !value) return value;
      return value.replace(GAIMING_RE, function (m) {
        return Object.prototype.hasOwnProperty.call(GAIMING, m) ? GAIMING[m] : m;
      });
    }

    function applyGaimingRenames() {
      if (GAIMING_APPLIED) return true;
      loadGaiming();
      if (!GAIMING) return false;
      var lang = getLang();
      if (!lang || !lang.dic) return false;
      if (!GAIMING_RE) {
        var olds = Object.keys(GAIMING).sort(function (a, b) { return b.length - a.length; });
        if (!olds.length) { GAIMING_APPLIED = true; return true; }
        GAIMING_RE = new RegExp(olds.map(escapeRegExp).join("|"), "g");
      }
      var dic = lang.dic;
      for (var key in dic) {
        if (typeof dic[key] === "string") dic[key] = gaimingText(dic[key]);
      }
      if (typeof lang.getText === "function" && !lang.getText.__gaimingWrapped) {
        var originalGetText = lang.getText;
        var wrappedGetText = function () {
          return gaimingText(originalGetText.apply(this, arguments));
        };
        wrappedGetText.__gaimingWrapped = true;
        lang.getText = wrappedGetText;
      }
      GAIMING_APPLIED = true;
      console.log("[harness] gaiming applied", Object.keys(GAIMING).length);
      return true;
    }
    window.__applyGaimingRenames = function () {
      GAIMING_APPLIED = false;
      return applyGaimingRenames();
    };

    // -----------------------------------------------------------------------
    // 特暗“孤雪万梅落”的自制物品：绝学自选礼包 + 14 个绝学礼包。
    // 服务端从 src/custom_gifts.json 注入同样的 item/lang；客户端在配置
    // 加载后注入 CFMgr.item / LangMgr.dic，保证背包、选择框和奖励弹窗
    // 都能显示这些新物品。
    // -----------------------------------------------------------------------
    var CUSTOM_GIFTS = null;
    var CUSTOM_GIFTS_LOADING = false;
    var CUSTOM_GIFTS_APPLIED = false;
    var CUSTOM_GIFT_BOX_IDS = {};

    function loadCustomGifts() {
      if (CUSTOM_GIFTS || CUSTOM_GIFTS_LOADING) return;
      CUSTOM_GIFTS_LOADING = true;
      fetch("/src/custom_gifts.json", { cache: "no-store" })
        .then(function (res) { return res.ok ? res.json() : null; })
        .then(function (json) { CUSTOM_GIFTS = json || null; })
        .catch(function () { CUSTOM_GIFTS = null; });
    }

    function customGiftItemRow(id, nameLang, descLang, effect, icon) {
      return {
        ID: id,
        Condition1: [], Condition2: [], Condition3: [], Condition4: [], Condition5: [],
        Name: nameLang,
        Description: descLang,
        Type: 2,
        BuyPrice: 0,
        Price: 0,
        Effect: effect,
        EquipType: 0,
        WeaponType: 0,
        Limit: 1,
        Property1: 0, Data1: id, Property2: 0, Data2: 0, Property3: 0, Data3: 0,
        Property4: 0, Data4: 0, Property5: 0, Data5: 0,
        BuffSet: [],
        equip: 0, equip1: 0, equiplevel: 0, decomposition: 0,
        remain: 1, canwash: 1, fightcold: 3, cd_public: 0, wq_place: 0,
        combat_type: [], fuse: 0, name_add: 0, quality: 5, decompose: 0, save: 0,
        fightlimit: [], suicide: 0, fightarray: [], suitname: 0,
        weaponFightType: 0, weaponFightSkin: 0, SpecialData: [], DeleteDate: [],
        icon_item: icon || "item9872",
        box_condition: "0"
      };
    }

    function installCustomGifts() {
      if (CUSTOM_GIFTS_APPLIED) return true;
      loadCustomGifts();
      if (!CUSTOM_GIFTS || !CUSTOM_GIFTS.selectBox || !Array.isArray(CUSTOM_GIFTS.giftBoxes)) return false;
      var CF = requireFn("CFMgr");
      var lang = getLang();
      if (!CF || typeof CF.getTable !== "function" || !lang || !lang.dic) return false;
      var itemTable = CF.getTable("item");
      if (!itemTable) return false;
      var baseLang = Number(CUSTOM_GIFTS.langBase) || 101234600;
      var offset = 0;
      var bookName = function (bookId) {
        var row = itemTable[String(bookId)];
        if (!row) return String(bookId);
        return String(lang.dic[String(row.Name)] || row.Name || bookId);
      };
      var addItem = function (id, name, desc, effect, icon) {
        var nameLang = String(baseLang + (offset++));
        var descLang = String(baseLang + (offset++));
        lang.dic[nameLang] = name;
        lang.dic[descLang] = desc;
        itemTable[String(id)] = customGiftItemRow(Number(id), nameLang, descLang, effect, icon);
      };
      var selectBox = CUSTOM_GIFTS.selectBox;
      addItem(selectBox.id, selectBox.name,
        selectBox.desc || "打开后可自选一个绝学礼包，获得对应武学及其绝招秘籍。",
        18, selectBox.icon);
      for (var i = 0; i < CUSTOM_GIFTS.giftBoxes.length; i++) {
        var gift = CUSTOM_GIFTS.giftBoxes[i];
        if (!gift || !gift.id || !Array.isArray(gift.books)) continue;
        var names = gift.books.map(bookName).join("、");
        addItem(gift.id, gift.name, "打开后获得：" + names + "。", 13,
          CUSTOM_GIFTS.giftIcon || "item9872");
        CUSTOM_GIFT_BOX_IDS[String(gift.id)] = true;
      }
      CUSTOM_GIFTS_APPLIED = true;
      console.log("[harness] custom gifts installed", CUSTOM_GIFTS.giftBoxes.length + 1);
      return true;
    }
    window.__installCustomGifts = function () {
      CUSTOM_GIFTS_APPLIED = false;
      return installCustomGifts();
    };

    // 漂流瓶掉落里 2.4.7 物品表缺失的自定义物品（名称/图鉴与官方表一致）。
    var DRIFT_ITEMS_APPLIED = false;
    function installDriftItems() {
      if (DRIFT_ITEMS_APPLIED) return true;
      var CF = requireFn("CFMgr");
      var lang = getLang();
      if (!CF || typeof CF.getTable !== "function" || !lang || !lang.dic) return false;
      var itemTable = CF.getTable("item");
      if (!itemTable) return false;
      var rows = [
        { id: "990301", name: "蓉儿的信", desc: "蓉儿写给你的信。", effect: 9, data1: 0 },
        { id: "990302", name: "射雕大侠的信", desc: "射雕大侠写给你的信。", effect: 9, data1: 0 },
        { id: "990303", name: "七杀拳秘笈", desc: "记载七杀拳的秘笈。", effect: 5, data1: 1088 },
        { id: "990304", name: "唐诗剑法秘笈", desc: "记载唐诗剑法的秘笈。", effect: 5, data1: 1096 },
        { id: "990305", name: "狂风刀法秘笈", desc: "记载狂风刀法的秘笈。", effect: 5, data1: 1103 },
        { id: "990306", name: "先天功秘笈", desc: "记载先天功的秘笈。", effect: 11, data1: 1113 },
        { id: "990307", name: "楚柳翔的信", desc: "楚柳翔写给你的信。", effect: 9, data1: 300530 }
      ];
      var base = 990701000;
      for (var i = 0; i < rows.length; i++) {
        var row = rows[i];
        var nameKey = String(base++);
        var descKey = String(base++);
        lang.dic[nameKey] = row.name;
        lang.dic[descKey] = row.desc;
        var itemRow = customGiftItemRow(Number(row.id), nameKey, descKey, row.effect, "item9872");
        itemRow.Data1 = row.data1;
        itemTable[String(row.id)] = itemRow;
      }
      DRIFT_ITEMS_APPLIED = true;
      console.log("[harness] drift bottle custom items installed");
      return true;
    }

    // -----------------------------------------------------------------------
    // 孤雪万梅落：礼包内获得的绝学书无视 master_book 前置，仅限这些书。
    // 服务端在开礼包时写入 save.giftFreeBooks，LoadGame 下发；同一会话内
    // 开完礼包立刻用书时，直接按礼包内容解锁。
    // -----------------------------------------------------------------------
    var GIFT_FREE_PATCHED = false;
    function patchGiftFreeStudy() {
      if (GIFT_FREE_PATCHED) return true;
      var ROmod = requireFn("RoleOtherInfo");
      var RO = ROmod && ROmod.RoleOtherInfo;
      var CF = requireFn("CFMgr");
      var IMmod = requireFn("InventoryModel");
      var IM = IMmod && IMmod.InventoryModel;
      if (!RO || !CF || typeof CF.getTable !== "function"
        || !IM || typeof IM.useItemFunc !== "function") return false;

      function giftBooksFor(boxID) {
        if (!CUSTOM_GIFTS || !Array.isArray(CUSTOM_GIFTS.giftBoxes)) return null;
        for (var i = 0; i < CUSTOM_GIFTS.giftBoxes.length; i++) {
          if (String(CUSTOM_GIFTS.giftBoxes[i].id) === String(boxID)) {
            return CUSTOM_GIFTS.giftBoxes[i].books || [];
          }
        }
        return null;
      }

      function unlock(ids) {
        var mb = CF.getTable("master_book");
        if (!mb || !ids) return;
        for (var i = 0; i < ids.length; i++) {
          var row = mb[String(ids[i])];
          if (!row) continue;
          row.Condition = "0";
          row.ConditionUp = "0";
          row.Menpai = [];
        }
      }

      var origSet = RO.setRoleInfo;
      if (typeof origSet === "function") {
        RO.setRoleInfo = function (data) {
          var result = origSet.apply(this, arguments);
          try {
            this.giftFreeBooks = (data && data.giftFreeBooks) || this.giftFreeBooks || {};
            unlock(Object.keys(this.giftFreeBooks));
          } catch (e) {
            console.warn("[gift-free]", e && e.message);
          }
          return result;
        };
      }

      var origUse = IM.useItemFunc;
      IM.useItemFunc = function (itemID, effect) {
        var result = origUse.apply(this, arguments);
        try {
          if (Number(effect) === 13) unlock(giftBooksFor(itemID));
        } catch (e) {
          console.warn("[gift-free]", e && e.message);
        }
        return result;
      };

      GIFT_FREE_PATCHED = true;
      console.log("[harness] gift free-study patch ready");
      return true;
    }

    // -----------------------------------------------------------------------
    // 打坐上限：官方客户端只统计 Type1==2 的进阶内功，新角色只有基本内功时
    // 上限会是 0/极低，菜单会立刻提示“内力已到上限”。服务端同步改为把基本
    // 内功也计入最高内功等级，这里覆盖客户端 getMaxNGBonus 保持一致。
    // -----------------------------------------------------------------------
    var MAX_NG_PATCHED = false;
    function patchMaxNeigongBonus() {
      if (MAX_NG_PATCHED) return true;
      var SUmod = requireFn("SkillUtils");
      var SU = SUmod && SUmod.SkillUtils;
      var STmod = requireFn("SkillTable");
      var ST = STmod && STmod.SkillTable;
      var CF = requireFn("CFMgr");
      if (!SU || typeof SU.getMaxNGBonus !== "function"
        || !ST || typeof ST.getSkillsByType !== "function"
        || typeof ST.getSkillLevel !== "function"
        || !CF || typeof CF.getConstByID !== "function") return false;
      var orig = SU.getMaxNGBonus;
      SU.getMaxNGBonus = function (out) {
        var best = 0;
        var bestId = 0;
        var ids = ST.getSkillsByType(3) || [];
        for (var i = 0; i < ids.length; i++) {
          var lv = Number(ST.getSkillLevel(ids[i])) || 0;
          if (lv > best) { best = lv; bestId = Number(ids[i]) || 0; }
        }
        var basic = Number(ST.getSkillLevel(8)) || 0;
        if (basic > best) { best = basic; bestId = 8; }
        // Before login SkillTable._skillByClazz is null and the original
        // method throws; returning 0 here is the safe pre-login value.
        if (!best) return 0;
        if (out) out.skillID = bestId;
        var c33 = Number(CF.getConstByID("33")) || 10;
        return best * c33;
      };
      MAX_NG_PATCHED = true;
      console.log("[harness] meditation cap includes basic internal");
      return true;
    }

    // -----------------------------------------------------------------------
    // 管家时间：参考 lixianbanziyuan 使用 Date.now() 毫秒时间戳。
    // 离线服其它系统是秒级，所以只对 DelegateModel / 管家 UI 的方法
    // 临时把 TimeMgr.getSTimestamp() 换成 Date.now()，不影响其它系统。
    // -----------------------------------------------------------------------
    var BUTLER_CLOCK_PATCHED = false;
    function patchButlerClock() {
      if (BUTLER_CLOCK_PATCHED) return true;
      if (typeof cc === "undefined" || !cc.js || typeof cc.js.getClassByName !== "function") return false;
      function wrap(fn) {
        if (typeof fn !== "function" || fn.__bzMsClock) return fn;
        var wrapped = function () {
          var TMmod = requireFn("TimeMgr");
          var TM = TMmod && (TMmod.TimeMgr || TMmod.default || TMmod);
          var old = TM && TM.getSTimestamp;
          try {
            if (TM) TM.getSTimestamp = function () { return Date.now(); };
            return fn.apply(this, arguments);
          } finally {
            if (TM && old) TM.getSTimestamp = old;
          }
        };
        wrapped.__bzMsClock = true;
        return wrapped;
      }
      function patchObject(obj) {
        if (!obj) return 0;
        var n = 0;
        for (var key in obj) {
          var fn = null;
          try { fn = obj[key]; } catch (e) { continue; }
          if (typeof fn !== "function") continue;
          if (String(fn).indexOf("getSTimestamp") < 0) continue;
          if (fn.__bzMsClock) continue;
          try { obj[key] = wrap(fn); n++; } catch (e2) {}
        }
        return n;
      }
      function patchGetters(obj) {
        if (!obj) return 0;
        var n = 0;
        var keys = Object.getOwnPropertyNames(obj);
        for (var i = 0; i < keys.length; i++) {
          var key = keys[i];
          if (key === "constructor") continue;
          var desc = Object.getOwnPropertyDescriptor(obj, key);
          if (!desc || typeof desc.get !== "function") continue;
          if (desc.get.__bzMsClock) continue;
          if (String(desc.get).indexOf("getSTimestamp") < 0) continue;
          try {
            desc.get = wrap(desc.get);
            Object.defineProperty(obj, key, desc);
            n++;
          } catch (e) {}
        }
        return n;
      }
      var DMmod = requireFn("DelegateModel");
      var DM = DMmod && (DMmod.DelegateModel || DMmod.default || DMmod);
      var dmCount = 0;
      try { dmCount = patchObject(DM); } catch (e) {}
      // 管家按钮：任务还没完成时不要发领奖请求，否则服务端返回的
      // eRet3 会被客户端显示成“未知错误”。
      try {
        if (DM && typeof DM.reqButlerAward === "function" && !DM.reqButlerAward.__bzGuard) {
          var origAward = DM.reqButlerAward;
          DM.reqButlerAward = function () {
            try {
              if (typeof DM.isAward === "function" && !DM.isAward()) {
                var ALmod = requireFn("Alert");
                var AL = ALmod && (ALmod.default || ALmod.Alert || ALmod);
                var LGmod = requireFn("LangMgr");
                var LG = LGmod && (LGmod.default || LGmod.LangMgr || LGmod);
                if (AL && typeof AL.show === "function" && LG && typeof LG.getText === "function") {
                  AL.show(LG.getText("6000335"));
                  return;
                }
              }
            } catch (e) {}
            return origAward.apply(this, arguments);
          };
          DM.reqButlerAward.__bzGuard = true;
        }
      } catch (e) {}
      // 管家场景/管理器的状态机也直接比较 dispatchEndTime，必须同样
      // 使用毫秒，否则管家不会出发或永远回不了家。
      var dgmCount = 0;
      try {
        var DGMmod = requireFn("DelegateMgr");
        var DGM = DGMmod && (DGMmod.DelegateMgr || DGMmod.default || DGMmod);
        if (DGM) {
          dgmCount += patchObject(Object.getPrototypeOf(DGM));
          dgmCount += patchObject(DGM);
          dgmCount += patchGetters(Object.getPrototypeOf(DGM));
          dgmCount += patchGetters(DGM);
        }
      } catch (e) {}
      var names = ["delegateUI", "delegateDialogueUI", "delegateButlerUI",
        "butlerProgressUI", "delegateCompleteUI", "delegateAlert", "butlerUI",
        "delegateChooseItem", "delegateAddAssignNode", "butlerNode", "delegateNode",
        "DelegateScene", "HomeMainUI"];
      var classCount = 0;
      for (var i = 0; i < names.length; i++) {
        var C = cc.js.getClassByName(names[i]);
        if (C && C.prototype) {
          classCount += patchObject(C.prototype);
          classCount += patchGetters(C.prototype);
        }
      }
      if (dmCount > 0 || dgmCount > 0 || classCount > 0) {
        BUTLER_CLOCK_PATCHED = true;
        console.log("[harness] butler ms clock patch ready", dmCount, dgmCount, classCount);
        return true;
      }
      return false;
    }

    // -----------------------------------------------------------------------
    // 管家雇佣/派遣界面把“元宝”图标和余额改成金条。服务端实际扣的是
    // curGold（金条），但客户端 UI 仍读 RoleBaseInfo.yuanbao / store/yuanbao。
    // -----------------------------------------------------------------------
    var BUTLER_CURRENCY_PATCHED = false;
    function patchButlerCurrency() {
      if (BUTLER_CURRENCY_PATCHED) return true;
      if (typeof cc === "undefined" || !cc.js || typeof cc.js.getClassByName !== "function") return false;
      var RBmod = requireFn("RoleBaseInfo");
      var RB = RBmod && (RBmod.RoleBaseInfo || RBmod.default || RBmod);
      var Resmod = requireFn("ResMgr");
      var Res = Resmod && (Resmod.ResMgr || Resmod.default || Resmod);
      function goldSprite() {
        try { return Res && Res.commonAtlas && Res.commonAtlas.getSpriteFrame("shopgold"); } catch (e) { return null; }
      }
      function setGoldSprite(node) {
        try {
          var sf = goldSprite();
          var sp = node && node.getComponent && node.getComponent(cc.Sprite);
          if (sf && sp) sp.spriteFrame = sf;
        } catch (e) {}
      }
      function setLabel(node, value) {
        try {
          var label = node && node.getComponent && node.getComponent(cc.Label);
          if (label) label.string = String(value);
        } catch (e) {}
      }
      // 把某个界面里所有“元宝”图标替换成“金条”。不同 prefab 的图标
      // 节点名不一样，但 SpriteFrame 名基本都叫 yuanbao，按资源名替换。
      function swapYuanbaoIcons(root) {
        try {
          var list = root && root.getComponentsInChildren
            ? root.getComponentsInChildren(cc.Sprite) : [];
          for (var i = 0; i < list.length; i++) {
            var sf = list[i].spriteFrame;
            if (!sf) continue;
            var nm = String(sf.name || sf._name || "");
            if (/yuanbao/i.test(nm)) list[i].spriteFrame = goldSprite();
          }
        } catch (e) {}
      }
      function sweepGoldIcons(self) {
        var tries = [0, 120, 400, 900, 1600];
        for (var i = 0; i < tries.length; i++) {
          (function (delay) {
            setTimeout(function () { swapYuanbaoIcons(self && self.node); }, delay);
          })(tries[i]);
        }
      }
      var found = false;

      var D = cc.js.getClassByName("delegateUI");
      if (D && D.prototype && typeof D.prototype.start === "function" && !D.prototype.__bzButlerCost) {
        D.prototype.__bzButlerCost = true;
        var dStart = D.prototype.start;
        D.prototype.start = function () {
          var ret = dStart.apply(this, arguments);
          try {
            if (this.yuanbaoNum) setLabel(this.yuanbaoNum, Number(RB && RB.gold) || 0);
            setGoldSprite(this.costIcon);
            sweepGoldIcons(this);
          } catch (e) {}
          return ret;
        };
        // 客户端 checkCost 检查 item 8888（元宝）；改成检查金条，
        // 避免“元宝不足”并直接打开充值。雇佣期内（dueTime 未过期）
        // 原版派遣免费，这里也保持一致。
        D.prototype.checkCost = function () {
          try {
            if (this.data && this.data.dueTime) {
              var TMmod0 = requireFn("TimeMgr");
              var TM0 = TMmod0 && (TMmod0.TimeMgr || TMmod0.default || TMmod0);
              var now0 = TM0 && TM0.getSTimestamp ? TM0.getSTimestamp() : Date.now();
              if (now0 < Number(this.data.dueTime)) return true;
            }
            var CF = requireFn("CFMgr");
            var total = 0;
            var list = this.itemList || [];
            for (var i = 0; i < list.length; i++) {
              var row = list[i];
              var data = row && row.data;
              if (!data || Number(data[0]) === 3) continue;
              var cf = CF && CF.getItem(data[1], "AutoDailyTask");
              total += (Number(cf && cf.cost) || 0) * (Number(row.itemNum) || 0);
            }
            if ((Number(RB && RB.gold) || 0) < total) {
              try {
                var SMmod = requireFn("StoreModel");
                var SM = SMmod && (SMmod.StoreModel || SMmod.default || SMmod);
                if (SM && SM.openGoldShop) SM.openGoldShop();
              } catch (e) {}
              return false;
            }
            return true;
          } catch (e) {
            return true;
          }
        };
        found = true;
      }

      var C = cc.js.getClassByName("ChooseItemYuanbaoUI") || cc.js.getClassByName("delegateChooseItem");
      if (C && C.prototype && typeof C.prototype.start === "function" && !C.prototype.__bzButlerCost) {
        C.prototype.__bzButlerCost = true;
        var cStart = C.prototype.start;
        C.prototype.start = function () {
          var ret = cStart.apply(this, arguments);
          try {
            setGoldSprite(this.goldSp);
            sweepGoldIcons(this);
          } catch (e) {}
          return ret;
        };
        found = true;
      }

      var B = cc.js.getClassByName("delegateButlerUI");
      if (B && B.prototype && typeof B.prototype.start === "function" && !B.prototype.__bzButlerCost) {
        B.prototype.__bzButlerCost = true;
        var bStart = B.prototype.start;
        B.prototype.start = function () {
          var ret = bStart.apply(this, arguments);
          try {
            setLabel(this.price, Number(RB && RB.gold) || 0);
            var priceNode = this.getPathByNode && this.getPathByNode("Bg/yuanbaoNode");
            setGoldSprite(priceNode);
            sweepGoldIcons(this);
          } catch (e) {}
          return ret;
        };
        found = true;
      }

      var BN = cc.js.getClassByName("butlerNode");
      if (BN && BN.prototype && typeof BN.prototype.start === "function" && !BN.prototype.__bzButlerCost) {
        BN.prototype.__bzButlerCost = true;
        var bnStart = BN.prototype.start;
        BN.prototype.start = function () {
          var ret = bnStart.apply(this, arguments);
          try {
            var costNode = this.getPathByNode && this.getPathByNode("costNode");
            setGoldSprite(costNode);
            sweepGoldIcons(this);
          } catch (e) {}
          return ret;
        };
        found = true;
      }
      if (D && C && B && BN) {
        BUTLER_CURRENCY_PATCHED = true;
        console.log("[harness] butler currency patch ready");
        return true;
      }
      return false;
    }

    // -----------------------------------------------------------------------
    // 除恶环任务（tasknew Type 6）随机恶人：
    // 客户端 ObjParseHelper.setRandNpcData 只调用 getComponent("NormalNpc")，
    // 但环任务 FightNpc 里很多目标 NPC 的 Type 会走 HumanNpc，结果
    // getComponent 返回 null，切图时抛异常，场景加载永远停在 100%。
    // 这里给随机恶人做兼容：NormalNpc / HumanNpc / Npc 任一组件都能更新数据。
    // -----------------------------------------------------------------------
    var EVIL_NPC_SPAWN_PATCHED = false;
    function patchEvilNpcSpawn() {
      if (EVIL_NPC_SPAWN_PATCHED) return true;
      if (typeof cc === "undefined") return false;
      var mod = requireFn("ObjParseHelper");
      var helper = mod && (mod.ObjParseHelper || mod.default || mod);
      if (!helper || typeof helper.setRandNpcData !== "function") return false;
      if (helper.setRandNpcData.__bzEvilNpcFix) {
        EVIL_NPC_SPAWN_PATCHED = true;
        return true;
      }
      var orig = helper.setRandNpcData;
      helper.setRandNpcData = function (t, e) {
        try {
          if (t && Number(t.name) === 0) {
            var RBmod = requireFn("RoleBaseInfo");
            var RB = RBmod && (RBmod.RoleBaseInfo || RBmod.default || RBmod);
            var visitor = RB && RB.visitorTaskData;
            if (visitor && e && visitor[e.id] && visitor[e.id].npcInfo) {
              var NFmod = requireFn("NpcFactory");
              var NF = NFmod && (NFmod.NpcFactory || NFmod.default || NFmod);
              var node = NF && NF.createSceneObj({
                id: visitor[e.id].npcId,
                mapID: e.id
              });
              if (!node) return null;
              var comp = node.getComponent("NormalNpc") ||
                node.getComponent("HumanNpc") ||
                node.getComponent("Npc");
              if (comp && typeof comp.updateNpcData === "function") {
                comp.updateNpcData(visitor[e.id].npcInfo);
              }
              e._randomNpc = node;
              return node;
            }
          }
        } catch (err) {
          try { console.log("[harness] evil npc spawn fallback", String(err)); } catch (e2) {}
        }
        return orig.apply(this, arguments);
      };
      helper.setRandNpcData.__bzEvilNpcFix = true;
      EVIL_NPC_SPAWN_PATCHED = true;
      console.log("[harness] evil npc spawn patch ready");
      return true;
    }

    // -----------------------------------------------------------------------
    // 主界面右下角“管家位置”按钮。HomeMainUI.refreshDelegateBtn 在 Promise
    // 回调里才比较 dispatchTime/dispatchEndTime，patchButlerClock 的临时替换
    // 覆盖不到异步回调，导致重进游戏后 dispatchEndTime 是毫秒、当前时间是
    // 秒级混合值，i >= dispatchTime 永远为 false，按钮被隐藏。
    // 这里在每次刷新后再用 Date.now() 校正一次按钮显隐。
    // -----------------------------------------------------------------------
    var DELEGATE_BTN_FIXED = false;
    function patchDelegateButton() {
      if (DELEGATE_BTN_FIXED) return true;
      if (typeof cc === "undefined" || !cc.js || typeof cc.js.getClassByName !== "function") return false;
      var H = cc.js.getClassByName("HomeMainUI");
      if (!H || !H.prototype || typeof H.prototype.refreshDelegateBtn !== "function") return false;
      if (H.prototype.refreshDelegateBtn.__bzDispatchBtn) {
        DELEGATE_BTN_FIXED = true;
        return true;
      }
      var orig = H.prototype.refreshDelegateBtn;
      H.prototype.refreshDelegateBtn = function () {
        var ret = orig.apply(this, arguments);
        var self = this;
        var apply = function () {
          try {
            var DMmod = requireFn("DelegateModel");
            var DM = DMmod && (DMmod.DelegateModel || DMmod.default || DMmod);
            var GMmod = requireFn("GSceneMgr");
            var GM = GMmod && (GMmod.GSceneMgr || GMmod.default || GMmod);
            var end = Number(DM && DM.dispatchEndTime) || 0;
            var start = Number(DM && DM.dispatchTime) || 0;
            var mode = GM && typeof GM.mode !== "undefined" ? Number(GM.mode) : 0;
            var show = !!(end && Date.now() >= start) && mode === 0;
            if (self && self.dispatchBtn) self.dispatchBtn.active = show;
          } catch (e) {}
        };
        setTimeout(apply, 200);
        setTimeout(apply, 1200);
        setTimeout(apply, 3000);
        return ret;
      };
      H.prototype.refreshDelegateBtn.__bzDispatchBtn = true;
      DELEGATE_BTN_FIXED = true;
      console.log("[harness] delegate button patch ready");
      return true;
    }

    // -----------------------------------------------------------------------
    // 公告刷新到“四大恶人”时，如果玩家不在平安镇中心（地图 1008），
    // 原版会强制把玩家传送回中心；离线客户端只设置事件，不会切图。
    // -----------------------------------------------------------------------
    var NOTICE_EVIL_TELEPORT_PATCHED = false;
    function patchNoticeEvilTeleport() {
      if (NOTICE_EVIL_TELEPORT_PATCHED) return true;
      var mod = requireFn("RumorModel");
      var RM = mod && (mod.RumorModel || mod.default || mod);
      if (!RM || !RM.prototype || typeof RM.prototype.onPrivateEvents !== "function") return false;
      if (RM.prototype.__bzEvilTeleport) { NOTICE_EVIL_TELEPORT_PATCHED = true; return true; }
      RM.prototype.__bzEvilTeleport = true;
      var orig = RM.prototype.onPrivateEvents;
      RM.prototype.onPrivateEvents = function (t) {
        // 兼容旧调用：没有参数时不要进入原函数（原函数会读 t.eventID）。
        if (!t) return undefined;
        var ret = orig.apply(this, arguments);
        try {
          if (t && Number(t.eRet) === 1 && Number(t.eventType) === 5) {
            var gm = requireFn("GSceneMgr");
            var G = gm && (gm.GSceneMgr || gm.default || gm);
            var sceneID = G && (Number(G.curSceneID) ||
              (typeof G.getCurSceneID === "function" ? Number(G.getCurSceneID()) : 0));
            if (G && sceneID > 0 && sceneID !== 1008) {
              try { G.go2Scene(1008); } catch (e) {}
            }
          }
        } catch (e) {}
        return ret;
      };
      NOTICE_EVIL_TELEPORT_PATCHED = true;
      console.log("[harness] notice evil teleport patch ready");
      return true;
    }

    // -----------------------------------------------------------------------
    // 4.x buff 特效兜底：2.4.7 客户端的 StatusEffectFactory 只实现到 304 中的
    // 一部分，遇到 104/115/131/162 这类 4.x 新 Effect 会返回 undefined。
    // 技能施放时对 undefined 调用 startEffect/apply 就会整段卡住。
    // 未实现的 Effect 用 SEBase 空效果代替，至少保证技能能完整放完。
    // -----------------------------------------------------------------------
    var STATUS_EFFECT_FALLBACK_PATCHED = false;
    function patchUnknownStatusEffects() {
      if (STATUS_EFFECT_FALLBACK_PATCHED) return true;
      var mod = null;
      try { mod = requireFn("StatusEffectFactory"); } catch (e) {}
      var SF = mod && (mod.createStatusEffect ? mod : (mod.default || mod));
      var base = null;
      try { base = requireFn("SEBase"); } catch (e) {}
      var BaseClass = base && (base.SEBase || base.default || base);
      if (!SF || typeof SF.createStatusEffect !== "function" || typeof BaseClass !== "function") return false;
      if (SF.__bzUnknownEffectPatch) { STATUS_EFFECT_FALLBACK_PATCHED = true; return true; }
      SF.__bzUnknownEffectPatch = true;
      var orig = SF.createStatusEffect;
      SF.createStatusEffect = function () {
        var out = orig.apply(this, arguments);
        if (!out) {
          try {
            out = new BaseClass();
            var buff = arguments[0];
            try {
              var CF = requireFn("CFMgr");
              var row = CF && CF.getItem && CF.getItem(buff, "buff");
              if (row && out) {
                out.Effect = Number(row.Effect) || 0;
                out._dn = row.DataN;
                out._dm = row.DataM;
              }
            } catch (e2) {}
          } catch (e3) {
            return null;
          }
        }
        return out;
      };
      STATUS_EFFECT_FALLBACK_PATCHED = true;
      console.log("[harness] unknown status-effect fallback ready");
      return true;
    }

    // -----------------------------------------------------------------------
    // 打坐内力带进战斗：官方 createPlayerBattleEntity 用
    // Math.min(t.mpTrained, 最高内功等级 * const33) 计算 mpTrainedBonus。
    // 还没学进阶内功时这个上限是 0，所以面板里打坐加的内力一进战斗就消失。
    // 这里在本地玩家实体创建后，把 mpTrainedBonus 直接对齐 RoleBaseInfo
    // 的真实打坐值（只对本地角色生效，联机对手不受影响）。
    // -----------------------------------------------------------------------
    var BATTLE_MP_TRAINED_PATCHED = false;
    function patchBattleMpTrained() {
      if (BATTLE_MP_TRAINED_PATCHED) return true;
      var mod = requireFn("MadUtils");
      var utils = mod && (mod.MadUtilsTS || mod.MadUtils || mod.default || mod);
      var Rmod = requireFn("RoleBaseInfo");
      var R = Rmod && Rmod.RoleBaseInfo;
      if (!utils || typeof utils.createPlayerBattleEntity !== "function" || !R) return false;
      if (utils.__bzMpTrainedPatch) { BATTLE_MP_TRAINED_PATCHED = true; return true; }
      utils.__bzMpTrainedPatch = true;
      var orig = utils.createPlayerBattleEntity;
      utils.createPlayerBattleEntity = function (t) {
        var entity = orig.apply(this, arguments);
        try {
          var roleID = Number(t && (t.roleID || t.battleID)) || 0;
          var myID = Number(R.roleID) || 0;
          var isLocal = !roleID || !myID || roleID === myID;
          var trained = Number(t && t.mpTrained) || 0;
          if (isLocal && trained <= 0) trained = Number(R.mpTrained) || 0;
          if (isLocal && trained > 0 && entity && entity.mpTrainedBonus) {
            entity.mpTrainedBonus.baseValue = trained;
          }
        } catch (e) {}
        return entity;
      };
      BATTLE_MP_TRAINED_PATCHED = true;
      console.log("[harness] meditation MP carried into battle");
      return true;
    }

    // -----------------------------------------------------------------------
    // 打坐同步补丁：
    // 1) 官方 DazuoUI 用 0.001*(TimeMgr.getSTimestamp()-beginTime) 算流逝秒数。
    //    getSTimestamp() 返回的是“服务器秒 + 本地毫秒增量”的混合值，而服务器
    //    BeginMeditation 返回的 beginTime 是纯秒，两者相减会放大近 1000 倍，
    //    打坐条几秒内就冲到很高的内力，退出时服务器只按真实时间结算，数值又
    //    被打回原形——这就是“面板和打坐界面内力上限不一样”的根因。
    // 2) 每帧按真实服务器秒重算 delta，条走一格 = 服务器结算一格；
    //    同时把进度同步到 RoleBaseInfo.mpTrained / entity，面板即时更新。
    // 3) END_DAZUO 请求带上本地打坐进度，服务器按同一数值结算，退出后不回退。
    // -----------------------------------------------------------------------
    var DAZUO_LIVE_PATCHED = false;
    function patchDazuoLiveMp() {
      if (DAZUO_LIVE_PATCHED) return true;
      if (typeof cc === "undefined" || !cc.js) return false;
      var C = cc.js && cc.js.getClassByName && cc.js.getClassByName("DazuoUI");
      var Rmod = requireFn("RoleBaseInfo");
      var Umod = requireFn("UserModel");
      var R = Rmod && Rmod.RoleBaseInfo;
      var U = Umod && Umod.UserModel;
      var TMmod = requireFn("TrainingMpModel");
      var TM = TMmod && TMmod.TrainingMpModel;
      if (!C || !C.prototype || typeof C.prototype.update !== "function" || !R || !U) return false;

      function serverNowSeconds() {
        try {
          var T = requireFn("TimeMgr");
          var tm = T && T.TimeMgr;
          if (tm && Number(tm.sserverT) > 0 && Number(tm.startTime) > 0) {
            return Number(tm.sserverT) + (Date.now() - Number(tm.startTime)) * 0.001;
          }
        } catch (e) {}
        return Date.now() * 0.001;
      }

      function applyTrained(v) {
        v = Math.max(0, Math.floor(Number(v) || 0));
        if (v <= 0) return;
        R.mpTrained = v;
        if (U.entity && U.entity.mpTrainedBonus) {
          U.entity.mpTrainedBonus.baseValue = v;
        }
      }

      var origStart = C.prototype.startTraining;
      if (typeof origStart === "function") {
        C.prototype.startTraining = function () {
          var ret = origStart.apply(this, arguments);
          try {
            var now = serverNowSeconds();
            var tmMod = requireFn("TrainingMpModel");
            var tmModel = tmMod && tmMod.TrainingMpModel;
            var begin = Number(tmModel && tmModel.startTimestamp) || 0;
            this.__bzDazuoLastReal = begin > 0 ? begin : now;
            // 打坐界面显示的“内力上限”直接用角色面板同一个 entity.mp.limit，
            // 不再减去装备加成，保证两处数字完全一致。
            if (U.entity && U.entity.mp) this.curMpLmt = U.entity.mp.limit;
          } catch (e) {}
          return ret;
        };
      }

      var origUpdate = C.prototype.update;
      C.prototype.update = function () {
        try {
          if (this._isTrainingMp) {
            var now = serverNowSeconds();
            var last = Number(this.__bzDazuoLastReal);
            if (!isFinite(last) || last <= 0) last = now;
            var delta = now - last;
            if (!isFinite(delta) || delta < 0 || delta > 8 * 3600) delta = 0;
            this.__bzDazuoLastReal = now;
            // 让原 update 里的 0.001*(getSTimestamp()-_time) 正好等于 delta 秒。
            var T = requireFn("TimeMgr");
            var tm = T && T.TimeMgr;
            var S = tm && typeof tm.getSTimestamp === "function" ? tm.getSTimestamp() : Date.now();
            this._time = S - delta * 1000;
          }
        } catch (e) {}
        var ret = origUpdate.apply(this, arguments);
        try {
          var v = Math.max(0, Math.floor(Number(this.curMpBonus) || 0));
          if (v > 0) {
            applyTrained(v);
            window.__bzyxtDazuoBonus = v;
          }
        } catch (e) {}
        return ret;
      };

      // END_DAZUO 附带本地打坐进度；BeginMeditation 的 maxMp 与面板上限保持一致。
      try {
        var NMmod = requireFn("NetMgr");
        var N = NMmod && NMmod.NetMgr;
        if (N && N.http && typeof N.http.sendRequest === "function") {
          var origSend = N.http.sendRequest;
          N.http.sendRequest = function (action, data) {
            try {
              var a = String(action);
              if (a === "User.BeginMeditation" && data && typeof data === "object"
                && U.entity && U.entity.mp) {
                data.maxMp = U.entity.mp.limit;
              }
              if (a === "User.EndMeditation" && data && typeof data === "object"
                && window.__bzyxtDazuoBonus != null) {
                data.mpTrained = Math.max(0, Math.floor(Number(window.__bzyxtDazuoBonus) || 0));
                window.__bzyxtDazuoBonus = null;
              }
            } catch (e) {}
            return origSend.apply(this, arguments);
          };
        }
      } catch (e) {}

      // 结算后用服务器返回值刷新角色实体，保证面板与打坐界面一致。
      try {
        var MCmod = requireFn("MessageCenter");
        var MC = MCmod && MCmod.MessageCenter;
        if (MC && typeof MC.on === "function") {
          MC.on("endNgTraining", function () {
            try {
              var v = Math.max(0, Math.floor(Number(R.mpTrained) || 0));
              var Smod = requireFn("SkillUtils");
              var SU = Smod && Smod.SkillUtils;
              if (SU && typeof SU.getMaxNGBonus === "function") {
                var max = Number(SU.getMaxNGBonus()) || v;
                if (v > max) v = max;
              }
              R.mpTrained = v;
              if (U.entity && U.entity.mpTrainedBonus) {
                U.entity.mpTrainedBonus.baseValue = v;
              }
              MC.dispatch("changRoleInfo", null);
            } catch (e) {}
          });
        }
      } catch (e) {}

      DAZUO_LIVE_PATCHED = true;
      console.log("[harness] dazuo live mp patch ready");
      return true;
    }

    // 月卡：商店界面直接按系统时间（Date.now）计算，避免 TimeMgr 的
    // 服务器时间/剧情调时偏移导致倒计时疯狂跳动。
    var MONTH_CARD_REAL_PATCHED = false;
    function patchMonthCardRealTime() {
      if (MONTH_CARD_REAL_PATCHED) return true;
      var mod = null;
      try { mod = requireFn("ChargeShopUI"); } catch (e) {}
      var C = mod && (mod.ChargeShopUI || mod.default || mod);
      if (!C || !C.prototype || typeof C.prototype.update !== "function") return false;
      if (!C.prototype.__bzMonthRealTime) {
        C.prototype.__bzMonthRealTime = true;
        var orig = C.prototype.update;
        C.prototype.update = function () {
          var TM = null;
          try {
            var tm = requireFn("TimeMgr");
            TM = tm && tm.TimeMgr;
          } catch (e) {}
          if (!TM || typeof TM.getSTimestamp !== "function") {
            return orig.apply(this, arguments);
          }
          var old = TM.getSTimestamp;
          TM.getSTimestamp = function () { return Date.now(); };
          try { return orig.apply(this, arguments); }
          finally { TM.getSTimestamp = old; }
        };
      }
      MONTH_CARD_REAL_PATCHED = true;
      console.log("[harness] month card real-time patch ready");
      return true;
    }

    // 闭关/双修：取消加速、取消双修、退出时选择“否”等操作都不能让倒计时
    // 变成 NaN。这里统一收敛服务端回包的时间字段，并给 BreakUI 的本地计时兜底。
    var BREAK_TIME_GUARD_PATCHED = false;
    function patchBreakTimeGuard() {
      if (BREAK_TIME_GUARD_PATCHED) return true;
      var HM = null, BU = null;
      try { HM = requireFn("HangUpModel"); } catch (e) {}
      var model = HM && (HM.HangUpModel || HM.default || HM);
      try { BU = requireFn("BreakUI"); } catch (e) {}
      var BreakUI = BU && (BU.BreakUI || BU.default || BU);
      if (!model || !BreakUI || !BreakUI.prototype) return false;

      function finite(v, fb) {
        var n = Number(v);
        return isFinite(n) ? n : (fb || 0);
      }
      function sanitize(o) {
        if (!o || typeof o !== "object") return o;
        var lastTime = Math.max(0, finite(model && model.__bzLastGoodTime, 0));
        if (o.hasOwnProperty("needTime")) {
          var nt = Number(o.needTime);
          o.needTime = isFinite(nt) ? Math.max(0, nt) : lastTime;
        } else if (Number(o.eRet) !== 0) {
          o.needTime = lastTime;
        }
        if (o.hasOwnProperty("serverTime")) o.serverTime = finite(o.serverTime, Math.floor(Date.now() / 1000));
        if (o.hasOwnProperty("beginTime")) o.beginTime = finite(o.beginTime, o.serverTime || Math.floor(Date.now() / 1000));
        if (o.hasOwnProperty("usedTime")) o.usedTime = Math.max(0, finite(o.usedTime, 0));
        if (o.hasOwnProperty("gTime")) o.gTime = finite(o.gTime, 0);
        if (o.hasOwnProperty("hg")) o.hg = finite(o.hg, 0);
        if (o.hasOwnProperty("hgtimes")) o.hgtimes = finite(o.hgtimes, 0);
        return o;
      }
      function wrapPair(name) {
        if (typeof model[name] !== "function" || model["__bz_" + name]) return;
        model["__bz_" + name] = true;
        var orig = model[name];
        model[name] = function (t, e) {
          sanitize(e);
          sanitize(t);
          var ret = orig.apply(this, arguments);
          try {
            var tr = Number(this.timeRemaining);
            if (isFinite(tr) && tr > 0) this.__bzLastGoodTime = tr;
            else if (!isFinite(tr)) this.timeRemaining = finite(this.__bzLastGoodTime, 0);
            var tt = Number(this.totalTime);
            if (isFinite(tt) && tt > 0) this.__bzLastGoodTotal = tt;
            else if (!isFinite(tt)) this.totalTime = finite(this.__bzLastGoodTotal, this.timeRemaining || 0);
          } catch (e2) {}
          return ret;
        };
      }
      ["onBreakReqReturn", "onCheckBreak", "onReqDouble", "onDoubleTraining", "onEndDoubleTraining"].forEach(wrapPair);
      if (typeof model.onCheckIdle === "function" && !model.__bz_onCheckIdle) {
        model.__bz_onCheckIdle = true;
        var origIdle = model.onCheckIdle;
        model.onCheckIdle = function (t, e) {
          sanitize(t);
          var ret = origIdle.apply(this, arguments);
          try {
            var tr = Number(this.timeRemaining);
            if (isFinite(tr) && tr > 0) this.__bzLastGoodTime = tr;
            else if (!isFinite(tr)) this.timeRemaining = finite(this.__bzLastGoodTime, 0);
            var tt = Number(this.totalTime);
            if (isFinite(tt) && tt > 0) this.__bzLastGoodTotal = tt;
            else if (!isFinite(tt)) this.totalTime = finite(this.__bzLastGoodTotal, this.timeRemaining || 0);
          } catch (e2) {}
          return ret;
        };
      }
      if (typeof BreakUI.prototype.refresh === "function" && !BreakUI.prototype.__bzBreakGuard) {
        BreakUI.prototype.__bzBreakGuard = true;
        var origRefresh = BreakUI.prototype.refresh;
        BreakUI.prototype.refresh = function () {
          try {
            model.timeRemaining = Math.max(0, finite(model.timeRemaining, 0));
            model.totalTime = Math.max(0, finite(model.totalTime, model.timeRemaining || 0));
          } catch (e) {}
          var ret = origRefresh.apply(this, arguments);
          try {
            this.timeLeft = Math.max(0, finite(this.timeLeft, 0));
            this.timestamp = finite(this.timestamp, Date.now());
          } catch (e) {}
          return ret;
        };
        if (typeof BreakUI.prototype.updateClock === "function") {
          var origClock = BreakUI.prototype.updateClock;
          BreakUI.prototype.updateClock = function () {
            try {
              this.timeLeft = Math.max(0, finite(this.timeLeft, 0));
              model.totalTime = Math.max(0, finite(model.totalTime, this.timeLeft || 0));
            } catch (e) {}
            return origClock.apply(this, arguments);
          };
        }
        if (typeof BreakUI.prototype.update === "function") {
          var origUpdate = BreakUI.prototype.update;
          BreakUI.prototype.update = function () {
            try {
              this.timeLeft = Math.max(0, finite(this.timeLeft, 0));
              this.timestamp = finite(this.timestamp, Date.now());
            } catch (e) {}
            return origUpdate.apply(this, arguments);
          };
        }
      }
      BREAK_TIME_GUARD_PATCHED = true;
      console.log("[harness] break time guard patch ready");
      return true;
    }

    // -----------------------------------------------------------------------
    // 战斗数值规则（移植自另一位作者的 combat-rules.js）：
    //   1. 八门/霸体减伤常量 73 = 常量 74 * 0.8；
    //   2. 普通强化（断情 1086）消耗情绪，其余武学消耗内力；
    //   3. LevelupNum 为 0 的招式使用原版伤害公式；
    //   4. 普通攻击在没有对应资源时不再偷偷用内力释放。
    // -----------------------------------------------------------------------
    var COMBAT_RULES_PATCHED = false;
    function patchCombatRules() {
      if (true) return true;
      if (COMBAT_RULES_PATCHED) return true;
      var CFM = null, MUM = null, BSM = null, DSM = null;
      try { CFM = requireFn("CFMgr"); } catch (e) {}
      try { MUM = requireFn("MadUtils"); } catch (e) {}
      try { BSM = requireFn("BattleSystem"); } catch (e) {}
      try { DSM = requireFn("DataSkill"); } catch (e) {}
      var cf = CFM && (CFM.CFMgr || CFM.default || CFM);
      var utils = MUM && (MUM.MadUtilsTS || MUM.MadUtils || MUM.default || MUM);
      var BattleSystem = BSM && (BSM.BattleSystem || BSM.default || BSM);
      var DataSkill = DSM && (DSM.DataSkill || DSM.default || DSM);
      if (!cf || !utils || !BattleSystem || !DataSkill ||
          typeof cf.getConstByID !== "function" ||
          !utils.createPlayerBattleEntity) {
        return false;
      }
      if (cf.__bzCombatRules73) return true;
      cf.__bzCombatRules73 = true;
      var origById = cf.getConstByID;
      try {
        var c74 = Number(origById.call(cf, 74));
        if (isFinite(c74) && c74 > 0) {
          cf.getConstByID = function (id) {
            return Number(id) === 73 ? c74 * 0.8 : origById.apply(this, arguments);
          };
        }
      } catch (e) {}
      try {
        if (typeof cf.getConst === "function") {
          var origConst = cf.getConst;
          cf.getConst = function (id) {
            return Number(id) === 73 ? Number(origConst.call(this, 74) || 0) * 0.8
              : origConst.apply(this, arguments);
          };
        }
      } catch (e) {}

      try {
        utils.isNormalEnhancementAvailable = function (actor, id) {
          if (!actor) return false;
          if (Number(id) === 1086) {
            var skill = cf.getItem(id, "skill");
            var cost = Number(skill && skill.Cost) || 0;
            return !!(actor.emotion && Number(actor.emotion.remaining) >= cost);
          }
          return typeof actor.isMpAvailable === "function"
            ? !!actor.isMpAvailable(Number(id))
            : true;
        };
      } catch (e) {}

      try {
        var origCast = BattleSystem.prototype.castSkill;
        if (typeof origCast === "function" && !BattleSystem.prototype.__bzCastSkill) {
          BattleSystem.prototype.__bzCastSkill = true;
          BattleSystem.prototype.castSkill = function (id, skillID, itemID, useMp) {
            try {
              var actor = typeof this.getPlayer === "function" ? this.getPlayer(String(id)) : null;
              var skill = actor && typeof actor.getSkill === "function" ? actor.getSkill(Number(skillID)) : null;
              if (!itemID && useMp && skill && typeof skill.get === "function" &&
                  Number(skill.get("Type1")) < 3 &&
                  !utils.isNormalEnhancementAvailable(actor, skillID)) {
                useMp = 0;
              }
            } catch (e) {}
            return origCast.apply(this, arguments);
          };
        }
      } catch (e) {}

      try {
        var origDmg = DataSkill.prototype.dmgAlgorithm;
        if (typeof origDmg === "function" && !DataSkill.prototype.__bzDmgAlgorithm) {
          DataSkill.prototype.__bzDmgAlgorithm = true;
          DataSkill.prototype.dmgAlgorithm = function (target, feat) {
            if (!feat || typeof feat.get !== "function") return origDmg.apply(this, arguments);
            if (Number(feat.get("LevelupNum")) !== 0) {
              return origDmg.apply(this, arguments);
            }
            var get = feat.get;
            feat.get = function (key) {
              return key === "LevelupNum" ? Infinity : get.call(this, key);
            };
            try {
              return origDmg.apply(this, arguments);
            } finally {
              feat.get = get;
            }
          };
        }
      } catch (e) {}

      COMBAT_RULES_PATCHED = true;
      window.__bzCombatRules = true;
      console.log("[harness] combat rules patch ready");
      return true;
    }

    // -----------------------------------------------------------------------
    // 根骨丹 / 寒玉髓计时补丁。
    // 客户端 TimeBasedBuff.update 用 Date.now()（毫秒）减 startTimestamp，
    // 但服务器 BeginTraining 返回的 beginTime 是秒；直接塞进去会被判定为
    // 已经过期，寒玉髓在开始练功的一瞬间就被移除。这里统一换算成毫秒。
    // setBufferTotalTime 原本把 startTimestamp 设为 0（永不更新），改成当前
    // 时间，剩余时长才会按真实秒数倒计时。
    // -----------------------------------------------------------------------
    var BUFF_TIMER_PATCHED = false;
    function patchBuffTimers() {
      if (BUFF_TIMER_PATCHED) return true;
      var M = requireFn("NonBattleBuffModel");
      var NB = M && (M.NonBattleBuffModel || M.default);
      if (!NB || typeof NB.setBufferCostStartTime !== "function" ||
          typeof NB.setBufferTotalTime !== "function") return false;
      var origCost = NB.setBufferCostStartTime;
      NB.setBufferCostStartTime = function (t, e) {
        // beginTime 可能是“秒”，也可能是“毫秒”；小于 1e11 视为秒。
        var n = Number(e);
        var startMs = n > 0 ? (n < 1e11 ? n * 1000 : n) : Date.now();
        return origCost.call(this, t, startMs);
      };
      var origTotal = NB.setBufferTotalTime;
      NB.setBufferTotalTime = function (t) {
        var ret = origTotal.apply(this, arguments);
        try {
          var b = this.tbbByID && this.tbbByID[1043];
          if (Number(t) > 0 && b && !(Number(b.startTimestamp) > 0)) {
            b.startTimestamp = Date.now();
          }
        } catch (e) {}
        return ret;
      };
      BUFF_TIMER_PATCHED = true;
      console.log("[harness] buff timer unit patch ready");
      return true;
    }

    // -----------------------------------------------------------------------
    // 黑风寨反派分支：100620（毒坛主）完成后官方没有后续任务，任务栏会变空。
    // 这里注入一个衔接任务 100621“回平安镇找镇长”，由服务器在检测到
    // 100620 已完成时自动接取。客户端需要把 tasknew/dialog/lang 行补进
    // CFMgr，否则原生任务 UI 找不到这条任务。
    // -----------------------------------------------------------------------
    // -----------------------------------------------------------------------
    // 战斗动画兜底：严肃画风下个别技能（如三花聚顶）的特效 Promise 可能
    // 永远不 resolve，导致整场战斗卡死；火柴人画风不走同一套骨骼动画所以
    // 没事。这里给每个技能动作加 5 秒看门狗，超时就 dispose 并继续战斗。
    // -----------------------------------------------------------------------
    var BZ_FALLBACK_SKILLS = {
      "1189": 1, "1190": 1, "1191": 1, "1192": 1, "1193": 1,
      "1194": 1, "1195": 1, "1196": 1, "1260": 1, "1261": 1,
      "1054": 1, "1507": 1, "2005": 1, "2095": 1
    };
    var BATTLE_WATCHDOG_PATCHED = false;
    // 统一的动作播放看门狗。注意：原版 play() 有可能在返回 Promise 之前就
    // 同步抛异常（缺少 act/feat 配置、动作资源加载失败等）。旧实现把
    // orig.apply 放在 Promise 执行器里，异常会让外层 Promise reject，
    // 调用方只写了 .then 没写 .catch，整场战斗就永远停住。这里必须同时
    // 捕获同步异常和异步 reject，并且无论哪种情况都 resolve。
    function bzSafePlay(proto, label, timeoutMs) {
      if (!proto || typeof proto.play !== "function" || proto.__bzSafePlay) return;
      proto.__bzSafePlay = true;
      proto.__bzWatchdog = true;
      var orig = proto.play;
      proto.play = function () {
        var self = this;
        var args = arguments;
        var timeout = timeoutMs || 6000;
        var sid = Number(self && self._skillID) || 0;
        var fallback = !!BZ_FALLBACK_SKILLS[String(sid)];
        if (fallback) timeout = 4500;
        var startTime = Date.now();
        return new Promise(function (resolve) {
          var done = false;
          var timer = setTimeout(function () {
            if (done) return;
            done = true;
            try { self.dispose && self.dispose(); } catch (e) {}
            console.warn("[harness] " + label + " timeout, skipped");
            resolve();
          }, timeout);
          var finish = function (err) {
            if (done) return;
            done = true;
            clearTimeout(timer);
            if (err) {
              try { self.dispose && self.dispose(); } catch (e) {}
              console.warn("[harness] " + label + " failed, continued:", err && err.message ? err.message : err);
            }
            resolve();
          };
          try {
            var p = orig.apply(self, args);
            if (p && typeof p.then === "function") p.then(function () { finish(); }, finish);
            else finish();
          } catch (err) {
            finish(err);
          }
        });
      };
    }
    var TRICK_NAMES_PATCHED = false;
    function patchTrickNames() {
      var CF = requireFn("CFMgr");
      var lang = getLang();
      if (!CF || !CF.dic || !CF.dic.skill_Trick || !lang || !lang.dic) return false;
      var tricks = CF.dic.skill_Trick;
      var allSkills = CF.dic.skill || {};
      for (var tid in tricks) {
        var tr = tricks[tid];
        if (!tr) continue;
        if (!tr.nameID) {
          tr.nameID = "bz_trick_" + tid;
        }
        if (!lang.dic[tr.nameID] || lang.dic[tr.nameID] === "武学口诀") {
          var tsid = Number(tr.Trick_skill_id) || 0;
          if (!tsid && Array.isArray(tr.Trick_use_skill) && tr.Trick_use_skill.length) {
            tsid = Number(tr.Trick_use_skill[0]) || 0;
          }
          var tsk = tsid ? allSkills[String(tsid)] : null;
          var tsname = tsk ? String(lang.dic[tsk.Name] || "") : "";
          lang.dic[tr.nameID] = (tsname && tsname !== "武学") ? (tsname + "-口诀") : "武学口诀";
        }
      }
      var skills = allSkills;
      for (var sid in skills) {
        var sk = skills[sid];
        if (!sk) continue;
        if (!sk.Name) {
          sk.Name = "bz_skill_" + sid;
          if (!lang.dic[sk.Name]) lang.dic[sk.Name] = "武学";
        } else if (!lang.dic[sk.Name]) {
          lang.dic[sk.Name] = "武学";
        }
      }
      TRICK_NAMES_PATCHED = true;
      console.log("[harness] trick/skill names fallback ready");
      return true;
    }
    // 热更 skill_Trick/lang 可能在登录后才合并，常驻再跑几次确保新行也有名字。
    setInterval(patchTrickNames, 3000);

    var BATTLE_ACTION_FALLBACK_PATCHED = false;
    function patchBattleActionFallbacks() {
      if (BATTLE_ACTION_FALLBACK_PATCHED) return true;
      var CF = requireFn("CFMgr");
      if (!CF || !CF.dic || !CF.dic.ActconfigNew) return false;
      var rows = CF.dic.ActconfigNew;
      var base = rows["1000"] && rows["1000"].BaseID && rows["1000"].BaseID[0]
        ? rows["1000"].BaseID[0] : "QuanTaiji_atk";
      var hold = rows["1000"] && rows["1000"].HoldID && rows["1000"].HoldID[0]
        ? rows["1000"].HoldID[0] : "QuanTaiji_hold";
      // 所有 Effect 24 的战斗物品（炸弹/毒药/暗器等）都套同一套动作兜底，
      // 不再依赖手写 ID 列表。
      try {
        var items = CF.dic.item || {};
        var langTable = getLang();
        var langDic = langTable && langTable.dic;
        for (var iid in items) {
          var it = items[iid];
          if (it && Number(it.Effect) === 24 && Number(it.Data1) > 0) {
            BZ_FALLBACK_SKILLS[String(it.Data1)] = 1;
          }
        }
      } catch (e) {}
      // 战斗物品的 feat 行（Data2：10826/11525/11526/11527/11879）在
      // 2.4.7 feat 表里缺失。NormalAtkAction 会读 feat.NoHurt，缺失会抛
      // 异常并让角色消失/卡住。克隆一条普通拳法 feat 补齐。
      try {
        var feats = CF.dic.feat || (CF.dic.feat = {});
        var baseFeat = feats["101"];
        var ensureFeat = function (fid) {
          var n = Number(fid) || 0;
          if (!n || feats[String(n)] || !baseFeat) return;
          var clone = JSON.parse(JSON.stringify(baseFeat));
          clone.ID = n;
          clone.Name = 0;
          clone.NoHurt = 0;
          clone.Move = 0;
          clone.ActId = "";
          clone.AtkAct = "";
          clone.AtkEffect = "";
          clone.MAtkM = [""];
          clone.MHitM = [""];
          clone.AttackDescription = [];
          clone.MissDescription = [];
          feats[String(n)] = clone;
        };
        var allItems = CF.dic.item || {};
        for (var fi in allItems) {
          var fr = allItems[fi];
          if (fr && Number(fr.Effect) === 24 && Number(fr.Data2) > 0) ensureFeat(fr.Data2);
        }
        ["10826", "11525", "11526", "11527", "11879"].forEach(ensureFeat);
      } catch (e) {}
      // 1189/1190/1191/1192/1193/1394 毒药 → 1189_atk
      // 1194/1195/1196 霹雳雷珠/玉兔炸弹 → 1194_atk
      // 1260/1261 → 1260_atk
      // 1054/2005 → 1054_atk，2095 → 1054_atk.1，1507 → QinggBase
      var exactBase = {
        "1189": "1189_atk", "1190": "1189_atk", "1191": "1189_atk",
        "1192": "1189_atk", "1193": "1189_atk", "1394": "1189_atk",
        "1194": "1194_atk", "1195": "1194_atk", "1196": "1194_atk",
        "1260": "1260_atk", "1261": "1260_atk",
        "1054": "1054_atk", "2005": "1054_atk",
        "2095": "1054_atk", "1507": "QinggBase"
      };
      for (var id in BZ_FALLBACK_SKILLS) {
        var baseId = exactBase[id];
        if (!baseId) continue;
        var row = rows[id];
        if (!row) {
          row = rows[id] = { ID: Number(id) };
        }
        row.Move = 0;
        row.BaseID = [baseId];
        row.HoldID = ["0"];
        row.HitM = [""];
        row.HitEffect = "";
        row.HitEffectPoint = "";
      }
      BATTLE_ACTION_FALLBACK_PATCHED = true;
      console.log("[harness] battle action fallback patch ready");
      return true;
    }

    function patchBattleAnimationWatchdog() {
      if (BATTLE_WATCHDOG_PATCHED) return true;
      var M = requireFn("SkillActionBase");
      var C = M && M.SkillActionBase;
      if (!C || !C.prototype || typeof C.prototype.play !== "function") return false;
      // 普通战斗（含 NPC 三花聚顶）走 SkillActionBase。
      bzSafePlay(C.prototype, "SkillActionBase.play");
      // 部分战斗动作直接继承 ActionPlayerBase / ActionBase，也给它们兜底。
      try {
        var AP = requireFn("ActionPlayerBase");
        var APB = AP && (AP.ActionPlayerBase || AP.default);
        if (APB && APB.prototype) bzSafePlay(APB.prototype, "ActionPlayerBase.play");
      } catch (e) {}
      try {
        var AB = requireFn("ActionBase");
        var ABB = AB && (AB.ActionBase || AB.default);
        if (ABB && ABB.prototype) bzSafePlay(ABB.prototype, "ActionBase.play");
      } catch (e) {}
      // 战斗物品/技能可能创建不继承 SkillActionBase 的动作类；
      // 在 ActionFactory 出口统一包一层看门狗，覆盖炸弹/毒药等物品动作。
      try {
        var AFm = requireFn("ActionFactory");
        var AF = AFm && (AFm.ActionFactory || AFm.default);
        if (AF && typeof AF.createAction === "function" && !AF.__bzWatchdog) {
          AF.__bzWatchdog = true;
          var origCreate = AF.createAction;
          AF.createAction = function () {
            var action = null;
            try {
              action = origCreate.apply(this, arguments);
            } catch (err) {
              console.warn("[harness] ActionFactory.createAction failed:", err && err.message ? err.message : err);
              action = { play: function () { return Promise.resolve(); }, dispose: function () {} };
            }
            if (action && typeof action.play === "function") {
              bzSafePlay(action, "ActionFactory.action.play");
            }
            return action;
          };
        }
      } catch (e) {}
      // BattleSystem 内部也有可能在计算回合时同步抛异常。把它吞掉并让
      // usePotion 继续走到 turnStart/turnEnds，否则界面会永远停在玩家回合。
      try {
        var BSm = requireFn("BattleSystem");
        var BS = BSm && (BSm.BattleSystem || (BSm.prototype ? BSm : null));
        if (BS && BS.prototype && !BS.prototype.__bzBattleSafe) {
          BS.prototype.__bzBattleSafe = true;
          ["usePotion", "castSkill", "partnerCastSkill"].forEach(function (name) {
            var origFn = BS.prototype[name];
            if (typeof origFn !== "function") return;
            BS.prototype[name] = function () {
              // 战斗物品的技能不在玩家已学列表里，castSkill 会因
              // getSkillLv<=0 直接跳过，动作就永远不会创建。这里把物品
              // 技能临时设到 _attacker 身上再走原 castSkill。
              if (name === "castSkill") {
                try {
                  var csid = Number(arguments[1]) || 0;
                  if (csid && BZ_FALLBACK_SKILLS[String(csid)] && this._attacker &&
                      this._attacker.getSkillLv && this._attacker.getSkillLv(csid) <= 0) {
                    this._attacker.setSkill(csid, 1, 0, !0);
                  }
                } catch (e0) {}
              }
              try {
                return origFn.apply(this, arguments);
              } catch (err) {
                console.warn("[harness] BattleSystem." + name + " failed:", err && err.message ? err.message : err);
                if (name === "usePotion") {
                  try { this.turnStart && this.turnStart(); } catch (e2) {}
                  try { this.turnEnds && this.turnEnds(); } catch (e3) {}
                }
                return false;
              }
            };
          });
        }
      } catch (e) {}
      BATTLE_WATCHDOG_PATCHED = true;
      console.log("[harness] battle animation watchdog ready");
      return true;
    }

    // 主线对话链：2.4.7 的 TaskModel.nextTaskShow 只要下一环 Chain 相同，
    // 就直接 enterToNextTalk，不判断下一段对话是不是在另一个 NPC/点位。
    // 这里加一道判断：下一环的 ReceiveNpc/FinishNpc 必须还是当前完成 NPC，
    // 否则不自动开下一段，等玩家走到对应点位再触发。
    function patchChainTaskAutoTalk() {
      var mod = null;
      try {
        mod = (typeof window !== "undefined" && typeof window.__require === "function")
          ? window.__require("TaskSystemMgr")
          : requireFn("TaskSystemMgr");
      } catch (e) {}
      var TM = mod && (mod.default || mod.TaskSystemMgr || mod);
      if (!TM || typeof TM.nextTaskShow !== "function") return false;
      if (TM.__bzChainTalkPatched &&
          String(TM.nextTaskShow).indexOf("sameNpc") >= 0) return true;
      var orig = TM.nextTaskShow;
      TM.nextTaskShow = function (completed) {
        try {
          // 注意：地图点位任务的 FinishNpc 就是 0，不能用
          // `if (completed.FinishNpc)` 判断，否则 0 会被当成 falsy，
          // 整段守卫被跳过，后面的自动接话补丁又会在原地播下一段。
          if (completed) {
            var state = this.judgeTaskState(completed.FinishNpc);
            var next = state && state.taskObj;
            if (next) {
              // 只有“下一环还是同一个真实 NPC 接取/完成”时才自动接话。
              // ReceiveNpc=0 是地图点位/剧情触发任务，必须等玩家走到点位，
              // 不能因为上一环也在 FinishNpc=0 就被当成“同一个 NPC”。
              var nextReceive = Number(next.ReceiveNpc) || 0;
              var sameNpc = nextReceive > 0 &&
                (nextReceive === Number(completed.FinishNpc) ||
                 Number(next.FinishNpc) === Number(completed.FinishNpc));
              if (!sameNpc) return;
            }
          }
        } catch (e) {}
        return orig.apply(this, arguments);
      };
      TM.__bzChainTalkPatched = true;
      console.log("[harness] chain task auto-talk guarded");
      return true;
    }
    // TaskSystemMgr 可能在登录/热更后重新加载，主补丁循环又会提前结束；
    // 这里单独常驻重打，保证新的实例也会被包住。
    setInterval(function () {
      try { patchChainTaskAutoTalk(); } catch (e) {}
    }, 1000);

    // 单人战斗里，敌人如果被毒/流血等 DoT 打死，2.4.7 的原版战斗系统
    // 有时不会触发 GAME_COMPLETE，界面会停在玩家回合。这里做一个兜底：
    // 检测到敌人 HP<=0 且战斗未结束，就按玩家胜利结束并走正常结算。
    var SINGLE_DOT_FINISH_PATCHED = false;
    function patchSingleBattleDotFinish() {
      if (SINGLE_DOT_FINISH_PATCHED) return true;
      SINGLE_DOT_FINISH_PATCHED = true;
      setInterval(function () {
        try {
          var M = requireFn("BattleMgr");
          var BM = M && (M.BattleMgr || M.default || M);
          if (!BM || Number(BM.mode) !== 1) return; // 1 = NPC_SINGLE
          var mgr = BM.mgr;
          var bs = mgr && mgr.bs;
          if (!bs || bs.over || !bs.entityA || !bs.entityB) return;
          if (mgr.__bzDotFinish) return;
          var hp = Number(bs.entityB.hp && bs.entityB.hp.remaining);
          if (!(hp <= 0)) return;
          mgr.__bzDotFinish = true;
          bs.finTarget = bs.entityA.battleID;
          bs.over = true;
          if (mgr.btPanel && typeof mgr.btPanel.emit === "function") {
            mgr.btPanel.emit("gameComplete");
          }
          console.log("[harness] single battle DoT finish");
        } catch (e) {}
      }, 800);
      return true;
    }

    // 顶部安全区：只在屏幕比 720×1280 更高时，把顶部 HUD 下移到
    // 黑边/空白区下方。注意 Widget.top 有两种单位：_isAbsTop=true 时是
    // 像素，false 时是父节点高度的百分比。之前直接给 0.01 加 48，结果
    // 变成 48.01（4801%），时辰图标被推到 y=-76014 的屏幕外。
    function patchTopHudInset() {
      try {
        if (typeof cc === "undefined" || !cc.director) return false;
        var scene = cc.director.getScene();
        if (!scene) return false;
        var home = null;
        (function find(n) {
          if (!n || home) return;
          if (String(n.name) === "HomeMainUI") { home = n; return; }
          var ch = n.children || [];
          for (var i = 0; i < ch.length; i++) find(ch[i]);
        })(scene);
        if (!home) return false;
        var ui = home.getChildByName ? home.getChildByName("UINode") : null;
        var upper = ui && ui.getChildByName ? ui.getChildByName("upperContainer") : null;
        if (!upper || !upper.children) return false;
        var vs = cc.view.getVisibleSize();
        var voidH = Math.max(0, (Number(vs.height) - 1280) / 2);
        // 只留一个很窄的安全边，不要把整排 UI 压到地图中间。
        var inset = Math.min(24, voidH);
        if (!isFinite(inset) || inset < 0) inset = 0;
        for (var c = 0; c < upper.children.length; c++) {
          var node = upper.children[c];
          if (!node || node.__bzTopInset === inset) continue;
          var w = node.getComponent && node.getComponent(cc.Widget);
          if (!w || !w.isAlignTop) continue;
          var top = Number(w.top);
          if (!isFinite(top) || top < 0 || top > 200) continue;
          // 百分比单位（例如 TimeIcon 的 0.01）先换算成像素。
          if (!w._isAbsTop && top < 1) top = top * Number(upper.height || 1280);
          if (node.__bzTopBase === undefined) node.__bzTopBase = top;
          w._isAbsTop = true;
          w.top = node.__bzTopBase + inset;
          node.__bzTopInset = inset;
          try { w.updateAlignment(); } catch (e) {}
        }
        return true;
      } catch (e) {
        return false;
      }
    }
    // 主界面可能在登录后重建，所以用常驻轮询而不是只执行一次。
    setInterval(patchTopHudInset, 800);

    // 把摄像机/画布空白区域改成深棕色，避免超长屏上下出现纯黑色带。
    // 地图本身画不到的边缘会显示这个颜色，比纯黑更接近室内墙面。
    function patchSceneBackground() {
      try {
        if (typeof cc === "undefined" || !cc.director) return false;
        var col = cc.color(43, 31, 20, 255);
        var names = ["Main Camera", "Map Camera", "Shot Camera"];
        for (var i = 0; i < names.length; i++) {
          var node = cc.find("Canvas/" + names[i]);
          if (!node) continue;
          var cam = node.getComponent && node.getComponent(cc.Camera);
          if (!cam) continue;
          try { cam.clearColor = col; } catch (e) {}
          try { cam.backgroundColor = col; } catch (e) {}
          try { cam._backgroundColor = col; } catch (e) {}
          try { cam._clearColor = col; } catch (e) {}
          try { if (cam._camera) cam._camera._color = col; } catch (e) {}
          try { if (cam._updateBackgroundColor) cam._updateBackgroundColor(); } catch (e) {}
        }
        return true;
      } catch (e) { return false; }
    }
    // 三花聚顶 1054_atk 没有出现在 itemSkill 里（1054 作为 itemSkill 会
    // 破坏角色显示）。这里直接给严肃战斗的 Ancient 资源加载器补动画，
    // 不修改 itemSkill，也不会影响角色骨骼。
    var SANHUA_RES_PATCHED = false;
    function patchSanhuaResources() {
      if (SANHUA_RES_PATCHED) return true;
      var M = requireFn("AncBattleResLoader");
      var C = M && (M.AncBattleResLoader || M.default);
      if (!C || !C.prototype || typeof C.prototype.findRes4Entity !== "function") return false;
      SANHUA_RES_PATCHED = true;
      var orig = C.prototype.findRes4Entity;
      C.prototype.findRes4Entity = function () {
        var ret = orig.apply(this, arguments);
        try {
          if (this && typeof this.addAnimRes === "function") {
            this.addAnimRes("1054_atk");
            this.addAnimRes("1189_atk");
            this.addAnimRes("1194_atk");
            this.addAnimRes("1260_atk");
          }
        } catch (e) {}
        return ret;
      };
      console.log("[harness] sanhua battle anim resources patch ready");
      return true;
    }
    setInterval(patchSanhuaResources, 1500);

    // 客户端 startres 的 weaponskin 表可能只有每类一件，导致外观列表
    // 只显示一个、切换类别空数组卡死。把 4.x configs_new2 的 54 行合并进去。
    var BZ_WEAPONSKIN_EXTRA = null;
    function applyWeaponSkinTable() {
      if (!BZ_WEAPONSKIN_EXTRA) return false;
      try {
        var CF = requireFn("CFMgr");
        if (!CF || !CF.dic) return false;
        if (!CF.dic.weaponskin) CF.dic.weaponskin = {};
        for (var id in BZ_WEAPONSKIN_EXTRA) CF.dic.weaponskin[id] = BZ_WEAPONSKIN_EXTRA[id];
        return true;
      } catch (e) { return false; }
    }
    try {
      fetch("/configs_new2/weaponskin.json", { cache: "no-store" })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (json) { if (json) BZ_WEAPONSKIN_EXTRA = json; })
        .catch(function () {});
    } catch (e) {}
    setInterval(applyWeaponSkinTable, 2000);

    // 武器外观 UI 的防止空数组/空 weaponskinId 保护：切换类别时如果
    // weaponTypeData 还没有该类别，原版会对 undefined 调 sort 直接卡死。
    var WEAP_UI_PATCHED = false;
    function patchWeaponAppearanceUI() {
      if (WEAP_UI_PATCHED) return true;
      var W = requireFn("WeapAppearanUI");
      var C = W && (W.WeapAppearanUI || W.default || W);
      if (!C || !C.prototype || typeof C.prototype.showWeapSkinData !== "function") return false;
      WEAP_UI_PATCHED = true;
      var orig = C.prototype.showWeapSkinData;
      C.prototype.showWeapSkinData = function (type) {
        try {
          if (!this.weaponTypeData) this.weaponTypeData = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] };
          if (!this.weaponTypeData[type]) this.weaponTypeData[type] = [];
        } catch (e) {}
        var ret = orig.apply(this, arguments);
        try {
          if (this.roleInfo && !this.roleInfo.weaponskinId) {
            var list = this.weaponTypeData && this.weaponTypeData[type];
            this.roleInfo.weaponskinId = list && list[0] ? list[0].id : 0;
          }
        } catch (e) {}
        return ret;
      };
      console.log("[harness] weapon appearance UI guard ready");
      return true;
    }
    setInterval(patchWeaponAppearanceUI, 1500);

    // 武器外观：服务端已经返回装备的 skinId，但客户端 onEquipWeapon 只派发
    // 刷新事件，不会把 skinId 写进 InventoryModel.equipmentDic / 当前武器实体。
    // 这里补上，让外观立即生效。
    var WEAPON_SKIN_PATCHED = false;
    function patchWeaponSkinModel() {
      if (WEAPON_SKIN_PATCHED) return true;
      var W = requireFn("WeaponSkinModel");
      var WM = W && (W.WeaponSkinModel || W.default);
      if (!WM || typeof WM.onEquipWeapon !== "function") return false;
      WEAPON_SKIN_PATCHED = true;
      var apply = function (e, clear) {
        try {
          if (!e || e.eRet !== 1 || !e.equipId) return;
          var IMm = requireFn("InventoryModel");
          var IM = IMm && (IMm.InventoryModel || IMm.default);
          var row = IM && IM.equipmentDic && IM.equipmentDic[String(e.equipId)];
          if (row) row.weaponSkinId = clear ? 0 : (Number(e.skinId) || Number(e.weaponSkinId) || 0);
          var Um = requireFn("UserModel");
          var U = Um && Um.UserModel;
          var eq = U && U.entity && U.entity.getEquipment && U.entity.getEquipment(1);
          if (eq) eq.weaponSkinId = clear ? 0 : (Number(e.skinId) || Number(e.weaponSkinId) || 0);
          var MCm = requireFn("MessageCenter");
          var MC = MCm && MCm.MessageCenter;
          if (MC && MC.dispatch) {
            try { MC.dispatch("updatePlayerEvent", null); } catch (e1) {}
            try { MC.dispatch("changRoleInfo", null); } catch (e2) {}
          }
        } catch (e3) {}
      };
      // 4.x 的 WeaponSkinModel.skinData 必须是数组（skinData.indexOf）。
      // 旧服务端/旧缓存回的是 {id:1} 对象，UI 会直接 TypeError。这里在
      // 响应进模型前统一转成 id 数组，兼容两种格式。
      var toSkinArray = function (v) {
        if (Array.isArray(v)) return v;
        if (!v || typeof v !== "object") return [];
        var arr = [];
        for (var id in v) if (Number(v[id]) > 0) arr.push(Number(id));
        return arr;
      };
      var origGetSkin = WM.onGetWeaponData;
      if (typeof origGetSkin === "function") {
        WM.onGetWeaponData = function () {
          try {
            var arg = arguments[1];
            if (arg && arg.weaponSkins !== undefined) arg.weaponSkins = toSkinArray(arg.weaponSkins);
            if (arg && !Array.isArray(arg.weaponSkinShows)) {
              var CFm = requireFn("CFMgr");
              var table = CFm && CFm.getTable ? CFm.getTable("weaponskin") : null;
              if (table) arg.weaponSkinShows = Object.keys(table).map(function (id) { return [Number(id), 0]; });
            }
          } catch (e0) {}
          // 连续点“武器外观”时先关掉旧面板，避免多层 WAppearanceUI 叠在一起。
          try {
            var Lm = requireFn("LayerMgr");
            var L = Lm && (Lm.LayerMgr || Lm.default);
            var Pm = requireFn("PopUpMgr");
            var P = Pm && (Pm.PopUpMgr || Pm.default);
            if (L && L.popUpLayer && P && P.removePopUp) {
              var kids = L.popUpLayer.children.slice();
              for (var i = 0; i < kids.length; i++) {
                if (kids[i].getComponent && kids[i].getComponent("WeapAppearanUI")) {
                  try { P.removePopUp(kids[i]); } catch (e4) {}
                }
              }
            }
          } catch (e5) {}
          var ret = origGetSkin.apply(this, arguments);
          try { this.skinData = toSkinArray(this.skinData); } catch (e1) {}
          return ret;
        };
      }
      var origUnlockSkin = WM.onUnLockWeapon;
      if (typeof origUnlockSkin === "function") {
        WM.onUnLockWeapon = function () {
          try {
            var arg = arguments[1];
            if (arg && arg.weaponSkins !== undefined) arg.weaponSkins = toSkinArray(arg.weaponSkins);
          } catch (e2) {}
          var ret = origUnlockSkin.apply(this, arguments);
          try { this.skinData = toSkinArray(this.skinData); } catch (e3) {}
          return ret;
        };
      }
      var origEquip = WM.onEquipWeapon;
      WM.onEquipWeapon = function () {
        var ret = origEquip.apply(this, arguments);
        try { apply(arguments[1], false); } catch (e) {}
        return ret;
      };
      var origRever = WM.onReverWeapon;
      if (typeof origRever === "function") {
        WM.onReverWeapon = function () {
          var ret = origRever.apply(this, arguments);
          try { apply(arguments[1], true); } catch (e) {}
          return ret;
        };
      }
      console.log("[harness] weapon skin local apply patch ready");
      return true;
    }
    setInterval(patchWeaponSkinModel, 1200);

    // 轻功装备保护：旧客户端某些流程会把 qingongSkillID/equippedSkills[2]
    // 写成基础轻功 7。只要当前或服务端记录里还有非基础轻功，就拒绝这次
    // 降级，避免玩家“时不时”发现轻功被换回基本轻功。
    var QINGGONG_GUARD_PATCHED = false;
    function patchQinggongEquipGuard() {
      var Um = requireFn("UserModel");
      var U = Um && (Um.UserModel || Um.default);
      if (!U || typeof U.equipSkill !== "function") return false;
      var CF = requireFn("CFMgr");
      var Rm = requireFn("RoleBaseInfo");
      var R = Rm && Rm.RoleBaseInfo;
      if (!CF || !R) return false;
      var isBasicQg = function (id) {
        id = Number(id) || 0;
        if (!id) return false;
        if (id === 7 || id === 1166) return true;
        var row = CF.getItem(id, "skill");
        return !!(row && Number(row.Type1) === 1);
      };
      // 2 号位必须是真正的 Type=2 轻功。旧存档里出现过 4（武器技能）
      // 这种值，createPlayerBattleEntity 会直接把它退回 7。
      var isValidQg = function (id) {
        id = Number(id) || 0;
        if (!id) return false;
        var row = CF.getItem(id, "skill");
        return !!(row && Number(row.Type) === 2 && Number(row.Type1) >= 2);
      };
      // RoleBaseInfo 里的 2 号位也可能是基础轻功。此时从已经学会的轻功里
      // 找等级最高的非基础轻功作为目标，避免“服务端已经纠正，客户端又压回 7”。
      var bestLearnedQg = function (entity) {
        var e = entity || U.entity;
        if (!e || !e.skills) return 0;
        var best = 0, bestLv = 0;
        for (var id in e.skills) {
          var row = CF.getItem(id, "skill");
          if (!row || Number(row.Type) !== 2 || Number(row.Type1) < 2) continue;
          if (isBasicQg(id)) continue;
          var v = e.skills[id];
          var lv = Array.isArray(v) ? Number(v[0]) || 0 :
            (e.getSkillLv ? Number(e.getSkillLv(id)) || 0 : 0);
          if (lv > bestLv) { best = Number(id) || 0; bestLv = lv; }
        }
        return best;
      };
      var desiredQg = function () {
        var v = Number(R.sType2SkillIDDic && R.sType2SkillIDDic[2]) || 0;
        if (isValidQg(v)) return v;
        return bestLearnedQg(U.entity);
      };
      if (!QINGGONG_GUARD_PATCHED) {
        QINGGONG_GUARD_PATCHED = true;
        var origEquip = U.equipSkill;
        U.equipSkill = function (skillID, skillType) {
          try {
            if (Number(skillType) === 2 && !isValidQg(skillID)) {
              var want = desiredQg();
              var cur = Number(U.entity && U.entity.qingongSkillID) || 0;
              if (want || isValidQg(cur)) {
                console.log("[harness] blocked invalid qinggong", skillID, "keep", want || cur);
                return;
              }
            }
          } catch (e) {}
          return origEquip.apply(this, arguments);
        };
        console.log("[harness] qinggong equip guard ready");
      }
      var e = U.entity;
      if (e && typeof e.setEquippedSkill === "function" && !e.__bzQgGuard) {
        e.__bzQgGuard = true;
        var origSet = e.setEquippedSkill;
        e.setEquippedSkill = function (type, id) {
          try {
            if (Number(type) === 2 && !isValidQg(id)) {
              var want = desiredQg();
              var cur = Number(this.qingongSkillID) || 0;
              if (want && want !== Number(id)) {
                id = want;
              } else if (isValidQg(cur)) {
                return;
              }
            }
          } catch (e2) {}
          return origSet.apply(this, arguments);
        };
      }
      // 有些地图实体不会走 setEquippedSkill，而是直接
      // `qingongSkillID = getEquippedSkill(2)`；它的 sType2SkillIDDic
      // 可能还是默认的 7。这里让 getEquippedSkill(2) 也返回有效轻功。
      function patchGetEquipped(proto) {
        if (!proto || proto.__bzQgGet || typeof proto.getEquippedSkill !== "function") return;
        proto.__bzQgGet = true;
        var origGet = proto.getEquippedSkill;
        proto.getEquippedSkill = function (type) {
          var id = origGet.apply(this, arguments);
          try {
            if (Number(type) === 2 && !isValidQg(id)) {
              var want = desiredQg();
              if (!want) want = bestLearnedQg(this);
              if (want > 0) {
                try {
                  if (!this.sType2SkillIDDic) this.sType2SkillIDDic = {};
                  this.sType2SkillIDDic[2] = want;
                } catch (e3) {}
                try {
                  if (R.sType2SkillIDDic) R.sType2SkillIDDic[2] = want;
                } catch (e4) {}
                return want;
              }
            }
          } catch (e5) {}
          return id;
        };
      }
      for (var ni = 0; ni < ["PlayerBattleEntity", "BattleEntity", "MainPlayerEntity"].length; ni++) {
        var pname = ["PlayerBattleEntity", "BattleEntity", "MainPlayerEntity"][ni];
        var pm = requireFn(pname);
        var PC = pm && (pm[pname] || pm.default || pm);
        if (PC && PC.prototype) patchGetEquipped(PC.prototype);
      }
      if (e) patchGetEquipped(Object.getPrototypeOf(e));
      // 已经赋成 7 的地图实体也要立即纠正，否则它后续再派生子实体时
      // 仍可能带着 7。
      if (e) {
        try {
          if (!isValidQg(e.qingongSkillID)) {
            var fixed = desiredQg();
            if (!fixed) fixed = bestLearnedQg(e);
            if (fixed > 0) {
              e.qingongSkillID = fixed;
              try { e.setEquippedSkill(2, fixed); } catch (e6) {}
            }
          }
        } catch (e7) {}
      }
      return true;
    }
    setInterval(patchQinggongEquipGuard, 1500);

    // 严肃战斗轻功绝招资源：ancientbattle 的部分动作（247802_atk、1918_atk、
    // 1054_atk、1047_atk 等）在 deps 表里没有自依赖，AncBattleResLoader
    // 只加了 _json 没加贴图/atlas，loadGroup 会因缺资源 reject，表现为
    // 轻功绝招无动画且卡死。这里改成“存在的资源才加入”，并在 deps 缺失时
    // 用动作自身作为依赖；AncientActor.addSkeletonData 也做同样兜底。
    var ANCIENT_ANIM_RES_PATCHED = false;
    function patchAncientAnimResources() {
      var AM = requireFn("AncBattleResLoader");
      var A = AM && (AM.AncBattleResLoader || AM.default || AM);
      var BM = requireFn("AncientActor");
      var B = BM && (BM.AncientActor || BM.default || BM);
      if (!A || !A.prototype || !B || !B.prototype) return false;
      if (ANCIENT_ANIM_RES_PATCHED) return true;
      ANCIENT_ANIM_RES_PATCHED = true;

      var origAddAnim = A.prototype.addAnimRes;
      A.prototype.addAnimRes = function (name) {
        try {
          var self = this;
          var add = function (path, type) {
            if (!self.bundle || typeof self.bundle.getInfoWithPath !== "function") return;
            if (self.bundle.getInfoWithPath(path)) self.resDic[path] = type;
          };
          add("anims/" + name + "_json", cc.TextAsset);
          var deps = this.depDic && this.depDic[name];
          var list = deps && deps.length ? deps : [name];
          for (var i = 0; i < list.length; i++) {
            var n = list[i];
            add("anims/" + n, cc.Texture2D);
            add("anims/" + n + "_atlas", cc.TextAsset);
          }
          return;
        } catch (e) {}
        return origAddAnim.apply(this, arguments);
      };

      // 轻功绝招的 ActconfigNew.BaseID 不一定等于 skill.act：
      // 例如 2480 的动作是 247802_atk，而 skill.act 是 2480。插图/图鉴
      // 直接用 BaseID，所以正常；严肃战斗原来用 skill.act 拼 2480_atk，
      // 既找不到动作，又会把缺失资源塞进 loadGroup。这里统一按 BaseID
      // 取动作前缀（仅轻功 Type=2，避免影响其他武器动作）。
      var CF = requireFn("CFMgr");
      var animBase = function (skillID) {
        try {
          var sk = CF.getItem(skillID, "skill");
          if (!sk || Number(sk.Type) !== 2) return sk ? sk.act : skillID;
          var row = CF.getItem(skillID, "ActconfigNew");
          var b = row && row.BaseID && row.BaseID[0];
          if (b && String(b) !== "QinggBase" && String(b) !== "0") {
            return String(b).replace(/_atk(?:\.\d+)?$/, "");
          }
          return sk.act;
        } catch (e) {
          return skillID;
        }
      };
      var origFindAtk = A.prototype.findResForAtkID;
      if (typeof origFindAtk === "function") {
        A.prototype.findResForAtkID = function (skillID, entity) {
          try {
            var info = CF.getSkActInfo && CF.getSkActInfo(skillID);
            var base = animBase(skillID);
            if (info) {
              if (info.s) this.addAnimRes(base + "_atk");
              if (info.h) this.addAnimRes(base + "_hit");
            }
          } catch (e0) {}
          return origFindAtk.apply(this, arguments);
        };
      }

      var origAddSpecial = B.prototype.addSpecialSkeletonData;
      if (typeof origAddSpecial === "function") {
        B.prototype.addSpecialSkeletonData = function (skillID) {
          var base = animBase(skillID);
          var oldGet = this.getModelID;
          this.getModelID = function (id) {
            return Number(id) === Number(skillID) ? base : oldGet.apply(this, arguments);
          };
          try {
            return origAddSpecial.apply(this, arguments);
          } finally {
            this.getModelID = oldGet;
          }
        };
      }
      var origPlaySpecial = B.prototype.playSpecialAnim;
      if (typeof origPlaySpecial === "function") {
        B.prototype.playSpecialAnim = function (skillID) {
          var base = animBase(skillID);
          var oldGet = this.getModelID;
          this.getModelID = function (id) {
            return Number(id) === Number(skillID) ? base : oldGet.apply(this, arguments);
          };
          try {
            return origPlaySpecial.apply(this, arguments);
          } finally {
            this.getModelID = oldGet;
          }
        };
      }

      // 保险：真正 loadGroup 前去掉 null（缺失）资源，避免整场战斗 reject。
      var origLoadBattle = A.prototype.loadBattleRes;
      if (typeof origLoadBattle === "function") {
        A.prototype.loadBattleRes = function () {
          try {
            for (var k in this.resDic) if (!this.resDic[k]) delete this.resDic[k];
          } catch (e) {}
          return origLoadBattle.apply(this, arguments);
        };
      }
      var origNextLoad = A.prototype.nextLoadBattleRes;
      if (typeof origNextLoad === "function") {
        A.prototype.nextLoadBattleRes = function () {
          try {
            for (var k in this.resDic) if (!this.resDic[k]) delete this.resDic[k];
          } catch (e) {}
          return origNextLoad.apply(this, arguments);
        };
      }

      var origAddSkeleton = B.prototype.addSkeletonData;
      if (typeof origAddSkeleton === "function") {
        B.prototype.addSkeletonData = function (name) {
          try {
            if (!this.bundle || !this.depsDic) return;
            var json = this.bundle.get("anims/" + name + "_json");
            if (!json) return;
            var deps = this.depsDic[name];
            if ((!deps || !deps.length) &&
                this.bundle.getInfoWithPath("anims/" + name + "_atlas")) {
              this.depsDic[name] = [name];
            }
          } catch (e) {}
          return origAddSkeleton.apply(this, arguments);
        };
      }
      console.log("[harness] ancient qinggong anim resource patch ready");
      return true;
    }
    setInterval(patchAncientAnimResources, 1500);

    // ---------------------------------------------------------------------
    // 严肃画风（actionMode=2）走的是 singlebattle + BattleActor，不是
    // ancientbattle。轻功绝招的动作名来自 ActconfigNew.BaseID（如 1909_atk、
    // 1177_atk），由 BattleSkAssembler 合并进 nAtk_2。只要装备的轻功在
    // 战斗实体里不是同一个 parent（旧存档被改成基础轻功、或技能实例的
    // ultimateSkills 没刷新），nAtk_2 里就没有这个动作名，setAnimation
    // 找不到动作，playAnim 的 Promise 永远不 resolve，表现就是人物定住。
    //
    // 这里做四件事：
    //   1. 把所有已学会轻功的绝招 BaseID 动作都合并进 nAtk_2；
    //   2. 把绝招命中的 hits/<name> 合并进 hit 骨骼；
    //   3. 给缺少 hit/on 事件的动作补上通用 hit01/on，避免没有受击/伤害；
    //   4. playAnim 找不到动作时回退到已有动作，并加 5 秒看门狗复位。
    // ---------------------------------------------------------------------
    var SERIOUS_QG_PATCHED = false;
    function patchSeriousQinggongBattle() {
      var AM = requireFn("BattleSkAssembler");
      var A = AM && (AM.BattleSkAssembler || AM.default || AM);
      var BM = requireFn("BattleActor");
      var B = BM && (BM.BattleActor || BM.default || BM);
      var CF = requireFn("CFMgr");
      if (!A || !A.prototype || !B || !B.prototype || !CF) return false;
      if (SERIOUS_QG_PATCHED) return true;
      SERIOUS_QG_PATCHED = true;

      function maxAnimTime(anim) {
        var max = 0;
        function scan(list) {
          if (!Array.isArray(list)) return;
          for (var i = 0; i < list.length; i++) {
            var k = list[i];
            if (k && typeof k.time === "number" && k.time > max) max = k.time;
          }
        }
        if (!anim) return 0;
        for (var bone in anim.bones || {}) {
          var b = anim.bones[bone] || {};
          for (var p in b) scan(b[p]);
        }
        for (var slot in anim.slots || {}) {
          var s = anim.slots[slot] || {};
          for (var q in s) scan(s[q]);
        }
        if (anim.drawOrder) scan(anim.drawOrder);
        return max;
      }

      function ensureAttackEvents(anim, skeleton) {
        if (!anim || typeof anim !== "object") return;
        if (!Array.isArray(anim.events)) anim.events = [];
        var hasHit = false, hasOn = false;
        for (var i = 0; i < anim.events.length; i++) {
          var n = String(anim.events[i] && anim.events[i].name || "");
          if (n.indexOf("hit") >= 0) hasHit = true;
          // 注意不能用 indexOf("on")：sfx_qinggong 里的 "gong" 也包含 "on"。
          // 战斗动作只把 "on"/"on_x" 当作伤害结算事件。
          if (n === "on" || n.indexOf("on_") === 0 || n.indexOf("on-") === 0) hasOn = true;
        }
        // Spine 3.8 requires every event name used by an animation to be
        // declared in the skeleton's top-level events map, otherwise
        // getRuntimeData() throws "Event not found: xxx".
        function declare(name) {
          if (!skeleton) return;
          if (!skeleton.events || typeof skeleton.events !== "object") skeleton.events = {};
          if (!skeleton.events[name]) skeleton.events[name] = {};
        }
        var dur = maxAnimTime(anim) || 0.8;
        if (!hasOn) {
          declare("on");
          anim.events.push({ name: "on", time: 0.05 });
        }
        if (!hasHit) {
          anim.events.push({
            name: "hit01",
            time: Math.max(0.12, Math.min(dur * 0.5, dur - 0.05))
          });
        }
        anim.events.sort(function (a, b) { return (a.time || 0) - (b.time || 0); });
        // 动作对象可能是共享的（之前已经加过 on/hit01），但当前骨骼是新建
        // 的，events 声明不一定有。Spine 3.8 要求动作里引用的每个事件都在
        // 骨骼顶层 events 里，否则 getRuntimeData 直接抛 Event not found。
        for (var ei = 0; ei < anim.events.length; ei++) {
          declare(String(anim.events[ei] && anim.events[ei].name || ""));
        }
      }

      // 只处理“当前装备的轻功”的绝招，和原版 BattleSkAssembler 的行为一致；
      // 不再把所有已学轻功的 20+ 个动作全部塞进 nAtk_2（那会让严肃战斗
      // 进场时骨骼过大/动作冲突）。如果 parent 的 ultimateSkills 已经包含
      // 该绝招，动作本来就在；这里只补事件和缺失的单条动作。
      function augmentUltimateAnims(asm, entity, parentSkill) {
        if (!asm || !entity) return;
        var bundle = asm.bundle || cc.assetManager.getBundle("singlebattle");
        if (!bundle || !asm.skJsonDic) return;
        var parent = Number(parentSkill || entity.qingongSkillID) || 0;
        if (!parent) return;
        var parentRow = CF.getItem(parent, "skill");
        if (!parentRow || Number(parentRow.Type) !== 2) return;
        var sk2 = asm.skJsonDic["nAtk_2"];
        if (!sk2) {
          try { sk2 = asm.getNormalAtkJson(parent); } catch (e) { return; }
        }
        if (!sk2) return;
        sk2.animations = sk2.animations || {};
        var hitSk = asm.skJsonDic["hit"];

        var parentObj = entity.getSkill && entity.getSkill(parent);
        var ultMap = parentObj && parentObj.ultimateSkills;

        function processUltimate(ultID) {
          var ult = Number(ultID) || 0;
          if (!ult) return;
          var act = CF.getItem(ult, "ActconfigNew");
          var bases = act && Array.isArray(act.BaseID) ? act.BaseID : [];
          for (var k = 0; k < bases.length; k++) {
            var base = String(bases[k] || "");
            if (!base || base === "0" || base === "Chiyao" || base === "eatchocolate") continue;
            var anim = sk2.animations[base];
            if (!anim) {
              // 只补当前 parent 的绝招动作，不遍历其它轻功。
              var asset = null;
              try {
                asset = bundle.get("qinggong/" + base);
                if (!asset || !asset.json) asset = bundle.get("quan/" + base);
              } catch (e) { asset = null; }
              if (!asset || !asset.json) continue;
              try { anim = JSON.parse(JSON.stringify(asset.json)); }
              catch (e2) { anim = asset.json; }
              sk2.animations[base] = anim;
            }
            ensureAttackEvents(anim, sk2);
            if (hitSk && Array.isArray(anim.events)) {
              var found = {};
              try { asm.findHitsInEvents(anim.events, found); } catch (e3) {}
              for (var hn in found) {
                if (!hitSk.animations[hn] && found[hn]) hitSk.animations[hn] = found[hn];
              }
            }
          }
        }

        var ultIds = [];
        if (ultMap && typeof ultMap.forEach === "function") {
          ultMap.forEach(function (v) {
            var id = Number(v && v.id != null ? v.id : v) || 0;
            if (id) ultIds.push(id);
          });
        } else if (Array.isArray(ultMap)) {
          for (var i = 0; i < ultMap.length; i++) {
            var id0 = Number(ultMap[i] && ultMap[i].id != null ? ultMap[i].id : ultMap[i]) || 0;
            if (id0) ultIds.push(id0);
          }
        } else if (ultMap) {
          for (var key in ultMap) {
            var id1 = Number(ultMap[key] && ultMap[key].id != null ? ultMap[key].id : ultMap[key]) || 0;
            if (id1) ultIds.push(id1);
          }
        }
        // 旧存档/旧战斗实体的 ultimateSkills 可能没刷新；直接用 parent
        // 的 BigSkill 里“已经学会”的绝招补上。只处理当前装备轻功的
        // 1~3 个绝招，不会把其它轻功的动作全塞进来。
        var big = parentRow.BigSkill || [];
        for (var bi = 0; bi < big.length; bi++) {
          var uid = Number(big[bi]) || 0;
          if (uid && entity.skills && entity.skills[uid] && ultIds.indexOf(uid) < 0) {
            ultIds.push(uid);
          }
        }
        for (var ui = 0; ui < ultIds.length; ui++) processUltimate(ultIds[ui]);
      }

      // -------------------------------------------------------------------
      // 战斗里的 featID 可能是字符串，而配置 ID1 是数字。MadUtilsTS.getFeatSN
      // 用严格 === 比较，字符串 featID 会返回 -1，BattleActor.atk2 里
      // u = BaseID[-2] 变成 undefined：特效照播、人物没动作、还可能卡死。
      // 这里统一转数字，并在 atk2 里对异常 featSN 回退到 ID1/BaseID[0]。
      // -------------------------------------------------------------------
      var MM = requireFn("MadUtilsTS");
      var MU = MM && (MM.MadUtilsTS || MM.default || MM);
      if (MU && typeof MU.getFeatSN === "function" && !MU.__bzNumFeatSN) {
        MU.__bzNumFeatSN = true;
        var origGetFeatSN = MU.getFeatSN;
        MU.getFeatSN = function (featID, skillID) {
          return origGetFeatSN.call(this, Number(featID), Number(skillID));
        };
        console.log("[harness] featSN numeric patch ready");
      }
      // 轻功绝招（暗杀、三花聚顶等）：直接按图鉴的 qinggong/<BaseID>
      // 重建 nAtk_2 并播放，不再经过 BaseID[f-1] / ultimateSkills。
      function playQinggongExact(actor, skillID, show) {
        var b = cc.assetManager.getBundle("singlebattle");
        var skData = actor && actor.skeletonDataDic && actor.skeletonDataDic["nAtk_2"];
        var skill = CF.getItem(skillID, "skill");
        if (!b || !skData || !skData.skeletonJson) return null;
        if (!skill || Number(skill.Type) !== 2 || Number(skill.Type1) < 3) return null;
        var act = CF.getItem(skillID, "ActconfigNew");
        var base = act && Array.isArray(act.BaseID) ? String(act.BaseID[0] || "") : "";
        if (!base || base === "0" || base === "QinggBase" || base === "Chiyao" ||
            base === "eatchocolate") return null;

        function apply(asset) {
          var json = asset && asset.json;
          if (!json) return false;
          var sj = skData.skeletonJson;
          if (!sj) return false;
          sj.animations = sj.animations || {};
          var anim = sj.animations[base];
          if (!anim) {
            try { anim = JSON.parse(JSON.stringify(json)); }
            catch (e) { anim = json; }
            sj.animations[base] = anim;
          }
          ensureAttackEvents(anim, sj);
          try {
            skData.init();
            skData.skeletonData.getRuntimeData();
            actor.feedSkData(skData);
          } catch (e) {
            console.warn("[harness] qinggong exact rebuild failed:", base,
              e && e.message ? e.message : e);
            return false;
          }
          return true;
        }

        // 图鉴在播放前会先加载动作 events 里的 effect_xxx 特效骨骼；
        // 严肃战斗原来不加载，addEffect 拿到 null skeletonData 就没有特效。
        function effectPaths(anim) {
          var ids = {};
          var list = anim && anim.events || [];
          for (var i = 0; i < list.length; i++) {
            var n = String(list[i] && list[i].name || "");
            if (n.indexOf("effect_") >= 0) {
              var id = n.split("_")[1];
              if (id) ids[id] = true;
            }
          }
          return Object.keys(ids).map(function (id) { return "tx/" + id + "/" + id; });
        }

        function loadPaths(paths, done) {
          var left = paths.length;
          if (!left) return done();
          for (var i = 0; i < paths.length; i++) {
            (function (p) {
              if (b.get(p)) { if (--left === 0) done(); return; }
              b.load(p, sp.SkeletonData, function () {
                if (--left === 0) done();
              });
            })(paths[i]);
          }
        }

        function start(asset) {
          if (asset && asset.json) apply(asset);
          var anim = skData.skeletonJson && skData.skeletonJson.animations &&
            skData.skeletonJson.animations[base];
          loadPaths(effectPaths(anim), function () {
            try {
              actor.state = 2; // ActorStates.ATK
              actor.phyObj && actor.phyObj.sleep(true);
              actor.shakeOpen = false;
              actor.partnerAct && actor.partnerAct("attack1");
            } catch (e) {}
            var p = actor.playAnim(base, true, false, show);
            resolvePlay(p);
          });
        }

        var resolvePlay = null;
        return new Promise(function (resolve) {
          resolvePlay = function (p) {
            Promise.resolve(p).then(resolve, resolve);
          };
          var asset = b.get("qinggong/" + base);
          if (asset && asset.json) start(asset);
          else b.load("qinggong/" + base, cc.JsonAsset, function (err, a) {
            start(err ? null : a);
          });
        });
      }

      // 轻功绝招的 effect_xxx 事件最终会走 BattleActor.addEffect，
      // 从 singlebattle/tx/<id>/<id> 取特效骨骼。图鉴会提前加载这些
      // 资源；严肃战斗的加载器不一定加载到了，addEffect 拿到 null
      // skeletonData，就只剩人物动作、没有特效。这里缺资源时自动补载，
      // 加载完再按原逻辑创建特效节点。
      var origAddEffect = B.prototype.addEffect;
      if (typeof origAddEffect === "function" && !B.prototype.__bzEffectLazy) {
        B.prototype.__bzEffectLazy = true;
        B.prototype.addEffect = function (effectID, layer, bone, animName, autoClean) {
          var self = this;
          var b = this.bundle || cc.assetManager.getBundle("singlebattle");
          var path = "tx/" + effectID + "/" + effectID;
          try {
            if (!b) return;
            if (b.get(path)) return origAddEffect.apply(this, arguments);
            if (!b.getInfoWithPath(path)) {
              console.warn("[harness] effect asset missing:", path);
              return;
            }
            var flag = "__bzEffLoad_" + effectID;
            if (this[flag]) return;
            this[flag] = true;
            b.load(path, sp.SkeletonData, function (err, sd) {
              try { self[flag] = false; } catch (e) {}
              if (err || !sd) {
                console.warn("[harness] effect load failed:", path,
                  err && err.message ? err.message : err);
                return;
              }
              try {
                origAddEffect.call(self, effectID, layer, bone, animName, autoClean);
              } catch (e2) {
                console.warn("[harness] effect play failed:", path,
                  e2 && e2.message ? e2.message : e2);
              }
            });
            return;
          } catch (e) {}
          return origAddEffect.apply(this, arguments);
        };
        console.log("[harness] serious qinggong effect lazy-load patch ready");
      }

      // 大号狮吼功/大号狮吼功+ 的「颤抖」(buff 1086) 带 skin="neiyi"，
      // 会替换目标模型。玩家骨骼用 neiyi 正常，但敌方 NPC 骨骼和这套
      // 身体资源不匹配，changeSpineAttachments 会把敌方卡死。这里只对
      // 非玩家目标跳过 skin/head/face 三个外观字段，buff 属性/伤害不变。
      if (typeof B.prototype.update === "function" && !B.prototype.__bzBuffSkinGuard) {
        B.prototype.__bzBuffSkinGuard = true;
        var origBattleUpdate = B.prototype.update;
        B.prototype.update = function () {
          var restores = [];
          try {
            if (this.entity && Number(this.entity.type) !== 1 &&
                Array.isArray(this.stEfIDs)) {
              for (var bi = 0; bi < this.stEfIDs.length; bi++) {
                var row = CF.getItem(this.stEfIDs[bi], "buff");
                if (!row) continue;
                if (row.skin) { restores.push([row, "skin", row.skin]); row.skin = ""; }
                if (row.head) { restores.push([row, "head", row.head]); row.head = ""; }
                if (row.face) { restores.push([row, "face", row.face]); row.face = ""; }
              }
            }
          } catch (e) {}
          try {
            return origBattleUpdate.apply(this, arguments);
          } finally {
            for (var ri = 0; ri < restores.length; ri++) {
              try { restores[ri][0][restores[ri][1]] = restores[ri][2]; } catch (e2) {}
            }
          }
        };
        console.log("[harness] enemy buff skin guard ready");
      }

      // 兜底：即使某个外观资源缺失，也不要让 updateSkeletonData 里
      // bundle.get(...).text 抛异常/卡死；直接回退默认身体/头/脸。
      var BSM = requireFn("BattleSkData");
      var BS = BSM && (BSM.BattleSkData || BSM.default || BSM);
      if (BS && BS.prototype && typeof BS.prototype.updateSkeletonData === "function" &&
          !BS.prototype.__bzSkinAssetGuard) {
        BS.prototype.__bzSkinAssetGuard = true;
        var origUpdateSkeletonData = BS.prototype.updateSkeletonData;
        BS.prototype.updateSkeletonData = function () {
          try {
            var st = this._skeletonState;
            if (st) {
              if (st.customBody) {
                var p = this.getSkinPath(st.customBody);
                if (!p || !this.bundle.get(p + "_atlas") || !this.bundle.get(p)) {
                  st.customBody = "";
                }
              }
              if (st.customHead && !this.bundle.get("touxing/" + st.customHead + "_atlas")) {
                st.customHead = "";
              }
              if (st.customFace && !this.bundle.get("faces/" + st.customFace + "_atlas")) {
                st.customFace = "";
              }
            }
          } catch (e) {}
          return origUpdateSkeletonData.apply(this, arguments);
        };
        console.log("[harness] buff skin asset guard ready");
      }

      var origAtk2 = B.prototype.atk2;
      if (typeof origAtk2 === "function" && !B.prototype.__bzAtk2Guard) {
        B.prototype.__bzAtk2Guard = true;
        B.prototype.atk2 = function (skillID, featID, show) {
          try {
            var exact = playQinggongExact(this, skillID, show);
            if (exact) return exact;
          } catch (e) {}
          try {
            var act = CF.getItem(skillID, "ActconfigNew");
            var skill = CF.getItem(skillID, "skill");
            if (act && Array.isArray(act.BaseID) && act.BaseID.length) {
              var sn = MU && MU.getFeatSN ? MU.getFeatSN(Number(featID), Number(skillID)) : 1;
              if (!(sn >= 1 && sn <= act.BaseID.length)) {
                var primary = Number(skill && skill.ID1) || 0;
                if (primary) {
                  console.warn("[harness] invalid featSN", sn, "skill", skillID,
                    "feat", featID, "-> use ID1", primary);
                  featID = primary;
                }
              }
            }
          } catch (e) {}
          return origAtk2.call(this, skillID, featID, show);
        };
      }

      // -------------------------------------------------------------------
      // 图鉴是直接按 ActconfigNew.BaseID 加载 qinggong/<BaseID> 的；严肃
      // 战斗的 SBattleResLoader 只按 entity.getSkill(qg).ultimateSkills
      // 加载。敌人 NPC 和部分旧存档的 ultimateSkills 是空的，导致绝招
      // 动作根本没有进内存，BattleSkAssembler 也拿不到。这里在资源加载
      // 阶段直接按当前轻功的 BigSkill 把已学会的绝招 BaseID 全部加进去。
      // -------------------------------------------------------------------
      var SM = requireFn("SBattleResLoader");
      var S = SM && (SM.SBattleResLoader || SM.default || SM);
      if (S && S.prototype && typeof S.prototype.findRes4Entity === "function" &&
          !S.prototype.__bzQgResPatch) {
        S.prototype.__bzQgResPatch = true;
        var origFind4Entity = S.prototype.findRes4Entity;
        S.prototype.findRes4Entity = function (entity) {
          try {
            if (entity && typeof entity.findSkillParents === "function") {
              entity.findSkillParents();
            }
            var qg = Number(entity && entity.qingongSkillID) || 0;
            if (qg && entity.skills && typeof this.findRes4Skill === "function") {
              var qgRow = CF.getItem(qg, "skill");
              var big = qgRow && Array.isArray(qgRow.BigSkill) ? qgRow.BigSkill : [];
              for (var bi = 0; bi < big.length; bi++) {
                var uid = Number(big[bi]) || 0;
                if (uid && entity.skills[uid]) {
                  try { this.findRes4Skill(uid, entity); } catch (e0) {}
                }
              }
            }
          } catch (e) {}
          return origFind4Entity.apply(this, arguments);
        };
        console.log("[harness] serious qinggong resource loader patch ready");
      }

      var origSetupFor = A.prototype.setupFor;
      if (typeof origSetupFor === "function") {
        A.prototype.setupFor = function () {
          var ret = origSetupFor.apply(this, arguments);
          try { augmentUltimateAnims(this, arguments[0], arguments[0].qingongSkillID); } catch (e) {}
          return ret;
        };
      }
      var origSetupQg = A.prototype.setupQinggong;
      if (typeof origSetupQg === "function") {
        A.prototype.setupQinggong = function () {
          var ret;
          try {
            ret = origSetupQg.apply(this, arguments);
          } catch (e) {
            console.warn("[harness] setupQinggong failed:",
              e && e.message ? e.message : e);
          }
          try { augmentUltimateAnims(this, this.entity, arguments[0]); } catch (e2) {}
          return ret;
        };
      }
      var origPlay = B.prototype.playAnim;
      if (typeof origPlay === "function") {
        B.prototype.playAnim = function (name) {
          var sk = this.skeleton;
          // 进场阶段 skeletonData 还没挂上，或者动作存在：完全走原版逻辑。
          if (!sk || !sk.skeletonData || typeof sk.findAnimation !== "function") {
            return origPlay.apply(this, arguments);
          }
          var raw = String(name == null ? "" : name);
          try {
            if (sk.findAnimation(raw)) return origPlay.apply(this, arguments);
            // 动作确实不存在时才回退，避免 setAnimation 后永远等不到
            // complete 事件。
            var alts = [];
            if (/[AB]$/.test(raw)) alts.push(raw.slice(0, -1));
            alts.push("atk01", "atk1", "attack1", "standA", "standB", "hit01");
            for (var i = 0; i < alts.length; i++) {
              if (alts[i] && sk.findAnimation(alts[i])) {
                var args = Array.prototype.slice.call(arguments);
                args[0] = alts[i];
                return origPlay.apply(this, args);
              }
            }
          } catch (e) {
            return origPlay.apply(this, arguments);
          }
          console.warn("[harness] serious battle missing animation:", name, "-> skip");
          try { this.animCompletCb = [null, null]; } catch (e2) {}
          try { this.idle(); } catch (e3) {}
          return Promise.resolve();
        };
      }
      console.log("[harness] serious qinggong battle patch ready");
      return true;
    }
    setInterval(patchSeriousQinggongBattle, 1200);

    // 出师剧情：服务端现在会回 CheckOutSchool。旧存档如果已经把出师任务
    // 的引子（graduatetask2）做完，但最终出师任务（graduatetask1）还没做，
    // 原客户端只会弹一句“完成出师任务后才可出师”，不会再打开任务框。
    // 这里把这种情况下要打开的任务换成 graduatetask1，保证点“出师”能继续。
    var MASTER_OUT_PATCHED = false;
    function patchMasterOutSchool() {
      var Mm = requireFn("MasterModel");
      var M = Mm && (Mm.MasterModel || Mm.default || Mm);
      var CF = requireFn("CFMgr");
      var Rm = requireFn("RoleBaseInfo");
      if (!M || typeof M.onCheckOutSchool !== "function" || !CF || !Rm) return false;
      if (MASTER_OUT_PATCHED) return true;
      MASTER_OUT_PATCHED = true;
      var orig = M.onCheckOutSchool;
      M.onCheckOutSchool = function (event, data) {
        try {
          if (data && data.npcID) {
            var master = CF.getItem(data.npcID, "master");
            var R = Rm.RoleBaseInfo;
            var g1 = Number(master && master.graduatetask1) || 0;
            var g2 = Number(master && master.graduatetask2) || 0;
            var fin = (R && R.finishTaskObj) || {};
            var req = (R && R.requireTaskObj) || {};
            if (g1 && g1 !== g2 && fin[g2] && !fin[g1]) {
              var saved = master.graduatetask2;
              master.graduatetask2 = g1;
              try { return orig.call(this, event, data); }
              finally { master.graduatetask2 = saved; }
            }
            // 引子任务已经接过或已完成但最终任务未完成时，原逻辑只会
            // 提示；上面已处理“引子完成”的情况。引子仍在进行中时任务栏
            // 里能看到它，保持原提示即可。
            void req;
          }
        } catch (e) {}
        return orig.apply(this, arguments);
      };
      // 出师成功后，把当前会话里的门派和师傅立即清掉；否则师傅 NPC
      // 还会显示「请教」，掌门还会显示「出师」。
      if (typeof M.levealSchoolCallBack === "function" && !M.__bzMasterLeavePatch) {
        M.__bzMasterLeavePatch = true;
        var origLeave = M.levealSchoolCallBack;
        M.levealSchoolCallBack = function (event, data) {
          var ret = origLeave.apply(this, arguments);
          try {
            if (data && Number(data.eRet) === 1) {
              var R = Rm.RoleBaseInfo;
              var oldSchool = Number(data.oldSchool) || 0;
              if (oldSchool > 0 && R) {
                try { R.school = 0; } catch (e0) {}
                try { R.menpai = 0; } catch (e1) {}
              }
              var ids = Array.isArray(data.npcIDArr) ? data.npcIDArr : [];
              if (R && Array.isArray(R.masters) && ids.length) {
                R.masters = R.masters.filter(function (id) {
                  return ids.indexOf(Number(id)) < 0;
                });
              }
              try {
                var RO = requireFn("RoleOtherInfo");
                var other = RO && (RO.RoleOtherInfo || RO.default || RO);
                if (other && oldSchool > 0 && Array.isArray(other.outSchoolAy) &&
                    other.outSchoolAy.indexOf(oldSchool) < 0) {
                  other.outSchoolAy.push(oldSchool);
                }
              } catch (e2) {}
            }
          } catch (e3) {}
          return ret;
        };
        console.log("[harness] master leave cleanup patch ready");
      }
      console.log("[harness] master out-school patch ready");
      return true;
    }
    setInterval(patchMasterOutSchool, 1500);

    // 内力境界：客户端 getWuReduce 读 MarryModel.maxWuxin，原版在线服会下发
    // 这个数组；离线端早期没发，导致 Math.floor(NaN) → 境界永远 0。这里补上
    // 缺省数组并给三个公式加非数字兜底，面板/战斗 MP 条/境界光环即可正常。
    function patchDegreeSystem() {
      try {
        var ROm = requireFn("RoleOtherInfo");
        var RO = ROm && (ROm.RoleOtherInfo || ROm.default || ROm);
        var MMm = requireFn("MarryModel");
        var MM = MMm && (MMm.MarryModel || MMm.default || MMm);
        if (!RO || !MM) return false;
        if (!Array.isArray(MM.maxWuxin)) MM.maxWuxin = [0, 0];
        // degree 0 在原版 DegreeUI 里没有配置行，点开面板会读 o.name 报错。
        // 给 0 档补一个“普通”占位，避免新手点开内力境界面板崩溃。
        var CF = requireFn("CFMgr");
        if (CF && typeof CF.getItem === "function" && !CF.__bzDegreeItemPatch) {
          CF.__bzDegreeItemPatch = true;
          var origGetItem = CF.getItem;
          CF.getItem = function (id, table) {
            var value = origGetItem.apply(this, arguments);
            if ((!value || (Array.isArray(value) && !value.length)) &&
                String(table) === "degree" && !(Number(id) > 0)) {
              return {
                id: 0, name: 6000303, exp: 0, addition: 0, strip: "0",
                performance1: "0", performance2: "0", competition: 0
              };
            }
            return value;
          };
        }
        if (RO.__bzDegreePatch) return true;
        RO.__bzDegreePatch = true;
        var wrapNumber = function (name, normalize) {
          var orig = RO[name];
          if (typeof orig !== "function") return;
          RO[name] = function () {
            if (!Array.isArray(MM.maxWuxin)) MM.maxWuxin = [0, 0];
            var value = orig.apply(this, arguments);
            if (!isFinite(value)) value = 0;
            return normalize ? normalize(value) : value;
          };
        };
        // 原版 getWuReduce 会把 maxWuxin[0] 从 0 改成当前悟性并缓存下来；
        // 洗髓后悟性变了，缓存却不会刷新，导致面板境界不跟着变。这里每次
        // 调用前都重置成 [0,0]，强制回退到“当前基础悟性 + 本轮血脉/培养”。
        var origWuReduce = RO.getWuReduce;
        if (typeof origWuReduce === "function") {
          RO.getWuReduce = function () {
            MM.maxWuxin = [0, 0];
            var value = origWuReduce.apply(this, arguments);
            return isFinite(value) ? value : 0;
          };
        }
        wrapNumber("getDaiReduce");
        // 原版 getAllPotential 在离线端会受 SkillTable 里重复/陈旧条目影响，
        // 面板算出来和战斗用的 baseValueAy[49] 不一致。这里用同一份
        // SkillTable.dic 重算，公式与 server.js 的 degreeAllPotential() 完全一致：
        //   Σ(进阶内功 level_sever.allpotential × Coefficient + pgr)
        //   × (1 − 带脉减免 − 悟性减免)
        // 基本内功 8 不计入，被 Replace 替代的内功不计入。
        RO.getAllPotential = function () {
          try {
            var STm = requireFn("SkillTable");
            var ST = STm && (STm.SkillTable || STm);
            var SMm = requireFn("SkillModel");
            var SM = SMm && (SMm.SkillModel || SMm.default || SMm);
            var CFm = requireFn("CFMgr");
            if (!ST || !CFm) return 0;
            var total = 0;
            var dic = ST.dic || {};
            for (var key in dic) {
              var id = Number(key) || 0;
              if (!id || id === 8) continue;
              var row = CFm.getItem(id, "skill");
              var item = ST.getSkillItem(id);
              var lv = ST.getSkillLevel(id);
              if (!row || Number(row.Type) !== 3 || !item || lv <= 0) continue;
              if (SM && typeof SM.isSkillReplaced === "function" && SM.isSkillReplaced(id)) continue;
              var lvRow = CFm.getItem(lv, "level_sever") || {};
              total += (Number(lvRow.allpotential) || 0) * (Number(row.Coefficient) || 1)
                + (Number(item.pgr) || 0);
            }
            var reduce = 1 - this.getDaiReduce() - this.getWuReduce();
            if (reduce < 0) reduce = 0;
            return Math.floor(total * reduce);
          } catch (e) {
            return 0;
          }
        };
        wrapNumber("getDegreeLv", function (v) { return Math.max(0, v); });
        console.log("[harness] degree patch ready");
        return true;
      } catch (e) {
        return false;
      }
    }
    setInterval(patchDegreeSystem, 1500);

    // 剧情/任务 NPC 恢复：任务战斗失败/中途退出后，原版地图场景有时会
    // 把 BrushNpc 节点清掉，而 BrushNpcModel 仍认为它存在；退出重登时
    // 服务端以前又不发 PlayerTaskTimeObj，导致唐门入门五个壮丁这类
    // 剧情 NPC 永久消失。这里在登录/战斗失败后按当前任务状态重建
    // BrushNpcModel 事件并重新铺一遍地图刷怪点。
    function patchStoryNpcRecovery() {
      var BMm = requireFn("BrushNpcModel");
      var BM = BMm && (BMm.BrushNpcModel || BMm.default || BMm);
      if (!BM || typeof BM.initTaskInfo !== "function") return false;
      if (BM.__bzStoryRecoveryPatch) return true;
      BM.__bzStoryRecoveryPatch = true;

      function findMapScene() {
        try {
          var scene = cc.director.getScene();
          var found = null;
          function walk(n) {
            if (!n || found) return;
            var comps = n._components || [];
            for (var i = 0; i < comps.length; i++) {
              var c = comps[i];
              if (c && typeof c.mapBrushNpc === "function" && c.brushSceneNpc) {
                found = c;
                return;
              }
            }
            var kids = n.children || [];
            for (var j = 0; j < kids.length; j++) walk(kids[j]);
          }
          walk(scene);
          return found;
        } catch (e) { return null; }
      }

      function ensureTaskEvents() {
        try {
          if (BM.mapBrushEvts && Object.keys(BM.mapBrushEvts).length) return;
          var Rm = requireFn("RoleBaseInfo");
          var R = Rm && Rm.RoleBaseInfo;
          var CFm = requireFn("CFMgr");
          if (!R || !CFm) return;
          var data = {};
          function add(id, complete) {
            var task = CFm.getItem(id, "tasknew");
            if (!task) return;
            var re = String(task.ReceiveEvent || "0");
            var ce = String(task.CompletionEvent || "0");
            var clearTasks = Array.isArray(task.clear_task) ? task.clear_task : [];
            if (re === "0" && ce === "0" && !clearTasks.length) return;
            data[String(id)] = complete ? [id, id + 0.5] : [id, 0];
          }
          var finished = R.finishTaskObj || {};
          Object.keys(finished)
            .map(function (x) { return Number(x) || 0; })
            .filter(function (x) { return x > 0; })
            .sort(function (a, b) { return a - b; })
            .forEach(function (id) { add(id, true); });
          var accepted = R.requireTaskObj || {};
          Object.keys(accepted)
            .map(function (x) { return Number(x) || 0; })
            .filter(function (x) { return x > 0; })
            .sort(function (a, b) { return a - b; })
            .forEach(function (id) { if (!data[String(id)]) add(id, false); });
          if (Object.keys(data).length) BM.initTaskInfo(data);
        } catch (e) {}
      }

      function rebuildBrushNpcs() {
        try {
          ensureTaskEvents();
          var scene = findMapScene();
          if (!scene) return false;
          var mapID = Number(scene.id) || 0;
          if (!mapID) return false;
          // 地图还没真正加载完时不要动现有 NPC，等下一次重试。
          if (!scene._grid || !scene.objectlayer) return false;
          var evts = BM.getEvts(mapID);
          if (!evts || !Object.keys(evts).length) return false;
          var existing = scene.brushSceneNpc || {};
          for (var npcId in existing) {
            var node = existing[npcId];
            if (node && typeof scene.removeBrushNpcFromScene === "function") {
              scene.removeBrushNpcFromScene(node);
            }
            if (scene._currentSceneNpc) delete scene._currentSceneNpc[npcId];
          }
          var positions = BM.mapBrushNpcData || {};
          for (var pos in positions) {
            if (positions[pos]) positions[pos].npcData = [];
          }
          scene.mapBrushNpc(evts);
          console.log("[harness] story npc rebuilt map", mapID,
            "npc", Object.keys(evts).length);
          return true;
        } catch (e) {
          return false;
        }
      }

      // 剧情 NPC 通常是 nokill=1；即使本地 deadNpc 残留，也不应该被
      // “NPC 已死亡”面板挡住，否则任务 NPC 还是点不到。
      var NDm = requireFn("NpcDeadModel");
      var ND = NDm && (NDm.NpcDeadModel || NDm.default || NDm);
      if (ND && typeof ND.showNpcDeadUI === "function" && !ND.__bzNokillPatch) {
        ND.__bzNokillPatch = true;
        var origShowNpcDeadUI = ND.showNpcDeadUI;
        ND.showNpcDeadUI = function (id) {
          try {
            var CFm = requireFn("CFMgr");
            var npc = CFm && CFm.getItem(id, "npc");
            if (npc && Number(npc.nokill) === 1) return false;
          } catch (e2) {}
          return origShowNpcDeadUI.apply(this, arguments);
        };
      }

      var MCm = requireFn("MessageCenter");
      var MC = MCm && (MCm.MessageCenter || MCm.default || MCm);
      if (MC && typeof MC.on === "function") {
        var onFightOver = function (event, payload) {
          var win = payload && payload.win;
          var won = win && (win.win === true || Number(win.win) === 1 || String(win.win) === "1");
          if (!won) {
            setTimeout(rebuildBrushNpcs, 900);
            setTimeout(rebuildBrushNpcs, 2200);
          }
        };
        MC.on("fightOverEv", onFightOver);
        MC.on("fightOverChildEv", onFightOver);
        MC.on("User.LoadGame", function () {
          setTimeout(function () { ensureTaskEvents(); rebuildBrushNpcs(); }, 1500);
          setTimeout(function () { ensureTaskEvents(); rebuildBrushNpcs(); }, 3500);
        });
      }
      setTimeout(function () { ensureTaskEvents(); rebuildBrushNpcs(); }, 2500);
      console.log("[harness] story npc recovery patch ready");
      return true;
    }
    setInterval(patchStoryNpcRecovery, 1500);

    // 多人战斗请求只带 npcID 时，服务端只能读存档里的旧 MP；低等级角色
    // 的 baseValueAy[12] 只是基础内力，很容易把 500/800 消耗的绝招误判成
    // “内力不足”。这里把客户端实时的 HP/MP 一起带上，服务端按当前内力
    // 判断绝招是否可用，和单人战斗保持一致。
    function patchMultiBattleLiveMp() {
      var NMm = requireFn("NetMgr");
      var NM = NMm && NMm.NetMgr;
      var UMm = requireFn("UserModel");
      var UM = UMm && UMm.UserModel;
      if (!NM || !NM.http || typeof NM.http.sendRequest !== "function" || !UM) return false;
      if (NM.http.__bzMultiBattleMpPatch) return true;
      NM.http.__bzMultiBattleMpPatch = true;
      var origSend = NM.http.sendRequest;
      NM.http.sendRequest = function (action, data) {
        try {
          var act = String(action);
          if ((act === "User.enterMulitiNpcBattle" ||
               act === "User.enterRogueMulitiNpcBattle") &&
              data && typeof data === "object") {
            var e = UM.entity;
            if (e && e.hp) {
              data.hp = e.hp.remaining;
              data.hplimit = e.hp.limit;
            }
            if (e && e.mp) {
              data.mp = e.mp.remaining;
              data.mplimit = e.mp.limit;
            }
            // 和威虎山一样把战斗实体真实攻击/防御/减伤带上；否则服务端
            // 只会用 baseValueAy 的裸值，装备/武学加成在多人战斗里丢失。
            if (e && e.attack) data.attack = Math.round(Number(e.attack.finalValue) || 0);
            if (e && e.defense) data.defense = Math.round(Number(e.defense.finalValue) || 0);
            if (e && e.dodge) data.dodge = Math.round(Number(e.dodge.finalValue) || 0);
            if (e && e.hitChance) data.hitChance = Math.round(Number(e.hitChance.finalValue) || 0);
            if (e && e.shenfa) {
              data.shenfa = Math.round(Number(
                e.shenfa.finalValue != null ? e.shenfa.finalValue : e.shenfa.baseValue
              ) || 0);
            }
          }
        } catch (err) {}
        return origSend.apply(this, arguments);
      };
      console.log("[harness] multi battle live hp/mp patch ready");
      return true;
    }
    setInterval(patchMultiBattleLiveMp, 1500);

    // 多人战斗里当前瞄准的敌人死亡后，原版仍保留 myTarget 指向尸体，
    // 直接点普攻/绝招时客户端可能不再发有效目标。这里在 reqAction 前
    // 自动切到同侧还活着的敌人，并同步选择框，服务端也会兜底选活目标。
    function patchMpAutoTarget() {
      var MBm = requireFn("MPBattleUIBase");
      var MB = MBm && (MBm.MPBattleUIBase || MBm.default || MBm);
      if (!MB || !MB.prototype || typeof MB.prototype.reqAction !== "function") return false;
      if (MB.prototype.__bzAutoTargetPatch) return true;
      MB.prototype.__bzAutoTargetPatch = true;
      var origReq = MB.prototype.reqAction;
      MB.prototype.reqAction = function (action, p1, p2) {
        try {
          var a = Number(action);
          if ((a === 1 || a === 6) && this.myTarget &&
              Number(this.myTarget.hp) <= 0) {
            var next = null;
            for (var id in this.actorDic) {
              var actor = this.actorDic[id];
              if (actor && actor !== this.myTarget &&
                  actor.team !== this.myActor.team &&
                  Number(actor.hp) > 0 && actor.alive !== false) {
                next = actor;
                break;
              }
            }
            if (next) {
              this.myTarget = next;
              p2 = next.id;
              try {
                var MCm = requireFn("MessageCenter");
                var MC = MCm && (MCm.MessageCenter || MCm.default || MCm);
                if (MC) MC.dispatch("onMppveTargetChange", next.id);
              } catch (e2) {}
            }
          }
        } catch (e) {}
        return origReq.call(this, action, p1, p2);
      };
      console.log("[harness] mp auto target patch ready");
      return true;
    }
    setInterval(patchMpAutoTarget, 1500);

    setInterval(patchSceneBackground, 1200);

    // 热更武学/口诀的 skill 行可能只在 skill1/skill_Trick 里，startres 的
    // skill 表没有对应行；无量书阁抽取时会拿到空名字并卡死。这里把两份
    // 配置合并进客户端表，并给缺失名字的行一个兜底名称。
    var BZ_SKILL_CATALOG_LOADING = false;
    var BZ_SKILL_CATALOG_DONE = false;
    var BZ_TRICK_EXTRA = null;
    var BZ_GROUP_EXTRA = null;
    var BZ_TRICK_COLOR_EXTRA = null;
    var BZ_ST_COLOR_EXTRA = null;
    var BZ_EXTRA_LANG = null;
    function applyTrickCatalogPersistent() {
      try {
        var CF = requireFn("CFMgr");
        var lang = getLang();
        if (!CF || !CF.dic || !BZ_TRICK_EXTRA) return false;
        if (!CF.dic.skill_Trick) CF.dic.skill_Trick = {};
        if (!CF.dic.trick_group) CF.dic.trick_group = {};
        if (!CF.dic.trick_color) CF.dic.trick_color = {};
        if (!CF.dic.skill_trick_color) CF.dic.skill_trick_color = {};
        for (var tid in BZ_TRICK_EXTRA) CF.dic.skill_Trick[tid] = BZ_TRICK_EXTRA[tid];
        if (BZ_GROUP_EXTRA) for (var gid in BZ_GROUP_EXTRA) CF.dic.trick_group[gid] = BZ_GROUP_EXTRA[gid];
        if (BZ_TRICK_COLOR_EXTRA) for (var cid in BZ_TRICK_COLOR_EXTRA) CF.dic.trick_color[cid] = BZ_TRICK_COLOR_EXTRA[cid];
        if (BZ_ST_COLOR_EXTRA) for (var scid in BZ_ST_COLOR_EXTRA) CF.dic.skill_trick_color[scid] = BZ_ST_COLOR_EXTRA[scid];
        if (lang && lang.dic && BZ_EXTRA_LANG) {
          for (var eid in BZ_EXTRA_LANG) {
            var cur = lang.dic[eid];
            if (!cur || cur === "武学" || cur === "武学口诀") lang.dic[eid] = BZ_EXTRA_LANG[eid];
          }
        }
        return true;
      } catch (e) { return false; }
    }
    setInterval(applyTrickCatalogPersistent, 2000);
    function patchSkillCatalog() {
      if (BZ_SKILL_CATALOG_DONE) return true;
      if (BZ_SKILL_CATALOG_LOADING) return false;
      BZ_SKILL_CATALOG_LOADING = true;
      var reqs = [
        fetch("/configs_new2/skill1.json", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }),
        fetch("/configs_new2/skill_Trick.json", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }),
        fetch("/configs_new2/lang_zh.json", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }),
        fetch("/src/lang_extra.json", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }),
        fetch("/configs_new2/trick_group.json", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }),
        fetch("/configs_new2/trick_color.json", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }),
        fetch("/configs_new2/skill_trick_color.json", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }),
        // 2.4.7 的客户端 skill 表缺少部分 4.x 轻功/内功行，战斗实体
        // 读不到这些武学时，轻功/内功被动就完全不生效。只补缺失行。
        fetch("/configs_new2/skill.json", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; })
      ];
      Promise.all(reqs).then(function (arr) {
        try {
          var CF = requireFn("CFMgr");
          var L = getLang();
          var skills = CF && CF.dic && CF.dic.skill;
          var tricks = CF && CF.dic && CF.dic.skill_Trick;
          var langDic = L && L.dic;
          var addSkills = arr[0] || {};
          var addTricks = arr[1] || {};
          var addLang = arr[2] || {};
          var extraLang = arr[3] || {};
          var addGroup = arr[4] || {};
          var addColor = arr[5] || {};
          var addSTColor = arr[6] || {};
          var addFullSkills = arr[7] || {};
          BZ_TRICK_EXTRA = addTricks;
          BZ_GROUP_EXTRA = addGroup;
          BZ_TRICK_COLOR_EXTRA = addColor;
          BZ_ST_COLOR_EXTRA = addSTColor;
          BZ_EXTRA_LANG = extraLang;
          applyTrickCatalogPersistent();
          if (!CF.dic.trick_group) CF.dic.trick_group = {};
          if (!CF.dic.trick_color) CF.dic.trick_color = {};
          if (!CF.dic.skill_trick_color) CF.dic.skill_trick_color = {};
          if (CF.dic.trick_group) for (var gid in addGroup) CF.dic.trick_group[gid] = addGroup[gid];
          if (CF.dic.trick_color) for (var cid in addColor) CF.dic.trick_color[cid] = addColor[cid];
          if (CF.dic.skill_trick_color) for (var scid in addSTColor) CF.dic.skill_trick_color[scid] = addSTColor[scid];
          if (skills) for (var sid in addSkills) if (!skills[sid]) skills[sid] = addSkills[sid];
          if (skills) for (var fsid in addFullSkills) if (!skills[fsid]) skills[fsid] = addFullSkills[fsid];
          // 4.x 热更的 skill_Trick 是同 ID 的完整版本，必须覆盖 2.4.7 里
          // 那些缺 nameID / Trick_des_group 的旧行，否则抽到旧行还是空名。
          if (tricks) for (var tid in addTricks) tricks[tid] = addTricks[tid];
          if (langDic) {
            for (var lid in addLang) if (!langDic[lid]) langDic[lid] = addLang[lid];
            // 热更 lang 优先覆盖我们之前写入的“武学/武学口诀”兜底。
            for (var eid in extraLang) {
              if (!langDic[eid] || langDic[eid] === "武学" || langDic[eid] === "武学口诀") {
                langDic[eid] = extraLang[eid];
              }
            }
          }
          // 兜底：任何 skill/skill_Trick 行缺名字时给一个可读名称，避免
          // 客户端 getText(undefined) 产生空口诀并卡死。保留原 nameID，
          // 这样之后 lang_extra 还能覆盖成正确名字。
          if (skills) for (var s2 in skills) {
            var sr = skills[s2];
            if (!sr) continue;
            if (!sr.Name) {
              sr.Name = "bz_skill_" + s2;
              if (langDic) langDic[sr.Name] = "武学";
            } else if (langDic && !langDic[sr.Name]) {
              langDic[sr.Name] = "武学";
            }
          }
          if (tricks) for (var t2 in tricks) {
            var tr = tricks[t2];
            if (!tr) continue;
            if (!tr.nameID) {
              tr.nameID = "bz_trick_" + t2;
              if (langDic) langDic[tr.nameID] = "武学口诀";
            } else if (langDic && !langDic[tr.nameID]) {
              langDic[tr.nameID] = "武学口诀";
            }
          }
          BZ_SKILL_CATALOG_DONE = true;
          console.log("[harness] skill catalog merged", Object.keys(addSkills).length, Object.keys(addTricks).length);
        } catch (e) {
          BZ_SKILL_CATALOG_DONE = true;
        }
      });
      return false;
    }
    setInterval(patchSkillCatalog, 1500);

    var BLACKWIND_BRIDGE_TASK = {
      TaskID: 100621,
      "Pre-Require": "1,100620,0|0",
      "Pre-Picture": [],
      Fight: 0,
      ReceiveNpc: 0,
      ReceiveDialog: [1006211],
      UnfinishDialog: 0,
      FinishDialog: [1006213],
      Requiretips: 1006217,
      Require: "0",
      SpRequire: "0",
      FinishNpc: 1023,
      Completetips: "1006215|100650|0",
      Picture: [],
      Reward: 0,
      likability: "0",
      Record: 1006216,
      Type: 1,
      Repeat: 0,
      Chain: 2,
      textdescribe: 0,
      transfer: [],
      map_guide: 0,
      task_begin: 0,
      receive_action: [],
      finish_action: [],
      ReceiveEvent: "0",
      CompletionEvent: "0",
      TaskType: 1,
      FriendBuff: "0",
      FriendAward: 0,
      track: 3,
      Fake_ReceiveNpc: 0,
      Fake_FinishNpc: 0,
      item_npc: 0,
      branchid: 0,
      chapterid: 0,
      roadAni: 0,
      clear_task: [],
      rogue_drop: "0"
    };
    var BLACKWIND_BRIDGE_DIALOG = {
      "1006211": { TalkID: 1006211, Dialog: "0,3,a1006211|1,1023,a1006212", music: "0", sound: "0", Choose: [] },
      "1006213": { TalkID: 1006213, Dialog: "0,3,a1006213|1,1023,a1006214", music: "0", sound: "0", Choose: [] },
      // 官方 2.4.7 表里缺失的“点击酒坛”任务对话；没有它会卡在拿不到烈酒。
      "100631": { TalkID: 100631, Dialog: "0,3,a100631", music: "0", sound: "0", Choose: [] },
      "100633": { TalkID: 100633, Dialog: "0,3,a100633", music: "0", sound: "0", Choose: [] }
    };
    var BLACKWIND_BRIDGE_LANG = {
      a1006211: "黑风寨的事已经了结，先回平安镇找镇长问问接下来的打算吧。",
      a1006212: "（镇长）你回来了？黑风寨那边没出什么大事吧？",
      a1006213: "镇长，黑风寨的事已经了结，接下来我该做什么？",
      a1006214: "回来得正好。少年英雄大会即将开幕，去报名试试吧。",
      "1006215": "回平安镇找镇长，继续主线剧情（少年英雄大会）",
      "1006216": "黑风寨的事告一段落。回平安镇找镇长，继续江湖主线。",
      "1006217": "回平安镇找镇长，继续主线剧情",
      a100631: "这坛酒……正好拿去灌醉二当家。",
      a100633: "酒坛里还有不少烈酒，先拿一瓶。"
    };
    var BLACKWIND_BRIDGE_PATCHED = false;
    function patchBlackwindBridge() {
      if (BLACKWIND_BRIDGE_PATCHED) return true;
      var CF = requireFn("CFMgr");
      var lang = getLang();
      if (!CF || !CF.dic || !CF.dic.tasknew || !lang || !lang.dic) return false;
      if (!CF.dic.dialog) CF.dic.dialog = {};
      for (var d in BLACKWIND_BRIDGE_DIALOG) CF.dic.dialog[d] = BLACKWIND_BRIDGE_DIALOG[d];
      CF.dic.tasknew["100621"] = BLACKWIND_BRIDGE_TASK;
      for (var k in BLACKWIND_BRIDGE_LANG) lang.dic[k] = BLACKWIND_BRIDGE_LANG[k];
      // 反派分支三个任务原本 Requiretips=0，任务栏只显示 0。用已有提示文本
      // 补成“找山寨大当家 / 和毒坛主对话 / 离开黑风寨”。
      try {
        if (CF.dic.tasknew["100600"]) CF.dic.tasknew["100600"].Requiretips = 100604;
        if (CF.dic.tasknew["100610"]) CF.dic.tasknew["100610"].Requiretips = 100614;
        if (CF.dic.tasknew["100620"]) CF.dic.tasknew["100620"].Requiretips = 100624;
        lang.dic["100604"] = "继续探查黑风寨的秘密";
        lang.dic["100614"] = "找山寨大当家";
        lang.dic["100624"] = "和毒坛主对话";
        if (!CF.dic.drop) CF.dic.drop = {};
        CF.dic.drop["100507"] = {
          ID: 100507, Item1: [4022, 1], probability1: 100,
          Item2: [], probability2: 0, Item3: [], probability3: 0,
          Item4: [], probability4: 0, Item5: [], probability5: 0, DropType: 0
        };
        // 丐帮调查尹风雷：105240 的奖励 105247 在 drop 表里缺失，
        // “写给尹风雷的信”4276 发不出来；105260 需要这封信才能完成。
        CF.dic.drop["105247"] = {
          ID: 105247, Item1: [4276, 1], probability1: 100,
          Item2: [], probability2: 0, Item3: [], probability3: 0,
          Item4: [], probability4: 0, Item5: [], probability5: 0, DropType: 0
        };
        // 105260 的完成对话 105263（“掀开垫子,放在下面……完美！”）在
        // 旧对话表里缺失，客户端会显示成“0”。补齐 105241/105243/105261/105263。
        var gaibangDialog = {
          "105241": "这座位可真豪华啊……掀开垫子找找……",
          "105243": "包小……不是，重金求子……不是，密信—除了尹风雷谁看谁是小狗……？应该是这封了,好可怕……",
          "105261": "把信按原来的痕迹叠好.",
          "105263": "掀开垫子,放在下面……完美！"
        };
        for (var gd in gaibangDialog) {
          if (!CF.dic.dialog[gd]) {
            CF.dic.dialog[gd] = {
              TalkID: Number(gd), Dialog: "0,3," + gd,
              music: "0", sound: "0", Choose: []
            };
          }
          if (!lang.dic[gd]) lang.dic[gd] = gaibangDialog[gd];
        }
        // 通用兜底：任务引用的 ReceiveDialog/FinishDialog/UnfinishDialog
        // 在旧 dialog 表里缺失时，如果 lang 表里有同 ID 文本，就补一条
        // 旁白对话。藏锋 107201/107203/107213/107223/107233/107243/
        // 107253 等“对话变 0”的问题都是这样来的。
        try {
          var taskRows = CF.dic.tasknew || {};
          for (var tk in taskRows) {
            var task = taskRows[tk];
            if (!task) continue;
            var dlgIds = [];
            if (Array.isArray(task.ReceiveDialog)) dlgIds = dlgIds.concat(task.ReceiveDialog);
            if (Array.isArray(task.FinishDialog)) dlgIds = dlgIds.concat(task.FinishDialog);
            if (task.UnfinishDialog) dlgIds.push(task.UnfinishDialog);
            for (var di = 0; di < dlgIds.length; di++) {
              var did = Number(dlgIds[di]) || 0;
              if (!did) continue;
              if (CF.dic.dialog[did]) {
                // 有些旧对话行最后一段是 ,0 或引用不存在的 lang，客户端
                // 就会显示“0”。这里改成旁白兜底。
                try {
                  var dstr = String(CF.dic.dialog[did].Dialog || "");
                  var lastPart = dstr.split("|").pop();
                  var lastLang = lastPart.split(",").pop();
                  if (lastLang === "0" || !lang.dic[lastLang]) {
                    CF.dic.dialog[did].Dialog = "0,3," + did;
                    if (!lang.dic[did]) lang.dic[did] = "……";
                  }
                } catch (e0) {}
                continue;
              }
              if (!lang.dic[did]) lang.dic[did] = "……";
              CF.dic.dialog[did] = {
                TalkID: did, Dialog: "0,3," + did,
                music: "0", sound: "0", Choose: []
              };
            }
          }
        } catch (e) {}
        // 口诀名兜底：skill_Trick 的名字字段是 nameID，不是 Name。旧
        // 2.4.7 lang 表缺很多热更口诀名，无量书阁会显示空名字并卡死。
        try {
          var trickRows = CF.dic.skill_Trick || {};
          for (var trid in trickRows) {
            var tr = trickRows[trid];
            if (tr && (!tr.nameID || !lang.dic[tr.nameID])) {
              var tkey = "bz_trick_" + trid;
              tr.nameID = tkey;
              if (!lang.dic[tkey]) lang.dic[tkey] = "武学口诀";
            }
          }
          var skillRows = CF.dic.skill || {};
          for (var skid in skillRows) {
            var sk = skillRows[skid];
            if (sk && (!sk.Name || !lang.dic[sk.Name])) {
              var skey = "bz_skill_" + skid;
              sk.Name = skey;
              if (!lang.dic[skey]) lang.dic[skey] = "武学";
            }
          }
        } catch (e) {}
        // 油布卷轴阅读后（5039），清掉客户端残留的 106680 状态并刷新
        // 荷花机关任务。服务端已经清过，但客户端要等下一次 LoadGame 才更新。
        try {
          var MC0 = requireFn("MessageCenter");
          var MCc = MC0 && (MC0.MessageCenter || MC0.default);
          if (MCc && typeof MCc.on === "function" && !MCc.__bzOilScrollHook) {
            MCc.__bzOilScrollHook = true;
            MCc.on("User.useItem", function (t, e) {
              if (!e || Number(e.itemID) !== 5039) return;
              setTimeout(function () {
                try {
                  var Rm = requireFn("RoleBaseInfo");
                  var R = Rm && Rm.RoleBaseInfo;
                  if (R) {
                    if (R.finishTaskObj) delete R.finishTaskObj[106680];
                    if (R.requireTaskObj) delete R.requireTaskObj[106680];
                    if (Array.isArray(R.taskOrder)) {
                      R.taskOrder = R.taskOrder.filter(function (x) { return Number(x) !== 106680; });
                    }
                  }
                  // 不要在这里直接弹 106680 的任务框：油布卷轴刚用完时
                  // ReceiveDialog 是空的，会在原地弹一个空白框。真正触发
                  // 留给琅琊山荷花点的任务入口，由下面的 finish-dialog patch
                  // 显示 106683 并完成任务。
                } catch (err) {}
              }, 500);
            });
          }
        } catch (e) {}
        // 106680 荷花机关：旧任务的 Pre-Require 要求两个狼分支都完成，
        // 只走单线的存档永远不会触发。这里放宽为 0，进琅琊山道荷花边
        // 时由地图触发点弹出“哎？前面没路了？”。
        try {
          if (CF.dic.tasknew && CF.dic.tasknew["106680"]) {
            CF.dic.tasknew["106680"]["Pre-Require"] = "0";
            // 106680 的 ReceiveDialog 是空数组，直接走接任务流程会弹
            // 空白任务框并卡住。用 FinishDialog 106683 兜底；正常情况下
            // 下面的 patch 会把它当“完成”任务处理。
            if (!Array.isArray(CF.dic.tasknew["106680"].ReceiveDialog) ||
                CF.dic.tasknew["106680"].ReceiveDialog.length === 0) {
              CF.dic.tasknew["106680"].ReceiveDialog = [106683];
            }
          }
        } catch (e) {}
        // 106680 荷花机关：地图触发点目前按“接任务”打开任务框，但这条
        // 任务的剧情在 FinishDialog(106683)，ReceiveDialog 为空，所以会
        // 显示空白框。这里把 106680 的接任务入口改成完成入口：显示
        // 106683 的五句荷花剧情，关闭后直接 reqFinishTaskMsg 完成任务，
        // 下一环 106690 才能正常出现在 10643 身上。
        var LANGYA_LOTUS_PATCHED = false;
        function patchLangyaLotusTask() {
          if (LANGYA_LOTUS_PATCHED || window.__bzLangyaLotusPatched) return true;
          // reqTaskCheckUI/finishTaskCheckUI 在 TaskSystemMgr，不在 TaskModel。
          var M = requireFn("TaskSystemMgr");
          var TM = M && (M.TaskSystemMgr || M.default || M);
          if (!TM || typeof TM.reqTaskCheckUI !== "function" ||
              typeof TM.finishTaskCheckUI !== "function") return false;
          LANGYA_LOTUS_PATCHED = true;
          window.__bzLangyaLotusPatched = true;
          var origReq = TM.reqTaskCheckUI;
          TM.reqTaskCheckUI = function (t) {
            try {
              if (t && t.taskObj && Number(t.taskObj.TaskID) === 106680) {
                t.npcState = 1;
                return TM.finishTaskCheckUI(t);
              }
            } catch (e) {}
            return origReq.apply(this, arguments);
          };
          console.log("[harness] langya lotus finish-dialog patch ready");
          return true;
        }
        setInterval(patchLangyaLotusTask, 1500);
        // 兜底：如果某个入口绕过 reqTaskCheckUI，直接 new 了 TaskFrameWork，
        // 也把 106680 强制成“完成”状态，保证关闭时走 reqFinishTaskMsg。
        function patchLangyaLotusFrame() {
          if (window.__bzLangyaLotusFramePatched) return true;
          var Fm = requireFn("TaskFrameWork");
          var F = Fm && (Fm.TaskFrameWork || Fm.default || Fm);
          if (!F || !F.prototype || typeof F.prototype.setDatas !== "function") return false;
          window.__bzLangyaLotusFramePatched = true;
          var origSet = F.prototype.setDatas;
          F.prototype.setDatas = function (t, e) {
            try {
              if (t && t.taskObj && Number(t.taskObj.TaskID) === 106680) t.npcState = 1;
            } catch (e0) {}
            return origSet.apply(this, arguments);
          };
          console.log("[harness] langya lotus frame guard ready");
          return true;
        }
        setInterval(patchLangyaLotusFrame, 1500);
        // 唐门入门链：300620 之后是 850530（ReceiveNpc/FinishNpc 都是 0 的
        // 纯剧情任务）。原版靠地图触发，离线版没有那个触发点，任务栏会
        // 停在“完成 300620”但不再弹 850530。这里在完成任务后读取
        // Completetips 的下一环，自动弹出无 NPC 的剧情任务；玩家关掉
        // 850531 后客户端会继续弹 850533 并完成 850530。
        function patchNextStoryTask() {
          if (window.__bzNextStoryPatched) return true;
          var M = requireFn("TaskSystemMgr");
          var TS = M && (M.TaskSystemMgr || M.default || M);
          if (!TS || typeof TS.nextTaskShow !== "function" ||
              typeof TS.reqTaskCheckUI !== "function") return false;
          window.__bzNextStoryPatched = true;
          var origNext = TS.nextTaskShow;
          TS.nextTaskShow = function (t) {
            var ret = origNext.apply(this, arguments);
            try {
              if (!t || !t.Completetips) return ret;
              var nextId = Number(String(t.Completetips).split("|")[1]) || 0;
              if (!nextId) return ret;
              // 只对“确实没有地图触发点”的唐门入门链 850530 自动接；
              // 其他 ReceiveNpc=0 的剧情任务必须等玩家走到地图点位/NPC，
              // 否则整章剧情会在原地自动播完（云梯/灵山这段就是这样）。
              if (nextId !== 850530) return ret;
              var CFm = requireFn("CFMgr");
              var Rm = requireFn("RoleBaseInfo");
              var R = Rm && Rm.RoleBaseInfo;
              var next = CFm && CFm.getTask ? CFm.getTask(nextId) : null;
              if (!next || !R) return ret;
              if (Number(next.ReceiveNpc) !== 0 || Number(next.FinishNpc) !== 0) return ret;
              if (R.finishTaskObj && R.finishTaskObj[nextId] !== undefined) return ret;
              if (R.requireTaskObj && R.requireTaskObj[nextId]) return ret;
              var rd = Array.isArray(next.ReceiveDialog) ? next.ReceiveDialog.length : 0;
              var fd = Array.isArray(next.FinishDialog) ? next.FinishDialog.length : 0;
              if (!rd && !fd) return ret;
              if (typeof TS.judgeTaskCondition === "function" &&
                  !TS.judgeTaskCondition(next["Pre-Require"])) return ret;
              var Lm = requireFn("LayerMgr");
              var L = Lm && (Lm.LayerMgr || Lm.default);
              if (L && L.popUpLayer && L.popUpLayer.children.some(function (c) {
                return c.getComponent && c.getComponent("TaskFrameWork");
              })) return ret;
              console.log("[harness] auto next story task", nextId, "after", t.TaskID);
              if (!rd && fd) {
                TS.finishTaskCheckUI({ npcState: 1, reqTaskObj: {}, taskObj: next });
              } else {
                TS.reqTaskCheckUI({ npcState: 2, reqTaskObj: {}, taskObj: next });
              }
            } catch (e) {}
            return ret;
          };
          console.log("[harness] next story task patch ready");
          return true;
        }
        setInterval(patchNextStoryTask, 1500);
        // 琅琊山/藏锋山庄的剧情道具在旧 item 表里缺失，客户端需要这些行
        // 才能把服务端奖励显示到背包里。
        var bzQuestItem = function (id, name, desc, effect) {
          return {
            ID: id, Condition1: [], Condition2: [], Condition3: [],
            Condition4: [], Condition5: [], Name: name, Description: desc,
            Type: 2, BuyPrice: 0, Price: 0, Effect: effect || 38,
            EquipType: 0, WeaponType: 0, Limit: 1,
            Property1: 0, Data1: 0, Property2: 0, Data2: 0,
            Property3: 0, Data3: 0, Property4: 0, Data4: 0,
            Property5: 0, Data5: 0, BuffSet: [], equip: 0, equip1: 0,
            equiplevel: 0, decomposition: 0, remain: 0, canwash: 1,
            fightcold: 3, cd_public: 0, wq_place: 0, combat_type: [],
            fuse: 0, name_add: 0, quality: 0, decompose: 0, save: 1,
            fightlimit: [], suicide: 0, fightarray: [], suitname: 0,
            weaponFightType: 0, weaponFightSkin: 0, SpecialData: [],
            DeleteDate: [], icon_item: "0", box_condition: "0"
          };
        };
        if (!CF.dic.item) CF.dic.item = {};
        var questItemRows = {
          "33448": bzQuestItem(33448, 33448, 38448), // 帅棋
          "33449": bzQuestItem(33449, 33449, 38449), // 鸢字令
          "34039": bzQuestItem(34039, 34039, 39039), // 油布卷轴
          "4438": bzQuestItem(4438, 33438, 38438, 13), // 百年灵芝
          "4432": bzQuestItem(4432, 33432, 38432, 3),  // 狼胆
          "4444": bzQuestItem(4444, 33444, 38444),     // 四叶草
          "4446": bzQuestItem(4446, 33446, 38446)      // 烧刀子
        };
        for (var qi in questItemRows) {
          if (!CF.dic.item[qi]) CF.dic.item[qi] = questItemRows[qi];
        }
        var questDropRows = {
          "106467": [[5039, 1], [4438, 1]],
          "106497": [[5039, 1], [4432, 1]],
          "107037": [[33448, 1]],
          "107067": [[33449, 1]],
          "106837": [[4444, 1]],
          "106977": [[4446, 1]],
          "105247": [[4276, 1]],
          "107207": [[4451, 1]],
          "107217": [[4452, 1]],
          "107227": [[4453, 1], [4455, 1]],
          "107247": [[4454, 1], [4456, 1]],
          "105467": [[4277, 1]],
          "105877": [[4371, 1]]
        };
        for (var qd in questDropRows) {
          if (!CF.dic.drop[qd]) {
            var list = questDropRows[qd];
            var row = { ID: Number(qd), Item1: [], probability1: 0, Item2: [], probability2: 0, Item3: [], probability3: 0, Item4: [], probability4: 0, Item5: [], probability5: 0, DropType: 0 };
            for (var li = 0; li < list.length; li++) {
              row["Item" + (li + 1)] = list[li];
              row["probability" + (li + 1)] = 100;
            }
            CF.dic.drop[qd] = row;
          }
        }
        // 桃花源的任务提示原本全写成“继续和李显对话”，实际 NPC 是王娴。
        lang.dic["106844"] = "继续和王娴对话.（剧情任务）";
        lang.dic["106854"] = "继续和王娴对话.（剧情任务）";
        lang.dic["106864"] = "继续和王娴对话.（剧情任务）";
        lang.dic["106874"] = "继续和王娴对话.（剧情任务）";
        // 桃花源 106840：官方把“是啊~没有运气你怎么……”放在 FinishDialog，
        // 首次对话只播 ReceiveDialog，玩家会以为话说一半卡住。把两段合并
        // 到一次对话里，FinishDialog 改成一句收尾。
        try {
          var d841 = CF.dic.dialog["106841"];
          var d843 = CF.dic.dialog["106843"];
          if (d841 && d843 && d843.Dialog && String(d841.Dialog).indexOf(String(d843.Dialog)) < 0) {
            d841.Dialog = d841.Dialog + "|" + d843.Dialog;
          }
          lang.dic["a106843"] = "王娴：好了，别贫嘴了，快去忙你的吧。";
          CF.dic.dialog["106843"] = {
            TalkID: 106843, Dialog: "1,10685,a106843",
            music: "0", sound: "0", Choose: []
          };
        } catch (e) {}
        // 藏锋山庄砸墙成功对话在旧表里缺失时补一行。
        try {
          if (!CF.dic.dialog["107183"]) {
            CF.dic.dialog["107183"] = {
              TalkID: 107183, Dialog: "0,3,107183",
              music: "0", sound: "0", Choose: []
            };
          }
        } catch (e) {}
        // 铁锤等装备只要穿在身上也应满足任务“身上有铁锤”的判断。
        try {
          var Em = requireFn("EqUtils");
          var E = Em && (Em.EqUtils || Em.default);
          if (E && typeof E.getEquipOrUid === "function" && !E.__bzEquippedPatch) {
            E.__bzEquippedPatch = true;
            var origEq = E.getEquipOrUid;
            E.getEquipOrUid = function (id) {
              var r = origEq.apply(this, arguments);
              if (r) return r;
              try {
                var item = CF.getItem(Number(id), "item");
                if (item && Number(item.Type) === 1) {
                  // 已装备的同一件装备也算“身上有”。
                  var Um = requireFn("UserModel");
                  var U = Um && Um.UserModel;
                  var eq = U && U.entity && U.entity.getEquipment(item.EquipType);
                  if (eq && (Number(eq.id) === Number(id) || Number(eq.itemID) === Number(id))) {
                    return Number(eq.id) || Number(id);
                  }
                  // 背包里的普通装备（equipmentDic 以 UID 为 key）也要能找到。
                  var IMm = requireFn("InventoryModel");
                  var IM = IMm && (IMm.InventoryModel || IMm.default);
                  if (IM && IM.equipmentDic) {
                    for (var uid in IM.equipmentDic) {
                      var row = IM.equipmentDic[uid];
                      if (row && Number(row.itemID) === Number(id)) return Number(uid);
                    }
                  }
                }
              } catch (e) {}
              return r;
            };
          }
        } catch (e) {}
        // 钓鱼/挖矿用 InventoryDB.getItemQuantity(needitem) 检查工具；
        // 工具是 Type 1 装备，不会出现在 _itemObj 里。让 getItemNum 和
        // getSpecEqArrByItemID 能查到装备表里的同一件工具。
        try {
          var Rbase = requireFn("RoleBaseInfo").RoleBaseInfo;
          var IMm2 = requireFn("InventoryModel");
          var IM2 = IMm2 && (IMm2.InventoryModel || IMm2.default);
          if (IM2 && typeof IM2.getSpecEqArrByItemID === "function" && !IM2.__bzEquipLookup) {
            IM2.__bzEquipLookup = true;
            var origSpec = IM2.getSpecEqArrByItemID;
            IM2.getSpecEqArrByItemID = function (id) {
              var arr = origSpec.apply(this, arguments);
              if (arr && arr.length) return arr;
              var out = [];
              try {
                for (var uid in this.equipmentDic) {
                  var row = this.equipmentDic[uid];
                  if (row && Number(row.itemID) === Number(id)) {
                    out.push({ id: Number(uid), itemID: Number(id), numAttr: 0 });
                  }
                }
              } catch (e) {}
              return out.length ? out : null;
            };
          }
          if (Rbase && typeof Rbase.getItemNum === "function" && !Rbase.__bzEquipCount) {
            Rbase.__bzEquipCount = true;
            var origGetNum = Rbase.getItemNum;
            Rbase.getItemNum = function (id) {
              var v = origGetNum.apply(this, arguments);
              if (v > 0) return v;
              try {
                var IM3m = requireFn("InventoryModel");
                var IM3 = IM3m && (IM3m.InventoryModel || IM3m.default);
                var n = 0;
                if (IM3 && IM3.equipmentDic) {
                  for (var uid in IM3.equipmentDic) {
                    var row = IM3.equipmentDic[uid];
                    if (row && Number(row.itemID) === Number(id)) {
                      n += Math.max(1, Number(row.num) || 1);
                    }
                  }
                }
                return n;
              } catch (e) { return v; }
            };
          }
        } catch (e) {}
      } catch (e) {}
      try {
        CF.newTaskTable = CF.getTable("tasknew");
        CF.npcTask = {};
        if (typeof CF.setNpcOfTask === "function") CF.setNpcOfTask();
      } catch (e) {}
      // v0.1 卡住存档被重置时，登录后弹一次提示。
      try {
        var S = requireFn("SaveDataMgr");
        var SD = S && (S.SaveDataMgr || S.default);
        if (SD && typeof SD.updatePlayerData === "function" && !SD.__bzHeifengNotice) {
          SD.__bzHeifengNotice = true;
          var origUpdate = SD.updatePlayerData;
          SD.updatePlayerData = function (e) {
            // 登录流程会先处理 QUICK_LOGIN（没有 itemObj），它会把已经加载的
            // 背包清空；随后 USER_LOADGAME 才带 itemObj。这里在“没有 itemObj”
            // 的刷新里保留旧背包，避免第一次登录背包显示为空、任务物品被当成 0。
            var Rmod = requireFn("RoleBaseInfo");
            var RB = Rmod && Rmod.RoleBaseInfo;
            var preserveItems = !(e && Object.prototype.hasOwnProperty.call(e, "itemObj"));
            var itemSnapshot = null;
            if (preserveItems && RB && RB._itemObj) {
              itemSnapshot = {};
              for (var snapId in RB._itemObj) {
                if (RB._itemObj[snapId]) itemSnapshot[snapId] = RB._itemObj[snapId].numbers;
              }
            }
            var ret = origUpdate.apply(this, arguments);
            if (preserveItems && itemSnapshot) {
              for (var restoreId in itemSnapshot) {
                try { RB.setItem(Number(restoreId), Number(itemSnapshot[restoreId])); } catch (err0) {}
              }
            }
            try {
              if (e && e.heifengResetNotice) {
                var A = requireFn("Alert");
                var al = A && (A.default || A.Alert || A);
                if (al && typeof al.show === "function") {
                  setTimeout(function () {
                    al.show("检测到黑风寨剧情卡住，已重置黑风寨进度，请回黑风寨重新选择剧情。");
                  }, 2500);
                }
              }
              if (e && e.langyaResetNotice) {
                var A2 = requireFn("Alert");
                var al2 = A2 && (A2.default || A2.Alert || A2);
                if (al2 && typeof al2.show === "function") {
                  setTimeout(function () {
                    al2.show("检测到琅琊山剧情卡住，已把琅琊山进度回溯到山脚告示牌。请重新进入琅琊山触发剧情。");
                  }, 2500);
                }
              }
            } catch (err) {}
            // 首次登录时客户端可能还没准备好物品表，LoadGame 里的 itemObj
            // 会被丢掉，导致服务端已经补发的 4022 牢房钥匙 / 4028 烈酒
            // 在客户端显示为 0，任务无法完成。这里按服务端数量补齐缺失物品。
            try {
              if (e && e.itemObj && Object.keys(e.itemObj).length > 0) {
                var applyMissingItems = function () {
                  try {
                    var R = requireFn("RoleBaseInfo").RoleBaseInfo;
                    if (!R || typeof R.getItemNum !== "function" || typeof R.setItem !== "function") return;
                    for (var itemId in e.itemObj) {
                      var need = Number(e.itemObj[itemId]) || 0;
                      if (need > 0 && Number(R.getItemNum(Number(itemId))) < need) {
                        try { R.setItem(Number(itemId), need); } catch (err2) {}
                      }
                    }
                  } catch (err3) {}
                };
                setTimeout(applyMissingItems, 300);
                setTimeout(applyMissingItems, 1500);
                setTimeout(applyMissingItems, 4000);
              }
            } catch (err4) {}
            return ret;
          };
        }
      } catch (e) {}
      // 首次登录背包偶发为空：登录完成后主动向服务器拉一次轻量背包，
      // 再把缺失的物品按绝对数量补进 RoleBaseInfo。
      try {
        var MCinv = requireFn("MessageCenter");
        var MCi = MCinv && MCinv.MessageCenter;
        var applyInventory = function (e) {
          try {
            var payload = e && e["User.getInventory"] ? e["User.getInventory"] : e;
            var obj = payload && payload.itemObj;
            if (!obj) return;
            var R = requireFn("RoleBaseInfo").RoleBaseInfo;
            if (!R || typeof R.getItemNum !== "function" || typeof R.setItem !== "function") return;
            for (var itemId in obj) {
              var need = Number(obj[itemId]) || 0;
              if (need > 0 && Number(R.getItemNum(Number(itemId))) < need) {
                try { R.setItem(Number(itemId), need); } catch (err) {}
              }
            }
          } catch (err) {}
        };
        if (MCi && typeof MCi.on === "function") {
          MCi.on("User.getInventory", applyInventory);
          MCi.on("getInventory", applyInventory);
        }
        var invTimer = setInterval(function () {
          var R = requireFn("RoleBaseInfo").RoleBaseInfo;
          if (!R || !R.roleID) return;
          clearInterval(invTimer);
          var N = requireFn("NetMgr").NetMgr;
          if (N && N.http && typeof N.http.sendRequest === "function") {
            N.http.sendRequest("User.getInventory", {});
            setTimeout(function () {
              N.http.sendRequest("User.getInventory", {});
            }, 2000);
          }
        }, 800);
      } catch (e) {}
      BLACKWIND_BRIDGE_PATCHED = true;
      console.log("[heifeng] bridge task config injected");
      return true;
    }

    // -----------------------------------------------------------------------
    // 命中音效兜底：actconfig 里部分武学 hs=["0"]（天女鞭法、龙骨鞭法、
    // 梵音锁魂链等），真机/火柴人模式下完全没有命中声。按武器类型补默认音。
    // -----------------------------------------------------------------------
    var HIT_SFX_PATCHED = false;
    function patchHitSounds() {
      if (HIT_SFX_PATCHED) return true;
      var Smod = requireFn("SkillActionBase");
      var C = Smod && Smod.SkillActionBase;
      var CF = requireFn("CFMgr");
      var SMmod = requireFn("SoundMgr");
      var SM = SMmod && SMmod.SoundMgr;
      if (!C || !C.prototype || typeof C.prototype.playHitSfx !== "function"
        || !CF || typeof CF.getItem !== "function"
        || !SM || typeof SM.playEffect !== "function") return false;
      var defaults = {
        2: ["quan01"],
        4: ["quan01", "quan02", "quan03"],
        5: ["wuqihit1", "wuqihit2"],
        6: ["wuqihit1", "wuqihit2"],
        7: ["wuqihit1", "wuqihit2"],
        8: ["bianhit"],
        9: ["anqihit"]
      };
      var orig = C.prototype.playHitSfx;
      C.prototype.playHitSfx = function () {
        try {
          var info = this._actInfo;
          var hs = info && info.hs;
          var valid = Array.isArray(hs) && hs.length > 0 &&
            !(hs.length === 1 && String(hs[0]) === "0");
          if (!valid) {
            var skill = CF.getItem(this._skillID, "skill");
            var list = skill && defaults[Number(skill.Type)];
            if (list && list.length) {
              SM.playEffect("" + list[Math.floor(Math.random() * list.length)]);
              return;
            }
          }
        } catch (e) {}
        return orig.apply(this, arguments);
      };
      HIT_SFX_PATCHED = true;
      console.log("[harness] hit sound fallback ready");
      return true;
    }

    // -----------------------------------------------------------------------
    // 经济/经验即时刷新：服务端部分协议只回顶层 exp/coins/potential，
    // 不会走 note.ecch。统一在 MessageCenter 层兜底，避免角色面板停在 0。
    // -----------------------------------------------------------------------
    var EXP_REFRESH_PATCHED = false;
    function patchEconomyRefresh() {
      if (EXP_REFRESH_PATCHED) return true;
      var MCmod = requireFn("MessageCenter");
      var MC = MCmod && (MCmod.MessageCenter || MCmod.default);
      var Rmod = requireFn("RoleBaseInfo");
      var Umod = requireFn("UserModel");
      var R = Rmod && Rmod.RoleBaseInfo;
      var U = Umod && Umod.UserModel;
      if (!MC || typeof MC.dispatch !== "function" || !R || !U) return false;
      var orig = MC.dispatch;
      MC.dispatch = function (name, data) {
        var ret = orig.apply(this, arguments);
        try {
          var n = String(name || "");
          var isEconomy = n === "ecch" || n === "eco" || n === "ECONOMY_CHNG";
          var isUserAction = n.indexOf("User.") === 0;
          if ((isEconomy || isUserAction) && data && typeof data === "object") {
            var changed = false;
            if (isEconomy) {
              if (typeof data.exp === "number" && isFinite(data.exp)) {
                R.exp = data.exp;
                if (U.entity) U.entity.exp = data.exp;
                changed = true;
              }
              if (typeof data.coins === "number" && isFinite(data.coins)) {
                R.coins = data.coins;
                changed = true;
              }
              if (typeof data.ptt === "number" && isFinite(data.ptt)) {
                R.potentials = data.ptt;
                changed = true;
              }
              if (typeof data.potential === "number" && isFinite(data.potential)) {
                R.potentials = data.potential;
                changed = true;
              }
              if (typeof data.gold === "number" && isFinite(data.gold)) {
                R.gold = data.gold;
                changed = true;
              }
            } else {
              // 用户协议里的 gold/potential/exp 很多是“本次奖励”，不是当前总值。
              // 例如 User.EndPlayWooks 返回 gold=0/potential=奖励值，把它当总值
              // 会让打桩结束后金条/经验/潜能瞬间变成 0。只信任明确命名的总金币字段。
              if (typeof data.userGold === "number" && isFinite(data.userGold)) {
                R.gold = data.userGold;
                changed = true;
              }
              if (typeof data.curGold === "number" && isFinite(data.curGold)) {
                R.gold = data.curGold;
                changed = true;
              }
              if (n === "User.getNotice" && typeof data.gold === "number" && isFinite(data.gold)) {
                R.gold = data.gold;
                changed = true;
              }
            }
            // 所有响应里的 note.ecch / note.ivch 都按绝对值刷新一次。
            // 商城 onPaySuccess 会把“本次购买数量”误当总数写进背包，
            // 这里用服务端绝对数量覆盖，修复传世令牌/床升级不显示到账。
            var note = data.note;
            if (note && typeof note === "object") {
              var ec = note.ecch;
              if (ec && typeof ec === "object") {                if (typeof ec.gold === "number" && isFinite(ec.gold)) {
                  R.gold = ec.gold;
                  changed = true;
                }
                if (typeof ec.coins === "number" && isFinite(ec.coins)) {
                  R.coins = ec.coins;
                  changed = true;
                }
                if (typeof ec.exp === "number" && isFinite(ec.exp)) {
                  R.exp = ec.exp;
                  if (U.entity) U.entity.exp = ec.exp;
                  changed = true;
                }
                if (typeof ec.ptt === "number" && isFinite(ec.ptt)) {
                  R.potentials = ec.ptt;
                  changed = true;
                }
              }
              var ec2 = note.eco;
              if (ec2 && typeof ec2 === "object") {
                if (typeof ec2.gold === "number" && isFinite(ec2.gold)) {
                  R.gold = ec2.gold;
                  changed = true;
                }
                if (typeof ec2.yuanbao === "number" && isFinite(ec2.yuanbao)) {
                  R.yuanbao = ec2.yuanbao;
                  changed = true;
                }
                if (typeof ec2.coins === "number" && isFinite(ec2.coins)) {
                  R.coins = ec2.coins;
                  changed = true;
                }
                if (typeof ec2.ptt === "number" && isFinite(ec2.ptt)) {
                  R.potentials = ec2.ptt;
                  changed = true;
                }
                if (typeof ec2.exp === "number" && isFinite(ec2.exp)) {
                  R.exp = ec2.exp;
                  if (U.entity) U.entity.exp = ec2.exp;
                  changed = true;
                }
              }
              var iv = note.ivch;
              if (iv && typeof iv === "object") {
                for (var itemId in iv) {
                  var itemNum = Number(iv[itemId]);
                  if (itemNum >= 0) {
                    // 服务端 ivch 是“绝对数量”。RoleBaseInfo.setItem 是
                    // “增加数量”，旧代码把绝对值当增量加，买 1 个会变成
                    // 2 倍/3 倍；买装备时还会写出一条 numbers=0 的假道具，
                    // 让 getItemNum 提前返回 0（钓鱼竿/矿工锄就是这样失效）。
                    // 这里改用 InventoryModel.setItem（<=0 时会删除），绝对刷新。
                    try {
                      var IMsetm = requireFn("InventoryModel");
                      var IMset = IMsetm && (IMsetm.InventoryModel || IMsetm.default);
                      if (IMset && typeof IMset.setItem === "function") {
                        IMset.setItem(Number(itemId), itemNum);
                      } else if (itemNum > 0 && R.setItem) {
                        R.setItem(Number(itemId), itemNum);
                      }
                    } catch (e2) {}
                  }
                }
                changed = true;
              }
              // 杂货铺买装备：服务端只回 note.eqch，BUY_SHOP_ITEM 原生
              // 回调不会应用它。这里补发 eqch 事件，让装备表真正收到。
              var eq = note.eqch;
              if (eq && typeof eq === "object" &&
                  (n === "User.buyShopItem" || n === "User.acceptTask")) {
                try {
                  // 同一条 eqch 可能被重复派发；对已在 equipmentDic 里且
                  // itemID 相同的 UID 直接跳过，避免 equipByItemID 重复，
                  // 导致角色面板把一件装备显示成 2 件/3 件。
                  var IMmod = requireFn("InventoryModel");
                  var IM = IMmod && (IMmod.InventoryModel || IMmod.default);
                  var filtered = {};
                  for (var eu in eq) {
                    var exist = IM && IM.equipmentDic && IM.equipmentDic[eu];
                    var newId = Array.isArray(eq[eu]) && Array.isArray(eq[eu][1])
                      ? Number(eq[eu][1][1]) : 0;
                    if (exist && Number(exist.itemID) === newId) continue;
                    filtered[eu] = eq[eu];
                  }
                  if (Object.keys(filtered).length > 0) orig.call(MC, "eqch", filtered);
                } catch (e3) {}
                changed = true;
              }
            }
            if (changed) {
              orig.call(MC, "updatePlayerEvent", null);
              orig.call(MC, "changRoleInfo", null);
            }
          }
        } catch (e) {}
        return ret;
      };
      EXP_REFRESH_PATCHED = true;
      console.log("[harness] economy/exp refresh patch ready");
      return true;
    }

    // -----------------------------------------------------------------------
    // 锦衣卫/唐门进阶门派商店。2.4.7 的 startres 只带基础门派 sect_shop，
    // 客户端又直接读本地表，所以这里把 4.x 的 ge_shop 行注入 CFMgr。
    // -----------------------------------------------------------------------
    var ADVANCED_SHOP = null;
    var ADVANCED_SHOP_LOADING = false;
    var ADVANCED_SHOP_APPLIED = false;
    function loadAdvancedShop() {
      if (ADVANCED_SHOP || ADVANCED_SHOP_LOADING) return;
      ADVANCED_SHOP_LOADING = true;
      fetch("/src/advanced_sect_shop.json", { cache: "no-store" })
        .then(function (res) { return res.ok ? res.json() : null; })
        .then(function (json) { ADVANCED_SHOP = json || null; })
        .catch(function () { ADVANCED_SHOP = null; });
    }
    function installAdvancedSectShop() {
      if (ADVANCED_SHOP_APPLIED) return true;
      loadAdvancedShop();
      if (!ADVANCED_SHOP) return false;
      var CF = requireFn("CFMgr");
      if (!CF || typeof CF.getTable !== "function") return false;
      var table = CF.getTable("sect_shop");
      if (!table || !table["1"]) return false;
      for (var id in ADVANCED_SHOP) table[id] = ADVANCED_SHOP[id];
      ADVANCED_SHOP_APPLIED = true;
      console.log("[harness] advanced sect shop installed", Object.keys(ADVANCED_SHOP).length);
      return true;
    }
    window.__installAdvancedSectShop = function () {
      ADVANCED_SHOP_APPLIED = false;
      return installAdvancedSectShop();
    };

    // -----------------------------------------------------------------------
    // 伙伴系统配置（4.x 热更包）：2.4.7 的客户端资源里没有
    // Friend_attribute / Friend_tree，伙伴面板和伙伴战斗都会取不到数据。
    // 这里从 /configs_new2 拉取并注入 CFMgr.dic，服务端也读过同一份表。
    // -----------------------------------------------------------------------
    var PARTNER_CFG = null;
    var PARTNER_CFG_LOADING = false;
    var PARTNER_CFG_APPLIED = false;
    function loadPartnerConfigs() {
      if (PARTNER_CFG || PARTNER_CFG_LOADING) return;
      PARTNER_CFG_LOADING = true;
      function grab(name) {
        return fetch("/configs_new2/" + name + ".json", { cache: "no-store" })
          .then(function (r) { return r.ok ? r.json() : null; })
          .catch(function () { return null; });
      }
      Promise.all([
        grab("Friend"), grab("Friend_attribute"), grab("Friend_tree"),
        grab("Friend_skill"), grab("friend_affection"), grab("skill")
      ]).then(function (arr) {
        PARTNER_CFG = {
          Friend: arr[0], Friend_attribute: arr[1], Friend_tree: arr[2],
          Friend_skill: arr[3], friend_affection: arr[4], skill: arr[5]
        };
        setInterval(function () { try { mergePartnerTables(); } catch (e) {} }, 1500);
      }).catch(function () { PARTNER_CFG = null; });
    }
    function installPartnerConfigs() {
      if (true) return true;
      if (PARTNER_CFG_APPLIED) return true;
      loadPartnerConfigs();
      if (!PARTNER_CFG || !PARTNER_CFG.Friend || !PARTNER_CFG.Friend_attribute) return false;
      mergePartnerTables();
      PARTNER_CFG_APPLIED = true;
      window.__bzPartnerApplied = true;
      console.log("[harness] partner configs installed",
        Object.keys(PARTNER_CFG.Friend).length, "friends",
        Object.keys(PARTNER_CFG.Friend_attribute).length, "attrs");
      return true;
    }

    function mergePartnerTables() {
      if (!PARTNER_CFG) return;
      var CF = null;
      try { CF = requireFn("CFMgr"); } catch (e) {}
      if (!CF || !CF.dic) return;
      function merge(name, src) {
        if (!src) return;
        var table = CF.dic[name] || (CF.dic[name] = {});
        for (var key in src) if (!table[key]) table[key] = src[key];
      }
      merge("Friend", PARTNER_CFG.Friend);
      merge("Friend_attribute", PARTNER_CFG.Friend_attribute);
      merge("Friend_tree", PARTNER_CFG.Friend_tree);
      merge("Friend_skill", PARTNER_CFG.Friend_skill);
      if (PARTNER_CFG.friend_affection) merge("friend_affection", PARTNER_CFG.friend_affection);
      merge("skill", PARTNER_CFG.skill);
    }

    var PARTNER_BATTLE_GUARD = false;
    function patchPartnerBattleGuard() {
      if (true) return true;
      if (PARTNER_BATTLE_GUARD) return true;
      var mod = null;
      try { mod = requireFn("MadUtils"); } catch (e) {}
      var utils = mod && (mod.MadUtilsTS || mod.MadUtils || mod.default || mod);
      if (!utils || typeof utils.createPlayerBattleEntity !== "function") return false;
      if (utils.__bzPartnerGuard) { PARTNER_BATTLE_GUARD = true; return true; }
      utils.__bzPartnerGuard = true;
      var orig = utils.createPlayerBattleEntity;
      utils.createPlayerBattleEntity = function () {
        // 客户端配置可能在登录后被重新加载，Friend 表会被旧表覆盖。
        // 每次创建战斗实体前再补一次伙伴表，确保 54 号等伙伴存在。
        try { mergePartnerTables(); } catch (e) {}
        return orig.apply(this, arguments);
      };
      PARTNER_BATTLE_GUARD = true;
      console.log("[harness] partner battle guard ready");
      return true;
    }

    // 主界面伙伴入口：原版在成就按钮（achieveBtn）上面，但 2.4.7 的主界面
    // prefab 里没有 FriendButton 节点。这里在 HomeMainUI 初始化时动态补一个
    // 按钮，点击走原版 onPartnerTeam -> PartnerNewModel.reqGetFriendPartner。
    var PARTNER_ENTRY_PATCHED = false;
    function patchPartnerEntry() {
      if (true) return true;
      if (PARTNER_ENTRY_PATCHED) return true;
      var mod = null;
      try { mod = requireFn("UIComponent"); } catch (e) {}
      var U = mod && (mod.UIComponent || mod.default || mod);
      if (!U || !U.prototype || typeof U.prototype.getPathByNode !== "function") {
        try {
          var mod2 = requireFn("HomeMainUI");
          var U2 = mod2 && (mod2.HomeMainUI || mod2.default || mod2);
          if (U2 && U2.prototype && typeof U2.prototype.getPathByNode === "function") U = U2;
        } catch (e) {}
      }
      if (!U || !U.prototype || typeof U.prototype.getPathByNode !== "function") return false;
      if (U.prototype.__bzPartnerEntry) return true;
      U.prototype.__bzPartnerEntry = true;
      var orig = U.prototype.getPathByNode;
      U.prototype.getPathByNode = function (path) {
        var node = orig.apply(this, arguments);
        if (node) return node;
        if (String(path).slice(-12) !== "FriendButton") return node;
        try {
          var parts = String(path).split("/");
          parts.pop();
          var parent = orig.call(this, parts.join("/"));
          if (!parent) return node;
          var btn = new cc.Node("FriendButton");
          parent.addChild(btn);
          btn.setContentSize(cc.size(96, 96));
          var achieve = orig.call(this, "UINode/downContainer/lLayout/achieveBtn");
          var sf = null;
          if (achieve) {
            var asp = achieve.getComponent(cc.Sprite);
            if (asp) sf = asp.spriteFrame;
          }
          var sp = btn.addComponent(cc.Sprite);
          if (sf) sp.spriteFrame = sf;
          btn.addComponent(cc.Button);
          var labelNode = new cc.Node("Label");
          labelNode.parent = btn;
          var label = labelNode.addComponent(cc.Label);
          label.string = "伙伴";
          label.fontSize = 20;
          label.lineHeight = 22;
          labelNode.setPosition(0, -32);
          var cover = new cc.Node("cover");
          cover.parent = btn;
          var play = new cc.Node("playNode");
          play.parent = cover;
          var moren = new cc.Node("morenIcon");
          moren.parent = btn;
          if (achieve && achieve.parent) {
            btn.setSiblingIndex(achieve.getSiblingIndex());
            btn.setPosition(achieve.x, achieve.y + 100);
          }
          // HomeMainUI 初始化时会在 getPathByNode 之后把 FriendButton
          // 设为 checkParterStateArr() 的结果；旧存档没有伙伴数据时这里会
          // 被关掉。延迟一帧强制打开，保证入口可见。
          btn.runAction(cc.sequence(cc.delayTime(0.2), cc.callFunc(function () {
            btn.active = true;
          })));
          console.log("[harness] partner entry button created");
          return btn;
        } catch (e) {
          return node;
        }
      };
      PARTNER_ENTRY_PATCHED = true;
      window.__bzPartnerEntry = true;
      setInterval(function () {
        try {
          var scene = cc.director.getScene();
          if (!scene) return;
          var found = null;
          (function walk(n) {
            if (found) return;
            if (n.name === "FriendButton") { found = n; return; }
            for (var i = 0; i < n.children.length; i++) walk(n.children[i]);
          })(scene);
          if (found && !found.active) found.active = true;
        } catch (e) {}
      }, 1000);
      return true;
    }

    // -----------------------------------------------------------------------
    // 岁相 Boss：自定义 NPC / fightarray / 武学。服务端与客户端共用
    // src/suixiang_boss.json；客户端在配置加载后注入 CFMgr 的四张表。
    // -----------------------------------------------------------------------
    var SUIXIANG_DATA = null;
    var SUIXIANG_DATA_LOADING = false;
    var SUIXIANG_DATA_APPLIED = false;

    function loadSuixiangData() {
      if (SUIXIANG_DATA || SUIXIANG_DATA_LOADING) return;
      SUIXIANG_DATA_LOADING = true;
      fetch("/src/suixiang_boss.json", { cache: "no-store" })
        .then(function (res) { return res.ok ? res.json() : null; })
        .then(function (json) { SUIXIANG_DATA = json || null; })
        .catch(function () { SUIXIANG_DATA = null; });
    }

    function installSuixiangData() {
      if (SUIXIANG_DATA_APPLIED) return true;
      loadSuixiangData();
      if (!SUIXIANG_DATA) return false;
      var CF = requireFn("CFMgr");
      var lang = getLang();
      if (!CF || typeof CF.getTable !== "function" || !lang || !lang.dic) return false;
      var tables = [
        ["npc", SUIXIANG_DATA.npc],
        ["fightarray", SUIXIANG_DATA.fightarray],
        ["skill", SUIXIANG_DATA.skills],
        ["feat", SUIXIANG_DATA.feats]
      ];
      for (var i = 0; i < tables.length; i++) {
        var name = tables[i][0], rows = tables[i][1];
        if (!rows) continue;
        var table = CF.getTable(name);
        if (!table) return false;
        for (var id in rows) table[id] = rows[id];
      }
      for (var lid in (SUIXIANG_DATA.lang || {})) lang.dic[lid] = SUIXIANG_DATA.lang[lid];
      SUIXIANG_DATA_APPLIED = true;
      console.log("[harness] suixiang data installed",
        Object.keys(SUIXIANG_DATA.skills || {}).length);
      return true;
    }
    window.__installSuixiangData = function () {
      SUIXIANG_DATA_APPLIED = false;
      return installSuixiangData();
    };

    // -----------------------------------------------------------------------
    // 战神戟法（棍法）
    // The retail 4.x config set ships this skill as id 2559 but the APK's
    // lang table only has placeholder text ("dmjzsm2").  Localize the skill,
    // its four active skills and the two hit names, and expose all four
    // ultimates in the native ultimate pane.  The APK has no Gunzhanshen
    // spine assets, so the action animation reuses the existing 燎原枪法
    // (gunciqiang) animation; MoveEffect/AtkEffect assets are present.
    // -----------------------------------------------------------------------
    var zhanshenPatched = false;
    var retailPatched = false;
    var ZHANSHEN_IDS = ["2559", "2560", "2561", "2562", "2563", "2578", "2579", "2564"];
    // Arts that exist in the old startres but must be re-read from the 4.x
    // table (their old rows are level-gated placeholders or lack the 4.x
    // text/act data).
    var RETAIL_FORCE_IDS = ["1983", "1984", "1985", "1986", "1988",
      "2593", "2594", "2595", "2836", "2837", "2838"];
    var zhanshenTables = null;
    // Official 4.x text for 战神戟法 and its six illustration entries.
    var zhanshenTexts = {
      "6016568": "战神戟法",
      "6016569": "横扫千军",
      "6016570": "穿心一刺",
      "6016571": "无双乱舞",
      "6016572": "辕门射戟",
      "6018285": "战戟横挑",
      "6018286": "神威震慑",
      "6017903": "飞将出阵",
      "6017904": "困兽犹斗",
      "6017905": "戟定乾坤",
      "6017906": "破阵惊雷",
      "6017907": "裂穹一戟",
      "6017908": "睥睨天下",
      "6017915": "战戟横挑",
      "6017916": "神威震慑",
      "6017898": "战神所创戟法，以战魂入戟，越战越勇。\r\n  【伤害】3,【命中】3,【招架】2,【臂力加成】很多,【领悟难度】2\r\n绝招：【横扫千军】【穿心一刺】",
      "6017899": "近战全体，9命中，4回合冷却，耗内400。释放后获得1层战魂。",
      "6017900": "远程单体，无法格挡，免疫封穴，10命中，5回合冷却，耗内600。释放后驱散自身负面状态并获得2层战魂。",
      "6017901": "仅无双状态可用。近战全体，11命中，3回合冷却，耗内400，命中后附加3回合怯懦。",
      "6017902": "仅无双状态可用。远程单体，必中，3回合冷却，耗内600，附加4回合流血。",
      "6018287": "普攻后概率追加一次战戟横挑；命中后叠加1层战魂，并有几率附加1回合流血。",
      "6018288": "无双状态下普攻必定追加神威震慑；命中后叠加1层战魂并附加1回合流血。",
      "6017909": "近战单体，直取敌人要害。",
      "6017910": "近战单体，以戟势压制敌人。",
      "6017911": "近战单体，横扫敌阵。",
      "6017912": "近战单体，戟出如雷。",
      "6017913": "近战单体，一戟裂空。",
      "6017914": "近战单体，睥睨天下。",
      "6017917": "追击：近战单体，无法格挡，无视识破。",
      "6017918": "无双追击：近战单体，无法格挡，无视识破。",
      "6017919": "横扫千军：近战全体。",
      "6017920": "穿心一刺：远程单体。",
      "6017921": "无双乱舞：近战全体。",
      "6017922": "辕门射戟：远程单体。"
    };

    function zhanshenClone(v) {
      return v == null ? v : JSON.parse(JSON.stringify(v));
    }

    // 4.x skills can reference attributes (e.g. 59) that the 2.4.7 client has
    // no entry for in id2AttributeDic.  The damage code calls
    // getBasicValue() on them and throws, aborting the whole attack.  Drop
    // only those unsupported bonus rows; normal 1..21 attributes stay intact.
    function sanitizeFeatAttributes(row) {
      if (!row) return row;
      var basic = null;
      try { basic = requireFn("CFMgr").getTable("basic_attribute"); } catch (e) {}
      var allowed = {};
      if (basic) for (var bk in basic) allowed[String(bk)] = true;
      var special = { "6": 1, "11": 1, "16": 1, "17": 1 };
      for (var f = 1; f <= 3; f++) {
        var field = "Attribute" + f + "AddDamege";
        var arr = row[field];
        if (Array.isArray(arr) && arr.length > 1) {
          var aid = String(arr[0]);
          if (!allowed[aid] && !special[aid]) row[field] = [];
        }
      }
      return row;
    }

    // The newer client ships the halberd as singlebattle/weapons/wuqi_60,
    // while the old PlayerActor still asks coloravatars for
    // roleSpine/common/60_acc(_atlas).  Alias the two so the 4.x skill can be
    // rendered by the 2.4 client instead of crashing on a missing atlas.
    function patchZhanshenWeaponAtlas() {
      if (!cc || !cc.assetManager) return;
      var cb = cc.assetManager.getBundle("coloravatars");
      if (!cb || cb.__zhanshenWeaponAlias) return;
      var origGet = cb.get;
      cb.get = function (path, type) {
        var value = origGet.call(this, path, type);
        if (value) return value;
        if (path !== "roleSpine/common/60_acc_atlas" && path !== "roleSpine/common/60_acc") {
          return value;
        }
        var sb = cc.assetManager.getBundle("singlebattle");
        if (!sb) return value;
        var src = path.indexOf("_atlas") >= 0 ? "weapons/wuqi_60_atlas" : "weapons/wuqi_60";
        value = sb.get(src, type);
        if (value && path.indexOf("_atlas") >= 0 && typeof value.text === "string") {
          value.text = value.text.split("wuqi_60.png").join("60_acc.png");
        }
        return value;
      };
      cb.__zhanshenWeaponAlias = true;
    }

    // The 4.x materia system stores inlaid crystal ids as the 4th element of
    // playerEquip[uid].  The 2.4.7 InventoryModel.parseEq only reads [0..2],
    // so copy it across for the DemonModel / CrystalInlay UI.
    var crystalPatched = false;
    function patchCrystalInventory() {
      if (crystalPatched) return true;
      var mod = requireFn("InventoryModel");
      var IM = mod && mod.InventoryModel;
      if (!IM || typeof IM.parseEq !== "function") return false;
      var orig = IM.parseEq;
      IM.parseEq = function (t, e) {
        var o = orig.call(this, t, e);
        if (e && e[3]) o.crystalIds = e[3];
        if (e && e[4]) o.weaponSkinId = e[4];
        return o;
      };
      crystalPatched = true;
      return true;
    }

    // Effect 79 is another "choose one" container (秘银/乌金武器自选箱).  The
    // retail client only routes Effect 18 into SelectItemReward, so send 79
    // through the same request path.
    var effect79Patched = false;
    function patchEffect79Inventory() {
      if (effect79Patched) return true;
      var mod = requireFn("InventoryModel");
      var IM = mod && mod.InventoryModel;
      if (!IM || typeof IM.useItemFunc !== "function"
        || typeof IM.reqGetItemBox !== "function") return false;
      var orig = IM.useItemFunc;
      IM.useItemFunc = function (itemID, effect, num, batch) {
        if (Number(effect) === 79) {
          this.reqGetItemBox(Number(itemID));
          return true;
        }
        return orig.apply(this, arguments);
      };
      effect79Patched = true;
      return true;
    }

    // The server owns total game time / hunger / body shape.  Poll a tiny
    // read-only endpoint so the client's age and hunger bars keep moving while
    // the player is idling in town.
    var worldClockPatched = false;
    function patchWorldClockSync() {
      if (worldClockPatched) return true;
      var PI = requireFn("PlayerInfo");
      if (!PI || !PI.playerInfo || !PI.playerInfo.entity) return false;
      worldClockPatched = true;
      setInterval(function () {
        fetch("/api/world-state", { cache: "no-store" })
          .then(function (r) { return r.json(); })
          .then(function (s) {
            var ent = PI.playerInfo && PI.playerInfo.entity;
            if (!ent || !s) return;
            var oldAge = ent.age.finalValue;
            var oldBody = ent.numStuffed;
            if (typeof s.gtime === "number") ent.totalGameTime.gameTime = s.gtime;
            if (typeof s.hunger === "number") ent.hunger.remaining = s.hunger;
            if (typeof s.nhgtimes === "number") ent.numStuffed = s.nhgtimes;
            var changed = ent.age.finalValue !== oldAge || ent.numStuffed !== oldBody;
            if (changed) {
              var MC = requireFn("MessageCenter").MessageCenter;
              var E = requireFn("EvName").EvName;
              MC.dispatch(E.UPDATE_PLAYER_EVENT, { type: 0 });
            }
          })
          .catch(function () {});
      }, 60000);
      return true;
    }

    // The activity panel is built from active_order, not only from the
    // getAllActivity id list.  Remove the 签到/七日登录 entries from both
    // tables so the tab cannot be opened.
    function hideSigninActivity() {
      var CF = requireFn("CFMgr");
      if (!CF || typeof CF.getTable !== "function") return false;
      var Lang = requireFn("LangMgr");
      var text = function (id) {
        try { return Lang && Lang.getText ? String(Lang.getText(id)) : ""; }
        catch (e) { return ""; }
      };
      var order = CF.getTable("active_order");
      if (order) {
        for (var k in order) {
          var row = order[k];
          var active = Number(row && row.active) || 0;
          var number = Number(row && row.number) || 0;
          var label = text(row && row.name);
          if (active === 9 || active === 19 || number === 1009
            || label.indexOf("签到") >= 0 || label.indexOf("七日登录") >= 0) {
            delete order[k];
          }
        }
      }
      var act = CF.getTable("active");
      if (act) { delete act["9"]; delete act["19"]; }
      return true;
    }

    // Equipping a skill triggers the client's EQUIPED_SKILL_CHANGE handler,
    // which loops every entry in QualitySkillMap and calls
    // skill.removeAllSpellGroups().  A few "data skills" (special boss/sect
    // skills created by PlayerInfo.createDataSkill) do not inherit the
    // SpellGroup-based class, so that call throws and the UI freezes.  Give
    // those objects a working SpellGroup-compatible fallback.
    var skillGroupsPatched = false;
    function patchSkillSpellGroups() {
      if (skillGroupsPatched) return true;
      var UM = requireFn("UserModel");
      var entity = UM && UM.UserModel && UM.UserModel.entity;
      if (!entity || typeof entity.getSkill !== "function") return false;
      var proto = Object.getPrototypeOf(entity) || entity;
      if (proto && !proto.__spellGroupGuard) {
        var origGetSkill = proto.getSkill;
        proto.getSkill = function (id) {
          var skill = origGetSkill.call(this, id);
          if (skill && typeof skill.removeAllSpellGroups !== "function") {
            if (!Array.isArray(skill.spellGroups)) skill.spellGroups = [];
            skill.removeAllSpellGroups = function () {
              for (var i = 0; i < this.spellGroups.length; i++) {
                try { this.spellGroups[i].dispose(); } catch (e) {}
              }
              this.spellGroups = [];
            };
            skill.addSpellGroup = function (group) {
              this.spellGroups.push(group);
              try { group.apply(); } catch (e) {}
            };
          }
          return skill;
        };
        proto.__spellGroupGuard = true;
      }
      // Also drop learned-trick ids that have no skill_Trick row, otherwise the
      // handler's slot.sort() dereferences a missing row and throws.
      var ST = requireFn("SkillTable");
      var knack = ST && ST.SkillTable && ST.SkillTable.skillknackmodel;
      var map = knack && knack.QualitySkillMap;
      if (!map) return false;
      var CF = requireFn("CFMgr");
      var tricks = CF && typeof CF.getTable === "function" ? CF.getTable("skill_Trick") : null;
      if (tricks) {
        for (var sid in map) {
          var slot = map[sid] && map[sid].slot;
          if (Array.isArray(slot)) {
            map[sid].slot = slot.filter(function (t) { return !!tricks[String(t)]; });
          }
        }
      }
      skillGroupsPatched = true;
      return true;
    }

    function loadZhanshenTables() {
      if (zhanshenTables) return Promise.resolve(zhanshenTables);
      var names = ["skill", "skill1", "illustartion", "buff", "ActconfigNew", "actconfig", "skill_condition"];
      return Promise.all([
        Promise.all(names.map(function (name) {
          return fetch("/configs_new3/" + name + ".json", { cache: "no-store" })
            .then(function (res) { return res.ok ? res.json() : {}; })
            .catch(function () { return {}; });
        })),
        fetch("/configs_new3/lang_zh.json", { cache: "no-store" })
          .then(function (res) { return res.ok ? res.json() : {}; })
          .catch(function () { return {}; }),
        // The 4.x desert maps reference NPC rows that the 2.4.7 APK's npc
        // table does not have.  Without them setRandNpcData crashes while
        // reading npc.order and the map stays on the loading screen.
        fetch("/configs_new2/npc.json", { cache: "no-store" })
          .then(function (res) { return res.ok ? res.json() : {}; })
          .catch(function () { return {}; }),
        fetch("/configs_new2/map.json", { cache: "no-store" })
          .then(function (res) { return res.ok ? res.json() : {}; })
          .catch(function () { return {}; })
      ]).then(function (all) {
        var rows = all[0] || [];
        zhanshenTables = {
          skill: rows[0] || {},
          feat: rows[1] || {},
          ill: rows[2] || {},
          buff: rows[3] || {},
          actNew: rows[4] || {},
          act: rows[5] || {},
          cond: rows[6] || {},
          lang: all[1] || {},
          npc: all[2] || {},
          map: all[3] || {}
        };
        return zhanshenTables;
      });
    }

    function applyZhanshenTables() {
      if (zhanshenPatched) return true;
      var CF = requireFn("CFMgr");
      var lang = getLang();
      if (!CF || !lang || !lang.dic || typeof CF.getTable !== "function") return false;
      // The newer startres bundle already ships the official skill/illustration
      // rows and lang text.  Prefer it and skip the runtime fallback entirely.
      var nativeSkill = CF.getTable("skill") && CF.getTable("skill")["2559"];
      var nativeIll = CF.getTable("illustartion") && CF.getTable("illustartion")["123"];
      if (nativeSkill && nativeSkill.Name && nativeIll &&
          String(lang.getText(nativeSkill.Name)) !== "dmjzsm2") {
        patchZhanshenWeaponAtlas();
        zhanshenPatched = true;
        console.log("[harness] 战神戟法 native startres config");
        return true;
      }
      if (!zhanshenTables) return false;
      var skill = CF.getTable("skill");
      var feat = CF.getTable("feat");
      var buff = CF.getTable("buff");
      if (!skill || !feat) return false;

      var ids = ["2559", "2560", "2561", "2562", "2563", "2578", "2579", "2564"];
      var wantFeat = {};
      for (var i = 0; i < ids.length; i++) {
        var sid = ids[i];
        if (!zhanshenTables.skill[sid]) continue;
        skill[sid] = zhanshenClone(zhanshenTables.skill[sid]);
        var row = skill[sid];
        for (var n = 1; n <= 10; n++) {
          var fid = Number(row["ID" + n]) || 0;
          if (fid) wantFeat[fid] = true;
        }
      }
      for (var rawFid in wantFeat) {
        if (zhanshenTables.feat[rawFid]) feat[rawFid] = sanitizeFeatAttributes(zhanshenClone(zhanshenTables.feat[rawFid]));
      }

      var wantBuff = {};
      function addBuffId(rawID) {
        var bid = Number(rawID) || 0;
        if (!bid || wantBuff[String(bid)] || !zhanshenTables.buff[String(bid)]) return;
        wantBuff[String(bid)] = true;
        var brow = zhanshenTables.buff[String(bid)] || {};
        var fields = ["DataM", "DataN", "withbuff"];
        for (var fi = 0; fi < fields.length; fi++) {
          var arr = brow[fields[fi]] || [];
          for (var ai2 = 0; ai2 < arr.length; ai2++) addBuffId(arr[ai2]);
        }
      }
      for (var k = 0; k < ids.length; k++) {
        var srow = skill[ids[k]];
        if (!srow) continue;
        var bl = srow.buffall || [];
        for (var bi = 0; bi < bl.length; bi++) addBuffId(bl[bi]);
      }
      for (var ffid in wantFeat) {
        var frow = feat[ffid] || {};
        for (var b = 1; b <= 5; b++) {
          var list = frow["Buff" + b + "ID"] || [];
          for (var li = 0; li < list.length; li++) addBuffId(list[li]);
        }
        var special = frow.SpecialBuff || [];
        for (var si = 0; si < special.length; si++) addBuffId(special[si]);
      }
      if (buff) {
        for (var bid in wantBuff) {
          if (zhanshenTables.buff[bid]) buff[bid] = zhanshenClone(zhanshenTables.buff[bid]);
        }
      }

      var actNew = CF.getTable("ActconfigNew");
      var actOld = CF.getTable("actconfig");
      for (var ai = 0; ai < ids.length; ai++) {
        var aid = ids[ai];
        if (actNew && zhanshenTables.actNew[aid]) actNew[aid] = zhanshenClone(zhanshenTables.actNew[aid]);
        if (actOld && zhanshenTables.act[aid]) actOld[aid] = zhanshenClone(zhanshenTables.act[aid]);
      }

      // Illustrations are merged centrally in applyAllRetailSkills() by
      // skillid.  Do not write the 4.x row id directly here: 4.x row 123 is
      // 战神戟法, while the 2.4.7 table uses row 123 for 梵音锁魂链.

      for (var key in zhanshenTexts) lang.dic[key] = zhanshenTexts[key];
      if (!lang.__zhanshenGetText) {
        var origGetText = lang.getText;
        lang.getText = function (id) {
          var k = String(id);
          if (Object.prototype.hasOwnProperty.call(zhanshenTexts, k)) return zhanshenTexts[k];
          return origGetText.apply(this, arguments);
        };
        lang.__zhanshenGetText = true;
      }
      // Ensure every injected feat has a readable name even if the newer lang
      // table is not present in the APK.
      for (var nfid in wantFeat) {
        var nf = feat[nfid];
        if (!nf) continue;
        if (nf.Name && !lang.dic[String(nf.Name)]) lang.dic[String(nf.Name)] = "战神戟法·招式";
      }
      patchZhanshenWeaponAtlas();

      zhanshenPatched = true;
      console.log("[harness] 战神戟法 loaded from configs_new3");
      return true;
    }

    // ---------------------------------------------------------------------
    // Inject every retail 4.x martial art that the 2.4.7 startres lacks.
    // This covers 异星龙拳 / 镖行天下刀法 / 梵音锁魂链 / 行云身法 and the
    // rest of the newer skills, their 招式, buffs, act rows and illustration
    // entries, together with the official 4.x text.
    // ---------------------------------------------------------------------
    function applyAllRetailSkills() {
      if (retailPatched) return true;
      var CF = requireFn("CFMgr");
      var lang = getLang();
      if (!CF || !lang || !lang.dic || typeof CF.getTable !== "function") return false;
      if (!zhanshenTables || !zhanshenTables.lang) return false;
      var T = zhanshenTables;
      var skill = CF.getTable("skill");
      var feat = CF.getTable("feat");
      var buff = CF.getTable("buff");
      var actNew = CF.getTable("ActconfigNew");
      var actOld = CF.getTable("actconfig");
      var cond = CF.getTable("skill_condition");
      var ill = CF.getTable("illustartion");
      if (!skill || !feat || !buff) return false;

      // 4.x desert NPC rows (and the 4.x desert map rows) are not in the
      // 2.4.7 startres tables.  Merge only what is missing so existing
      // official rows stay untouched.
      var npcTable = CF.getTable("npc");
      if (npcTable && T.npc) {
        for (var npcID in T.npc) {
          if (!npcTable[npcID] && T.npc[npcID]) {
            npcTable[npcID] = zhanshenClone(T.npc[npcID]);
          }
        }
      }
      var mapTable = CF.getTable("map");
      if (mapTable && T.map) {
        var desertMapIDs = ["2287", "2288", "2289", "2290", "2291", "2292", "2293", "2294", "2295", "2296"];
        for (var mi = 0; mi < desertMapIDs.length; mi++) {
          var mapID = desertMapIDs[mi];
          if (T.map[mapID]) mapTable[mapID] = zhanshenClone(T.map[mapID]);
        }
      }

      var injected = {};
      for (var id in T.skill) {
        var row0 = T.skill[id];
        if (!row0 || Number(row0.isdelete) === 1) continue;
        if (!skill[id] || ZHANSHEN_IDS.indexOf(id) >= 0 || RETAIL_FORCE_IDS.indexOf(id) >= 0) injected[id] = row0;
      }
      // Pull in the ultimate rows referenced by BigSkill.
      var grew = true;
      while (grew) {
        grew = false;
        for (var sid0 in injected) {
          var bigs0 = injected[sid0].BigSkill || [];
          for (var bi0 = 0; bi0 < bigs0.length; bi0++) {
            var bid0 = String(bigs0[bi0]);
            if (!injected[bid0] && T.skill[bid0] && Number(T.skill[bid0].isdelete) !== 1) {
              injected[bid0] = T.skill[bid0];
              grew = true;
            }
          }
        }
      }

      var wantFeat = {};
      for (var sid in injected) {
        skill[sid] = zhanshenClone(injected[sid]);
        var row = skill[sid];
        for (var n = 1; n <= 10; n++) {
          var fid = Number(row["ID" + n]) || 0;
          if (fid && T.feat[fid]) wantFeat[fid] = true;
        }
      }
      for (var rfid in wantFeat) feat[rfid] = sanitizeFeatAttributes(zhanshenClone(T.feat[rfid]));
      // 4.x 热更招式表是全量修正版（群伤 formation / MTargetType 等）。
      // 只给“新增武学”合并招式会导致老武学的群伤绝招仍是旧单体数据，
      // 所以这里把整张 feat 表更新到 4.x。
      for (var allFid in T.feat) {
        if (!T.feat[allFid]) continue;
        feat[allFid] = sanitizeFeatAttributes(zhanshenClone(T.feat[allFid]));
      }
      for (var sidc in injected) {
        if (cond && T.cond[sidc]) cond[sidc] = zhanshenClone(T.cond[sidc]);
      }

      var wantBuff = {};
      function addBuff(rawID) {
        var bid = String(Number(rawID) || 0);
        if (bid === "0" || wantBuff[bid] || !T.buff[bid]) return;
        wantBuff[bid] = true;
        var brow = T.buff[bid] || {};
        var fields = ["DataM", "DataN", "withbuff"];
        for (var fi = 0; fi < fields.length; fi++) {
          var arr = brow[fields[fi]] || [];
          for (var ai = 0; ai < arr.length; ai++) addBuff(arr[ai]);
        }
      }
      for (var sid2 in injected) {
        var bl = injected[sid2].buffall || [];
        for (var bi = 0; bi < bl.length; bi++) addBuff(bl[bi]);
      }
      for (var fid2 in wantFeat) {
        var frow = T.feat[fid2] || {};
        for (var b = 1; b <= 5; b++) {
          var list = frow["Buff" + b + "ID"] || [];
          for (var li = 0; li < list.length; li++) addBuff(list[li]);
        }
        var special = frow.SpecialBuff || [];
        for (var si = 0; si < special.length; si++) addBuff(special[si]);
      }
      for (var bid in wantBuff) buff[bid] = zhanshenClone(T.buff[bid]);
      // 4.x buff table is a superset; merge it fully so passive skills and
      // 4.x feats do not reference missing buff rows (createStatusEffect crash).
      for (var allBid in T.buff) {
        if (!T.buff[allBid]) continue;
        buff[allBid] = zhanshenClone(T.buff[allBid]);
      }

      for (var sid3 in injected) {
        var act = injected[sid3].act;
        if (actNew && act && T.actNew[act]) actNew[act] = zhanshenClone(T.actNew[act]);
        if (actOld && act && T.act[act]) actOld[act] = zhanshenClone(T.act[act]);
        var bigs = injected[sid3].BigSkill || [];
        for (var bj = 0; bj < bigs.length; bj++) {
          var br = T.skill[String(bigs[bj])];
          var ba = br && br.act;
          if (actNew && ba && T.actNew[ba]) actNew[ba] = zhanshenClone(T.actNew[ba]);
        }
      }

      // Official 4.x text: replace the old/placeholder strings, including the
      // incorrect 战神戟法 description that was hard-coded before.
      for (var tk in zhanshenTexts) {
        if (T.lang[tk]) zhanshenTexts[tk] = T.lang[tk];
      }
      var textIds = {};
      function addText(v) {
        if (v == null) return;
        if (Array.isArray(v)) { for (var i2 = 0; i2 < v.length; i2++) addText(v[i2]); return; }
        var s = String(v);
        if (/^\d+$/.test(s)) textIds[s] = true;
      }
      for (var sid4 in injected) {
        var rr = injected[sid4];
        addText(rr.Name);
        addText(rr.Description);
        addText(rr.HoldDescription);
      }
      for (var fid3 in wantFeat) {
        var fr = T.feat[fid3] || {};
        addText(fr.Name);
        addText(fr.AttackDescription);
        addText(fr.MissDescription);
        addText(fr.SuccessDescription);
        addText(fr.FaultDescription);
      }
      for (var bidt in wantBuff) {
        var brt = T.buff[bidt] || {};
        addText(brt.Name);
        addText(brt.Description);
        addText(brt.diejiaDescription);
      }
      var missingLang = 0;
      for (var tid in textIds) {
        if (T.lang[tid]) {
          lang.dic[tid] = T.lang[tid];
          zhanshenTexts[tid] = T.lang[tid];
        } else {
          missingLang++;
        }
      }
      // Merge the complete official 4.x dictionary.  The 2.4.7 startres has
      // placeholders such as dmjzsm2 for many newer buffs/skills; the 4.x
      // table is a superset and removes all of them at once.
      for (var lk in T.lang) {
        if (T.lang[lk] != null) lang.dic[lk] = T.lang[lk];
      }

      // Illustration: the 4.x table is a strict superset of the 2.4.7 table
      // (126 -> 130 rows) and its row order is the original book order, e.g.
      // 异星龙拳 right after 纯阳指 and 战神戟法 after 燎原枪法.  Use it as-is.
      var changedIll = 0;
      var addedIll = 0;
      if (ill) {
        var oldKeys = [];
        for (var oldIllKey in ill) oldKeys.push(oldIllKey);
        for (var oi = 0; oi < oldKeys.length; oi++) delete ill[oldKeys[oi]];
        for (var rid in T.ill) {
          var ir = T.ill[rid];
          if (!ir) continue;
          var isid = String(ir.skillid);
          if (!skill[isid]) continue;
          ill[String(ir.id)] = zhanshenClone(ir);
          addedIll++;
        }
        CF.illustraSkill = { 2: [], 3: [], 4: [], 5: [], 6: [], 7: [], 8: [], 9: [] };
        CF.illustraSkill1 = {};
        CF.bigSkill = {};
        for (var ik in ill) {
          var rowI = ill[ik];
          if (!rowI) continue;
          var ty = Number(rowI.type);
          if (CF.illustraSkill[ty]) CF.illustraSkill[ty].push(rowI);
          if (rowI.skillid != null) CF.illustraSkill1[String(rowI.skillid)] = rowI;
          var big = rowI.bigskill || [];
          for (var gi = 0; gi < big.length; gi++) CF.bigSkill[String(big[gi])] = rowI.skillid;
        }
        for (var tkey in CF.illustraSkill) {
          CF.illustraSkill[tkey].sort(function (a, b) { return Number(a.id) - Number(b.id); });
        }
      }

      // 战神戟法 2559 的 BigSkill 在原版表里只有 2560/2561，
      // 而 2562 无双乱舞、2563 辕门射戟 已经学会却不会进入绝招栏。
      // 客户端实体靠 BigSkill -> findSkillParents -> updateUltimateSkills
      // 生成绝招，所以这里补进客户端配置，多人战斗“无双”才能触发。
      var zsMain = skill["2559"];
      if (zsMain) {
        if (!Array.isArray(zsMain.BigSkill)) zsMain.BigSkill = [];
        var zsExtra = [2562, 2563];
        for (var zx = 0; zx < zsExtra.length; zx++) {
          var zxID = zsExtra[zx];
          if (zsMain.BigSkill.indexOf(zxID) < 0) zsMain.BigSkill.push(zxID);
          var zxKey = String(zxID);
          if (!skill[zxKey] && T.skill[zxKey]) {
            skill[zxKey] = zhanshenClone(T.skill[zxKey]);
          }
        }
      }

      patchZhanshenWeaponAtlas();
      retailPatched = true;
      console.log("[harness] retail skills", Object.keys(injected).length,
        "feats", Object.keys(wantFeat).length,
        "buffs", Object.keys(wantBuff).length,
        "illustrations", changedIll + addedIll, "missingLang", missingLang);
      return true;
    }

    loadZhanshenTables();
    var zhanshenTimer = setInterval(function () {
      var baseOk = applyZhanshenTables();
      var retailOk = applyAllRetailSkills();
      var crystalOk = patchCrystalInventory();
      var effect79Ok = patchEffect79Inventory();
      var worldClockOk = patchWorldClockSync();
      var signinOk = hideSigninActivity();
      var skillGroupOk = patchSkillSpellGroups();
      var gaimingOk = applyGaimingRenames();
      var customGiftsOk = installCustomGifts();
      var driftItemsOk = installDriftItems();
      var giftFreeOk = patchGiftFreeStudy();
      var maxNgOk = patchMaxNeigongBonus();
      var effectFallbackOk = patchUnknownStatusEffects();
      var noticeTeleportOk = patchNoticeEvilTeleport();
      var butlerClockOk = patchButlerClock();
      var butlerCurrencyOk = patchButlerCurrency();
      var evilNpcOk = patchEvilNpcSpawn();
      var delegateBtnOk = patchDelegateButton();
      var battleMpOk = patchBattleMpTrained();
      var dazuoOk = patchDazuoLiveMp();
      var buffTimerOk = patchBuffTimers();
      var blackwindOk = patchBlackwindBridge();
      var battleWatchdogOk = patchBattleAnimationWatchdog();
      var battleActionOk = patchBattleActionFallbacks();
      var dotFinishOk = patchSingleBattleDotFinish();
      var chainTalkOk = patchChainTaskAutoTalk();
      var trickNamesOk = patchTrickNames();
      var hitSfxOk = patchHitSounds();
      var economyOk = patchEconomyRefresh();
      var advancedShopOk = installAdvancedSectShop();
      var suixiangDataOk = installSuixiangData();
      var monthCardOk = patchMonthCardRealTime();
      var breakTimeOk = patchBreakTimeGuard();
      var combatRulesOk = patchCombatRules();
      var partnerCfgOk = installPartnerConfigs();
      var partnerEntryOk = patchPartnerEntry();
      var partnerGuardOk = patchPartnerBattleGuard();
      if (baseOk && retailOk && crystalOk && effect79Ok && worldClockOk
        && signinOk && skillGroupOk && gaimingOk && customGiftsOk && driftItemsOk && giftFreeOk
        && maxNgOk && effectFallbackOk && noticeTeleportOk && butlerClockOk && butlerCurrencyOk && evilNpcOk && delegateBtnOk && battleMpOk && dazuoOk && buffTimerOk && blackwindOk && battleWatchdogOk && battleActionOk && dotFinishOk && chainTalkOk && trickNamesOk && hitSfxOk && economyOk
        && advancedShopOk && suixiangDataOk && monthCardOk && breakTimeOk && combatRulesOk && partnerCfgOk && partnerEntryOk && partnerGuardOk) {
        clearInterval(zhanshenTimer);
      }
    }, 150);
    var sequelTimeOffsetMs = 0;
    var sequelTimePatched = false;
    function patchSequelTime() {
      if (sequelTimePatched) return true;
      var mod = requireFn("TimeMgr");
      var TM = mod && mod.TimeMgr;
      if (!TM) return false;
      var original = TM.getSTimestamp;
      TM.getSTimestamp = function () {
        return original.apply(this, arguments) + sequelTimeOffsetMs;
      };
      if (TM.getSTByDate) {
        var originalDate = TM.getSTByDate;
        TM.getSTByDate = function () {
          return originalDate.apply(this, arguments) + sequelTimeOffsetMs;
        };
      }
      sequelTimePatched = true;
      return true;
    }
    function setSequelHour(hourId) {
      if (!patchSequelTime()) return false;
      var mod = requireFn("TimeMgr");
      var TM = mod && mod.TimeMgr;
      if (!TM) return false;
      var slot = 1800000; // one 时辰 = 30 real minutes
      var now = TM.getSTimestamp();
      var delta = ((Number(hourId) - 1) - (Math.floor(now / slot) % 12) + 12) % 12;
      var target = now + delta * slot + 60000;
      sequelTimeOffsetMs += target - now;
      var cm = requireFn("CalendarMgr");
      var CM = cm && cm.CalendarMgr;
      var inst = null;
      var root = cc.director.getScene();
      function scan(n) {
        for (var i = 0; i < (n._components || []).length; i++) {
          var c = n._components[i];
          if ((c.__classname__ || c.constructor.name) === "CalendarMgr") {
            inst = c;
            return;
          }
        }
        for (var j = 0; j < n.children.length; j++) scan(n.children[j]);
      }
      if (root) scan(root);
      if (inst && typeof inst.setupHour === "function") {
        inst.setupHour();
      } else if (CM) {
        CM.curHour = Number(hourId);
        try {
          var mm = requireFn("MainMenuMgr");
          mm = mm && (mm.MainMenuMgr || mm.default);
          if (mm && mm.setHour) mm.setHour(Number(hourId));
        } catch (e) {}
      }
      return true;
    }
    function isSequelHour(hourId) {
      try {
        var cm = requireFn("CalendarMgr");
        var CM = cm && cm.CalendarMgr;
        return !!(CM && Number(CM.curHour) === Number(hourId));
      } catch (e) {
        return false;
      }
    }
    var sequelTimeButtonPatched = false;
    function addSequelTimeButton(comp) {
      if (!comp || !comp.getPathByNode) return;
      var bg = comp.getPathByNode("Bg_2");
      var src = comp.getPathByNode("Bg_2/Button_7");
      if (!bg || !src || bg.getChildByName("SequelTimeBtn")) return;
      var node = cc.instantiate(src);
      node.name = "SequelTimeBtn";
      node.active = true;
      node.parent = bg;
      try {
        var widget = node.getComponent(cc.Widget);
        if (widget) widget.enabled = false;
        var btn = node.getComponent(cc.Button);
        if (btn) {
          // The clone carries 暗号's original ClickEvent; clear it or the
          // time button opens the secret-code panel.
          btn.clickEvents = [];
          btn.interactable = true;
        }
      } catch (e) {}
      // Empty grid slot to the right of 自动战斗 (Button_10).
      node.setPosition(cc.v3(139, -261, 0));
      var targetHour = 10; // 子时
      var label = node.getComponentInChildren(cc.Label);
      var names = ["卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥", "子", "丑", "寅"];
      function refresh() {
        if (label) label.string = "调整时间：" + names[targetHour - 1];
      }
      refresh();
      var lastClick = 0;
      var handler = function () {
        var now = Date.now();
        if (now - lastClick < 350) return;
        lastClick = now;
        setSequelHour(targetHour);
        targetHour = (targetHour % 12) + 1;
        refresh();
      };
      node.__sequelTimeClick = handler;
      node.on(cc.Node.EventType.TOUCH_START, handler);
      node.on(cc.Node.EventType.TOUCH_END, handler);
    }
    function patchSequelTimeButton() {
      if (sequelTimeButtonPatched) return true;
      var mod = requireFn("SettingUI");
      var Cls = mod && (mod.SettingUI || mod.default);
      if (!Cls || !Cls.prototype) return false;
      var original = Cls.prototype.onLoad;
      Cls.prototype.onLoad = function () {
        var result = original.apply(this, arguments);
        try { addSequelTimeButton(this); } catch (e) {
          console.error("[sequel] time button failed", e);
        }
        return result;
      };
      sequelTimeButtonPatched = true;
      return true;
    }
    var sequelTimeFlowPatched = false;
    function patchSequelTimeFlow() {
      if (sequelTimeFlowPatched) return true;
      var mod = requireFn("CalendarMgr");
      var Cls = mod && mod.CalendarMgr;
      if (!Cls || !Cls.prototype) return false;
      var original = Cls.prototype.update;
      if (typeof original !== "function") return false;
      Cls.prototype.update = function (dt) {
        // 时辰/天气必须以系统时间为准，而不是靠 dt 累加：
        // 离线、切后台、挂机时 update 可能长时间不跑，dt 累加会落后。
        // 每帧用系统时间算当前 30 分钟槽，槽变了就重算时辰和天气。
        var nowSec = Date.now() / 1000;
        try {
          var TimeMgr = requireFn("TimeMgr");
          var TM = TimeMgr && (TimeMgr.TimeMgr || TimeMgr.default || TimeMgr);
          if (TM && typeof TM.getSTimestamp === "function") {
            nowSec = 0.001 * TM.getSTimestamp();
          }
        } catch (e) {}
        var slot = Math.floor(nowSec / 1800);
        var roleID = 0;
        try {
          var RB = requireFn("RoleBaseInfo");
          roleID = Number((RB.RoleBaseInfo || RB).roleID) || 0;
        } catch (e) {}
        if (this.seedBase !== slot + roleID) {
          if (typeof this.setupHour === "function") {
            try { this.setupHour(); } catch (e) {}
          }
          // setupWeather 用 seedBase+地图区域做概率抽取；每个时辰槽都会
          // 按 gametime 表重新滚一次天气（雪/雨/风/雾/流星雨等）。
          if (this.scene && typeof this.setupWeather === "function") {
            try { this.setupWeather(); } catch (e) {}
          }
        }
        if (this.scene && this.scene.weatherLayer) {
          return original.apply(this, arguments);
        }
      };
      Cls.prototype.__timeFlowPatched = true;
      sequelTimeFlowPatched = true;
      return true;
    }
    var sequelBubblePatched = {};
    function patchSequelBubble() {
      var names = ["newSingleBubble", "BubblePanel"];
      for (var i = 0; i < names.length; i++) {
        var name = names[i];
        if (sequelBubblePatched[name]) continue;
        var mod = requireFn(name);
        var Cls = mod && (mod[name] || mod.default);
        if (!Cls || !Cls.prototype) continue;
        var method = name === "BubblePanel" ? "playAction" : "bubbleUpLabel";
        var original = Cls.prototype[method];
        if (typeof original !== "function") continue;
        Cls.prototype[method] = (function (fn) {
          return function (text) {
            var s = String(text == null ? "" : text).trim();
            if (s === "" || s === "0" || s === "NaN" || s === "undefined") return;
            return fn.apply(this, arguments);
          };
        })(original);
        sequelBubblePatched[name] = true;
      }
      return true;
    }
    function getBundleMgr() {
      var m = requireFn("BundleMgr");
      return m && (m.default || m);
    }
    function getPopUpMgr() {
      var m = requireFn("PopUpMgr");
      return m && (m.PopUpMgr || m.default || m);
    }
    function getLayerMgr() {
      var m = requireFn("LayerMgr");
      return m && (m.LayerMgr || m.default || m);
    }

    function postJson(url, action, extra) {
      var payload = { action: action };
      if (extra) for (var key in extra) payload[key] = extra[key];
      return fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }).then(function (response) { return response.json(); });
    }

    function applyEconomy(data) {
      if (!data) return;
      try {
        var R = requireFn("RoleBaseInfo").RoleBaseInfo;
        if (data.gold !== undefined) R.gold = data.gold;
        if (data.coins !== undefined) R.coins = data.coins;
        if (data.exp !== undefined) R.exp = data.exp;
        if (data.potential !== undefined) R.potentials = data.potential;
        var mc = requireFn("MessageCenter").MessageCenter;
        mc.dispatch("refreshChargeShopGold");
        mc.dispatch("refreshYuanBaoEvent");
        mc.dispatch("shopBuyItemEvent");
        mc.dispatch("changFashionShopMoneyNum", R.coins);
      } catch (e) {}
    }

    function formatMs(ms) {
      var total = Math.ceil(Math.max(0, Number(ms) || 0) / 1000);
      var m = Math.floor(total / 60);
      var s = total % 60;
      return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
    }

    function disableWidget(node) {
      if (!node) return;
      var widget = node.getComponent && node.getComponent(cc.Widget);
      if (widget) widget.enabled = false;
    }

    function ensureLabel(node, text, fontSize, y, color) {
      if (!node) return null;
      var label = node.getComponent && node.getComponent(cc.Label);
      if (!label) {
        var child = node.getChildByName("HarnessLabel");
        if (!child) {
          child = new cc.Node("HarnessLabel");
          node.addChild(child);
        }
        child.setPosition(0, y || 0);
        child.setContentSize(node.width || 120, node.height || 60);
        label = child.addComponent(cc.Label);
      } else {
        label.node.setPosition(0, y || 0);
      }
      label.string = text;
      label.fontSize = fontSize || 22;
      label.lineHeight = (fontSize || 22) + 4;
      label.enableWrapText = true;
      try {
        label.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
        label.verticalAlign = cc.Label.VerticalAlign.CENTER;
      } catch (e) {}
      if (color) label.node.color = color;
      return label;
    }

    function showAlert(msg, buttons, callback) {
      var alert = getAlert();
      if (alert && alert.show) alert.show(msg, buttons || null, callback || null);
      else cc.log("[harness]", msg);
    }

    // -----------------------------------------------------------------------
    // 官方公告牌：复用 noticeboard/NoticeBoardUI + RumorPanel 的贴图和布局
    // -----------------------------------------------------------------------
    var noticePanelPatched = false;
    var currentNoticeBoard = null;

    function patchRumorPanel() {
      // Keep the official RumorPanel layout, fonts, sizes and button positions.
      // The server now speaks the native GetBigMapSpecialEvent / refreshNotice /
      // GetNoticeAward protocol, so no label or button needs to be moved.
      var mod = requireFn("RumorPanel");
      var proto = mod && mod.RumorPanel && mod.RumorPanel.prototype;
      return !!proto;
    }

    var rumorModelPatched = false;
    var townDartNpc = null;
    var townDartTimer = null;

    function removeTownDartNpc() {
      if (townDartNpc && cc.isValid(townDartNpc)) {
        try {
          var sceneEvent = findComponentInScene("SceneEvent");
          if (sceneEvent && sceneEvent.scene) sceneEvent.scene.removeFromScene(townDartNpc);
        } catch (e) {}
      }
      townDartNpc = null;
      if (townDartTimer) {
        clearInterval(townDartTimer);
        townDartTimer = null;
      }
    }

    function spawnTownDartNpc() {
      if (townDartNpc && cc.isValid(townDartNpc)) return;
      var sceneEvent = findComponentInScene("SceneEvent");
      if (!sceneEvent || !sceneEvent.scene) return;
      var scene = sceneEvent.scene;
      // 平安镇由 1001~1008 多张相邻地图组成，玩家当前在哪张地图，
      // 镖师就刷在哪张地图的中心，而不是写死 1008。
      var mapId = Number(scene.id);
      var isTown = mapId >= 1001 && mapId <= 1008;
      if (!isTown) {
        try {
          var cfg = requireFn("CFMgr").getItem(mapId, "map");
          var lang = requireFn("LangMgr");
          isTown = cfg && lang && lang.getText(cfg.Name) === "平安镇";
        } catch (e) {}
      }
      if (!isTown) return;
      try {
        var NpcFactory = requireFn("NpcFactory").NpcFactory;
        var MapUtils = requireFn("MapUtils").MapUtils;
        var npc = NpcFactory.createSceneObj({ id: 3001 });
        if (scene._grid && scene._grid._numCols && scene._grid._numRows) {
          var grid = {
            x: Math.floor(scene._grid._numCols / 2),
            y: Math.floor(scene._grid._numRows / 2)
          };
          var found = false;
          for (var radius = 0; radius <= 8 && !found; radius++) {
            for (var dx = -radius; dx <= radius && !found; dx++) {
              for (var dy = -radius; dy <= radius && !found; dy++) {
                var cell = scene._grid.getNode(grid.x + dx, grid.y + dy);
                if (cell && cell.walkable) {
                  grid = { x: grid.x + dx, y: grid.y + dy };
                  found = true;
                }
              }
            }
          }
          var center = MapUtils.grid2GCenterCoor(grid.x, grid.y);
          npc.setPosition(cc.v3(center.x, center.y, 0));
          var cellNode = scene._grid.getNode(grid.x, grid.y);
          if (cellNode) cellNode.walkable = false;
        } else {
          npc.setPosition(cc.v3(scene.player.x + 50, scene.player.y, 0));
        }
        scene.add2Scene(npc);
        townDartNpc = npc;
        if (townDartTimer) {
          clearInterval(townDartTimer);
          townDartTimer = null;
        }
      } catch (e) {
        cc.log("[harness] spawnTownDartNpc failed", e);
      }
    }

    function waitForTownDartNpc() {
      if (townDartTimer) clearInterval(townDartTimer);
      var attempts = 0;
      townDartTimer = setInterval(function () {
        attempts++;
        spawnTownDartNpc();
        if ((townDartNpc && cc.isValid(townDartNpc)) || attempts > 120) {
          clearInterval(townDartTimer);
          townDartTimer = null;
        }
      }, 1000);
    }

    function patchRumorModel() {
      if (rumorModelPatched) return true;
      var mod = requireFn("RumorModel");
      var rm = mod && mod.RumorModel;
      if (!rm) return false;
      rumorModelPatched = true;
      var originalPrivate = rm.onPrivateEvents;
      rm.onPrivateEvents = function (t) {
        var result = originalPrivate.apply(this, arguments);
        try {
          if (t && t.eRet === 1 && Number(t.eventType) === 3) {
            // 押镖：在平安镇中心额外刷一个镖师 NPC，和原生镖车事件同时存在。
            waitForTownDartNpc();
          }
          if (t && t.eRet === 1) {
            // 如果玩家就在世界地图上刷新公告，原生场景不会自动重新
            // 生成宝箱/开启奇遇触发器，这里主动补一次。
            var sceneEvent = findComponentInScene("SceneEvent");
            var scene = sceneEvent && sceneEvent.scene;
            if (scene && Number(scene.id) === 1000) {
              if (Number(t.eventType) === 1 && sceneEvent.generateSpecialEvents) {
                sceneEvent.generateSpecialEvents();
              } else if (Number(t.eventType) === 6 && sceneEvent.enableAdvTriggers) {
                sceneEvent.enableAdvTriggers(true);
              }
            }
          }
        } catch (e) {}
        return result;
      };
      var originalSpecial = rm.onGetSpecialEvents;
      rm.onGetSpecialEvents = function (t) {
        var result = originalSpecial.apply(this, arguments);
        try {
          if (t && t.privateEvent && t.privateEvent.eventID &&
              Number(rm.activeEventID) !== Number(t.privateEvent.eventID)) {
            rm.onPrivateEvents(t.privateEvent);
          }
        } catch (e) {}
        return result;
      };
      var originalReset = rm.resetCleanActiveEvent;
      rm.resetCleanActiveEvent = function () {
        removeTownDartNpc();
        return originalReset.apply(this, arguments);
      };
      try {
        var dartMod = requireFn("DartModel");
        if (dartMod && dartMod.DartModel && !dartMod.DartModel.__harnessDartPatched) {
          dartMod.DartModel.__harnessDartPatched = true;
          var originalDartDestroy = dartMod.DartModel.destroy;
          dartMod.DartModel.destroy = function () {
            removeTownDartNpc();
            return originalDartDestroy.apply(this, arguments);
          };
        }
      } catch (e) {}
      return true;
    }

    function loadNoticePanel(panel) {
      postJson("/notice", "state").then(function (data) {
        if (!cc.isValid(panel.node)) return;
        if (data.eRet === 1) {
          panel.__noticeState = data;
          if (panel.__noticeIdx == null) panel.__noticeIdx = 0;
          renderNoticePanel(panel);
          applyEconomy(data);
        }
      }).catch(function (e) {
        cc.log("[harness] notice state failed", e);
      });
    }

    function renderNoticePanel(panel) {
      var st = panel.__noticeState;
      if (!st || !cc.isValid(panel.node)) return;
      var tasks = st.tasks || [];
      var idx = Number(panel.__noticeIdx) || 0;
      if (idx < 0 || idx >= tasks.length) idx = 0;
      panel.__noticeIdx = idx;

      var anyOpen = false;
      var capReached = st.completed >= st.dailyLimit;
      var top = "平安镇是我家,小镇平安靠大家!\n\n";
      top += "今日完成 " + st.completed + "/" + st.dailyLimit +
        "　刷新机会 " + st.stored + "/" + st.maxStored + "\n\n";
      for (var i = 0; i < tasks.length; i++) {
        var task = tasks[i];
        var mark = task.done ? "已完成" :
          (task.locked ? "今日已完成过" : (capReached ? "今日已达14次上限" : "未完成"));
        if (!task.done && !task.locked && !capReached) anyOpen = true;
        top += "【" + task.name + "】" + mark + "\n";
      }
      if (panel.desLabel1) panel.desLabel1.getComponent(cc.Label).string = top;

      var bottom = "";
      if (!tasks.length) {
        bottom = "点击下方【刷新】看看今天都有什么民间传闻吧！";
      } else if (capReached) {
        bottom = "今日公告任务已完成14次，明日再来。";
      } else if (!anyOpen) {
        bottom = "今日公告上的任务已经全部完成，等待刷新或明日再来。";
      } else {
        var t = tasks[idx];
        if (!t) t = tasks[0];
        bottom = "【" + t.name + "】" + (t.once ? "（今日限一次）" : "") + "\n" + t.desc +
          "\n\n奖励：金条+" + t.gold + "　银两+" + t.coins +
          "\n经验+" + t.exp + "　潜能+" + t.potential;
        if (t.done) bottom += "\n\n已完成";
        else if (t.locked) bottom += "\n\n今日此类任务已完成过一次";
        else bottom += "\n\n点击下方【完成】领取奖励";
      }
      if (panel.desLabel2) panel.desLabel2.getComponent(cc.Label).string = bottom;

      if (panel.updateBtn) {
        panel.updateBtn.getComponent(cc.Label).string = st.stored > 0
          ? "刷新(" + st.stored + "/" + st.maxStored + ")"
          : "刷新(10金条)";
      }
      if (panel.desLabel3) {
        panel.desLabel3.getComponent(cc.Label).string =
          st.stored >= st.maxStored ? " 已满" : " " + formatMs(st.nextInMs);
      }
    }

    function refreshNoticePanel(panel, paid) {
      postJson("/notice", "refresh", paid ? { paid: true } : {}).then(function (data) {
        if (!cc.isValid(panel.node)) return;
        if (data.eRet === 1) {
          panel.__noticeState = data;
          panel.__noticeIdx = 0;
          renderNoticePanel(panel);
          applyEconomy(data);
          if (data.paid) showAlert("已花费10金条刷新公告。");
        } else if (data.eRet === 2 && !paid) {
          var self = panel;
          var R = requireFn("RoleBaseInfo").RoleBaseInfo;
          if (!R || (Number(R.gold) || 0) < 10) {
            showAlert("金条不足，无法刷新公告。");
            return;
          }
          var lang = getLang();
          showAlert(lang ? lang.getText(1106) : "是否花费10金条立即刷新公告？", [
            { name: "确认", flag: 0 },
            { name: "取消", flag: 1 }
          ], function (flag) {
            if (flag === 0) refreshNoticePanel(self, true);
          });
        } else {
          showAlert(data.msg || "刷新失败。");
          loadNoticePanel(panel);
        }
      }).catch(function (e) {
        showAlert("刷新公告失败：" + e);
      });
    }

    function completeNoticeTask(panel) {
      var st = panel.__noticeState;
      if (!st || !st.tasks || !st.tasks.length) {
        showAlert("请先刷新公告获取任务。");
        return;
      }
      var task = st.tasks[Number(panel.__noticeIdx) || 0];
      if (!task) return;
      postJson("/notice", "complete", { id: task.id }).then(function (data) {
        if (!cc.isValid(panel.node)) return;
        if (data.eRet === 1) {
          panel.__noticeState = data;
          applyEconomy(data);
          showAlert("完成【" + task.name + "】\n金条+" + task.gold +
            "　银两+" + task.coins + "\n经验+" + task.exp + "　潜能+" + task.potential);
          var next = -1;
          for (var i = 0; i < data.tasks.length; i++) {
            if (!data.tasks[i].done && !data.tasks[i].locked) { next = i; break; }
          }
          panel.__noticeIdx = next >= 0 ? next : 0;
          renderNoticePanel(panel);
        } else {
          showAlert(data.msg || "完成任务失败。");
          loadNoticePanel(panel);
        }
      }).catch(function (e) {
        showAlert("完成任务失败：" + e);
      });
    }

    function cycleNoticeTask(panel) {
      var st = panel.__noticeState;
      if (!st || !st.tasks || !st.tasks.length) return;
      panel.__noticeIdx = ((Number(panel.__noticeIdx) || 0) + 1) % st.tasks.length;
      renderNoticePanel(panel);
    }

    function openNoticeBoard() {
      if (!patchRumorPanel()) {
        showAlert("公告牌界面尚未加载，请稍后再试。");
        return;
      }
      var bm = getBundleMgr();
      var pop = getPopUpMgr();
      var layer = getLayerMgr();
      if (!bm || !pop || !layer) return;
      bm.prefabs.load("noticeboard/NoticeBoardUI", cc.Prefab, function (err, prefab) {
        if (err || !prefab) {
          showAlert("公告牌加载失败。");
          return;
        }
        if (currentNoticeBoard && cc.isValid(currentNoticeBoard)) {
          try { pop.removePopUp(currentNoticeBoard); } catch (e) {}
        }
        var node = cc.instantiate(prefab);
        if (!node.getComponent("RumorPanel")) node.addComponent("RumorPanel");
        pop.addPopUp(node, layer.popUpLayer);
        currentNoticeBoard = node;
      });
    }

    // -----------------------------------------------------------------------
    // 活动子页面：时装抽奖 / 坐骑抽奖（常驻，和签到同一层级的 toggle）
    // -----------------------------------------------------------------------
    function makeLabel(parent, text, x, y, width, height, fontSize, color) {
      var node = new cc.Node("Label");
      parent.addChild(node);
      node.setPosition(x, y);
      node.setAnchorPoint(0.5, 0.5);
      var label = node.addComponent(cc.Label);
      label.overflow = cc.Label.Overflow.CLAMP;
      label.enableWrapText = true;
      label.fontSize = fontSize;
      label.lineHeight = fontSize + 5;
      label.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
      label.verticalAlign = cc.Label.VerticalAlign.CENTER;
      node.setContentSize(width, height);
      label.string = text;
      // In this Cocos build the Label can reset the node size while it is
      // first activated.  Apply the final fixed size after the string so the
      // CLAMP overflow uses the intended width instead of collapsing to 0.
      node.setContentSize(width, height);
      if (label._forceUpdateRenderData) label._forceUpdateRenderData(true);
      node.color = color || cc.color(240, 230, 205);
      return { node: node, label: label };
    }

    function makeButton(parent, text, y, ui, onClick) {
      var node = new cc.Node("Button");
      parent.addChild(node);
      node.setPosition(0, y);
      node.setContentSize(320, 82);
      var sprite = node.addComponent(cc.Sprite);
      sprite.sizeMode = cc.Sprite.SizeMode.CUSTOM;
      sprite.type = cc.Sprite.Type.SLICED;
      var frame = null;
      try {
        var ResMgr = requireFn("ResMgr").ResMgr;
        frame = ResMgr && ResMgr.commonAtlas &&
          ResMgr.commonAtlas.getSpriteFrame("button_a_1");
      } catch (e) {}
      if (frame) {
        sprite.spriteFrame = frame;
        node.color = cc.color(242, 214, 150);
      } else if (ui && ui.setSpriteFrame) {
        try { ui.setSpriteFrame(node, "uires/commonui/button_a_1"); } catch (e) {}
      }
      var label = makeLabel(node, text, 0, 0, 300, 70, 25, cc.color(88, 52, 18));
      node.on(cc.Node.EventType.TOUCH_END, function (event) {
        if (event && event.stopPropagation) event.stopPropagation();
        onClick();
      }, node);
      return { node: node, label: label.label };
    }

    function setMountIcon(ui, iconNode, mountId) {
      if (!iconNode || !mountId) return;
      var bundle = cc.assetManager.getBundle("fashion");
      if (!bundle) return;
      bundle.load("coatIcon/icon_mont", cc.SpriteAtlas, function (err, atlas) {
        if (err || !atlas || !cc.isValid(iconNode)) return;
        var sprite = iconNode.getComponent(cc.Sprite);
        if (!sprite) return;
        var frame = atlas.getSpriteFrame("mo" + mountId);
        if (frame) {
          sprite.sizeMode = cc.Sprite.SizeMode.CUSTOM;
          sprite.spriteFrame = frame;
          var size = frame.getOriginalSize();
          var scale = Math.min(150 / size.width, 150 / size.height);
          iconNode.setContentSize(size.width * scale, size.height * scale);
        }
      });
    }

    function setFashionIcon(iconNode, itemId) {
      if (!iconNode || !itemId) return;
      var bundle = cc.assetManager.getBundle("fashion");
      if (!bundle) return;
      var item = null;
      var fashion = null;
      try {
        var CFMgr = requireFn("CFMgr");
        item = CFMgr.getItem(itemId, "item");
        fashion = CFMgr.getItem(itemId, "fashionall");
      } catch (e) {}
      if (!item || !fashion || !fashion.icon) return;
      var sexId = 0;
      try {
        sexId = Number(requireFn("RoleBaseInfo").RoleBaseInfo.sexId) || 0;
      } catch (e) {}
      var atlasPath = Number(item.EquipType) === 9 ?
        "coatIcon/icon_yifu" : "coatIcon/icon_toushi";
      bundle.load(atlasPath, cc.SpriteAtlas, function (err, atlas) {
        if (err || !atlas || !cc.isValid(iconNode)) return;
        var sprite = iconNode.getComponent(cc.Sprite);
        if (!sprite) return;
        var frame = atlas.getSpriteFrame(fashion.icon + "_" + sexId) ||
          atlas.getSpriteFrame(fashion.icon + "_0") ||
          atlas.getSpriteFrame(fashion.icon + "_1");
        if (frame) {
          sprite.sizeMode = cc.Sprite.SizeMode.CUSTOM;
          sprite.spriteFrame = frame;
          var size = frame.getOriginalSize();
          var scale = Math.min(150 / size.width, 150 / size.height);
          iconNode.setContentSize(size.width * scale, size.height * scale);
        }
      });
    }

    function chanceText(count) {
      return count > 0 ? (100 / count).toFixed(2) + "%" : "0%";
    }

    var LOTTERY_TIMER_KEY = "__harnessLotteryTimer";

    function clearLotteryTimer(container) {
      if (!container) return;
      if (container[LOTTERY_TIMER_KEY]) {
        clearInterval(container[LOTTERY_TIMER_KEY]);
        container[LOTTERY_TIMER_KEY] = null;
      }
    }

    function invalidateLottery(container) {
      if (!container) return;
      clearLotteryTimer(container);
      container.__harnessLotteryGeneration = (container.__harnessLotteryGeneration || 0) + 1;
    }

    function renderLotteryActivity(host, ui, isFashion) {
      if (!host) return;
      var hostNode = host.node || host;
      if (!hostNode || !cc.isValid(hostNode)) return;
      var oldContent = hostNode.getChildByName("HarnessLotteryContent");
      if (oldContent) {
        invalidateLottery(oldContent);
        oldContent.destroy();
      }
      var container = new cc.Node("HarnessLotteryContent");
      hostNode.addChild(container);
      container.setContentSize(718, 1280);
      container.setPosition(0, 0);
      invalidateLottery(container);
      var generation = container.__harnessLotteryGeneration;
      var layout = container.getComponent(cc.Layout);
      if (layout) layout.enabled = false;

      // 活动页原本是透明地叠在场景上，抽奖页内容较多，加一层半透明底板
      // 保证文字和按钮在任何地图背景上都清晰可读。
      try {
        var ResMgr = requireFn("ResMgr").ResMgr;
        var atlas = ResMgr && ResMgr.commonAtlas;
        var panelFrame = atlas && atlas.getSpriteFrame("f9_0");
        if (panelFrame) {
          var panel = new cc.Node("LotteryBg");
          container.addChild(panel);
          panel.setSiblingIndex(0);
          panel.setContentSize(700, 1180);
          panel.setPosition(0, 20);
          var panelSprite = panel.addComponent(cc.Sprite);
          panelSprite.sizeMode = cc.Sprite.SizeMode.CUSTOM;
          panelSprite.type = cc.Sprite.Type.SLICED;
          panelSprite.spriteFrame = panelFrame;
          panel.color = cc.color(28, 24, 20);
          panel.opacity = 190;
        }
      } catch (e) {}

      var price = isFashion ? 500 : 1000;
      var action = isFashion ? "fashion" : "mount";
      var drawTitle = isFashion ? "时装抽奖" : "坐骑抽奖";

      makeLabel(container, drawTitle, 0, 425, 560, 70, 34, cc.color(255, 212, 122));
      makeLabel(container,
        "常驻活动 · 每次消耗 " + price + " 金条\n随机获得一件商店未出售的" + (isFashion ? "时装" : "坐骑") +
        "，不会重复获得已拥有物品",
        0, 340, 600, 100, 20, cc.color(235, 225, 200));

      var iconNode = new cc.Node("LotteryIcon");
      container.addChild(iconNode);
      iconNode.setPosition(0, 180);
      iconNode.setContentSize(150, 150);
      var iconSprite = iconNode.addComponent(cc.Sprite);
      iconSprite.sizeMode = cc.Sprite.SizeMode.CUSTOM;

      var goldLabel = makeLabel(container, "", 0, 65, 600, 45, 21, cc.color(255, 225, 160));
      var probLabel = makeLabel(container, "", 0, -35, 620, 120, 19, cc.color(225, 215, 190));
      var resultLabel = makeLabel(container, "点击下方按钮开始抽取", 0, -150, 620, 80, 21, cc.color(255, 240, 200));
      var drawButton = makeButton(container, "抽一次（" + price + "金条）", -235, ui, function () { draw(); });
      makeLabel(container,
        "说明：奖池只包含商店未出售、名称正常且尚未拥有的" + (isFashion ? "时装" : "坐骑") +
        "。单件概率 = 1 / 奖池数量，奖池会随已拥有数量实时缩小。\n抽取过程会播放滚动动画，结果由服务器随机决定。",
        0, -345, 620, 110, 17, cc.color(205, 195, 170));

      var pool = [];
      var animating = false;

      function updateProb() {
        var n = pool.length;
        if (n <= 0) {
          probLabel.label.string = "概率公示\n奖池已清空，所有非售卖" + (isFashion ? "时装" : "坐骑") + "都已拥有。";
          return;
        }
        var sample = pool.slice(0, 3).map(function (item) {
          return item.name + " " + chanceText(n);
        }).join("　");
        probLabel.label.string = "概率公示\n奖池共 " + n + " 件，单件概率 = 1/" + n + " ≈ " + chanceText(n) +
          "\n例：" + sample + (n > 3 ? " 等" : "");
      }

      function updateIcon(itemId) {
        if (isFashion) {
          setFashionIcon(iconNode, itemId);
        } else {
          setMountIcon(ui, iconNode, itemId);
        }
      }

      function finishOwnership(result) {
        if (isFashion) {
          try {
            var data = {};
            if (result.slot) data[result.slot] = result.itemId;
            // The fashion wardrobe is built from InventoryModel.equipmentDic.
            // The lottery is a plain JSON request, so its result is not run
            // through the normal eqch note handler; add the new equipment
            // locally as well so the item is immediately owned/equippable.
            if (result.uid) {
              var inventory = requireFn("InventoryModel").InventoryModel;
              var eq = {};
              eq[result.uid] = [2, result.itemId, {}];
              if (inventory && inventory.parseEqData) inventory.parseEqData(eq);
            }
            var makeUp = requireFn("MakeUpModel").MakeUpModel;
            if (makeUp && result.slot) makeUp.read(data);
            var mc = requireFn("MessageCenter").MessageCenter;
            if (mc && result.slot) {
              mc.dispatch("MAKE_UP_FASHION_SUCCESS", data);
              mc.dispatch("BUY_FASHION_SUCCESS", data);
            }
          } catch (e) {}
        } else {
          try {
            var other = requireFn("RoleOtherInfo").RoleOtherInfo;
            other.mountObj = other.mountObj || { e: 0 };
            other.mountObj[result.itemId] = 0;
            other.mountObj.e = result.itemId;
          } catch (e) {}
        }
        try {
          requireFn("MessageCenter").MessageCenter.dispatch("refreshChargeShopGold");
        } catch (e) {}
      }

      function draw() {
        if (animating) return;
        if (!pool.length) {
          resultLabel.label.string = "奖池已清空。";
          return;
        }
        var generation = container.__harnessLotteryGeneration;
        animating = true;
        var oldButtonText = drawButton.label.string;
        drawButton.label.string = "抽取中...";
        postJson("/lottery", action).then(function (result) {
          if (!cc.isValid(container) || container.__harnessLotteryGeneration !== generation) return;
          if (result.eRet !== 1) {
            resultLabel.label.string = result.msg || "抽取失败。";
            drawButton.label.string = oldButtonText;
            animating = false;
            return;
          }
          var beforeCount = pool.length;
          var frames = 0;
          var timer = setInterval(function () {
            if (!cc.isValid(container) || container.__harnessLotteryGeneration !== generation) {
              clearInterval(timer);
              container[LOTTERY_TIMER_KEY] = null;
              return;
            }
            frames++;
            var randomItem = pool[Math.floor(Math.random() * pool.length)] || result;
            updateIcon(randomItem.id || result.itemId);
            resultLabel.label.string = "抽取中……\n" + (randomItem.name || result.name);
            cc.tween(iconNode).to(0.06, { scale: 1.12 }).to(0.06, { scale: 1 }).start();
            if (frames >= 14) {
              clearInterval(timer);
              container[LOTTERY_TIMER_KEY] = null;
              updateIcon(result.itemId);
              pool = pool.filter(function (item) { return item.id !== result.itemId; });
              goldLabel.label.string = "当前金条：" + result.gold + "　剩余奖池：" + pool.length + " 件";
              resultLabel.label.string = "恭喜获得：" + result.name +
                "\n本次概率：1/" + beforeCount + " ≈ " + chanceText(beforeCount);
              drawButton.label.string = pool.length
                ? "抽一次（" + price + "金条）"
                : "奖池已清空";
              updateProb();
              applyEconomy(result);
              finishOwnership(result);
              iconNode.setScale(1);
              cc.tween(iconNode).to(0.12, { scale: 1.35 }).to(0.2, { scale: 1 }).start();
              animating = false;
            }
          }, 90);
          container[LOTTERY_TIMER_KEY] = timer;
        }).catch(function (e) {
          resultLabel.label.string = "抽取失败：" + e;
          drawButton.label.string = oldButtonText;
          animating = false;
        });
      }

      postJson("/lottery", "state").then(function (state) {
        if (!cc.isValid(container)) return;
        pool = (isFashion ? state.fashionPool : state.mountPool) || [];
        goldLabel.label.string = "当前金条：" + state.gold + "　剩余奖池：" + pool.length + " 件";
        updateProb();
        var preview = pool.filter(function (item) { return item.icon; })[0] || pool[0];
        if (preview) updateIcon(preview.id);
        if (!pool.length) {
          drawButton.label.string = "奖池已清空";
        }
        applyEconomy(state);
      }).catch(function (e) {
        probLabel.label.string = "读取活动数据失败：" + e;
      });
    }

    // 在活动页 toggle 列表末尾追加两个常驻活动。
    var growthPatched = false;
    function patchGrowthModel() {
      if (growthPatched) return true;
      var mod = requireFn("GrowthModel");
      var growth = mod && mod.GrowthModel;
      if (!growth) return false;
      growthPatched = true;
      var original = growth.getActiveSortData;
      growth.getActiveSortData = function (data) {
        // 时装/坐骑抽奖活动已移除，相关内容分别并入时装商店“限时”页和坐骑商店。
        return (original.call(this, data) || []).filter(function (item) {
          return item.number !== 1036 && item.number !== 1037;
        });
      };
      return true;
    }

    var activeTogglePatched = false;
    function patchHomeActiveToggle() {
      if (activeTogglePatched) return true;
      var mod = requireFn("HomeActiveToggle");
      var proto = mod && mod.HomeActiveToggle && mod.HomeActiveToggle.prototype;
      if (!proto) return false;
      activeTogglePatched = true;
      var original = proto.onChangePage;
      proto.onChangePage = function (number) {
        this.map = this.map || {};
        this.map[1036] = "FashionLotteryUI";
        this.map[1037] = "MountLotteryUI";
        return original.call(this, number);
      };
      return true;
    }

    var homeActiveUIPatched = false;
    function patchHomeActiveUI() {
      if (homeActiveUIPatched) return true;
      var mod = requireFn("HomeActiveUI");
      var proto = mod && mod.HomeActiveUI && mod.HomeActiveUI.prototype;
      if (!proto) return false;
      homeActiveUIPatched = true;
      var originalSetShowUI = proto.setShowUI;
      proto.setShowUI = function (t, e) {
        var name = e && e.prefabName;
        // The official implementation always destroys the middle page before
        // loading the next prefab.  We must do the same when taking over the
        // page, otherwise the previous activity (for example 签到) stays
        // visible underneath the lottery content.
        if (this.midleNode) this.midleNode.destroyAllChildren();
        if (name === "FashionLotteryUI" || name === "MountLotteryUI") {
          this.loadScritName = name;
          this.loading = false;
          if (this.midleNode) {
            renderLotteryActivity(this.midleNode, this, name === "FashionLotteryUI");
          } else {
            renderLotteryActivity(this, this, name === "FashionLotteryUI");
          }
          return;
        }
        return originalSetShowUI.call(this, t, e);
      };
      var originalDestroy = proto.onDestroy;
      proto.onDestroy = function () {
        if (this.midleNode) invalidateLottery(this.midleNode);
        return originalDestroy.apply(this, arguments);
      };
      return true;
    }

    var homePatched = false;
    function patchHomeMain() {
      if (homePatched) return true;
      var mod = requireFn("HomeMainUI");
      var proto = mod && mod.HomeMainUI && mod.HomeMainUI.prototype;
      if (!proto) return false;
      homePatched = true;
      var originalOnLoad = proto.onLoad;
      proto.onLoad = function () {
        originalOnLoad.call(this);
        bindNoticeButton(this);
      };
      var originalNotice = proto.onOpenNotice;
      proto.onOpenNotice = function () {
        openNoticeBoard();
        if (this.noticeBtn) {
          var tip = this.noticeBtn.getChildByName("TipIcon");
          if (tip) tip.active = false;
        }
      };
      return true;
    }

    function bindNoticeButton(home) {
      if (!home || !home.noticeBtn || home.__harnessNoticeBound) return;
      home.__harnessNoticeBound = true;
      try { home.noticeBtn.off("click"); } catch (e) {}
      if (home.addButtonListen) {
        home.addButtonListen(home.noticeBtn, home, function () {
          openNoticeBoard();
          var tip = home.noticeBtn.getChildByName("TipIcon");
          if (tip) tip.active = false;
        });
      }
    }

    function installHomeButtons(home) {
      if (!home) return;
      bindNoticeButton(home);
    }

    function findComponentInScene(name) {
      var scene = cc.director.getScene();
      if (!scene) return null;
      var result = null;
      function walk(node, isRoot) {
        if (result) return;
        // cc.Scene itself is not a normal node; calling getComponent on it
        // prints engine errors.  Start looking at its children.
        if (!isRoot) {
          var comp = node.getComponent && node.getComponent(name);
          if (comp) { result = comp; return; }
        }
        var children = node.children || [];
        for (var i = 0; i < children.length; i++) walk(children[i], false);
      }
      walk(scene, true);
      return result;
    }

    // -----------------------------------------------------------------------
    // 平安镇地图上的告示牌 NPC：跳过 L1000 前置，直接打开官方公告牌
    // -----------------------------------------------------------------------
    var noticeEconomyPatched = false;
    function patchNoticeEconomy() {
      if (noticeEconomyPatched) return true;
      var mc = requireFn("MessageCenter");
      mc = mc && mc.MessageCenter;
      if (!mc) return false;
      noticeEconomyPatched = true;
      ["User.GetNoticeAward", "User.GetvillainAward", "User.GetRandomEventAward",
        "User.bringSpecialAward"].forEach(function (name) {
        mc.on(name, function (eventName, data) {
          if (data) applyEconomy(data);
        }, null);
      });
      return true;
    }

    // 漫画/黑白画面依赖额外的 blackRes / blackavatars 资源包。离线环境里
    // 这些包如果缺失或个别资源损坏，原客户端 Promise 不会 catch，加载浮层
    // 会永远停在 Loading。这里给画面资源包加降级，失败时回退到彩色包/公共包。
    var bundleFallbackPatched = false;
    function makeBundleFallbackProxy(primary, fallbackName) {
      var proxy = Object.create(primary);
      proxy.load = function (path, type, cb) {
        var args = Array.prototype.slice.call(arguments);
        return primary.load(path, type, function (err, asset) {
          if (!err && asset) return cb && cb(null, asset);
          var fallback = cc.assetManager.getBundle(fallbackName);
          if (!fallback) return cb && cb(err);
          args[2] = cb;
          return fallback.load.apply(fallback, args);
        });
      };
      proxy.get = function (path, type) {
        var asset = primary.get(path, type);
        if (asset) return asset;
        var fallback = cc.assetManager.getBundle(fallbackName);
        return fallback ? fallback.get(path, type) : null;
      };
      proxy.getInfoWithPath = function (path, type) {
        var info = primary.getInfoWithPath(path, type);
        if (info) return info;
        var fallback = cc.assetManager.getBundle(fallbackName);
        return fallback ? fallback.getInfoWithPath(path, type) : null;
      };
      return proxy;
    }
    function patchBundleFallback() {
      if (bundleFallbackPatched) return true;
      var mod = requireFn("BundleMgr");
      var BM = mod && mod.default;
      if (!BM || !BM.loadBundle) return false;
      bundleFallbackPatched = true;
      var proxyFallbacks = {
        blackRes: "colorRes",
        blackavatars: "coloravatars"
      };
      var loadFallbacks = {
        blackRes: "colorRes",
        blackavatars: "coloravatars",
        colorRes: "blackRes",
        coloravatars: "blackavatars"
      };
      var originalLoadBundle = BM.loadBundle;
      BM.loadBundle = function (name) {
        return originalLoadBundle.call(BM, name).then(function (bundle) {
          return proxyFallbacks[name] && bundle ?
            makeBundleFallbackProxy(bundle, proxyFallbacks[name]) : bundle;
        }).catch(function (err) {
          if (!loadFallbacks[name]) throw err;
          cc.warn("[harness] bundle load failed, fallback:", name, err);
          var fallback = cc.assetManager.getBundle(loadFallbacks[name]) ||
            cc.assetManager.getBundle("common");
          if (fallback) return fallback;
          throw err;
        });
      };
      return true;
    }

    var npcPatched = false;
    function patchNPCManager() {
      if (npcPatched) return true;
      var mod = requireFn("NPCManager");
      var mgr = mod && mod.NPCManager;
      if (!mgr) return false;
      npcPatched = true;
      mgr.NpcToFuncType10 = function () {
        openNoticeBoard();
      };
      return true;
    }

    // -----------------------------------------------------------------------
    // 排行榜战斗结束后刷新名次
    // -----------------------------------------------------------------------
    var rankPatched = false;
    function patchRankModel() {
      if (rankPatched) return true;
      var mod = requireFn("RankModel");
      var rm = mod && mod.RankModel;
      if (!rm) return false;
      rankPatched = true;
      var original = rm.onUserPvpOver;
      rm.onUserPvpOver = function (t, e) {
        var result = original.apply(this, arguments);
        try {
          if (e && e.eRet === 1) {
            requireFn("MessageCenter").MessageCenter.dispatch(
              requireFn("EvName").EvName.UPDATERANK, 1);
          }
        } catch (err) {}
        return result;
      };
      return true;
    }

    // -----------------------------------------------------------------------
    // 无量书阁入口 / 高级师傅刷新
    // -----------------------------------------------------------------------
    var shopPatched = false;
    function patchShopEntrances() {
      if (shopPatched) return true;
      var mod = requireFn("ChargeShopUI");
      var proto = mod && mod.ChargeShopUI && mod.ChargeShopUI.prototype;
      if (!proto) return false;
      shopPatched = true;
      // Offline saves are usually far below the official level-100 gate.  The
      // shop tile must still open the 武学领悟 page, otherwise the entrance we
      // expose next to 南北奇货 would be a dead button.
      proto.showTrickLottery = function (back) {
        return this.openBuyGoldEvent("", { type: 9, back: back });
      };
      return true;
    }

    var masterPatched = false;
    function patchMasterModel() {
      if (masterPatched) return true;
      var mod = requireFn("MasterModel");
      var mm = mod && mod.MasterModel;
      if (!mm) return false;
      masterPatched = true;
      var original = mm.joinSchoolCallBack;
      mm.joinSchoolCallBack = function (t, e) {
        var result = original.apply(this, arguments);
        try {
          if (e && e.eRet === 1 && e.school !== undefined) {
            var school = Number(e.school) || 0;
            var base = requireFn("RoleBaseInfo").RoleBaseInfo;
            if (base) base.school = school;
            var user = requireFn("UserModel").UserModel;
            if (user && user.entity) user.entity.school = school;
            requireFn("MessageCenter").MessageCenter.dispatch("attrch", { school: school });
          }
        } catch (err) {}
        return result;
      };
      return true;
    }

    // 九转混元丹/一转混元丹 use the native ItemForSkill panel, which animates
    // the skill from its old level to the server's new level one level per
    // second.  Add a "跳过" button that jumps straight to the final row.
    var upMedicinalPatched = false;
    function patchUpMedicinalUI() {
      if (upMedicinalPatched) return true;
      var mod = requireFn("UpMedicinalUI");
      var proto = mod && mod.UpMedicinalUI && mod.UpMedicinalUI.prototype;
      if (!proto) return false;
      upMedicinalPatched = true;

      proto.createSkipButton = function () {
        if (this.skipBtn && cc.isValid(this.skipBtn)) return;
        var template = this.getPathByNode("itemBg/ConfirmButton");
        if (!template) return;
        var skip = cc.instantiate(template);
        skip.name = "SkipButton";
        skip.parent = template.parent;
        skip.setPosition(cc.v3(190, -89, 0));
        var label = skip.getComponentInChildren(cc.Label);
        if (label) label.string = "跳过";
        skip.active = false;
        this.skipBtn = skip;
        this.addButtonListen(skip, this, this.onSkipAnimation, 0);
      };

      var originalStart = proto.start;
      proto.start = function () {
        var result = originalStart.apply(this, arguments);
        try { this.createSkipButton(); } catch (e) {}
        return result;
      };

      proto.onSkipAnimation = function () {
        if (!this.getUpgradeLv || !this.getUpgradeLv()) return;
        try {
          var ST = requireFn("SkillTable").SkillTable;
          var skill = ST.getSkillItem(this.skillId);
          if (skill) {
            this.curSkillItem.lv = skill.lv;
            this.curSkillItem.pgr = skill.pgr;
            this.curSkillItem.brlv = skill.brlv;
          }
          this.potentials = 0;
          this.setUpgradeLv(false);
          this.setAllBtnState(true);
          this.updateSkillData();
        } catch (e) {}
        this.timeLast = 0;
        if (this.skipBtn) this.skipBtn.active = false;
      };

      var originalUse = proto.onUseItemCallBack;
      proto.onUseItemCallBack = function () {
        var result = originalUse.apply(this, arguments);
        try {
          if (this.skipBtn) this.skipBtn.active = Number(this.potentials) > 0;
        } catch (e) {}
        return result;
      };

      var originalUpdate = proto.update;
      proto.update = function (dt) {
        var result = originalUpdate.apply(this, arguments);
        try {
          if (this.skipBtn && this.getUpgradeLv && !this.getUpgradeLv()) {
            this.skipBtn.active = false;
          }
        } catch (e) {}
        return result;
      };
      return true;
    }

    // -----------------------------------------------------------------------
    // 伤疤：战败后刷新角色外观
    // -----------------------------------------------------------------------
    var scarRefreshPatched = false;
    function patchScarRefresh() {
      if (scarRefreshPatched) return true;
      var mcMod = requireFn("MessageCenter");
      var evMod = requireFn("EvName");
      var mc = mcMod && mcMod.MessageCenter;
      var ev = evMod && evMod.EvName;
      if (!mc || !ev) return false;
      scarRefreshPatched = true;
      mc.on("attrch", function (data) {
        if (!data || !data.hasOwnProperty("ndeath")) return;
        try {
          mc.dispatch(ev.CHANGE_PLAYER_EVENT);
          mc.dispatch(ev.CHANGE_ROLE_INFO);
        } catch (e) {}
      });
      return true;
    }

    // -----------------------------------------------------------------------
    // 武学领悟：先检查武学残章数量，避免动画播完后服务端返回“道具不足”
    // 导致领悟遮罩无法关闭。服务端异常返回时也负责复位 UI。
    // -----------------------------------------------------------------------
    var skillGraspPatched = false;
    function patchSkillGrasp() {
      if (skillGraspPatched) return true;
      var uiMod = requireFn("SkillGraspUI");
      var uiClass = uiMod && (uiMod.SkillGraspUI || uiMod.default);
      var uiProto = uiClass && uiClass.prototype;
      var knMod = requireFn("SkillKnackModel");
      var kn = knMod && knMod.SkillKnackModel;
      var rbMod = requireFn("RoleBaseInfo");
      var rb = rbMod && rbMod.RoleBaseInfo;
      if (!uiProto || !kn || !rb) return false;
      skillGraspPatched = true;
      var originalAnim = uiProto.createGraspAnim;
      uiProto.createGraspAnim = function () {
        try {
          var skillId = this.skillData && this.skillData.skillid;
          var quality = kn.getSkillQuality(skillId);
          var need = kn.getSkillGraspNum(skillId, quality);
          var have = rb.getItemNum(9901);
          if (need > have) {
            var Alert = getAlert();
            var Lang = getLang();
            if (Alert && Alert.show && Lang) Alert.show(Lang.getText(7863));
            return;
          }
        } catch (e) {}
        return originalAnim.apply(this, arguments);
      };
      var originalUpdate = uiProto.updateSkillGrasp;
      uiProto.updateSkillGrasp = function (t, e) {
        if (e && e.eRet !== undefined && e.eRet !== 1) {
          this.playing = false;
          this.graspData = null;
          try { this.unschedule(this.playNameTxt); } catch (err) {}
          if (this.mask) this.mask.active = false;
          try { this.updateKnacks(false); } catch (err) {}
          return;
        }
        return originalUpdate.apply(this, arguments);
      };
      // 已经装备的口诀即使背包里有更高品质的同组口诀，也要在口诀选择界面
      // 显示出来并保持勾选，否则会看起来“没有装备任何口诀”而无法替换。
      if (typeof kn.checkDownKnack === "function") {
        var originalDown = kn.checkDownKnack;
        kn.checkDownKnack = function (trick) {
          try {
            var id = parseInt(trick && trick.ID);
            for (var skillId in this.QualitySkillMap) {
              var slot = this.getSkillKnack(skillId);
              if (slot && slot.indexOf(id) >= 0) return false;
            }
          } catch (e) {}
          return originalDown.call(this, trick);
        };
      }
      if (typeof kn.getSkillHasKnacks === "function") {
        var originalHas = kn.getSkillHasKnacks;
        kn.getSkillHasKnacks = function (t) {
          var list = originalHas.call(this, t) || [];
          var seen = {}, out = [];
          for (var i = 0; i < list.length; i++) {
            var id = parseInt(list[i] && list[i].ID);
            if (!(id > 0) || seen[id]) continue;
            seen[id] = 1;
            out.push(list[i]);
          }
          return out;
        };
      }
      return true;
    }

    // -----------------------------------------------------------------------
    // 延生保命丹时间单位：服务器下发绝对秒；原生 UI/Player 使用
    // TimeMgr.getSTimestamp() 的混合单位，这里在客户端转换成可正确倒计时的值。
    // -----------------------------------------------------------------------
    var bloodEndPatched = false;
    function patchBloodEndTime() {
      if (bloodEndPatched) return true;
      var mod = requireFn("RoleOtherInfo");
      var ro = mod && mod.RoleOtherInfo;
      var tmMod = requireFn("TimeMgr");
      var tm = tmMod && tmMod.TimeMgr;
      if (!ro || !tm || typeof ro.setBloodEndTime !== "function") return false;
      bloodEndPatched = true;
      var original = ro.setBloodEndTime;
      ro.setBloodEndTime = function (serverSeconds) {
        var remain = Math.max(0, (Number(serverSeconds) || 0) - Math.floor(Date.now() / 1000));
        if (remain <= 0) return original.call(this, 0);
        var nowMixed = tm.getSTimestamp();
        return original.call(this, nowMixed + remain * 1000);
      };
      return true;
    }

    // -----------------------------------------------------------------------
    // 如鬼似魅：该绝招的原始视觉资源（Qguimei 移动特效、shixue_eff、
    // tou_baifa 头部替换）在网页运行时会导致战斗动画无法回调而卡死。
    // 保留 buff 1494 的属性/withbuff 效果，只关闭这些纯视觉字段。
    // -----------------------------------------------------------------------
    var ruGuiPatched = false;
    function patchRuGuiSiMei() {
      if (ruGuiPatched) return true;
      var CF = requireFn("CFMgr");
      if (!CF || typeof CF.getTable !== "function") return false;
      var feat = CF.getTable("feat");
      var buff = CF.getTable("buff");
      if (!feat || !feat["162001"] || !buff || !buff["1494"]) return false;
      ruGuiPatched = true;
      var f = feat["162001"];
      f.Move = 0;
      f.MoveEffect = "0";
      f.MEffectLv = 0;
      f.MAtkM = [];
      f.MHitM = ["0"];
      var b = buff["1494"];
      b.Nact = "0";
      b.Neffect = "0";
      b.effect = "0";
      b.head = "";
      b.skin = "";
      b.face = "";
      return true;
    }

    // -----------------------------------------------------------------------
    // 无量书阁抽到口诀后立即刷新口诀背包，避免开箱界面显示抽到但口诀栏还是旧数据。
    // -----------------------------------------------------------------------
    var trickLotteryPatched = false;
    function patchTrickLotteryBag() {
      if (trickLotteryPatched) return true;
      var mod = requireFn("TrickLotteryModel");
      var tm = mod && (mod.TrickLotteryModel || mod.default);
      if (!tm || typeof tm.onLottery !== "function") return false;
      trickLotteryPatched = true;
      var original = tm.onLottery;
      tm.onLottery = function (t, e) {
        var result = original.apply(this, arguments);
        try {
          if (e && Array.isArray(e.knackBag)) {
            var mc = requireFn("MessageCenter");
            if (mc && mc.MessageCenter) mc.MessageCenter.dispatch("knbag", e.knackBag);
          }
        } catch (err) {}
        return result;
      };
      return true;
    }

    // -----------------------------------------------------------------------
    // 武学转化：服务端返回 0 表示没有冷却；客户端会用 0 + 冷却天数再和
    // TimeMgr 的混合时间比较，看起来像一直在 CD。这里把 0 直接归零。
    // -----------------------------------------------------------------------
    var lvSwapPatched = false;
    function patchLvSwapPanel() {
      if (lvSwapPatched) return true;
      var mod = requireFn("LvSwapPanel");
      var cls = mod && (mod.LvSwapPanel || mod.default);
      var proto = cls && cls.prototype;
      if (!proto || typeof proto.onGetSkillChange !== "function") return false;
      lvSwapPatched = true;
      var original = proto.onGetSkillChange;
      proto.onGetSkillChange = function (t, e) {
        var result = original.apply(this, arguments);
        if (e && e.eRet === 1) {
          if (!e.changeCD) this.externalCD = 0;
          if (!e.changeBaseCD) this.baseCD = 0;
          if (!e.changeLightCD) this.lightCD = 0;
        }
        return result;
      };
      return true;
    }

    // -----------------------------------------------------------------------
    // 阴阳无极刀（技能 1101）
    //
    // The retail APK only contains the illustration row.  The server exposes
    // the completed rows at /wuji.json; merge them into the client's CFMgr
    // tables once the startres config bundle has been parsed.  The merge also
    // rebuilds CFMgr's illustration indexes so the three new ultimates show up
    // in 武学图鉴 and the animation preview.
    // -----------------------------------------------------------------------
    var wujiData = null;
    var wujiFetchStarted = false;
    var wujiApplied = false;

    function fetchWujiData() {
      if (wujiFetchStarted) return;
      wujiFetchStarted = true;
      try {
        fetch("/wuji.json", { cache: "no-store" })
          .then(function (response) { return response.json(); })
          .then(function (json) { wujiData = json; })
          .catch(function (err) { console.error("[wuji] config fetch failed", err); });
      } catch (e) {
        console.error("[wuji] config fetch failed", e);
      }
    }

    function patchWujiSkill() {
      var CF = null;
      try { CF = requireFn("CFMgr"); } catch (e) { return false; }
      if (!CF || !CF.dic || !CF.dic.skill || !CF.dic.feat) return false;
      if (wujiApplied && CF.dic.skill["1160"]) return true;
      if (!wujiData) {
        fetchWujiData();
        return false;
      }
      wujiApplied = false;

      var merge = function (tableName, rows) {
        if (!rows) return;
        if (!CF.dic[tableName]) CF.dic[tableName] = {};
        for (var id in rows) {
          if (Object.prototype.hasOwnProperty.call(rows, id)) CF.dic[tableName][id] = rows[id];
        }
      };

      merge("skill", wujiData.skill);
      merge("feat", wujiData.feat);
      // The bundle ships both `actconfig` and `ActconfigNew`; different code
      // paths use different names, so keep them in sync.
      merge("actconfig", wujiData.actconfig);
      merge("ActconfigNew", wujiData.actconfig);
      merge("illustartion", wujiData.illustartion);
      merge("skill_condition", wujiData.skill_condition);
      merge("master_book", wujiData.master_book);

      var lang = null;
      try { lang = requireFn("LangMgr"); } catch (e) {}
      if (lang && lang.dic && wujiData.lang) {
        for (var key in wujiData.lang) {
          if (Object.prototype.hasOwnProperty.call(wujiData.lang, key)) {
            lang.dic[key] = wujiData.lang[key];
          }
        }
      }

      try {
        CF.bigSkill = {};
        CF.illustraSkill = { 2: [], 3: [], 4: [], 5: [], 6: [], 7: [], 8: [], 9: [] };
        CF.illustraSkill1 = {};
        if (typeof CF.illstrateParseData === "function") CF.illstrateParseData();
      } catch (e) {
        console.error("[wuji] illustration rebuild failed", e);
      }

      wujiApplied = true;
      console.log("[wuji] injected 阴阳无极刀: 5 normals + 3 ultimates");
      return true;
    }

    // The battle entity builds its ultimate-skill map when the role is loaded.
    // The custom ultimate rows may arrive after that point (or after the
    // player learns 1101), so attach them once both sides are present.
    function patchWujiUltimates() {
      if (!wujiApplied) return false;
      var playerInfo = null;
      try { playerInfo = requireFn("PlayerInfo").playerInfo; } catch (e) {}
      var entity = playerInfo && playerInfo.entity;
      if (!entity || typeof entity.findSkillParents !== "function") return false;
      var base = entity.getSkill(1101);
      if (!base || !base.ultimateSkills) return false;
      var attached = base.ultimateSkills.has && base.ultimateSkills.has(1160);
      var current = entity.ultimateSkills || [];
      if (attached && current.indexOf(1160) >= 0) return true;
      if (entity.getSkillLv(1160) <= 0) return false;
      try {
        if (!attached) entity.findSkillParents();
        if (typeof entity.updateUltimateSkills === "function") entity.updateUltimateSkills();
        console.log("[wuji] attached ultimates to 阴阳无极刀");
      } catch (e) {
        console.error("[wuji] attach ultimates failed", e);
      }
      return true;
    }

    // 药园 fix: MarryModel.setRoleMarryInfo only copies houseObj into
    // marryHouseMap inside the cycleObj branch.  A fresh save has cycleObj = [],
    // so marryHouseMap stayed empty and PlantHomeUI received type = undefined,
    // which broke the garden build/enter flow.  Copy it unconditionally.
    var marryHousePatched = false;
    function patchMarryHouseMap() {
      if (marryHousePatched) return true;
      var mod;
      try { mod = requireFn("MarryModel"); } catch (e) { return false; }
      var model = mod && mod.MarryModel;
      if (!model || typeof model.setRoleMarryInfo !== "function") return false;
      var original = model.setRoleMarryInfo;
      model.setRoleMarryInfo = function (data) {
        var result = original.call(this, data);
        if (data && data.houseObj && typeof data.houseObj === "object") {
          this.marryHouseMap = data.houseObj;
        }
        return result;
      };
      marryHousePatched = true;
      console.log("[harness] MarryModel.marryHouseMap fix patched");
      return true;
    }

    // 结婚后的房间/聊天/头像都靠 propose 表里的 married_model / married_name /
    // physique / chat。剧情 NPC（比如慕容嫣 10337）不在原版 propose 表里，
    // 原版 getItem(10337,"propose") 返回 null，房间里的伴侣就会变成
    // "npcs/undefined"，贴图直接消失。这里对缺失的 propose 行用 npc 表
    // 合成一条兜底（married_model = npc.ModelID），不影响原版 35 个可婚 NPC。
    var proposeFallbackPatched = false;
    function patchProposeFallback() {
      if (proposeFallbackPatched) return true;
      var cfMod = requireFn("CFMgr");
      var CF = cfMod && (cfMod.default || cfMod);
      if (!CF || typeof CF.getItem !== "function") return false;
      if (CF.__bzProposeFallback) { proposeFallbackPatched = true; return true; }
      CF.__bzProposeFallback = true;
      var orig = CF.getItem;
      CF.getItem = function (id, type) {
        var row = orig.call(this, id, type);
        if (row || type !== "propose") return row;
        var npc = null;
        try { npc = orig.call(this, id, "npc"); } catch (e) {}
        if (!npc) return row;
        return {
          Npcid: Number(id) || 0,
          married_model: Number(npc.ModelID) || 0,
          married_name: Number(npc.NpcName) || 0,
          Description: Number(npc.Description) || 0,
          Menpai: Number(npc.menpai) || 0,
          Require: "0",
          Pre_Taskid: 0,
          relative: [],
          beforeborn: 0,
          afterborn: 0,
          physique: 0,
          hair: 0,
          chat: [3917, 3918, 3919, 3920, 3921, 3922, 3923],
          shop: 0,
          chuangong: 0,
          give: 0,
          buy: 0,
          sexsuccess: 0,
          gengu: 0
        };
      };
      proposeFallbackPatched = true;
      console.log("[harness] propose row fallback ready");
      return true;
    }

    // 求婚 gate: every shipped propose row has a long Pre_Taskid chain that the
    // offline save has not completed, hiding the native 求婚 option.  Keep all
    // the other checks (propose row, sex, already proposed/married/divorced),
    // but treat the pre-task as done while evaluating visibility.
    var proposeGatePatched = false;
    // 豪华迎亲队伍（rentGroup === 1，金条队伍）在原版逻辑里仍会在
    // bridalline 的 Robber 点刷出土匪，必须打赢才能继续；离线端战斗容易
    // 卡住。这里让该队伍直接免疫土匪点，并在误点已刷出的土匪时安全跳过。
    var marryRobberPatched = false;
    function patchMarryRobberTeam() {
      if (marryRobberPatched) return true;
      var teamMod = null;
      var marryMod = null;
      var npcMod = null;
      var msgMod = null;
      var evMod = null;
      try { teamMod = requireFn("TeamModel"); } catch (e) {}
      try { marryMod = requireFn("MarryModel"); } catch (e) {}
      try { npcMod = requireFn("NPCManager"); } catch (e) {}
      try { msgMod = requireFn("MessageCenter"); } catch (e) {}
      try { evMod = requireFn("EvName"); } catch (e) {}
      var TeamModel = teamMod && teamMod.TeamModel;
      var MarryModel = marryMod && marryMod.MarryModel;
      var NPCManager = npcMod && (npcMod.NPCManager || npcMod.default);
      var MessageCenter = msgMod && (msgMod.MessageCenter || msgMod.default);
      var EvName = evMod && (evMod.EvName || evMod.default);
      if (!TeamModel || !MarryModel || !NPCManager || !MessageCenter || !EvName) return false;

      var originalJudgeRobber = TeamModel.judgeRobberManEvent;
      TeamModel.judgeRobberManEvent = function (point) {
        if (Number(MarryModel.rentProState) === 1) return -1;
        return originalJudgeRobber.apply(this, arguments);
      };

      if (!NPCManager.__murongGoldTeamPatched) {
        var originalType39 = NPCManager.NpcToFuncType39;
        NPCManager.NpcToFuncType39 = function (npcID) {
          if (Number(MarryModel.rentProState) === 1) {
            MessageCenter.dispatch(EvName.DELETE_ROBBER_EVENT);
            MessageCenter.dispatch(EvName.MOVE_WELCOME_TEAM);
            return;
          }
          return originalType39.apply(this, arguments);
        };
        NPCManager.__murongGoldTeamPatched = true;
      }

      marryRobberPatched = true;
      console.log("[marry] gold wedding team robber immunity patched");
      return true;
    }

    // 婚宴座位默认受 guests.requireid 限制，很多座位会空着。这里给每个
    // 座位分配一个可用宾客（优先同 seatid 的行），并让婚宴界面固定显示
    // 4 页 24 个座位，尽量坐满。分配时保证 24 席不重复：不会出现同一
    // 角色跨页重复、两个同名立绘，或主角为女性时才该出现的台词。
    var weddingGuestsPatched = false;
    function patchWeddingGuests() {
      if (weddingGuestsPatched) return true;
      var guestMod = null;
      var cf = null;
      var weddingMod = null;
      try { guestMod = requireFn("GuestModel"); } catch (e) {}
      try { cf = requireFn("CFMgr"); } catch (e) {}
      try { weddingMod = requireFn("WeddingEndUI"); } catch (e) {}
      var GuestModel = guestMod && guestMod.GuestModel;
      var WeddingEndUI = weddingMod && weddingMod.WeddingEndUI;
      if (!GuestModel || !cf || !WeddingEndUI) return false;
      var table = cf.getTable("guests");
      if (!table) return false;
      var rows = [];
      for (var id in table) {
        if (Object.prototype.hasOwnProperty.call(table, id)) rows.push(table[id]);
      }
      if (rows.length === 0) return false;

      var lang = requireFn("LangMgr");
      var roleMod = requireFn("RoleBaseInfo");
      var RoleBaseInfo = roleMod && roleMod.RoleBaseInfo;

      function speakerOf(row) {
        var text = "";
        try { text = String(lang && lang.getText ? lang.getText(row.speak) : ""); } catch (e) {}
        var mark = text.indexOf("：");
        if (mark < 0) mark = text.indexOf(":");
        return mark > 0 ? text.substring(0, mark) : text.substring(0, 16);
      }

      function cloneRow(row) {
        var clone = {};
        for (var key in row) {
          if (Object.prototype.hasOwnProperty.call(row, key)) clone[key] = row[key];
        }
        return clone;
      }

      var assignments = null;
      var assignmentSex = null;

      function buildAssignments() {
        var sex = RoleBaseInfo ? (Number(RoleBaseInfo.sexId) || 0) : 0;
        if (assignments && assignmentSex === sex) return assignments;
        assignmentSex = sex;
        assignments = {};

        var usedId = {};
        var usedName = {};
        var usedModel = {};

        function canUse(row) {
          if (!row) return false;
          if (usedId[row.guestsid]) return false;
          var name = speakerOf(row);
          if (name && usedName[name]) return false;
          if (usedModel[String(row.modelid)]) return false;
          // 2027 是“妹妹……”（女主专用），2038 是“姐弟……”（男主专用）。
          var speak = Number(row.speak);
          if (sex === 0 && speak === 2027) return false;
          if (sex === 1 && speak === 2038) return false;
          return true;
        }

        function take(row) {
          usedId[row.guestsid] = true;
          var name = speakerOf(row);
          if (name) usedName[name] = true;
          usedModel[String(row.modelid)] = true;
          return cloneRow(row);
        }

        for (var seat = 1; seat <= 24; seat++) {
          var chosen = null;
          for (var i = 0; i < rows.length; i++) {
            if (Number(rows[i].seatid) !== seat) continue;
            if (!canUse(rows[i])) continue;
            chosen = rows[i];
            break;
          }
          if (!chosen) {
            for (var j = 0; j < rows.length; j++) {
              if (!canUse(rows[j])) continue;
              chosen = rows[j];
              break;
            }
          }
          if (!chosen) chosen = rows[(seat - 1) % rows.length];
          if (chosen) assignments[seat] = take(chosen);
        }
        return assignments;
      }

      function ensureAllSeats() {
        var sex = RoleBaseInfo ? (Number(RoleBaseInfo.sexId) || 0) : 0;
        if (GuestModel.__murongGuestSex !== sex) {
          GuestModel.guestAllObj = {};
          GuestModel.__murongGuestSex = sex;
        }
        var map = buildAssignments();
        // 必须覆盖而不是只填空位：地图上的宾客 NPC 会提前把原版行写进
        // guestAllObj，只填空位会留下原版的重复胡屠夫/潘小莲/独行大侠。
        for (var seat = 1; seat <= 24; seat++) {
          if (!map[seat]) continue;
          GuestModel.guestAllObj[seat] = cloneRow(map[seat]);
        }
      }

      if (!GuestModel.__murongSeatPatched) {
        GuestModel.getGuestMapNpc = function (seatID) {
          var seat = Number(seatID) || 0;
          var map = buildAssignments();
          var row = map[seat];
          if (!row) return {};
          var clone = cloneRow(row);
          this.guestAllObj[seat] = clone;
          return clone;
        };
        GuestModel.__murongSeatPatched = true;
      }

      if (!WeddingEndUI.prototype.__murongFullPatched) {
        var originalStart = WeddingEndUI.prototype.start;
        WeddingEndUI.prototype.start = function () {
          ensureAllSeats();
          originalStart.apply(this, arguments);
          this.maxNum = 4;
          this.curIndex = 0;
          this.setSeatNpc();
        };
        WeddingEndUI.prototype.__murongFullPatched = true;
      }

      // 原版把 seatid 映射到 6 个立绘框，但同一页里 7/13/19 号座位都
      // 映射到 0 号框，页面会出现两个空框、有人没立绘。这里保留原映射
      // 的优先顺序，冲突时改用本页还空着的框，保证每页 6 张立绘都在。
      var seatPicSlots = {
        1: 0, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5,
        7: 0, 8: 1, 9: 2, 10: 3, 11: 5, 12: 4,
        13: 0, 14: 1, 15: 2, 16: 3, 17: 5, 18: 4,
        19: 0, 20: 1, 21: 2, 22: 3, 23: 5, 24: 4
      };
      if (!WeddingEndUI.prototype.__murongSlotPatched) {
        WeddingEndUI.prototype.setSeatNpc = function () {
          ensureAllSeats();
          var map = buildAssignments();
          var base = 1;
          if (this.curIndex === 1) base = 7;
          else if (this.curIndex === 2) base = 13;
          else if (this.curIndex === 3) base = 19;
          var text = "";
          var list = [];
          for (var seat = base; seat <= base + 5; seat++) {
            var row = map[seat];
            if (!row) continue;
            try { text += String(lang.getText(row.speak)) + "\n"; } catch (e) {}
            list.push(row);
          }
          this.hideSeatPic();
          var free = [0, 1, 2, 3, 4, 5];
          for (var n = 0; n < list.length; n++) {
            var want = seatPicSlots[Number(list[n].seatid)];
            var at = -1;
            for (var f = 0; f < free.length; f++) {
              if (free[f] === want) { at = f; break; }
            }
            var slot = at >= 0 ? free.splice(at, 1)[0] : free.shift();
            if (slot === undefined) break;
            this.setSpriteFrame(this.picNode[slot], "ui/marry/m" + list[n].modelid);
          }
          this.desLabel.string = text;
        };
        WeddingEndUI.prototype.__murongSlotPatched = true;
      }

      weddingGuestsPatched = true;
      console.log("[marry] wedding guests filled to 24 seats");
      return true;
    }

    function patchProposeGate() {
      if (proposeGatePatched) return true;
      var mod;
      try { mod = requireFn("MarryModel"); } catch (e) { return false; }
      var model = mod && mod.MarryModel;
      if (!model || typeof model.judgeIsShowProposeBtn !== "function") return false;
      var cf = requireFn("CFMgr");
      var roleMod = requireFn("RoleBaseInfo");
      var RoleBaseInfo = roleMod && roleMod.RoleBaseInfo;
      if (!cf || !cf.getItem || !RoleBaseInfo) return false;
      var original = model.judgeIsShowProposeBtn;
      model.judgeIsShowProposeBtn = function (npcID) {
        if (original.call(this, npcID)) return true;
        try {
          var row = cf.getItem(npcID, "propose");
          if (!row || !row.Pre_Taskid) return false;
          var done = RoleBaseInfo.finishTaskObj || (RoleBaseInfo.finishTaskObj = {});
          if (done.hasOwnProperty(row.Pre_Taskid)) return false;
          done[row.Pre_Taskid] = 1;
          var visible = original.call(this, npcID);
          delete done[row.Pre_Taskid];
          return visible;
        } catch (e) {
          return false;
        }
      };
      proposeGatePatched = true;
      console.log("[harness] propose Pre_Taskid gate patched");
      return true;
    }

    // The original rule panel already says 16岁, matching the offline rule.
    // -----------------------------------------------------------------------
    // 慕容嫣 romance line
    //
    // 10327 is the real story NPC (ModelID 1197).  She has no npcPos row, so
    // she is spawned dynamically in map 1113 only after task 104870 and only
    // for a male protagonist.  The custom NPC/dialog/item/propose rows are
    // served from /murong.json and merged into CFMgr after it boots.
    // -----------------------------------------------------------------------
    var murongData = null;
    var murongFetchStarted = false;
    var murongApplied = false;

    function fetchMurongData() {
      if (murongFetchStarted) return;
      murongFetchStarted = true;
      try {
        fetch("/murong.json", { cache: "no-store" })
          .then(function (response) { return response.json(); })
          .then(function (json) { murongData = json; })
          .catch(function (err) { console.error("[murong] config fetch failed", err); });
      } catch (e) {
        console.error("[murong] config fetch failed", e);
      }
    }

    function patchMurongConfig() {
      if (murongApplied) return true;
      var CF = null;
      try { CF = requireFn("CFMgr"); } catch (e) { return false; }
      if (!CF || !CF.dic || !CF.dic.item || !CF.dic.npc) return false;
      if (!murongData) {
        fetchMurongData();
        return false;
      }
      var merge = function (tableName, rows) {
        if (!rows) return;
        if (!CF.dic[tableName]) CF.dic[tableName] = {};
        for (var id in rows) {
          if (Object.prototype.hasOwnProperty.call(rows, id)) CF.dic[tableName][id] = rows[id];
        }
      };
      merge("npc", murongData.npc);
      merge("item", murongData.item);
      merge("propose", murongData.propose);
      merge("dialog", murongData.dialog);
      merge("tasknew", murongData.tasknew);
      var lang = getLang();
      if (lang && lang.dic && murongData.lang) {
        for (var key in murongData.lang) {
          if (Object.prototype.hasOwnProperty.call(murongData.lang, key)) {
            lang.dic[key] = murongData.lang[key];
          }
        }
      }
      // CFMgr builds npcTask once at boot from tasknew.ReceiveNpc.  Rebuild it
      // so 10337 exposes the new side quest to the native task UI.
      try {
        CF.newTaskTable = CF.getTable("tasknew");
        CF.npcTask = {};
        if (typeof CF.setNpcOfTask === "function") CF.setNpcOfTask();
      } catch (e) {
        console.error("[murong] npcTask rebuild failed", e);
      }
      murongApplied = true;
      console.log("[murong] injected 慕容嫣 romance config");
      return true;
    }

    function murongLangText(key, fallback) {
      try {
        var lang = getLang();
        var text = lang && lang.getText ? lang.getText(key) : "";
        return text || fallback || "";
      } catch (e) {
        return fallback || "";
      }
    }

    function murongRoleInfo() {
      try { return requireFn("RoleBaseInfo").RoleBaseInfo; } catch (e) { return null; }
    }

    function murongItemNum(itemID) {
      var role = murongRoleInfo();
      try {
        return role && role.getItemNum ? Number(role.getItemNum(itemID)) || 0 : 0;
      } catch (e) {
        return 0;
      }
    }

    function murongMarried() {
      try {
        return Number(requireFn("MarryModel").MarryModel.npcMarryState) === 10337;
      } catch (e) {
        return false;
      }
    }

    var MURONG_TASK_ID = 104871;

    function murongTaskRow() {
      try {
        return requireFn("CFMgr").getItem(MURONG_TASK_ID, "tasknew");
      } catch (e) {
        return null;
      }
    }

    function murongTaskAccepted() {
      var role = murongRoleInfo();
      return !!(role && role.requireTaskObj && role.requireTaskObj[MURONG_TASK_ID]);
    }

    function murongTaskFinished() {
      var role = murongRoleInfo();
      return !!(role && role.finishTaskObj &&
        Object.prototype.hasOwnProperty.call(role.finishTaskObj, MURONG_TASK_ID));
    }

    function murongEligible() {
      var role = murongRoleInfo();
      if (!role) return false;
      if (Number(role.sexState) !== 0) return false;
      var done = role.finishTaskObj || {};
      return Object.prototype.hasOwnProperty.call(done, "104870");
    }

    function murongHasBusyNativeTask(npcID) {
      try {
        var targetNpc = Number(npcID) || 10337;
        var mgr = requireFn("TaskSystemMgr");
        var api = mgr && (mgr.default || mgr);
        if (!api || !api.judgeNpcTaskData) return false;
        var list = api.judgeNpcTaskData(targetNpc) || [];
        for (var i = 0; i < list.length; i++) {
          if (Number(list[i].taskObj && list[i].taskObj.TaskID) !== MURONG_TASK_ID) return true;
        }
      } catch (e) {}
      return false;
    }

    function acceptMurongTask() {
      if (murongTaskAccepted() || murongTaskFinished()) return;
      var row = murongTaskRow();
      if (!row) return;
      try {
        var taskModel = requireFn("TaskModel").TaskModel;
        taskModel.reqGetTask({ npcState: 2, taskObj: row, reqTaskObj: {} }, 0, 10337);
      } catch (e) {
        console.error("[murong] accept task failed", e);
      }
    }

    function finishMurongTask() {
      if (murongTaskFinished()) return;
      var row = murongTaskRow();
      var role = murongRoleInfo();
      if (!row || !role) return;
      try {
        var taskModel = requireFn("TaskModel").TaskModel;
        taskModel.reqFinishTaskMsg({
          npcState: 1,
          taskObj: row,
          reqTaskObj: { taskId: MURONG_TASK_ID, taskObj: row, circleTaskObj: {} }
        }, 0);
      } catch (e) {
        console.error("[murong] finish task failed", e);
      }
    }

    function patchMurongTaskText() {
      var lang = getLang();
      if (!lang || lang.__murongTaskTextPatched) return;
      var original = lang.getText;
      lang.getText = function (key) {
        if (String(key) === "730400") {
          return murongItemNum(4036) > 0
            ? "聘礼已备好，回慕容嫣房间向她求婚。"
            : "去平安镇找奇货商打听聘礼的事。";
        }
        return original.apply(this, arguments);
      };
      lang.__murongTaskTextPatched = true;
      console.log("[murong] side-quest objective text patched");
    }

    function addMurongDialog(dialogID, npcID, callback, callback1) {
      try {
        var mgr = requireFn("StoryDialogMgr");
        var api = mgr && (mgr.default || mgr);
        if (!api || !api.addDialogEvent) return;
        api.addDialogEvent(dialogID, npcID, callback || null, callback1 || null);
      } catch (e) {
        console.error("[murong] dialog failed", dialogID, e);
      }
    }

    function showMurongRoomDialog() {
      if (murongMarried()) {
        addMurongDialog(730103, 10337);
        return;
      }
      if (murongTaskFinished()) {
        if (murongItemNum(4016) > 0) addMurongDialog(730102, 10337);
        else addMurongDialog(730101, 10337);
        return;
      }
      if (!murongTaskAccepted()) {
        // First conversation accepts the numbered side quest.
        addMurongDialog(730100, 10337, function () {
          acceptMurongTask();
        });
        return;
      }
      // Quest is active: do not replay the intro; point at the next step.
      if (murongItemNum(4036) > 0) addMurongDialog(730105, 10337);
      else addMurongDialog(730104, 10337);
    }

    function buyMurongBracelet() {
      try {
        var net = requireFn("NetMgr");
        var http = net && (net.NetMgr ? net.NetMgr.http : null);
        if (!http) return;
        http.sendRequest("User.murongBracelet", {});
      } catch (e) {
        console.error("[murong] bracelet request failed", e);
      }
    }

    function showMurongMerchantDialog() {
      if (murongItemNum(4016) > 0 || murongItemNum(4036) > 0) {
        addMurongDialog(730112, 1009);
        return;
      }
      // The bracelet offer only appears after 慕容嫣 has accepted the side
      // quest; talking to the merchant earlier must not skip the intro.
      if (!murongTaskAccepted() && !murongTaskFinished()) {
        addMurongDialog(730106, 1009);
        return;
      }
      addMurongDialog(730110, 1009, null, buyMurongBracelet);
    }

    function patchMurongDialogue() {
      var boardMod = null;
      var marryMod = null;
      var msgMod = null;
      try { boardMod = requireFn("ConvstnBoard"); } catch (e) {}
      try { marryMod = requireFn("MarryModel"); } catch (e) {}
      try { msgMod = requireFn("MessageCenter"); } catch (e) {}
      var Board = boardMod && (boardMod.ConvstnBoard || boardMod.default);
      var MarryModel = marryMod && marryMod.MarryModel;
      var MessageCenter = msgMod && (msgMod.MessageCenter || msgMod.default);
      if (!Board || !Board.prototype || !MarryModel) return false;

      if (!Board.prototype.__murongTalkPatched) {
        var originalTalk = Board.prototype.showTalkFunc;
        Board.prototype.showTalkFunc = function () {
          var data = this.npcData || {};
          var npcID = Number(data.NpcID);
          if (npcID === 10337) {
            // Let native mainline tasks on this NPC run normally.
            if (!murongEligible() || murongHasBusyNativeTask()) {
              return originalTalk.apply(this, arguments);
            }
            try { this.closeConvstnBoard(); } catch (e) {}
            showMurongRoomDialog();
            return;
          }
          if (npcID === 1009) {
            // 奇货商 simultaneously serves many normal/letter/攻略 tasks.  Only
            // take over the conversation while 慕容嫣's side quest is active and
            // needs the bracelet.  Finished quests (or any native task on this
            // NPC) must fall through to the original task dialogue, otherwise
            // every "和奇货商对话" objective gets swallowed by the Murong line.
            if (!murongTaskAccepted() || murongTaskFinished() || murongMarried() ||
                murongHasBusyNativeTask(1009)) {
              return originalTalk.apply(this, arguments);
            }
            try { this.closeConvstnBoard(); } catch (e) {}
            showMurongMerchantDialog();
            return;
          }
          return originalTalk.apply(this, arguments);
        };
        Board.prototype.__murongTalkPatched = true;
        console.log("[murong] ConvstnBoard talk interception patched");
      }

      // BrothelStoryUI normally only accepts a numeric NPC id, so the native
      // expression ids (1197_0 ... 1197_4) were ignored and the portrait stayed
      // blank.  Load the expression sprite path directly when it is present.
      var brothelMod = null;
      try { brothelMod = requireFn("BrothelStoryUI"); } catch (e) {}
      var BrothelStoryUI = brothelMod && (brothelMod.BrothelStoryUI || brothelMod.default);
      if (BrothelStoryUI && BrothelStoryUI.prototype &&
          !BrothelStoryUI.prototype.__murongExpressionPatched) {
        var originalNpcHead = BrothelStoryUI.prototype.changeNpcHeadSprite;
        BrothelStoryUI.prototype.changeNpcHeadSprite = function (t) {
          var raw = String(t == null ? "" : t);
          if (raw.indexOf("_") > 0 && Number(raw.split("_")[0]) > 0) {
            this.npcIsWife = false;
            this.setColorSpriteFrame(this.spr1, "npcs/" + raw);
            return;
          }
          return originalNpcHead.apply(this, arguments);
        };
        BrothelStoryUI.prototype.__murongExpressionPatched = true;
        console.log("[murong] expression portraits patched");
      }

      if (!MarryModel.__murongProposePatched) {
        // 求婚 is only visible after the numbered side quest has been accepted.
        var originalShowPropose = MarryModel.judgeIsShowProposeBtn;
        MarryModel.judgeIsShowProposeBtn = function (npcID) {
          if (Number(npcID) !== 10337) return originalShowPropose.apply(this, arguments);
          if (!murongEligible() || !murongTaskAccepted() || murongTaskFinished()) return false;
          if (Number(this.npcMarryState) > 0) return false;
          if (this.proposeNpcInfo && this.proposeNpcInfo[10337]) return false;
          if (this.divorceNpcMap && this.divorceNpcMap[10337]) return false;
          return true;
        };

        var originalPropose = MarryModel.isCanNpcPropose;
        MarryModel.isCanNpcPropose = function (npcID) {
          if (Number(npcID) !== 10337) return originalPropose.apply(this, arguments);
          if (!murongTaskAccepted() || murongTaskFinished()) return;
          if (Number(this.npcMarryState) > 0) {
            var alert1 = getAlert();
            if (alert1) alert1.show(murongLangText("1137", ""));
            return;
          }
          var intimacy = 0;
          try {
            intimacy = requireFn("IntimacyModel").default.getIntimacy(10337);
          } catch (e) {}
          var need = 90;
          try {
            need = parseInt(requireFn("CFMgr").getConstByID(63), 10) || 90;
          } catch (e) {}
          if (intimacy < need) {
            var alert2 = getAlert();
            if (alert2) alert2.show(murongLangText("jh2", ""));
            return;
          }
          var self = this;
          var accept = function () {
            if (murongItemNum(4036) < 1) {
              var alert3 = getAlert();
              if (alert3) alert3.show(murongLangText(730381, ""));
              return;
            }
            var hasHouse = false;
            for (var houseID in self.houseMap) { hasHouse = true; break; }
            if (!hasHouse) {
              var alert4 = getAlert();
              if (alert4) alert4.show(murongLangText("jh3", ""));
              return;
            }
            self.reqProposeNpc(10337);
          };
          addMurongDialog(730120, 10337, null, accept);
        };

        var originalProposeCallback = MarryModel.callBackProposeNpc;
        MarryModel.callBackProposeNpc = function (event, payload) {
          if (payload && Number(payload.npcID) === 10337 && Number(payload.eRet) === 1) {
            this.proposeNpcInfo[payload.npcID] = true;
            var model = this;
            addMurongDialog(730121, 10337, function () {
              finishMurongTask();
              try { model.marryPopTip(0); } catch (e) {}
            });
            return;
          }
          return originalProposeCallback.apply(this, arguments);
        };
        MarryModel.__murongProposePatched = true;
        console.log("[murong] proposal flow patched");
      }

      if (MessageCenter && !MessageCenter.__murongBraceletHooked) {
        MessageCenter.on("User.murongBracelet", function (event, payload) {
          var alert = getAlert();
          if (!alert || !payload) return;
          if (Number(payload.eRet) === 1) {
            alert.show(murongLangText(730383, ""));
            addMurongDialog(730111, 1009);
          } else if (Number(payload.eRet) === 2) {
            alert.show(murongLangText(730382, ""));
          } else if (Number(payload.eRet) === 3) {
            alert.show(murongLangText(730381, ""));
          }
        });
        MessageCenter.__murongBraceletHooked = true;
      }
      return true;
    }

    // 轮回剧情：旧补丁为了绕开 circle_story 条件判断，直接把
    // enterRebirthDialog 改成 reqEndCycle()，导致传功后完全没有剧情、
    // 直接回到房间。这里改为开启官方新版轮回剧情（newBirthStoryState），
    // 并在判据失败时回退到 StoryEnding 1，但仍然走完整的
    // 对话 → 战斗 → 结局漫画 → 选出身 → 神秘人 → 轮回结算流程。
    function patchRebirthStory() {
      var mgr = null;
      try { mgr = requireFn("ReincarnatMgr"); } catch (e) {}
      var reincarnat = mgr && mgr.ReincarnatMgr;
      if (!reincarnat) return true;
      try {
        var RM = requireFn("RebirthModel").RebirthModel;
        if (RM && !RM.newBirthStoryState) {
          RM.newBirthStoryState = true;
          console.log("[harness] reincarnation new story enabled");
        }
        if (RM && !RM.__bzReqEndPatched) {
          RM.__bzReqEndPatched = true;
          RM.reqEndCycle = function (t, e, o) {
            void 0 === t && (t = 1);
            void 0 === e && (e = 1);
            void 0 === o && (o = 0);
            // CYCLE_LIFE 成功后，官方客户端用 birthID 决定播哪段开场：
            // birthID==1 播新建角色同款 StartActionUI（“你出生在一个普通的家庭里”），
            // 其他出身播 Origin.start_ani。轮回统一要求回到新建角色开场，
            // 所以这里固定为 1；真正选择的出身仍通过 originId 发给服务端。
            this.birthID = 1;
            // StartActionUI 会在“普通家庭”和“第二人生”两套文本之间二选一，
            // 判断依据是 localStorage 的 Legacy<roleID>。轮回后要求显示和
            // 新建角色相同的“你出生在一个普通的家庭里”，所以提前移除该标记
            // （后面的 killRoleClear 本来也会删除它）。
            try {
              var RBlegacy = requireFn("RoleBaseInfo");
              var RBinfo = RBlegacy && (RBlegacy.RoleBaseInfo || RBlegacy.default || RBlegacy);
              if (RBinfo && RBinfo.roleID && cc && cc.sys && cc.sys.localStorage) {
                cc.sys.localStorage.removeItem("Legacy" + RBinfo.roleID);
              }
            } catch (e) {}
            try {
              var NetMgrM = requireFn("NetMgr");
              var NetMgr = NetMgrM && (NetMgrM.NetMgr || NetMgrM.default || NetMgrM);
              var HCm = requireFn("HttpConst");
              var HC = HCm && (HCm.HttpConst || HCm.default || HCm);
              var UMm = requireFn("UserModel");
              var UM = UMm && (UMm.UserModel || UMm.default || UMm);
              var hp = parseInt(UM && UM.entity && UM.entity.hp && UM.entity.hp.limit) || 0;
              var mp = parseInt(UM && UM.entity && UM.entity.mp && UM.entity.mp.limit) || 0;
              // 传功界面显示的“可获得真元”就是玩家预期的数值。startBirthChild
              // 里已经把它抓进 __bzZhenyuanFromUI，优先使用它；没有界面时再按
              // 同一套公式现算。
              var fromUI = Number(this.__bzZhenyuanFromUI) || 0;
              this.__bzZhenyuanFromUI = 0;
              var zhenyuan = fromUI > 0 ? fromUI
                : (Number(this.__bzCalcZhenyuan ? this.__bzCalcZhenyuan() : 0) || 0);
              this.__bzLastZhenyuan = zhenyuan;
              if (this.special && NetMgr && HC) {
                NetMgr.http.sendRequest(HC.SPECIAL_CYCLE_LIFE, { originId: t });
              }
              if (NetMgr && HC) {
                NetMgr.http.sendRequest(HC.CYCLE_LIFE, {
                  isReserved: o,
                  branchId: e,
                  originId: t,
                  skillArr: this.skillAy,
                  skillID: this.skillBaseId,
                  attArr: [ hp, mp ],
                  zhenyuan: zhenyuan
                });
              }
            } catch (err) {
              console.error("[rebirth] reqEndCycle with zhenyuan failed", err);
              try {
                var M2 = requireFn("NetMgr").NetMgr;
                var C2 = requireFn("HttpConst").HttpConst;
                var U2 = requireFn("UserModel").UserModel;
                M2.http.sendRequest(C2.CYCLE_LIFE, {
                  isReserved: o, branchId: e, originId: t,
                  skillArr: this.skillAy, skillID: this.skillBaseId,
                  attArr: [ parseInt(U2.entity.hp.limit), parseInt(U2.entity.mp.limit) ]
                });
              } catch (e2) { console.error("[rebirth] fallback reqEndCycle failed", e2); }
            }
          };
          RM.__bzCalcZhenyuan = function () {
            try {
              var CFm = requireFn("CFMgr");
              var CF = CFm && (CFm.default || CFm);
              var STm = requireFn("SkillTable");
              var ST = STm && (STm.SkillTable || STm.default || STm);
              var SHm = requireFn("SelectSkillHelper");
              var Helper = SHm && (SHm.SelectSkillHelper || SHm.default || SHm);
              var RMself = this;
              if (!CF || !ST || !Helper) return 0;
              var helper = new Helper();
              helper.getCanPassSkillData(ST.dic);
              helper.getAdvancedSkillData(ST.dic);
              var total = 0;
              var types = [2, 4, 5, 6, 7, 8, 9];
              for (var ti = 0; ti < types.length; ti++) {
                var list = helper.getAdvanceSkillType(types[ti]) || [];
                var vals = [];
                for (var i = 0; i < list.length; i++) {
                  var id = list[i].id;
                  var row = CF.getItem(id, "skill");
                  if (!row) continue;
                  var lv = RMself.calutePowerLevelNum(id);
                  var lvRow = CF.getSkillLvData(lv);
                  if (!lvRow) continue;
                  var coeff = ST.getQualitySkillCoefficient(row, id);
                  vals.push(parseInt(lvRow.zhenyuan || 0) * (Number(coeff) || 1));
                }
                vals.sort(function (a, b) { return a - b; });
                if (vals.length) {
                  total += vals[vals.length - 1];
                  for (var k = 0; k < vals.length - 1; k++) total += 0.5 * vals[k];
                }
              }
              console.log("[rebirth] inherit-screen zhenyuan", Math.floor(total));
              return Math.floor(total);
            } catch (e) {
              console.error("[rebirth] calc zhenyuan failed", e);
              return 0;
            }
          };
          console.log("[harness] reincarnation zhenyuan request patched");
        }
        // 传功界面 realTxt 显示“可获得真元 N”。在玩家点击确定进入轮回剧情
        // 之前把它记下来，服务端结算时直接采用这个值。
        var IUIm = requireFn("InheritSkillUI");
        var IUI = IUIm && (IUIm.InheritSkillUI || IUIm.default || IUIm);
        if (IUI && IUI.prototype && !IUI.prototype.__bzZhenyuanHooked) {
          IUI.prototype.__bzZhenyuanHooked = true;
          var origStartBirthChild = IUI.prototype.startBirthChild;
          IUI.prototype.startBirthChild = function () {
            try {
              var txt = String(this.realTxt && this.realTxt.string || "");
              var match = txt.match(/([0-9][0-9,]*)\s*$/);
              if (match) {
                var value = Number(String(match[1]).replace(/,/g, "")) || 0;
                var RMui = requireFn("RebirthModel").RebirthModel;
                if (RMui) {
                  RMui.__bzZhenyuanFromUI = value;
                  console.log("[rebirth] UI zhenyuan captured", value);
                }
              }
            } catch (e) {}
            return origStartBirthChild.apply(this, arguments);
          };
          console.log("[harness] inherit skill zhenyuan capture hooked");
        }
      } catch (e) {}
      if (reincarnat.__bzRebirthStoryPatched) return true;
      reincarnat.enterRebirthDialog = function () {
        try {
          var CFm = requireFn("CFMgr");
          var CF = CFm && (CFm.default || CFm);
          var RBm = requireFn("RoleBaseInfo");
          var RB = RBm && (RBm.RoleBaseInfo || RBm.default || RBm);
          // checkStoryEnding() 找不到指定结局时默认返回 1；这里再兜底一次，
          // 避免 storyEndingID=0 时 judgeCondition 去查 circle_story 得到空对象。
          if (!(Number(this.storyEndingID) > 0)) this.storyEndingID = 1;
          var data = this.judgeCondition(this.storyEndingID);
          if (!data || !data.dialog1) {
            this.storyEndingID = 1;
            data = (CF && CF.getTable && (CF.getTable("StoryEnding") || {})["1"]) || data;
          }
          this.reBirthData = data || this.reBirthData || {};
          this.curIndex = 1;
          this.curRoleSex = RB ? (Number(RB.sexId) || 0) : 0;
          this.enterStartDialog();
        } catch (e) {
          console.error("[rebirth] story failed, fallback to direct cycle", e);
          try { requireFn("RebirthModel").RebirthModel.reqEndCycle(); } catch (e2) {
            console.error("[rebirth] reqEndCycle failed", e2);
          }
        }
      };
      // 选完出身、神秘人 1900023 之前的那张漫画：原作是 Origin.start_ani，
      // 这里统一换成 picture/lunhui.png（已做成 720x1280，放在 harness/story）。
      if (!reincarnat.__bzLunhuiEnterPatched) {
        reincarnat.__bzLunhuiEnterPatched = true;
        var origEnterDialogEndShow = reincarnat.enterDialogEndShow;
        reincarnat.enterDialogEndShow = function (t) {
          try {
            var CFm2 = requireFn("CFMgr");
            var CF2 = CFm2 && (CFm2.default || CFm2);
            var originRow = CF2 && CF2.getCfItem ? CF2.getCfItem(t, "Origin") : null;
            if (originRow) originRow.start_ani = ["lunhui"];
          } catch (e) {}
          return origEnterDialogEndShow.apply(this, arguments);
        };
      }
      // 神秘人说“人送走了”之前只保留上面那张 lunhui 漫画：
      // 跳过 ending_ani / picture 这些旧结局漫画。
      if (!reincarnat.__bzSkipEndingComic) {
        reincarnat.__bzSkipEndingComic = true;
        function pickRebirthOrigin(mgr) {
          try {
            var CFm = requireFn("CFMgr");
            var CF = CFm && (CFm.default || CFm);
            var row = CF && CF.getCfItem ? CF.getCfItem(mgr.storyEndingID, "StoryEnding") : null;
            var list = row && Array.isArray(row.originid) ? row.originid.slice() : [];
            var childSex = 0;
            try {
              var MM = requireFn("MarryModel");
              childSex = Number(MM.MarryModel.childData.sex) || 0;
            } catch (e0) {}
            var valid = [];
            for (var i = 0; i < list.length; i++) {
              var id = Number(list[i]) || 0;
              if (!id) continue;
              var origin = CF && CF.getCfItem ? CF.getCfItem(id, "Origin") : null;
              var sex = Number(origin && origin.sex);
              if (!origin || sex === 3 || sex === childSex) valid.push(id);
            }
            var current = 0;
            try {
              var RBm = requireFn("RoleBaseInfo");
              var RB = RBm && (RBm.RoleBaseInfo || RBm.default || RBm);
              current = Number(RB && RB.birthIdId) || 0;
            } catch (e1) {}
            if (current && valid.indexOf(current) >= 0) return current;
            if (valid.length) return valid[0];
            if (list.length) return Number(list[0]) || 0;
          } catch (e2) {}
          return 1;
        }
        var origEnterEndWinDialog = reincarnat.enterEndWinDialog;
        reincarnat.enterEndWinDialog = function (t) {
          try {
            var ending = this.getEndingStoryDialog ? this.getEndingStoryDialog() : [];
            if (ending && ending.length) {
              // 跳过“结局描述”(CycleStoryUI) 和“选择一个成长环境”
              // (ChooseBirthPlace)，直接按当前出身/第一个可用出身进入
              // lunhui 漫画和“人送走了”对话。
              this.winState = false;
              this.enterDialogEndShow(pickRebirthOrigin(this));
              return;
            }
            var RM = requireFn("RebirthModel");
            var RB = RM && (RM.RebirthModel || RM.default || RM);
            if (RB && RB.newBirthStoryState) {
              this.winState = false;
              this.enterDialogEndShow(pickRebirthOrigin(this));
              return;
            }
          } catch (e) {}
          return origEnterEndWinDialog.apply(this, arguments);
        };
      }
      // CycleStoryUI 里的旧结局插画（ending_pic 711701）也一并隐藏，
      // 轮回前只保留玩家指定的 lunhui 漫画。
      try {
        var CSm = requireFn("CycleStoryUI");
        var CS = CSm && (CSm.CycleStoryUI || CSm.default || CSm);
        if (CS && CS.prototype && typeof CS.prototype.start === "function" &&
            !CS.prototype.__bzNoEndingPic) {
          CS.prototype.__bzNoEndingPic = true;
          var origCycleStart = CS.prototype.start;
          CS.prototype.start = function () {
            var ret = origCycleStart.apply(this, arguments);
            try {
              if (this.pic) {
                this.pic.spriteFrame = null;
                if (this.pic.node) this.pic.node.active = false;
              }
            } catch (e) {}
            return ret;
          };
        }
      } catch (e) {}
      // PlayCartoonUI 默认只从 common 包里找 ui/manhua/<id>；lunhui 是
      // 外置图片，直接从本地 Node 服务的 /story/lunhui.png 读取。
      var PCm = requireFn("PlayCartoonUI");
      var PC = PCm && (PCm.PlayCartoonUI || PCm.default || PCm);
      if (PC && PC.prototype && !PC.prototype.__bzLunhuiHooked) {
        PC.prototype.__bzLunhuiHooked = true;
        var origShowSprite = PC.prototype.showSprite;
        PC.prototype.showSprite = function (key) {
          if (String(key) !== "lunhui") return origShowSprite.apply(this, arguments);
          var self = this;
          try {
            var originBase = (typeof location !== "undefined" && location.origin &&
              location.origin !== "null") ? location.origin : "http://127.0.0.1:9898";
            var url = originBase + "/story/lunhui.png?v=" + Date.now();
            cc.assetManager.loadRemote(url, function (err, tex) {
              if (err || !tex) {
                console.error("[rebirth] lunhui load failed", err);
                return;
              }
              try {
                var texture = tex.getTexture ? tex.getTexture() : tex;
                var sf = new cc.SpriteFrame(texture);
                var node = self.sprite;
                var comp = node && node.getComponent ? node.getComponent(cc.Sprite) : null;
                if (comp) {
                  comp.sizeMode = cc.Sprite.SizeMode.CUSTOM;
                  comp.spriteFrame = sf;
                }
                if (node) {
                  // PlayCartoonUI 预制体里的 sprite 节点默认是隐藏的，
                  // 原版靠 setSpriteFrame 之外的流程显示；外置图片这里
                  // 必须手动激活，否则只剩背景。
                  node.active = true;
                  node.setContentSize(720, 1280);
                }
              } catch (e) {
                console.error("[rebirth] lunhui apply failed", e);
              }
            });
          } catch (e) {
            console.error("[rebirth] lunhui load exception", e);
          }
        };
        console.log("[harness] reincarnation lunhui comic hooked");
      }
      reincarnat.__bzRebirthStoryPatched = true;
      console.log("[harness] reincarnation story patched");
      return true;
    }

    // -----------------------------------------------------------------------
    // 后续剧情：序章 + 第一幕 1-4 章
    // -----------------------------------------------------------------------
    var sequelData = null;
    var sequelDataStarted = false;
    var sequelDataApplied = false;
    var sequelState = null;
    var sequelStateStarted = false;
    var sequelStateLoading = false;
    var sequelDialogLock = false;
    var sequelPrologueShown = false;
    var sequelPrisonShown = false;
    var sequelSpawned = {};
    var sequelSceneId = 0;

    function fetchSequelData() {
      if (sequelDataStarted) return;
      sequelDataStarted = true;
      try {
        fetch("/sequel.json", { cache: "no-store" })
          .then(function (r) { return r.json(); })
          .then(function (json) { sequelData = json; })
          .catch(function (e) { console.error("[sequel] config fetch failed", e); });
      } catch (e) {
        console.error("[sequel] config fetch failed", e);
      }
    }

    function fetchSequelState() {
      if (sequelStateStarted || sequelStateLoading) return;
      sequelStateLoading = true;
      try {
        fetch("/api/sequel", { cache: "no-store" })
          .then(function (r) { return r.json(); })
          .then(function (json) {
            if (json && json.state) sequelState = json.state;
            sequelStateStarted = true;
            sequelStateLoading = false;
            try { rollbackSequelIfLocked(); } catch (e) {}
          })
          .catch(function (e) {
            sequelStateLoading = false;
            console.error("[sequel] state fetch failed", e);
          });
      } catch (e) {
        sequelStateLoading = false;
      }
    }

    function sequelApi(action, data) {
      var payload = { action: action };
      if (data) for (var k in data) payload[k] = data[k];
      return fetch("/api/sequel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }).then(function (r) { return r.json(); }).then(function (json) {
        if (json && json.state) sequelState = json.state;
        return json;
      }).catch(function (e) {
        console.error("[sequel] api failed", action, e);
        return null;
      });
    }

    function shouldSuppressSequelNpc(npcId) {
      if (!sequelState || !npcId) return false;
      // 原版主线没完成时，不隐藏任何原版 NPC（尤其是叶良辰 11249）。
      if (!sequelUnlocked()) return false;
      var mapId = sequelMapId();
      var chapter = Number(sequelState.chapter) || 0;
      // 梅府：叶良辰不该出现
      if (mapId === 2055 && npcId === 11249) return true;
      // 典藏库：此时总捕大人不该出现
      if (mapId === 1132 && chapter === 21 &&
          (npcId === 1254 || npcId === 10499 || npcId === 16977)) return true;
      // 青龙分坛：原生拳坛主让位给带 fightarray 的 900202
      if (mapId === 1087 && chapter === 4 && npcId === 1179) return true;
      // 黑风寨：原生二当家/大当家/毒让位给带 fightarray 的自定义 NPC
      if (mapId === 1083 && (chapter === 24 || chapter === 26 || chapter === 31) &&
          npcId === 1177) return true;
      if (mapId === 1084 && chapter === 25 &&
          (npcId === 1176 || npcId === 10366)) return true;
      // 六扇门尾声：连旭受伤不在正堂
      if (mapId === 1131 && chapter === 32 && npcId === 10485) return true;
      if (mapId === 2002 && chapter === 22 && (npcId === 1255 || npcId === 10490)) return true;
      return false;
    }

    var sequelNpcSuppressionPatched = false;
    function patchSequelNpcSuppression() {
      if (sequelNpcSuppressionPatched) return true;
      var mod = null;
      try { mod = requireFn("NpcFactory"); } catch (e) {}
      var factory = mod && (mod.NpcFactory || mod.default);
      if (!factory || typeof factory.createSceneObj !== "function") return false;
      var original = factory.createSceneObj;
      factory.createSceneObj = function (data) {
        var id = Number(data && data.id) || 0;
        if (shouldSuppressSequelNpc(id)) return null;
        return original.apply(this, arguments);
      };
      sequelNpcSuppressionPatched = true;
      return true;
    }

    function patchSequelConfig() {
      if (sequelDataApplied) return true;
      var CF = null;
      try { CF = requireFn("CFMgr"); } catch (e) { return false; }
      if (!CF || !CF.dic || !CF.dic.npc) return false;
      if (!sequelData) {
        fetchSequelData();
        return false;
      }
      var merge = function (tableName, rows) {
        if (!rows) return;
        if (!CF.dic[tableName]) CF.dic[tableName] = {};
        for (var id in rows) {
          if (Object.prototype.hasOwnProperty.call(rows, id)) CF.dic[tableName][id] = rows[id];
        }
      };
      merge("npc", sequelData.npc);
      merge("item", sequelData.item);
      merge("dialog", sequelData.dialog);
      merge("fightarray", sequelData.fightarray);
      merge("tasknew", sequelData.tasknew);
      merge("map", sequelData.map);
      var lang = getLang();
      if (lang && lang.dic && sequelData.lang) {
        for (var key in sequelData.lang) {
          if (Object.prototype.hasOwnProperty.call(sequelData.lang, key)) {
            lang.dic[key] = sequelData.lang[key];
          }
        }
      }
      sequelDataApplied = true;
      console.log("[sequel] injected story config");
      return true;
    }

    function sequelScene() {
      var ev = findComponentInScene("SceneEvent");
      return ev && ev.scene ? ev.scene : null;
    }

    function sequelMapId() {
      try { return Number(requireFn("GSceneMgr").GSceneMgr.getCurSceneID()) || 0; } catch (e) { return 0; }
    }

    function spawnSequelNpc(npcId, x, y) {
      var scene = sequelScene();
      if (!scene) return null;
      var key = Number(scene.id) + ":" + npcId;
      if (sequelSpawned[key] && cc.isValid(sequelSpawned[key])) return sequelSpawned[key];
      // Many maps already contain the story NPC (e.g. 1131 has native 10460
      // 逐月 and 10485 连旭).  Reuse that node instead of spawning a second
      // copy at the player's feet.
      var existing = findSequelNativeNpc(npcId);
      if (existing) {
        sequelSpawned[key] = existing;
        return existing;
      }
      try {
        var NpcFactory = requireFn("NpcFactory").NpcFactory;
        var npc = NpcFactory.createSceneObj({ id: npcId });
        if (!npc) return null;
        var px = (typeof x === "number") ? x : (scene.player ? scene.player.x + 80 : 600);
        var py = (typeof y === "number") ? y : (scene.player ? scene.player.y : 900);
        npc.setPosition(cc.v3(px, py, 0));
        scene.add2Scene(npc);
        sequelSpawned[key] = npc;
        return npc;
      } catch (e) {
        console.error("[sequel] spawn failed", npcId, e);
        return null;
      }
    }

    function findSequelNativeNpc(npcId) {
      var root = cc.director.getScene();
      if (!root) return null;
      var target = Number(npcId);
      var found = null;
      function walk(node) {
        if (found) return;
        for (var i = 0; i < (node._components || []).length; i++) {
          var comp = node._components[i];
          var name = comp.__classname__ || comp.constructor.name;
          if (name === "HumanNpc" && Number(comp._npcID) === target && node.active) {
            found = node;
            return;
          }
        }
        for (var j = 0; j < node.children.length; j++) walk(node.children[j]);
      }
      walk(root);
      return found;
    }

    function hideSequelNativeNpc(npcId) {
      var root = cc.director.getScene();
      if (!root) return;
      var target = Number(npcId);
      function walk(node) {
        for (var i = 0; i < (node._components || []).length; i++) {
          var comp = node._components[i];
          var name = comp.__classname__ || comp.constructor.name;
          if (name === "HumanNpc" && Number(comp._npcID) === target) {
            node.active = false;
          }
        }
        for (var j = 0; j < node.children.length; j++) walk(node.children[j]);
      }
      walk(root);
    }

    function sequelGo(mapId, x, y) {
      try {
        requireFn("GSceneMgr").GSceneMgr.go2Scene(mapId, cc.v3(
          typeof x === "number" ? x : 600,
          typeof y === "number" ? y : 900,
          0
        ));
      } catch (e) {
        console.error("[sequel] go2Scene failed", mapId, e);
      }
    }

    var sequelPortals = {};
    var sequelPortalLock = false;

    function spawnSequelPortal(x, y, label) {
      var scene = sequelScene();
      if (!scene) return null;
      var key = Number(scene.id) + ":portal:" + label;
      if (sequelPortals[key] && cc.isValid(sequelPortals[key])) return sequelPortals[key];
      var node = new cc.Node("SequelPortal");
      try {
        var g = node.addComponent(cc.Graphics);
        g.circle(0, 0, 42);
        g.fillColor = cc.color(255, 220, 90, 55);
        g.fill();
        g.strokeColor = cc.color(255, 230, 130, 220);
        g.lineWidth = 3;
        g.stroke();
        g.circle(0, 0, 24);
        g.strokeColor = cc.color(255, 245, 180, 150);
        g.stroke();
      } catch (e) {}
      var labelNode = new cc.Node("label");
      labelNode.parent = node;
      var lab = labelNode.addComponent(cc.Label);
      lab.string = label;
      lab.fontSize = 22;
      lab.lineHeight = 26;
      labelNode.y = 120;
      labelNode.color = cc.color(255, 232, 130, 255);
      var arrow = new cc.Node("arrow");
      arrow.parent = node;
      try {
        var ag = arrow.addComponent(cc.Graphics);
        ag.moveTo(-22, 98);
        ag.lineTo(22, 98);
        ag.lineTo(0, 66);
        ag.close();
        ag.fillColor = cc.color(255, 200, 40, 245);
        ag.fill();
        ag.strokeColor = cc.color(80, 45, 0, 230);
        ag.lineWidth = 3;
        ag.stroke();
        ag.moveTo(-12, 84);
        ag.lineTo(12, 84);
        ag.lineTo(0, 62);
        ag.close();
        ag.fillColor = cc.color(255, 245, 160, 230);
        ag.fill();
      } catch (e) {}
      try {
        cc.tween(arrow)
          .repeatForever(cc.tween().to(0.55, { y: -12 }).to(0.55, { y: 0 }))
          .start();
      } catch (e) {}
      node.setPosition(cc.v3(x, y, 0));
      node.zIndex = 9999;
      try {
        if (scene.objectlayer) scene.objectlayer.addChild(node);
        else {
          node.addComponent("ObjectBase");
          scene.add2Scene(node);
        }
      } catch (e) {
        console.error("[sequel] portal add failed", e);
        return null;
      }
      try {
        cc.tween(node).repeatForever(cc.tween().to(0.8, { scale: 1.08 }).to(0.8, { scale: 1 })).start();
      } catch (e) {}
      sequelPortals[key] = node;
      return node;
    }

    function sequelPlayerNear(x, y, radius) {
      var scene = sequelScene();
      var player = scene && scene.player;
      if (!player) return false;
      var dx = Number(player.x) - Number(x);
      var dy = Number(player.y) - Number(y);
      return Math.sqrt(dx * dx + dy * dy) <= (radius || 100);
    }

    var sequelStoryLock = false;
    // 第四章小湖剧情触发点：在迷失的世界（地图 1000）小湖右侧。
    // 想自己调整位置时，只改这里的 x / y；radius 是触发半径。
    var SEQUEL_CHAPTER4_LAKE_TRIGGER = { x: 1500, y: 390, radius: 160 };
    // 小湖剧情所有人物生成位置。改这里即可调整四大掌门、主角同伴、
    // 三个坛主和风间散人的站位。
    var SEQUEL_CHAPTER4_LAKE_SPAWNS = [
      { id: 11122, x: 1500, y: 390 }, // 梅尝夙
      { id: 900104, x: 1500, y: 490 }, // 叶良辰
      { id: 900205, x: 1600, y: 390 }, // 慕容嫣
      { id: 900206, x: 1600, y: 490 }, // 柳芸儿
      { id: 900202, x: 1200, y: 290 }, // 拳
      { id: 900215, x: 1200, y: 390 }, // 守
      { id: 900216, x: 1200, y: 490 }, // 刀
      { id: 1049, x: 1700, y: 250 }, // 清虚道长
      { id: 1120, x: 1700, y: 320 }, // 慧通方丈
      { id: 1068, x: 1700, y: 390 }, // 李清照
      { id: 1136, x: 1700, y: 460 } // 尹风雷
    ];
    var SEQUEL_CHAPTER4_LAKE_WIND = { id: 1101, x: 950, y: 2080 };

    function checkSequelStory() {
      if (!sequelState || sequelStoryLock) return;
      // 原版主线未完成时，不触发任何自制剧情地图事件。
      if (!sequelUnlocked()) return;
      // 战败后不再自动重开剧情；玩家点击对应人物才会再次进入战斗。
      if (sequelRetryActive()) return;
      var mapId = sequelMapId();
      var chapter = Number(sequelState.chapter) || 1;
      if (mapId === 1130 && chapter === 21 && isSequelHour(10) &&
          sequelPlayerNear(600, 340, 120)) {
        sequelStoryLock = true;
        showSequelNightGate();
      } else if (mapId === 2002 && chapter === 22 &&
          sequelPlayerNear(500, 1020, 170)) {
        sequelStoryLock = true;
        showSequelTaifu();
      } else if (mapId === 1083 && chapter === 24 &&
          sequelPlayerNear(324, 940, 170)) {
        sequelStoryLock = true;
        showSequelHeifengGate();
      } else if (mapId === 1084 && chapter === 25 &&
          sequelPlayerNear(520, 760, 180)) {
        sequelStoryLock = true;
        showSequelHeifengInner();
      } else if (mapId === 1083 && chapter === 26 &&
          sequelPlayerNear(500, 200, 180)) {
        sequelStoryLock = true;
        showSequelDuFirst();
      } else if (mapId === 1008 && chapter === 3 &&
          sequelPlayerNear(2589, 571, 200)) {
        sequelStoryLock = true;
        showSequelPingan();
      } else if (mapId === 1083 && chapter === 31 &&
          sequelPlayerNear(500, 200, 180)) {
        sequelStoryLock = true;
        showSequelFinal();
      } else if (mapId === 1086 && chapter === 4 && sequelHasTask(900508)) {
        sequelStoryLock = true;
        showSequelChapter4Interior();
      } else if (mapId === 1000 && chapter === 43 &&
          sequelPlayerNear(SEQUEL_CHAPTER4_LAKE_TRIGGER.x,
            SEQUEL_CHAPTER4_LAKE_TRIGGER.y,
            SEQUEL_CHAPTER4_LAKE_TRIGGER.radius)) {
        sequelStoryLock = true;
        showSequelChapter4Lake();
      } else if (mapId === 2055 && chapter === 44) {
        sequelStoryLock = true;
        showSequelChapter4Aftermath();
      }
    }

    var SEQUEL_TASK_IDS = [
      900501, 900502, 900503, 900504, 900505, 900506, 900507, 900508,
      900509, 900511, 900512, 900513, 900514, 900515, 900516,
      900517, 900518
    ];
    var SEQUEL_TASK_SET = {};
    for (var _sti = 0; _sti < SEQUEL_TASK_IDS.length; _sti++) SEQUEL_TASK_SET[SEQUEL_TASK_IDS[_sti]] = 1;

    function sequelTaskRow(taskId) {
      try {
        var CF = requireFn("CFMgr");
        return CF && CF.getItem(taskId, "tasknew");
      } catch (e) {
        return null;
      }
    }

    function sequelUnlocked() {
      try {
        var RB = requireFn("RoleBaseInfo").RoleBaseInfo;
        var done = RB && RB.finishTaskObj;
        return !!(done && (done[113380] || done["113380"] || done[113390] || done["113390"]));
      } catch (e) {
        return false;
      }
    }

    function sequelStateProgressed() {
      var s = sequelState;
      if (!s) return false;
      if (Number(s.prologue) !== 0) return true;
      if (Number(s.chapter) > 1) return true;
      if (String(s.branch || "")) return true;
      if (Number(s.zhuiXing) || Number(s.casino) || Number(s.du) ||
          Number(s.quan) || Number(s.act1)) return true;
      return false;
    }

    function sequelTasksPresent() {
      var RB = null;
      try { RB = requireFn("RoleBaseInfo").RoleBaseInfo; } catch (e) {}
      if (!RB) return false;
      for (var i = 0; i < SEQUEL_TASK_IDS.length; i++) {
        var id = SEQUEL_TASK_IDS[i];
        var key = String(id);
        if (RB.requireTaskObj && (RB.requireTaskObj[key] || RB.requireTaskObj[id])) return true;
        if (RB.finishTaskObj && (RB.finishTaskObj[key] || RB.finishTaskObj[id])) return true;
        if (Array.isArray(RB.taskOrder) && RB.taskOrder.map(Number).indexOf(Number(id)) >= 0) return true;
      }
      return false;
    }

    function clearSequelTasksLocal() {
      var RB = null;
      try { RB = requireFn("RoleBaseInfo").RoleBaseInfo; } catch (e) {}
      if (RB) {
        for (var i = 0; i < SEQUEL_TASK_IDS.length; i++) {
          var id = SEQUEL_TASK_IDS[i];
          if (RB.requireTaskObj) { delete RB.requireTaskObj[String(id)]; delete RB.requireTaskObj[id]; }
          if (RB.finishTaskObj) { delete RB.finishTaskObj[String(id)]; delete RB.finishTaskObj[id]; }
        }
        if (Array.isArray(RB.taskOrder)) {
          RB.taskOrder = RB.taskOrder.filter(function (tid) {
            return !SEQUEL_TASK_SET[Number(tid)];
          });
        }
      }
      try {
        for (var k in sequelSpawned) {
          if (sequelSpawned[k] && cc.isValid(sequelSpawned[k])) sequelSpawned[k].destroy();
        }
      } catch (e) {}
      sequelSpawned = {};
      try {
        for (var p in sequelPortals) {
          if (sequelPortals[p] && cc.isValid(sequelPortals[p])) sequelPortals[p].destroy();
        }
      } catch (e) {}
      sequelPortals = {};
    }

    // 如果原版主线还没完成，但自制剧情已经被提前触发，直接回档：
    // 清掉自制任务、剧情道具和章节进度，回到“未开始”状态。
    function rollbackSequelIfLocked() {
      if (sequelUnlocked()) return false;
      if (!sequelStateProgressed() && !sequelTasksPresent()) return false;
      console.log("[sequel] rollback premature story: main story not finished");
      clearSequelTasksLocal();
      sequelState = {
        prologue: 0, chapter: 1, branch: "",
        zhuiXing: 0, casino: 0, du: 0, quan: 0, act1: 0
      };
      sequelApi("clear");
      return true;
    }

    function persistSequelTask(doneId, nextId) {
      try {
        fetch("/api/sequel", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "task", doneId: doneId || 0, taskId: nextId || 0 })
        }).catch(function () {});
      } catch (e) {}
    }

    function advanceSequelTask(doneId, nextId) {
      var doneNum = Number(doneId) || 0;
      var nextNum = Number(nextId) || 0;
      var RB = null;
      try { RB = requireFn("RoleBaseInfo").RoleBaseInfo; } catch (e) {}
      if (RB) {
        if (!RB.finishTaskObj) RB.finishTaskObj = {};
        if (!RB.requireTaskObj) RB.requireTaskObj = {};
        if (doneNum) {
          RB.finishTaskObj[doneNum] = 1;
          delete RB.requireTaskObj[String(doneNum)];
        }
        for (var i = 0; i < SEQUEL_TASK_IDS.length; i++) {
          delete RB.requireTaskObj[String(SEQUEL_TASK_IDS[i])];
        }
        if (Array.isArray(RB.taskOrder)) {
          RB.taskOrder = RB.taskOrder.filter(function (id) {
            return !SEQUEL_TASK_SET[Number(id)];
          });
        }
        if (nextNum) {
          var row = sequelTaskRow(nextNum);
          if (row) {
            RB.requireTaskObj[String(nextNum)] = {
              circleTaskObj: {},
              taskId: nextNum,
              taskObj: row,
              taskState: 0
            };
            if (!Array.isArray(RB.taskOrder)) RB.taskOrder = [];
            RB.taskOrder.push(nextNum);
            delete RB.finishTaskObj[nextNum];
          }
        }
      }
      persistSequelTask(doneNum, nextNum);
    }

    function ensureSequelTask(taskId) {
      var id = Number(taskId) || 0;
      if (!id) return;
      var RB = null;
      try { RB = requireFn("RoleBaseInfo").RoleBaseInfo; } catch (e) {}
      if (!RB) {
        persistSequelTask(0, id);
        return;
      }
      var req = RB.requireTaskObj || {};
      var done = RB.finishTaskObj || {};
      if (req[String(id)] || done[String(id)] || done[id]) return;
      advanceSequelTask(0, id);
    }

    function sequelHasTask(taskId) {
      var RB = null;
      try { RB = requireFn("RoleBaseInfo").RoleBaseInfo; } catch (e) {}
      if (!RB || !RB.requireTaskObj) return false;
      var id = String(Number(taskId) || 0);
      return !!(RB.requireTaskObj[id] || RB.requireTaskObj[Number(id)]);
    }

    var sequelQuanRescueShown = false;

    function addSequelDialog(dialogId, npcId, onDone) {
      if (sequelDialogLock) return false;
      sequelDialogLock = true;
      try {
        var mgr = requireFn("StoryDialogMgr");
        var api = mgr && (mgr.default || mgr);
        api.addDialogEvent(dialogId, npcId, function () {
          sequelDialogLock = false;
          if (onDone) onDone();
        }, null, null);
        return true;
      } catch (e) {
        sequelDialogLock = false;
        console.error("[sequel] dialog failed", dialogId, e);
        return false;
      }
    }

    function addSequelChoice(dialogId, npcId, onA, onB) {
      if (sequelDialogLock) return false;
      sequelDialogLock = true;
      try {
        var mgr = requireFn("StoryDialogMgr");
        var api = mgr && (mgr.default || mgr);
        api.addDialogEvent(dialogId, npcId, null, function () {
          sequelDialogLock = false;
          if (onA) onA();
        }, function () {
          sequelDialogLock = false;
          if (onB) onB();
        });
        return true;
      } catch (e) {
        sequelDialogLock = false;
        console.error("[sequel] choice failed", dialogId, e);
        return false;
      }
    }

    var sequelRetryBattle = null;
    var sequelRetryLoaded = false;

    function sequelRetryStorageKey() {
      var roleID = 0;
      try { roleID = Number(requireFn("RoleBaseInfo").RoleBaseInfo.roleID) || 0; } catch (e) {}
      return "sequelRetryBattle_" + roleID;
    }

    function loadSequelRetry() {
      if (sequelRetryLoaded) return;
      sequelRetryLoaded = true;
      try {
        var raw = window.localStorage.getItem(sequelRetryStorageKey());
        if (!raw) return;
        var data = JSON.parse(raw);
        if (data && Number(data.bossId) > 0) sequelRetryBattle = data;
      } catch (e) {}
    }

    function saveSequelRetry() {
      try {
        var key = sequelRetryStorageKey();
        if (sequelRetryBattle) {
          window.localStorage.setItem(key, JSON.stringify(sequelRetryBattle));
        } else {
          window.localStorage.removeItem(key);
        }
      } catch (e) {}
    }

    function sequelRetryActive() {
      loadSequelRetry();
      if (!sequelRetryBattle) return false;
      var chapter = Number(sequelState && sequelState.chapter) || 0;
      return Number(sequelRetryBattle.chapter) === chapter;
    }

    function markSequelBattleLost(bossId) {
      sequelRetryBattle = {
        bossId: Number(bossId) || 0,
        chapter: Number(sequelState && sequelState.chapter) || 0,
        mapId: sequelMapId()
      };
      saveSequelRetry();
      // 战斗已经结束时不应再有剧情对话占用锁；清掉可避免重试对话打不开。
      sequelDialogLock = false;
      console.log("[sequel] battle lost, retry via NPC", JSON.stringify(sequelRetryBattle));
    }

    function retrySequelBattleNow() {
      if (!sequelRetryActive()) return false;
      var bossId = Number(sequelRetryBattle.bossId);
      console.log("[sequel] retry battle", bossId);
      if (bossId === 900213) {
        sequelStoryLock = true;
        showSequelHeifengGate();
        return true;
      }
      if (bossId === 900212) {
        sequelStoryLock = true;
        showSequelDuFirst();
        return true;
      }
      if (bossId === 900201) {
        sequelStoryLock = true;
        showSequelFinal();
        return true;
      }
      if (bossId === 900215 || bossId === 900216) {
        sequelStoryLock = true;
        showSequelChapter4Interior();
        return true;
      }
      if (bossId === 900202) {
        showSequelQuan();
        return true;
      }
      return false;
    }

    function patchSequelRetryNpc() {
      var mod = null;
      try { mod = requireFn("HumanNpc"); } catch (e) {}
      var Cls = mod && (mod.HumanNpc || mod.default);
      if (!Cls || !Cls.prototype || Cls.prototype.__sequelRetryPatched) {
        return !!(Cls && Cls.prototype && Cls.prototype.__sequelRetryPatched);
      }
      var originalReaction = Cls.prototype.reaction;
      Cls.prototype.reaction = function () {
        if (sequelRetryActive() &&
            Number(this._npcID) === Number(sequelRetryBattle.bossId) &&
            retrySequelBattleNow()) {
          return;
        }
        return originalReaction.apply(this, arguments);
      };
      Cls.prototype.__sequelRetryPatched = true;
      return true;
    }

    function startSequelBattle(bossId, allyIds, onWin, onLose) {
      var CF = null;
      try { CF = requireFn("CFMgr"); } catch (e) {}
      var row = CF && CF.getItem(bossId, "npc");
      if (!row) {
        console.error("[sequel] boss row missing", bossId);
        if (onLose) onLose();
        return;
      }
      window.__SEQUEL_ALLY_IDS__ = allyIds || [];
      var started = false;
      function begin() {
        if (started) return;
        started = true;
        try {
          var BM = requireFn("BattleMgr").BattleMgr;
          BM.startNpcFight({ npcID: bossId, npcData: row }).then(function (result) {
            window.__SEQUEL_ALLY_IDS__ = [];
            // Local1v1 resolves with a boolean; the native MPPVE result UI
            // resolves with { win, esc, target, npcID }.
            var won = result && typeof result === "object" ? !!result.win : !!result;
            if (won) {
              if (sequelRetryBattle && Number(sequelRetryBattle.bossId) === Number(bossId)) {
                sequelRetryBattle = null;
                saveSequelRetry();
              }
              if (onWin) onWin();
            } else {
              markSequelBattleLost(bossId);
              if (onLose) onLose();
            }
          }).catch(function (e) {
            window.__SEQUEL_ALLY_IDS__ = [];
            console.error("[sequel] battle failed", bossId, e);
            markSequelBattleLost(bossId);
            if (onLose) onLose();
          });
        } catch (e) {
          window.__SEQUEL_ALLY_IDS__ = [];
          console.error("[sequel] battle start failed", bossId, e);
          markSequelBattleLost(bossId);
          if (onLose) onLose();
        }
      }
      // The multiplayer battle bundles are normally loaded by the native
      // transition.  When a story battle is started from a map trigger they
      // can still be absent, which leads to "undefined/<uuid>" asset paths
      // and missing skill effects.  Load them first.
      var pending = 0;
      var booted = false;
      function boot() {
        if (booted) return;
        booted = true;
        preloadSequelEffects(begin, bossId, allyIds);
      }
      var names = ["mpbattleres", "btstefs"];
      for (var i = 0; i < names.length; i++) {
        if (cc.assetManager.getBundle(names[i])) continue;
        pending++;
        cc.assetManager.loadBundle("bundles/" + names[i], function () {
          pending--;
          if (pending <= 0) boot();
        });
      }
      if (pending <= 0) boot();
    }

    function preloadSequelEffects(done, bossId, allyIds) {
      var finished = false;
      function finish() {
        if (finished) return;
        finished = true;
        done();
      }
      try {
        var mpBundle = cc.assetManager.getBundle("mpbattleres");
        var efBundle = cc.assetManager.getBundle("btstefs");
        var CF = requireFn("CFMgr");
        var UM = requireFn("UserModel");
        var entity = UM && UM.UserModel && UM.UserModel.entity;
        var skillIDs = {};
        function addSkill(id) {
          id = Number(id) || 0;
          if (!id || !CF || !CF.getItem(id, "skill")) return;
          skillIDs[id] = 1;
        }
        if (entity) {
          addSkill(entity.attackSkillEquipped);
          addSkill(entity.qinggongSkillID);
          addSkill(entity.neigongSkillID);
          if (typeof entity.getCurrentUltimateSkills === "function") {
            var ults = entity.getCurrentUltimateSkills() || [];
            for (var u = 0; u < ults.length; u++) addSkill(ults[u]);
          }
        }
        var npcIDs = [];
        if (bossId) npcIDs.push(bossId);
        if (allyIds && allyIds.length) npcIDs = npcIDs.concat(allyIds);
        for (var n = 0; n < npcIDs.length; n++) {
          var npc = CF && CF.getItem(npcIDs[n], "npc");
          if (!npc) continue;
          addSkill(npc.jineng && npc.jineng[0]);
          addSkill(npc.qinggong && npc.qinggong[0]);
          addSkill(npc.neigong && npc.neigong[0]);
        }
        var effectPaths = {};
        var buffPaths = {};
        // 绝招的本体 skill 行同样要预载，才能覆盖所有队员/敌人的绝招特效。
        var ultIDs = [];
        for (var sid in skillIDs) {
          var row = CF.getItem(Number(sid), "skill");
          if (!row) continue;
          if (Array.isArray(row.BigSkill)) {
            for (var bs = 0; bs < row.BigSkill.length; bs++) {
              var ultID = Number(row.BigSkill[bs]) || 0;
              if (ultID && CF.getItem(ultID, "skill")) ultIDs.push(ultID);
            }
          }
        }
        for (var ui = 0; ui < ultIDs.length; ui++) addSkill(ultIDs[ui]);
        for (var sid2 in skillIDs) {
          var row2 = CF.getItem(Number(sid2), "skill");
          if (!row2) continue;
          for (var i = 1; i <= 10; i++) {
            var featID = Number(row2["ID" + i]) || 0;
            var feat = featID && CF.getItem(featID, "feat");
            if (!feat) continue;
            if (feat.MoveEffect && feat.MoveEffect !== "0") effectPaths[feat.MoveEffect] = 1;
            if (feat.AtkEffect && feat.AtkEffect !== "0") effectPaths[feat.AtkEffect] = 1;
            if (feat.EffectID && feat.EffectID !== "0") effectPaths[feat.EffectID] = 1;
            for (var bi = 1; bi <= 5; bi++) {
              var buffList = feat["Buff" + bi + "ID"];
              if (!Array.isArray(buffList)) continue;
              for (var bj = 0; bj < buffList.length; bj++) {
                var fb = CF.getItem(buffList[bj], "buff");
                if (fb && fb.Neffect && fb.Neffect !== "0") buffPaths[fb.Neffect] = 1;
              }
            }
          }
          if (Array.isArray(row2.buffall)) {
            for (var b = 0; b < row2.buffall.length; b++) {
              var buff = CF.getItem(row2.buffall[b], "buff");
              if (buff && buff.Neffect && buff.Neffect !== "0") buffPaths[buff.Neffect] = 1;
            }
          }
        }
        var jobs = [];
        for (var ep in effectPaths) {
          var epath = resolveMpEffectPath(mpBundle, ep);
          try {
            if (epath && !mpBundle.get(epath, sp.SkeletonData)) {
              jobs.push({ bundle: mpBundle, path: epath });
            }
          } catch (e) {}
        }
        for (var bp in buffPaths) {
          var bpath = bp + "/" + bp;
          try {
            if (efBundle && efBundle.getInfoWithPath(bpath) && !efBundle.get(bpath, sp.SkeletonData)) {
              jobs.push({ bundle: efBundle, path: bpath });
            }
          } catch (e) {}
        }
        if (!jobs.length) return finish();
        var left = jobs.length;
        for (var k = 0; k < jobs.length; k++) {
          (function (job) {
            job.bundle.load(job.path, sp.SkeletonData, function () {
              left--;
              if (left <= 0) finish();
            });
          })(jobs[k]);
        }
        setTimeout(finish, 4000);
      } catch (e) {
        console.error("[sequel] effect preload failed", e);
        finish();
      }
    }

    var sequelUltButtonPatched = false;
    function patchMpUltimateButton() {
      if (sequelUltButtonPatched) return true;
      var mod = requireFn("MPUIMediator");
      var Cls = mod && (mod.MPUIMediator || mod.default);
      if (!Cls || !Cls.prototype || typeof Cls.prototype.checkUniqueskillRelease !== "function") {
        return false;
      }
      var originalCheck = Cls.prototype.checkUniqueskillRelease;
      Cls.prototype.checkUniqueskillRelease = function (data) {
        var result = originalCheck.apply(this, arguments);
        try {
          var list = data || this.dataArr || [];
          var usable = false;
          for (var i = 0; i < list.length; i++) {
            var row = list[i];
            if (row && row.id && (row.s === 1 || (row.s === 4 && Number(row.enable) > 0))) {
              usable = true;
              break;
            }
          }
          if (this.btnArr && this.btnArr[2]) {
            this.btnArr[2].interactable = usable;
          }
        } catch (e) {}
        return result;
      };
      var originalUlt = Cls.prototype.ultBtnClick;
      if (typeof originalUlt === "function") {
        Cls.prototype.ultBtnClick = function () {
          var self = this;
          var result = originalUlt.apply(this, arguments);
          var tries = 0;
          var timer = setInterval(function () {
            tries++;
            try { self.getMpultsklls(); } catch (e) {}
            if (tries >= 10) clearInterval(timer);
          }, 500);
          return result;
        };
      }
      sequelUltButtonPatched = true;
      return true;
    }

    var sequelEffectTimeoutPatched = false;
    function patchMpEffectTimeout() {
      if (sequelEffectTimeoutPatched) return true;
      var mod = requireFn("AtkActionBase");
      var Cls = mod && (mod.AtkActionBase || mod.default);
      if (!Cls || !Cls.prototype || typeof Cls.prototype.playAtkEffect !== "function") {
        return false;
      }
      var original = Cls.prototype.playAtkEffect;
      Cls.prototype.playAtkEffect = function () {
        var p;
        try { p = original.apply(this, arguments); } catch (e) { return Promise.resolve(); }
        if (!p || typeof p.then !== "function") return p;
        return Promise.race([
          p,
          new Promise(function (resolve) { setTimeout(resolve, 2200); })
        ]);
      };
      sequelEffectTimeoutPatched = true;
      return true;
    }

    function patchMpActorAnim() {
      var mod = null;
      try { mod = requireFn("MpActor"); } catch (e) {}
      var Cls = mod && (mod.MpActor || mod.default);
      if (!Cls || !Cls.prototype || Cls.prototype.__safePlayAnim) return false;
      var original = Cls.prototype.playAnim;
      // 记录本次出手使用的技能，标准动作兜底时按武器类型选择
      // jian/dao/gun/bian/anqi/quan，而不是一律退回剑法/普攻。
      if (typeof Cls.prototype.atk === "function" && !Cls.prototype.__sequelAtkPatched) {
        var originalAtk = Cls.prototype.atk;
        Cls.prototype.atk = function (skillID) {
          this.__sequelSkillID = skillID;
          return originalAtk.apply(this, arguments);
        };
        Cls.prototype.__sequelAtkPatched = true;
      }
      if (typeof Cls.prototype.atkB === "function" && !Cls.prototype.__sequelAtkBPatched) {
        var originalAtkB = Cls.prototype.atkB;
        Cls.prototype.atkB = function (skillID) {
          this.__sequelSkillID = skillID;
          return originalAtkB.apply(this, arguments);
        };
        Cls.prototype.__sequelAtkBPatched = true;
      }
      Cls.prototype.playAnim = function (act, loop) {
        // MPPVE's createSkeletonData is not the same object as the single
        // battle one and the per-skill act JSON cannot always call init().
        // Use the standard animation fallback, then emit the native "begin"
        // event so AtkActionBase still creates the feat's MoveEffect.  This
        // restores the same skill visuals as a single battle.
        var data = this.defaultSkData;
        var anims = data && data.skeletonJson && data.skeletonJson.animations;
        var hasAct = !!(anims && (anims[act + "A"] || anims[act + "B"])) ||
          !!this.skDataDic[act];
        var safe = "stand";
        var prefixes = ["neili1", "neili2", "jian", "dao", "quan", "anqi", "bian", "gun", "yao", "juqi", "huajie", "yichu", "taopao"];
        if (anims) {
          for (var i = 0; i < prefixes.length; i++) {
            var p = prefixes[i];
            if (act.indexOf(p) === 0 && (anims[p + "A"] || anims[p + "B"])) {
              safe = p;
              break;
            }
          }
          if (safe === "stand") {
            // 按当前武功类型选择对应武器的标准动作，避免鞭法/刀法被
            // 退回成剑法或普攻动作。
            var typePrefix = "";
            try {
              var skillRow = requireFn("CFMgr").getItem(this.__sequelSkillID, "skill");
              var typeMap = { 4: "quan", 5: "dao", 6: "gun", 7: "jian", 8: "bian", 9: "anqi" };
              typePrefix = typeMap[Number(skillRow && skillRow.Type)] || "";
            } catch (e) {}
            if (typePrefix && (anims[typePrefix + "A"] || anims[typePrefix + "B"])) safe = typePrefix;
            else if (anims.atkA) safe = "atk";
            else if (anims.quanA) safe = "quan";
            else if (anims.daoA) safe = "dao";
            else if (anims.jianA) safe = "jian";
          }
        }
        var self = this;
        function playSafe() {
          var result = original.call(self, safe, loop);
          // 标准动作骨骼本身通常带 begin 事件；只有确实没有时才补发，
          // 否则同一次攻击会创建两遍原版 MoveEffect。
          var safeAnim = anims && (anims[safe + "A"] || anims[safe]);
          var safeEvents = safeAnim && safeAnim.events;
          var hasBegin = false;
          if (safeEvents) {
            for (var ei = 0; ei < safeEvents.length; ei++) {
              var ev = safeEvents[ei];
              var evName = ev && (ev.name || ev.data);
              if (String(evName) === "begin") { hasBegin = true; break; }
            }
          }
          if (!hasBegin) {
            try {
              self.scheduleOnce(function () {
                if (cc.isValid(self.node)) {
                  self.node.emit("skActionEvt", { data: "begin" });
                }
              }, 0.06);
            } catch (e) {}
          }
          return result;
        }
        if (!hasAct) return playSafe();
        try {
          return original.call(this, act, loop);
        } catch (e) {
          return playSafe();
        }
      };
      Cls.prototype.__safePlayAnim = true;
      return true;
    }

    var MP_EFFECT_PATH_CACHE = {};
    // 少数原版特效的打包目录名和资源名不同（例如
    // Qjianqiraoshen2/Sjianqiraoshen2）。这里按原版 bundle 配置解析真实路径，
    // 不做任何替换或自创特效。
    var MP_EFFECT_PATH_ALIASES = {
      Sjianqiraoshen2: "Qjianqiraoshen2/Sjianqiraoshen2"
    };
    function resolveMpEffectPath(bundle, name) {
      if (!bundle || !name || name === "0") return null;
      if (Object.prototype.hasOwnProperty.call(MP_EFFECT_PATH_CACHE, name)) {
        return MP_EFFECT_PATH_CACHE[name];
      }
      var direct = name + "/" + name;
      try {
        if (bundle.getInfoWithPath(direct)) {
          MP_EFFECT_PATH_CACHE[name] = direct;
          return direct;
        }
      } catch (e) {}
      var found = null;
      try {
        var cfg = bundle._config || bundle._configJson || null;
        var paths = cfg && cfg.paths;
        if (paths) {
          for (var key in paths) {
            var entry = paths[key];
            var p = entry && entry[0];
            if (p && String(p).split("/").pop() === name) {
              found = String(p);
              break;
            }
          }
        }
      } catch (e) {}
      if (!found && MP_EFFECT_PATH_ALIASES[name]) found = MP_EFFECT_PATH_ALIASES[name];
      MP_EFFECT_PATH_CACHE[name] = found;
      return found;
    }

    function patchMpEffectPaths() {
      var mod = null;
      try { mod = requireFn("MpBattleUtils"); } catch (e) {}
      var MU = mod && (mod.MpBattleUtils || mod.default);
      if (!MU || typeof MU.createEffect !== "function" || MU.__effectPathPatched) return false;
      var original = MU.createEffect;
      MU.createEffect = function (name, front, flip) {
        var bundle = cc.assetManager.getBundle("mpbattleres");
        var path = resolveMpEffectPath(bundle, name);
        // 普通资源沿用原版 createEffect，保证缩放/朝向/层级完全一致。
        if (!path || path === name + "/" + name) {
          return original.call(MU, name, front, flip);
        }
        var node = new cc.Node();
        var skeleton = node.addComponent(sp.Skeleton);
        skeleton.skeletonData = bundle.get(path, sp.SkeletonData);
        skeleton.premultipliedAlpha = false;
        var scale = 0.31;
        if (flip === undefined) flip = true;
        if (flip) node.setScale((front ? 1 : -1) * scale, scale);
        else node.setScale(scale, scale);
        return node;
      };
      MU.__effectPathPatched = true;
      return true;
    }

    var washAppearancePatched = false;
    function patchWashAppearance() {
      if (washAppearancePatched) return true;
      var mod = null;
      try { mod = requireFn("WashModel"); } catch (e) {}
      var model = mod && (mod.WashModel || mod.default);
      if (!model || typeof model.onWashMedicneBackCall !== "function") return false;
      var original = model.onWashMedicneBackCall;
      model.onWashMedicneBackCall = function (action, data) {
        try {
          if (data && Number(data.eRet) === 1 && data.hasOwnProperty("appearBase")) {
            var rb = requireFn("RoleBaseInfo").RoleBaseInfo;
            if (rb) rb.appearBase = Number(data.appearBase) || 0;
          }
        } catch (e) {}
        return original.apply(this, arguments);
      };
      washAppearancePatched = true;
      return true;
    }

    var mpMultiHitPatched = false;
    function patchMpMultiHit() {
      if (mpMultiHitPatched) return true;
      var mod = null;
      try { mod = requireFn("STargetAtkAction"); } catch (e) {}
      var Cls = mod && (mod.STargetAtkAction || mod.default);
      if (!Cls || !Cls.prototype || typeof Cls.prototype.tackleHit !== "function") return false;
      var original = Cls.prototype.tackleHit;
      Cls.prototype.tackleHit = function (target) {
        var self = this;
        var hits = Number(this.item && this.item[1] && this.item[1].hits) || 1;
        if (hits <= 1) return original.apply(this, arguments);
        var originalProcess = this.processHit;
        // 原版 action 的 MoveEffect 可能只有一个 hit 事件；先屏蔽它，
        // 再按单挑动画的真实段数逐段结算，避免 8 段绝招只掉一次血。
        this.processHit = function () { return Promise.resolve(); };
        return original.apply(this, arguments).then(function () {
          self.processHit = originalProcess;
          var chain = Promise.resolve();
          for (var i = 0; i < hits; i++) {
            (function (seg) {
              chain = chain.then(function () {
                return self.reaction4Target(target, seg, hits);
              });
            })(i);
          }
          return chain;
        }).then(function () {
          self.processHit = originalProcess;
        }, function (err) {
          self.processHit = originalProcess;
          throw err;
        });
      };
      mpMultiHitPatched = true;
      return true;
    }

    function patchMpBattleAutoAct() {
      var mod = null;
      try { mod = requireFn("MPBattleUIBase"); } catch (e) {}
      var Cls = mod && (mod.MPBattleUIBase || mod.default);
      if (!Cls || !Cls.prototype || Cls.prototype.__autoActPatched) return false;
      var original = Cls.prototype.sRoundComplete;
      if (typeof original !== "function") return false;
      Cls.prototype.sRoundComplete = function () {
        var result = original.apply(this, arguments);
        try {
          // In native MPPVE only myActor's buttons are enabled.  If the
          // player falls while allies are still standing, keep driving the
          // server round loop so the remaining party can finish the fight.
          if (this.state && !this.state.gameOver && this.myActor && this.myActor.dead()) {
            var self = this;
            this.scheduleOnce(function () {
              if (!self.state || self.state.gameOver) return;
              if (!self.myActor || !self.myActor.dead()) return;
              var target = null;
              for (var id in self.actorDic) {
                var actor = self.actorDic[id];
                if (actor && actor.team !== self.myActor.team && !actor.dead()) {
                  target = id;
                  break;
                }
              }
              self.reqAction(1, 1, target || 0);
            }, 1.2);
          }
        } catch (e) {}
        return result;
      };
      Cls.prototype.__autoActPatched = true;
      return true;
    }

    // -----------------------------------------------------------------------
    // NPC 多人战斗 / 琅嬛多人战斗：和精英威虎山共用 GroupMPBtMgr + RTMPBattleUI。
    //
    // 原版把这两类战斗交给 NormalMPBattleMgr / RogueMpFightMgr（继承
    // SPMpBtMgr + SPMPBattleUI），它们和威虎山是两套战斗面板/一套回合播放。
    // 这里做一个 GroupMPBtMgr 的子类：
    //   * 战斗面板仍然用 RTMPBattleUI（威虎山同一套 UI / 动作播放）；
    //   * init / action 仍走已经修好的 MPPVE 服务端（User.enterMulitiNpcBattle
    //     / User.beginMultiPVEBattle / User.beginRogueMultiPVEBattle）；
    //   * 没有 AI 队友时就是单人；fightarray 里有 NPC 队友时自动按 objMap 出。
    // 这样紫藤、剧情多人、琅嬛多人看到、点到的都是威虎山那套战斗系统。
    // -----------------------------------------------------------------------
    // 局域网跨服对决
    //
    // 原版聊天页左下角的“跨服对决”需要连官方跨服 WebSocket，离线版没有
    // linkData，所以一按就提示“跨服网络不稳定”。这里改成：
    //   * ChatVSFightModel.reqChatPkSrver 改为向本机 Node 服务发起局域网匹配；
    //   * 本机服务通过 UDP 广播 + 子网扫描找到同一 Wi-Fi 下也在匹配的玩家；
    //   * 匹配成功后，用游戏原有的 RankMgr 1v1 战斗系统，双方各自读取对方
    //     的角色数据（装备/武学/属性）进行对战。
    // -----------------------------------------------------------------------
    var lanPvpPatched = false;
    function startLanBattle(st) {
      var BMmod = requireFn("BattleMgr");
      var BM = BMmod && (BMmod.BattleMgr || BMmod.default || BMmod);
      var RTMmod = requireFn("RTBattleModel");
      var RTM = RTMmod && (RTMmod.rtBattleModel || RTMmod.default || RTMmod);
      var Cmod = requireFn("ChatVSFightModel");
      var C = Cmod && (Cmod.ChatVSFightModel || Cmod.default || Cmod);
      var BTmod = requireFn("BattleTypes");
      var BT = BTmod && (BTmod.BattleTypes || BTmod.default || BTmod);
      var Alert = getAlert();
      if (!BM || !RTM || !C || !BT) {
        Alert && Alert.show("战斗系统尚未加载，请稍后再试");
        return;
      }
      if (BM.inBattle) {
        Alert && Alert.show("战斗中无法匹配");
        return;
      }
      try {
        if (typeof RTM.cleanup === "function") RTM.cleanup();
        // 设置界面的战斗动画保存在 localStorage；战斗模块有时还拿着旧
        // actionMode（0=关闭），所以开局前按玩家真实设置同步一次。
        // 2=严肃、1=火柴人、0=关闭，仍然尊重每台设备自己的选择。
        try {
          var GSm = requireFn("GameSettings");
          var GS = GSm && (GSm.default || GSm);
          var rawSettings = localStorage.getItem("settings");
          var savedSettings = rawSettings ? JSON.parse(rawSettings) : null;
          var savedMode = savedSettings && typeof savedSettings.actionMode === "number"
            ? savedSettings.actionMode : 2;
          if (GS && (savedMode === 0 || savedMode === 1 || savedMode === 2)) {
            GS.actionMode = savedMode;
          }
        } catch (e) {}
        // 官方跨服 PVP 用 roleUniqueId 区分双方；离线存档都叫 100001，
        // 必须换成局域网唯一的 LAN 角色 ID，否则两个 100001 无法区分出手。
        C.roleUniqueId = Number(st.myRoleID) || 0;
        BM.mode = BT.PK;
        var p = RTM.initFight({
          AttckData: st.myProfile,
          EnemyData: st.opponentProfile,
          RandSeed: st.seed
        });
        if (p && p.then) {
          p.then(function () {
            window.__bzLanBattle = {
              matchId: st.matchId,
              seed: st.seed,
              myRoleID: Number(st.myRoleID) || 0,
              lastSeq: 0,
              timer: null,
              ended: false
            };
            startLanBattlePoll();
            console.log("[lan-pvp] realtime battle start", st.matchId, "seed", st.seed);
          }).catch(function (e) {
            console.error("[lan-pvp] init realtime battle failed", e);
            Alert && Alert.show("进入局域网战斗失败：" + e);
          });
        }
      } catch (e) {
        console.error("[lan-pvp] start battle failed", e);
        Alert && Alert.show("进入局域网战斗失败：" + e);
      }
    }

    // 轮询共享动作日志，把双方的动作按同一顺序喂给 RealTimeMgr 的
    // ActionRes 处理器；本地不结算，所以两边看到的招式/血量一致。
    function startLanBattlePoll() {
      var b = window.__bzLanBattle;
      if (!b) return;
      var MCmod = requireFn("MessageCenter");
      var MC = MCmod && (MCmod.MessageCenter || MCmod.default || MCmod);
      if (!MC) return;
      if (b.timer) clearInterval(b.timer);
      b.timer = setInterval(function () {
        if (!b || b.ended) return;
        fetch("/lan/battle/events?matchId=" + encodeURIComponent(b.matchId) +
          "&since=" + b.lastSeq, { cache: "no-store" })
          .then(function (r) { return r.json(); })
          .then(function (res) {
            if (!res || !Array.isArray(res.actions)) return;
            for (var i = 0; i < res.actions.length; i++) {
              var a = res.actions[i];
              if (!a || !a.data || Number(a.seq) <= b.lastSeq) continue;
              b.lastSeq = Number(a.seq) || b.lastSeq;
              var text = JSON.stringify({ battleData: a.data });
              var bytes = [];
              try {
                bytes = Array.from(new TextEncoder().encode(text));
              } catch (e) {
                for (var k = 0; k < text.length; k++) bytes.push(text.charCodeAt(k));
              }
              MC.dispatch("ActionRes", { JsonData: bytes, BattleNetRound: a.seq });
            }
          }).catch(function () {});
      }, 300);
    }

    function patchLanPvp() {
      if (lanPvpPatched) return true;
      var CMmod = requireFn("ChatVSFightModel");
      var C = CMmod && (CMmod.ChatVSFightModel || CMmod.default || CMmod);
      var BMmod = requireFn("BattleMgr");
      var BM = BMmod && (BMmod.BattleMgr || BMmod.default || BMmod);
      var RMmod = requireFn("RankMgr");
      var RankMgr = RMmod && (RMmod.RankMgr || RMmod.default || RMmod);
      if (!C || typeof C.reqChatPkSrver !== "function" || !BM || !RankMgr ||
          !RankMgr.prototype) {
        return false;
      }
      lanPvpPatched = true;

      // RankMgr：有 __lanMatch 时不再请求 User.ChallengePVP，直接用局域网
      // 下发的双方角色数据和共享种子启动原版 1v1 战斗界面。
      var origRankStart = RankMgr.prototype.startBattle;
      RankMgr.prototype.startBattle = function (t) {
        var lan = t && t.__lanMatch;
        if (!lan || !lan.AttckData || !lan.EnemyData) {
          return origRankStart.apply(this, arguments);
        }
        // RankMgr 用的是 utils/MadUtils（不是 MadUtilsTS）；两者模块名
        // 很像，取错模块会直接回退到原版跨服请求。
        var Hm = requireFn("MadUtils");
        var H = Hm && (Hm.MadUtils || Hm.default || Hm);
        if (!H || typeof H.parsePlayerData !== "function" ||
            typeof H.createPlayerBattleEntity !== "function") {
          var Hm2 = requireFn("MadUtilsTS");
          H = Hm2 && (Hm2.MadUtilsTS || Hm2.default || Hm2);
        }
        if (!H || typeof H.parsePlayerData !== "function" ||
            typeof H.createPlayerBattleEntity !== "function") {
          return origRankStart.apply(this, arguments);
        }
        this.actionArr = [];
        this.isFriendPk = 0;
        this.isGoodEvilPk = false;
        this.__bzLanMatch = true;
        try {
          H.parsePlayerData(lan.AttckData);
          H.parsePlayerData(lan.EnemyData);
          var mine = H.createPlayerBattleEntity(lan.AttckData);
          var enemy = H.createPlayerBattleEntity(lan.EnemyData);
          enemy.hp.init();
          enemy.mp.init();
          enemy.initialHp = enemy.hp.remaining;
          enemy.initialHpLimit = enemy.hp.limit;
          enemy.auto = true;
          this.initBattleSystem(mine, enemy, Number(lan.seed) || Date.now());
          console.log("[lan-pvp] battle start vs", lan.opponentName,
            "seed", lan.seed);
        } catch (e) {
          console.error("[lan-pvp] create entities failed", e);
          try { this.dispose(); } catch (e2) {}
        }
      };

      var origRankEnd = RankMgr.prototype.endBattle;
      RankMgr.prototype.endBattle = function (t, e) {
        var out = origRankEnd.apply(this, arguments);
        if (this.__bzLanMatch) {
          this.__bzLanMatch = false;
          try {
            fetch("/lan/match/clear", {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: "{}"
            }).catch(function () {});
          } catch (e2) {}
        }
        return out;
      };

      // BattleMgr 里缓存的 RankMgr 模块和 window.__require("RankMgr") 可能
      // 不是同一个模块实例（脚本分包各自有 require 缓存）。直接改原型有时
      // 不会影响 BattleMgr 实际 new 出来的 RankMgr，所以这里连
      // BattleMgr.startRankFight 一起接管，用我们已打过补丁的 RankMgr 类。
      var origRankFight = BM.startRankFight;
      BM.startRankFight = function (t) {
        if (!t || !t.__lanMatch) {
          return origRankFight.apply(this, arguments);
        }
        var self = this;
        var BTmod = requireFn("BattleTypes");
        var BT = BTmod && (BTmod.BattleTypes || BTmod.default || BTmod);
        this.mode = BT ? BT.RANKED : 4;
        return new Promise(function (resolve) {
          var RMmod2 = requireFn("RankMgr");
          var Cls = RMmod2 && (RMmod2.RankMgr || RMmod2.default || RMmod2);
          if (!Cls) {
            resolve(null);
            return;
          }
          var mgr = new Cls();
          mgr.fightEndCb = resolve;
          mgr.startBattle(t);
          self.setMgr(mgr);
        });
      };

      // 聊天页左下角“跨服对决”入口。
      // 官方跨服 PVP 的 CrossSvrFightMgr 不本地结算，只发动作；把它的
      // 发送入口改成 LAN 共享日志，双方客户端再一起回放同一个动作序列。
      var CFmod = requireFn("CrossSvrFightMgr");
      var CF = CFmod && (CFmod.CrossSvrFightMgr || CFmod.default || CFmod);
      if (CF && CF.prototype && !CF.prototype.__bzLanSend) {
        CF.prototype.__bzLanSend = true;
        var origCFSend = CF.prototype.sendAction;
        CF.prototype.sendAction = function (t, e, o) {
          var b = window.__bzLanBattle;
          if (!b || b.ended) return origCFSend.apply(this, arguments);
          var body = JSON.stringify({
            matchId: b.matchId,
            roleID: b.myRoleID,
            action: t,
            param: e || 0,
            param1: o || 0,
            param2: this.bs.entityA.battleID
          });
          try {
            fetch("/lan/battle/action", {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: body
            }).then(function (r) { return r.json(); }).then(function (res) {
              if (!res || !res.ok) console.log("[lan-pvp] action rejected", res);
            }).catch(function (err) {
              console.error("[lan-pvp] action error", err);
            });
          } catch (err) {}
        };
      }

      // 战斗结束/退出时清掉轮询和共享日志。
      var RTmod = requireFn("RealTimeMgr");
      var RT = RTmod && (RTmod.RealTimeMgr || RTmod.default || RTmod);
      if (RT && RT.prototype && !RT.prototype.__bzLanDispose) {
        RT.prototype.__bzLanDispose = true;
        var origRTDispose = RT.prototype.dispose;
        RT.prototype.dispose = function () {
          var b = window.__bzLanBattle;
          if (b) {
            window.__bzLanBattle = null;
            if (b.timer) clearInterval(b.timer);
            try {
              fetch("/lan/battle/end", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({ matchId: b.matchId })
              }).catch(function () {});
            } catch (e) {}
          }
          return origRTDispose.apply(this, arguments);
        };
      }

      // 离线资源包缺少个别招式动画（例如 qinggong/JianBase_atk）。
      // 官方 SBattleResLoader 遇到缺失资源会 Promise.reject()，然后
      // B1v1Base 回退到 StaticFigResLoader，表现就是“严肃画风变成关闭”。
      // 这里在 findRes* 之后剔除不存在的可选动画资源，保留严肃战斗资源。
      var SBmod = requireFn("SBattleResLoader");
      var SB = SBmod && (SBmod.SBattleResLoader || SBmod.default || SBmod);
      if (SB && SB.prototype && !SB.prototype.__bzPruneMissing) {
        SB.prototype.__bzPruneMissing = true;
        var pruneMissing = function (loader) {
          try {
            var sb = cc.assetManager.getBundle("singlebattle");
            var bt = cc.assetManager.getBundle("btstefs");
            if (sb) {
              for (var k in loader.commonDic) {
                if (!sb.getInfoWithPath(k)) delete loader.commonDic[k];
              }
              for (var r in loader.resDic) {
                if (!sb.getInfoWithPath(r)) delete loader.resDic[r];
              }
            }
            if (loader.additionalRes) {
              loader.additionalRes = loader.additionalRes.filter(function (x) {
                return x && x.bundle && x.bundle.getInfoWithPath && x.bundle.getInfoWithPath(x.path);
              });
            }
            if (bt && loader.stEfSet && loader.stEfSet.forEach) {
              var remove = [];
              loader.stEfSet.forEach(function (p) {
                if (!bt.getInfoWithPath(p + "/" + p)) remove.push(p);
              });
              remove.forEach(function (p) { loader.stEfSet.delete(p); });
            }
          } catch (e) {}
        };
        ["findRes4Entity", "findRes4NormalAtk", "findRes4Skill", "findRes4Ult",
          "findStEfRes", "findParryAndCounterRes"].forEach(function (name) {
          var orig = SB.prototype[name];
          if (typeof orig !== "function") return;
          SB.prototype[name] = function () {
            var out = orig.apply(this, arguments);
            pruneMissing(this);
            return out;
          };
        });
      }

      // 联机 PVP 开局双方都满血满内力；不继承当前残血/残内力。
      if (RT && RT.prototype && !RT.prototype.__bzLanFullHp) {
        RT.prototype.__bzLanFullHp = true;
        var origRTInit = RT.prototype.initBattleSystem;
        RT.prototype.initBattleSystem = function (a, b, seed) {
          var out = origRTInit.call(this, a, b, seed);
          try {
            var bs = this.bs;
            if (bs) {
              [bs.entityA, bs.entityB].forEach(function (e) {
                if (!e) return;
                try { if (e.hp && e.hp.limit != null) e.hp.remaining = e.hp.limit; } catch (x) {}
                try { if (e.mp && e.mp.limit != null) e.mp.remaining = e.mp.limit; } catch (x) {}
                try {
                  e.initialHp = e.hp && e.hp.remaining;
                  e.initialHpLimit = e.hp && e.hp.limit;
                } catch (x) {}
              });
            }
          } catch (e) {}
          return out;
        };
      }

      // ---- 官方“跨服对决”页面（chats/BattleMatch + ReadyPkUI）----
      function openLanPvpUI() {
        if (window.__bzLanPvpUI && cc.isValid(window.__bzLanPvpUI.node)) {
          return;
        }
        var BMgrMod = requireFn("BundleMgr");
        var Bundle = BMgrMod && (BMgrMod.default || BMgrMod);
        var PMmod2 = requireFn("PopUpMgr");
        var PM2 = PMmod2 && (PMmod2.PopUpMgr || PMmod2.default || PMmod2);
        var LMmod = requireFn("LayerMgr");
        var LM = LMmod && (LMmod.LayerMgr || LMmod.default || LMmod);
        var Alert = getAlert();
        if (!Bundle || !Bundle.prefabs || !PM2 || !LM) {
          Alert && Alert.show("匹配界面加载失败");
          return;
        }
        // 官方页面会读赛季结束时间；离线版给一个 30 天的显示值。
        var nowSec = Math.floor(Date.now() / 1000);
        C.pkStartTime = nowSec;
        C.pkEndTime = nowSec + 30 * 86400;

        // 脚本分包各有一套 require 缓存，直接改 requireFn("ReadyPkUI")
        // 的原型对 addComponent("ReadyPkUI") 出来的实例不一定生效。
        // 这里在实例创建后直接覆盖它的方法，保证官方页面按钮走局域网匹配。
        function patchPkInstance(ui) {
          if (!ui || ui.__bzLanPvpInstance) return;
          ui.__bzLanPvpInstance = true;
          var origPageStart = ui.start;
          ui.start = function () {
            var out = origPageStart && origPageStart.apply(this, arguments);
            try {
              this.serverName.string = "局域网";
              this.roleName.string = "等待对手...";
              this.endTimeText.string = "局域网跨服对决";
            } catch (e) {}
            return out;
          };
          ui.startMatchFight = function () {
            window.__bzLanPvpStart({ ui: ui });
          };
          ui.cancelMatchFight = function () {
            if (typeof window.__bzLanPvpCancel === "function") {
              window.__bzLanPvpCancel();
            }
            if (this.pkState) {
              this.pkState = false;
              try { this.refresh(); } catch (e) {}
            }
          };
          var origPageClose = ui.closeCallBack;
          ui.closeCallBack = function () {
            if (typeof window.__bzLanPvpCancel === "function") {
              window.__bzLanPvpCancel();
            }
            window.__bzLanPvpUI = null;
            if (origPageClose) return origPageClose.apply(this, arguments);
          };
          try {
            if (ui.addButtonListen) ui.addButtonListen(ui.node, ui, ui.closeCallBack);
          } catch (e) {}
          try {
            ui.serverName.string = "局域网";
            ui.roleName.string = "等待对手...";
            ui.endTimeText.string = "局域网跨服对决";
          } catch (e) {}
        }

        Bundle.prefabs.load("chats/BattleMatch", cc.Prefab, function (err, prefab) {
          if (err || !prefab) {
            Alert && Alert.show("匹配界面加载失败");
            return;
          }
          var node = cc.instantiate(prefab);
          var ui = node.addComponent("ReadyPkUI");
          patchPkInstance(ui);
          window.__bzLanPvpUI = ui;
          PM2.addPopUp(node, LM.popUpLayer, 1, true);
        });
      }

      var RP = null;
      try { RP = cc.js.getClassByName("ReadyPkUI"); } catch (e) {}
      if (!RP) {
        var RPmod = requireFn("ReadyPkUI");
        RP = RPmod && (RPmod.ReadyPkUI || RPmod.default || RPmod);
      }
      if (RP && RP.prototype && !RP.prototype.__bzLanPvpUI) {
        RP.prototype.__bzLanPvpUI = true;
        var origPkStart = RP.prototype.start;
        RP.prototype.start = function () {
          var out = origPkStart.apply(this, arguments);
          try {
            this.serverName.string = "局域网";
            this.roleName.string = "等待对手...";
            this.endTimeText.string = "局域网跨服对决";
          } catch (e) {}
          return out;
        };
        RP.prototype.startMatchFight = function () {
          window.__bzLanPvpStart({ ui: this });
        };
        RP.prototype.cancelMatchFight = function () {
          if (typeof window.__bzLanPvpCancel === "function") {
            window.__bzLanPvpCancel();
          }
          if (this.pkState) {
            this.pkState = false;
            try { this.refresh(); } catch (e) {}
          }
        };
        var origPkClose = RP.prototype.closeCallBack;
        RP.prototype.closeCallBack = function () {
          if (typeof window.__bzLanPvpCancel === "function") {
            window.__bzLanPvpCancel();
          }
          window.__bzLanPvpUI = null;
          if (origPkClose) return origPkClose.apply(this, arguments);
        };
      }

      // 聊天页左下角“跨服对决”入口。
      C.reqChatPkSrver = function () {
        var Bmod = requireFn("BattleMgr");
        var B = Bmod && (Bmod.BattleMgr || Bmod.default || Bmod);
        var Alert = getAlert();
        var L = getLang();
        if (B && B.inBattle) {
          Alert && Alert.show(L ? L.getText(3143) : "战斗中无法匹配");
          return;
        }
        openLanPvpUI();
      };

      console.log("[harness] LAN PVP matchmaking ready");
      return true;
    }

    // 供 ReadyPkUI 调用：opts.ui 存在时用官方页面，不再弹 Alert。
    window.__bzLanPvpStart = function (opts) {
      if (window.__bzLanMatching) return;
      opts = opts || {};
      var ui = opts.ui || null;
      var Alert = getAlert();
      var PMmod = requireFn("PopUpMgr");
      var PM = PMmod && (PMmod.PopUpMgr || PMmod.default || PMmod);
      var cancelled = false;
      var alertNode = null;
      var timer = null;
      var startedAt = Date.now();
      window.__bzLanMatching = true;

      // 局域网搜索兜底面板：显示本机 IP、已发现设备，并允许直接输入对方 IP。
      // 有些路由器开了 AP 隔离/UDP 广播过滤，自动发现会完全失效；这时只要
      // 两边都能互相 ping 通，手动输入 IP 仍然可以联机。
      var manualTimer = null;
      function removeManualPanel() {
        if (manualTimer) { clearInterval(manualTimer); manualTimer = null; }
        var old = document.getElementById("bz-lan-manual");
        if (old && old.parentNode) old.parentNode.removeChild(old);
      }
      function showManualPanel() {
        if (document.getElementById("bz-lan-manual")) return;
        var box = document.createElement("div");
        box.id = "bz-lan-manual";
        box.style.cssText = "position:fixed;left:8px;bottom:8px;z-index:999999;" +
          "background:rgba(0,0,0,.82);color:#f0d9a0;font:13px/1.5 sans-serif;" +
          "padding:10px 12px;border:1px solid #8a6a2f;border-radius:8px;" +
          "max-width:86vw;box-shadow:0 2px 12px rgba(0,0,0,.6)";
        box.innerHTML =
          '<div style="font-weight:bold;margin-bottom:4px">局域网联机</div>' +
          '<div id="bz-lan-ip">本机 IP: 读取中...</div>' +
          '<div id="bz-lan-peers" style="color:#9fd39f">已发现: 0 台</div>' +
          '<div style="margin-top:6px;color:#c9b27a">搜索不到？输入对方手机上显示的 IP：</div>' +
          '<div style="margin-top:4px;display:flex;gap:6px">' +
          '<input id="bz-lan-ip-input" placeholder="192.168.1.23" ' +
          'style="flex:1;min-width:110px;padding:4px 6px;border-radius:4px;border:1px solid #8a6a2f;background:#1b140d;color:#fff">' +
          '<button id="bz-lan-ip-connect" style="padding:4px 10px;border-radius:4px;border:0;background:#b8862f;color:#fff">连接</button>' +
          '</div>' +
          '<div id="bz-lan-msg" style="margin-top:4px;color:#e0a0a0"></div>';
        document.body.appendChild(box);
        function refresh() {
          fetch("/lan/info", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (info) {
            if (!info) return;
            var ipNode = document.getElementById("bz-lan-ip");
            var peerNode = document.getElementById("bz-lan-peers");
            if (ipNode) {
              var ips = (info.addresses || []).map(function (a) { return a.ip; });
              ipNode.textContent = "本机 IP: " + (ips.join(" / ") || "未获取到，请确认已连 Wi-Fi");
            }
            if (peerNode) {
              var peers = info.peers || [];
              peerNode.textContent = "已发现: " + peers.length + " 台" +
                (peers.length ? "（" + peers.map(function (p) { return p.name + "@" + p.host; }).join("，") + "）" : "");
            }
          }).catch(function () {});
        }
        var btn = document.getElementById("bz-lan-ip-connect");
        if (btn) {
          btn.onclick = function () {
            var input = document.getElementById("bz-lan-ip-input");
            var msg = document.getElementById("bz-lan-msg");
            var host = input ? String(input.value || "").trim() : "";
            if (!/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) {
              if (msg) msg.textContent = "请输入正确的 IP，例如 192.168.1.23";
              return;
            }
            if (msg) msg.textContent = "正在连接 " + host + " ...";
            fetch("/lan/manual", {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({ host: host, port: 9898 })
            }).then(function (r) { return r.json(); }).then(function (out) {
              if (!out || !out.ok) {
                if (msg) msg.textContent = "连接失败";
                return;
              }
              var peers = out.peers || [];
              if (msg) msg.textContent = peers.length ? "已发现对方，请稍候..." : "没有连上，请确认两台手机在同一 Wi-Fi 且能互相访问";
              refresh();
            }).catch(function () {
              if (msg) msg.textContent = "连接请求失败";
            });
          };
        }
        refresh();
        manualTimer = setInterval(refresh, 2000);
      }
      showManualPanel();

      function stop() {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
        removeManualPanel();
        window.__bzLanMatching = false;
        if (alertNode && PM && typeof PM.removePopUp === "function") {
          try { PM.removePopUp(alertNode); } catch (e) {}
        }
        alertNode = null;
      }
      function cancel() {
        if (cancelled) return;
        cancelled = true;
        stop();
        window.__bzLanPvpCancel = null;
        if (ui) {
          try {
            ui.pkState = false;
            ui.refresh();
          } catch (e) {}
        }
        try {
          fetch("/lan/match/cancel", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: "{}"
          }).catch(function () {});
        } catch (e) {}
      }
      window.__bzLanPvpCancel = cancel;

      // 把客户端当前装备的武器类型和攻击武学一起报给本机服务，服务端
      // 生成 LAN 战斗数据时就用这个真实技能，避免 skillID=0 导致出招卡死。
      var joinBody = "{}";
      try {
        var UMm = requireFn("UserModel");
        var UM = UMm && (UMm.UserModel || UMm.default || UMm);
        var ent = UM && UM.entity;
        joinBody = JSON.stringify({
          skillTypeEquipped: ent ? (Number(ent.skillTypeEquipped) || 4) : 4,
          attackSkillEquipped: ent ? (Number(ent.attackSkillEquipped) || 0) : 0
        });
      } catch (e) {}

      try {
        fetch("/lan/match/join", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: joinBody
        }).then(function (r) { return r.json(); }).then(function (res) {
          if (cancelled) return;
          if (!res || !res.ok) {
            cancel();
            Alert && Alert.show("局域网匹配服务没有启动，请确认游戏服务正在运行。");
          }
        }).catch(function (e) {
          if (cancelled) return;
          cancel();
          Alert && Alert.show("无法连接本地匹配服务：" + e);
        });
      } catch (e) {
        cancel();
        Alert && Alert.show("无法连接本地匹配服务：" + e);
        return;
      }

      if (!ui && Alert) {
        Alert.show("正在搜索局域网内也在匹配的玩家...\n找到后会自动进入战斗",
          [{ name: "取消匹配", flag: 1 }], function () { cancel(); }
        ).then(function (node) {
          alertNode = node;
          if (cancelled) {
            try { PM && PM.removePopUp(node); } catch (e) {}
          }
        });
      }

      timer = setInterval(function () {
        if (cancelled) return;
        fetch("/lan/match/status", { cache: "no-store" })
          .then(function (r) { return r.json(); })
          .then(function (st) {
            if (cancelled || !st) return;
            if (st.matched) {
              cancelled = true;
              stop();
              window.__bzLanPvpCancel = null;
              if (ui && cc.isValid(ui.node)) {
                try {
                  if (PM && PM.removePopUp) PM.removePopUp(ui.node);
                } catch (e) {}
              }
              window.__bzLanPvpUI = null;
              startLanBattle(st);
              return;
            }
            if (!st.matching && Date.now() - startedAt > 5000) {
              cancel();
              if (!ui) Alert && Alert.show("匹配已取消。");
              return;
            }
            if (Date.now() - startedAt > 90000) {
              cancel();
              if (!ui) Alert && Alert.show("没有找到局域网内匹配的玩家。\n请确认两台设备连接同一个 Wi-Fi，并且都点了跨服对战。");
            }
          }).catch(function () {});
      }, 800);
    };

    var NPC_TEAM_MGR = null;

    function buildNpcTeamMgr() {
      if (NPC_TEAM_MGR) return NPC_TEAM_MGR;
      var Gmod = requireFn("GroupMPBtMgr");
      var Smod = requireFn("SPMpBtMgr");
      var G = Gmod && (Gmod.GroupMPBtMgr || Gmod.default || Gmod);
      var S = Smod && (Smod.SPMpBtMgr || Smod.default || Smod);
      var Hmod = requireFn("HttpConst");
      var H = Hmod && (Hmod.HttpConst || Hmod.default || Hmod);
      var MCmod = requireFn("MessageCenter");
      var MC = MCmod && (MCmod.MessageCenter || MCmod.default || MCmod);
      var NMmod = requireFn("NetMgr");
      var NM = NMmod && (NMmod.NetMgr || NMmod.default || NMmod);
      var CFmod = requireFn("CopyFightModel");
      var CFM = CFmod && (CFmod.CopyFightModel || CFmod.default || CFmod);
      var RTmod = requireFn("RTMPBattleUI");
      var RT = RTmod && (RTmod.RTMPBattleUI || RTmod.default || RTmod);
      var MMmod = requireFn("MPUIMediator");
      var MM = MMmod && (MMmod.MPUIMediator || MMmod.default || MMmod);
      if (typeof G !== "function" || typeof S !== "function" ||
          !H || !MC || !NM) {
        return null;
      }

      function NpcTeamMgr() {
        var self = this;
        G.call(this);
        this.__npcTeamMgr = true;
        this.__rogue = false;
        MC.on(H.INIT_MPPVE_BATTLE, function (evt, o) {
          if (o && 1 == o.eRet) self.__npcTeamInit(o);
        }, this);
        MC.on(H.START_MPPVE_BATTLE, function (evt, o) {
          if (o && 1 == o.eRet) self.playWithData(o);
        }, this);
        MC.on(H.MPPVE_ACTION, function (evt, o) {
          if (o && 1 == o.eRet) self.playWithData(o);
        }, this);
        MC.on(H.ROGUE_MPPVE_ACTION, function (evt, o) {
          if (o && 1 == o.eRet) self.playWithData(o);
        }, this);
        MC.on(H.GET_MP_ULTSKILLS, function (evt, o) {
          self.__npcTeamUlt(o);
        }, this);
        MC.on(H.REQ_MPPVE_FIGHTER_INFO, function (evt, o) {
          self.__npcTeamInfo(o);
        }, this);
      }
      NpcTeamMgr.prototype = Object.create(G.prototype);
      NpcTeamMgr.prototype.constructor = NpcTeamMgr;

      NpcTeamMgr.prototype.__npcTeamInit = function (o) {
        if (!o) return;
        var self = this;
        this.roomID = 0;
        this.round = 0;
        this.state.mainNpc = Number(o.npcID) || 0;
        this.state.NpcId = Number(o.npcID) || 0;
        this.state.reviveCost = Number(o.gold) || 0;
        try { if (CFM && CFM.initHurtData) CFM.initHurtData(); } catch (e) {}
        var fid = Array.isArray(o.linepID) ? o.linepID[0] : o.linepID;
        this.initBattlePanel(fid, o.objMap).then(function () {
          try {
            var med = self.btUI && MM ? self.btUI.getComponent(MM) : null;
            if (o.playerSkills && med) {
              var ps = o.playerSkills[med.battleID];
              if (ps && ps.dataArr) {
                med.attackMpCost = ps.mpCost;
                med.dataArr = ps.dataArr;
                if (ps.hasOwnProperty("atkSkillID")) med.atkSkillID = ps.atkSkillID;
              }
            }
            // 非精英/地狱威虎山的多人战斗不显示：
            //   * 屏幕中央的回合倒计时
            //   * 右上角的战斗统计/延迟查看按钮
            //   * 玩家自己头顶的名字
            if (med) {
              if (med.countDownTxt && med.countDownTxt.node) med.countDownTxt.node.active = false;
              if (med.statBtn && med.statBtn.node) med.statBtn.node.active = false;
            }
            var mine = self.battleUI && self.battleUI.myActor;
            if (mine && mine.nameLabel && mine.nameLabel.node) {
              mine.nameLabel.node.active = false;
            }
            if (o.battleData) self.playWithData(o.battleData);
          } catch (e) {
            console.error("[npcTeam] init post failed", e);
          }
        });
      };

      NpcTeamMgr.prototype.startBattle = function (t) {
        this.flagFightSt = true;
        if (this.__rogue) {
          NM.http.sendRequest(H.ENTER_PVE_ROGUE_FIGHT, t || {});
        } else {
          var npcID = (t && typeof t === "object") ? Number(t.npcID) : Number(t);
          NM.http.sendRequest(H.REQ_MPFIGHT, { npcID: npcID || 0 });
        }
      };

      NpcTeamMgr.prototype.listen4Action = function (t) {
        var name = this.__rogue ? H.ROGUE_MPPVE_ACTION : H.MPPVE_ACTION;
        NM.http.sendRequest(name, {
          action: t.action,
          battleID: t.param2,
          attackID: t.param3,
          paramID: t.param1
        });
      };

      NpcTeamMgr.prototype.getPlayerInfo = function (t) {
        NM.http.sendRequest(H.REQ_MPPVE_FIGHTER_INFO, { battleID: t });
      };

      NpcTeamMgr.prototype.ultClick = function (t) {
        NM.http.sendRequest(H.GET_MP_ULTSKILLS, { battleID: t });
      };

      NpcTeamMgr.prototype.__npcTeamUlt = function (o) {
        if (!o || 1 != o.eRet || !this.btUI) return;
        var med = this.btUI.getComponent("MPUIMediator");
        if (!med) return;
        if (o.dataArr && o.dataArr.length >= 1) {
          med.attackMpCost = o.dataArr.pop();
          var list = [];
          for (var i = 0; i < o.dataArr.length; ++i) {
            var row = o.dataArr[i];
            if ([1921, 1922, 1923, 1992, 1988, 2082, 2124, 2165].indexOf(row.id) >= 0) continue;
            list.push(row);
          }
          var Ev = requireFn("EvName");
          this.btUI.emit((Ev && (Ev.EvName || Ev)).ON_GET_MP_ULTSKILLS, list);
        }
        if (o.hasOwnProperty("atkSkillID")) med.atkSkillID = o.atkSkillID;
      };

      NpcTeamMgr.prototype.__npcTeamInfo = function (o) {
        if (!o || 1 != o.eRet || !o.info || !this.btUI) return;
        var Ev = requireFn("EvName");
        this.btUI.emit((Ev && (Ev.EvName || Ev)).SHOW_MP_PLAYER_INFO, {
          id: o.battleID,
          info: o.info
        });
      };

      // 结算界面用普通战斗的 BattleResultUI，而不是精英副本的 BossResultUI。
      NpcTeamMgr.prototype.tackleResult = S.prototype.tackleResult;

      NpcTeamMgr.prototype.processEnd = function (data, node) {
        if (this.__rogue) return;
        try {
          var Rmod = requireFn("NormalMpRwds");
          var R = Rmod && (Rmod.NormalMpRwds || Rmod.default || Rmod);
          if (R && node && node.addComponent) node.addComponent(R);
        } catch (e) {}
      };

      NpcTeamMgr.prototype.onComplete = function (t) {
        if (!this.__rogue) {
          return G.prototype.onComplete.call(this, t);
        }
        // 琅嬛多人：和原版 RogueMpFightMgr 一样结束并上报，交给塔层流程。
        this.dispose();
        try {
          var SMod = requireFn("SoundMgr");
          var SM = SMod && (SMod.SoundMgr || SMod.default || SMod);
          if (SM && SM.resumeLastMusic) SM.resumeLastMusic();
        } catch (e) {}
        var d = t && t.data ? t.data : {};
        var npcID = Number(d.npcID || this.state.mainNpc) || 0;
        var win = d.win === true || Number(d.win) === 1 ? 1 : 0;
        NM.http.sendRequest(H.SERVER_ROGUE_NPC_BATTLE_END, {
          npcID: npcID,
          win: win
        });
      };

      NPC_TEAM_MGR = NpcTeamMgr;
      console.log("[harness] npc multi -> GroupMPBtMgr/RTMPBattleUI adapter ready");
      return NPC_TEAM_MGR;
    }

    // 非精英 NPC 没有 elite_npc 行，RTMPBattleUI.onLoad 却直接读 o.alone。
    // 补一条占位行，避免紫藤/剧情/琅嬛多人开场就报 TypeError。
    function patchEliteNpcFallback() {
      var CFmod = requireFn("CFMgr");
      var CF = CFmod && (CFmod.default || CFmod);
      if (!CF || typeof CF.getItem !== "function" || CF.__bzEliteNpcFallback) return true;
      CF.__bzEliteNpcFallback = true;
      var orig = CF.getItem;
      CF.getItem = function (id, type) {
        var row = orig.call(this, id, type);
        if (!row && type === "elite_npc") return { alone: 0, roll: 0, __bzFallback: 1 };
        return row;
      };
      return true;
    }

    // 威虎山的 RTMPBattleUI 用 CopyTeamModel.getMemberName 取玩家名字。
    // NPC 多人没有组队房间，teamMembersMap 里没有自己，原版会退化成
    // “player100001xxx”，战斗面板看起来就像名字/数值都坏了。
    // 这里只对“不在队伍里、但就是本机角色”的 id 回退到真实角色名。
    function patchTeamMemberNameFallback() {
      var CTmod = requireFn("CopyTeamModel");
      var CT = CTmod && (CTmod.CopyTeamModel || CTmod.default || CTmod);
      var RBmod = requireFn("RoleBaseInfo");
      var RB = RBmod && (RBmod.RoleBaseInfo || RBmod.default || RBmod);
      var UMmod = requireFn("UserModel");
      var UM = UMmod && (UMmod.UserModel || UMmod.default || UMmod);
      // CopyTeamModel 在客户端导出的是单例对象（不是类），方法在实例上。
      var target = null;
      if (CT && typeof CT.getMemberName === "function") target = CT;
      else if (CT && CT.prototype && typeof CT.prototype.getMemberName === "function") {
        target = CT.prototype;
      }
      if (!target) return false;
      if (target.__bzNameFallback) return true;
      target.__bzNameFallback = true;
      var orig = target.getMemberName;
      target.getMemberName = function (id) {
        try {
          if (this.teamMembersMap && this.teamMembersMap.hasOwnProperty(id)) {
            return orig.call(this, id);
          }
          var uid = RB && RB.roleID;
          var ent = UM && UM.entity;
          var isMe = String(id) === String(uid) ||
            (ent && ent.id != null && String(id) === String(ent.id));
          if (isMe) {
            // 面板显示的是 RoleBaseInfo.userName（entity.name 只是“你”）。
            if (RB && RB.userName) return RB.userName;
            if (ent && ent.name) return ent.name;
          }
        } catch (e) {}
        return orig.call(this, id);
      };
      console.log("[harness] team member name fallback ready");
      return true;
    }

    // 威虎山的 RTMPBattleUI 结算读的是精英副本字段；普通 NPC 多人要用
    // BattleResultMediator 能识别的 {esc,data:[win,pct,turn,name],npcID}。
    function patchNpcTeamResultUI() {
      var RTmod = requireFn("RTMPBattleUI");
      var RT = RTmod && (RTmod.RTMPBattleUI || RTmod.default || RTmod);
      var CFmod = requireFn("CFMgr");
      var CF = CFmod && (CFmod.default || CFmod);
      var Evmod = requireFn("EvName");
      var Ev = Evmod && (Evmod.EvName || Evmod.default || Evmod);
      var Lmod = requireFn("LangMgr");
      var Lang = Lmod && (Lmod.default || Lmod);
      if (!RT || !RT.prototype || !CF || !Ev) return false;
      if (RT.prototype.__bzNpcTeamResult) return true;
      RT.prototype.__bzNpcTeamResult = true;
      var orig = RT.prototype.allItemPlayComplete;
      RT.prototype.allItemPlayComplete = function () {
        if (this._over) return;
        // 真正的组队副本 / 精英 / 地狱副本仍走威虎山自己的结算
        // (roomID>0 说明是 GroupMPBtMgr 的组队房间战斗)。
        // 注意：不能再按“NPC 有 elite_npc 行”来判断。剧情多人 NPC 也可能
        // 配了 elite_npc 行，但并不是精英副本；如果误走 BossResultUI，
        // 敌方全灭也会因为缺少副本进度/奖励数据被显示成失败。
        if (this.roomID) return orig.call(this);
        // 普通 NPC 多人/琅嬛多人：回合结束也不重新打开中央倒计时
        // 和右上角统计按钮。
        try {
          if (this.mediator) {
            if (this.mediator.countDownTxt && this.mediator.countDownTxt.node) {
              this.mediator.countDownTxt.node.active = false;
            }
            if (this.mediator.statBtn && this.mediator.statBtn.node) {
              this.mediator.statBtn.node.active = false;
            }
          }
        } catch (eHide) {}
        if (!this.state.gameOver) return;
        var win = 2 == this.state.winID;
        var totalHp = 0, heroDmg = 0;
        try {
          var myId = this.myActor && this.myActor.id;
          if (this.state.stats && myId && this.state.stats[myId]) {
            heroDmg = Number(this.state.stats[myId].hero) || 0;
          }
          for (var aid in this.actorDic) {
            var ac = this.actorDic[aid];
            if (!ac || !this.myActor || ac.team === this.myActor.team) continue;
            totalHp += Number(ac.hpMax) || Number(ac.hpLmt) || 0;
          }
        } catch (err) {}
        var pct = totalHp > 0 ? (100 * heroDmg / totalHp).toFixed(2) : "0.00";
        var npc = null;
        try { npc = CF.getItem(this.state.mainNpc, "npc"); } catch (e3) {}
        var npcName = npc && Lang && Lang.getText ? Lang.getText(npc.NpcName) : "";
        var data = {
          esc: 0 == this.state.winID,
          npcID: this.state.mainNpc,
          data: [ win ? 1 : 0, pct, this.turn || 0, npcName ]
        };
        var CEmod = requireFn("CustomEvent");
        var CE = CEmod && (CEmod.CustomEvent || CEmod.default || CEmod);
        var evt = new CE(Ev.GAME_COMPLETE, true);
        evt.data = data;
        this.node.dispatchEvent(evt);
        this._over = true;
      };
      console.log("[harness] npc team result ui ready");
      return true;
    }

    var npcTeamBattlePatched = false;
    function patchNpcMultiTeamBattle() {
      if (npcTeamBattlePatched) return true;
      var Mgr = buildNpcTeamMgr();
      if (!Mgr) return false;
      patchTeamMemberNameFallback();
      var BMmod = requireFn("BattleMgr");
      var BM = BMmod && (BMmod.BattleMgr || BMmod.default || BMmod);
      var CFmod = requireFn("CFMgr");
      var CF = CFmod && (CFmod.default || CFmod);
      var GSmod = requireFn("GSceneMgr");
      var GS = GSmod && (GSmod.GSceneMgr || GSmod.default || GSmod);
      var BTmod = requireFn("BattleTypes");
      var BT = BTmod && (BTmod.BattleTypes || BTmod.default || BTmod);
      var MCmod = requireFn("MessageCenter");
      var MC = MCmod && (MCmod.MessageCenter || MCmod.default || MCmod);
      var Evmod = requireFn("EvName");
      var Ev = Evmod && (Evmod.EvName || Evmod.default || Evmod);
      var BMdlmod = requireFn("BattleModel");
      var BMdl = BMdlmod && (BMdlmod.BattleModel || BMdlmod.default || BMdlmod);
      if (!BM || !CF || !BT || !MC || !Ev || !BMdl) return false;

      patchEliteNpcFallback();
      patchNpcTeamResultUI();

      if (!BM.__bzNpcTeamStart) {
        BM.__bzNpcTeamStart = true;
        var origStart = BM.startNpcFight;
        BM.startNpcFight = function (fightData) {
          var mode = 0;
          try { mode = GS ? Number(GS.mode) : 0; } catch (e) {}
          // 琅嬛场景走 startRoguePVEFight / startRogueMPFight。
          if (mode === 2) return origStart.apply(this, arguments);
          var npcID = Number(fightData && fightData.npcID) || 0;
          var row = null;
          try { row = npcID ? CF.getItem(npcID, "npc") : null; } catch (e) {}
          if (!row || !Array.isArray(row.fightarray) || !row.fightarray.length) {
            return origStart.apply(this, arguments);
          }
          var self = this;
          this.data = fightData;
          this.mode = BT.NPC_MP;
          // 和原版一样，开战前就把当前战斗数据挂到 BattleModel.fightObj；
          // 结算界面里的“击杀 NPC”等逻辑会直接读它。
          try {
            BMdl.fightObj = fightData;
          } catch (e) {}
          var mgr = new Mgr();
          mgr.startBattle(npcID);
          this.setMgr(mgr);
          return new Promise(function (resolve) {
            mgr.fightEndCb = resolve;
          }).then(function (result) {
            if (self.data && self.data.hasOwnProperty("special")) return result;
            // BMdl 已经是 BattleModel 单例（上面做了 .BattleModel/.default/自身
            // 的兜底）。以前这里又写 BMdl.BattleModel.fightObj，BattleModel 单例
            // 上没有 BattleModel 字段，抛异常后 FIGHT_TASK_DATA_SET 永远不会
            // 派发，剧情多人战斗胜利后任务不推进、对话又重打。
            try {
              BMdl.fightObj = fightData;
            } catch (e) {}
            var killed = self.npcKillRole(result, npcID);
            if (!killed) {
              // MC 已经是 MessageCenter 单例；再写 MC.MessageCenter 会变成
              // undefined.dispatch，同样会中断剧情多人战斗的战后任务派发。
              MC.dispatch(Ev.FIGHT_TASK_DATA_SET, {
                win: result,
                npcId: npcID,
                fightObj: fightData
              });
            }
            return result;
          });
        };
        console.log("[harness] npc multi battle start -> team manager");
      }

      if (!BM.__bzRogueTeamStart) {
        BM.__bzRogueTeamStart = true;
        BM.startRogueMPFight = function (t) {
          var self = this;
          this.mode = BT.ROGUE_MP_PVE;
          return new Promise(function (resolve) {
            var mgr = new Mgr();
            mgr.__rogue = true;
            mgr.fightEndCb = resolve;
            mgr.startBattle(t);
            self.setMgr(mgr);
          });
        };
        console.log("[harness] rogue multi battle start -> team manager");
      }

      npcTeamBattlePatched = true;
      return true;
    }

    // 组队副本开战前，把玩家战斗实体的真实攻击/防御/HP/MP 传给服务端。
    // ChallengeNpcReq 的 proto 只有 npcId 字段，所以先发一个 Action=99 的
    // PVEActionReq，把 finalValue 放在 param/param2 里；服务端在开战前保存，
    // 创建玩家 BattleActor 时使用。否则只会用 baseValueAy[15] 的裸攻击，
    // 500 级角色打怪只有一百多点伤害。
    function patchTeamBattleStats() {
      var mod = requireFn("Net");
      var Net = mod && (mod.Net || mod.default || mod);
      if (!Net || typeof Net.sendMsg !== "function" || Net.__bzTeamStatsPatched) return true;
      Net.__bzTeamStatsPatched = true;
      var origSend = Net.sendMsg;
      Net.sendMsg = function (name, payload) {
        if (String(name) === "ChallengeNpcReq") {
          try {
            var UMm = requireFn("UserModel");
            var UM = UMm && (UMm.UserModel || UMm.default || UMm);
            var ent = UM && UM.entity;
            if (ent) {
              var atk = Math.round(Number(ent.attack && ent.attack.finalValue) || 0);
              var def = Math.round(Number(ent.defense && ent.defense.finalValue) || 0);
              var hp = Math.round(Number(ent.hp && ent.hp.remaining) || 0);
              var hpl = Math.round(Number(ent.hp && ent.hp.limit) || 0);
              var mp = Math.round(Number(ent.mp && ent.mp.remaining) || 0);
              var mpl = Math.round(Number(ent.mp && ent.mp.limit) || 0);
              var dodge = Math.round(Number(ent.dodge && ent.dodge.finalValue) || 0);
              var hit = Math.round(Number(ent.hitChance && ent.hitChance.finalValue) || 0);
              var shenfa = Math.round(Number(
                ent.shenfa && (ent.shenfa.finalValue != null ? ent.shenfa.finalValue : ent.shenfa.baseValue)
              ) || 0);
              origSend.call(Net, "PVEActionReq", {
                Action: 99,
                param: atk,
                param2: JSON.stringify({
                  d: def, h: hp, hl: hpl, m: mp, ml: mpl,
                  dodge: dodge, hit: hit, shenfa: shenfa
                })
              });
            }
          } catch (e) {
            console.error("[team] send player combat failed", e);
          }
        }
        return origSend.apply(Net, arguments);
      };
      console.log("[harness] team battle player stats patch ready");
      return true;
    }

    // 组队 MP 战斗的 PlayerActor 在 addPawnByData 里调用 setFashionAnim()
    // 不带参数，会主动隐藏时装。服务端把玩家当前 coat/fashi/背饰放在
    // skillMap 里，这里补上参数，让战斗里的时装和大地图一致。
    function patchTeamBattleFashion() {
      var mod = requireFn("PlayerActor");
      var PA = mod && (mod.PlayerActor || mod.default || mod);
      if (!PA || !PA.prototype || PA.prototype.__bzTeamFashionPatched) return true;
      PA.prototype.__bzTeamFashionPatched = true;
      var origFashion = PA.prototype.setFashionAnim;
      var origBack = PA.prototype.addFashionBAnim;
      PA.prototype.setFashionAnim = function (t, e, o) {
        if (arguments.length === 0 || t === undefined) {
          var map = this.skillMap || {};
          var info = this.playerInfo || {};
          t = Number(map.coat) || 0;
          e = info.realSex != null ? info.realSex : 0;
          o = Number(map.fashi) || 0;
        }
        return origFashion.call(this, t, e, o);
      };
      PA.prototype.addFashionBAnim = function (t, e, o) {
        if (arguments.length < 3 || e === undefined) {
          var map = this.skillMap || {};
          var info = this.playerInfo || {};
          t = info.realSex != null ? info.realSex : (t || 0);
          e = Number(map.backOrnament) || 0;
          o = map.fashionAnim || "stand_F";
        }
        return origBack.call(this, t, e, o);
      };
      console.log("[harness] team battle fashion patch ready");
      return true;
    }

    // 危虎山隐藏 BOSS 武痴头陀不是必定出现：进入 40008/40021 洞穴时
    // 只有约 30% 概率触发。触发时按攻略提示“鹤灯的位置发生了变化,
    // 这个机关已经打开了！”，未触发则不刷武痴头陀。
    function patchHiddenBossChance() {
      var mod = requireFn("NpcFactory");
      var NF = mod && (mod.NpcFactory || mod.default || mod);
      if (!NF || typeof NF.createSceneObj !== "function" || NF.__bzHiddenBossPatched) return true;
      NF.__bzHiddenBossPatched = true;
      var orig = NF.createSceneObj;
      NF.createSceneObj = function (opts) {
        var id = Number(opts && opts.id) || 0;
        if (id === 11538 || id === 12189) {
          var sceneID = 0;
          try {
            var GM = requireFn("GSceneMgr");
            var gs = GM && (GM.GSceneMgr || GM.default || GM);
            sceneID = Number(gs && gs.getCurSceneID && gs.getCurSceneID()) || 0;
          } catch (e) {}
          if (sceneID === 40008 || sceneID === 40021) {
            // 每次进洞重新掷骰；同一次场景加载里会连续创建多个 NPC，
            // 用时间戳避免重复掷骰导致同一个洞里 NPC 时有时无。
            var now = Date.now();
            var stale = window.__bzHiddenBossScene !== sceneID ||
              now - (Number(window.__bzHiddenBossAt) || 0) > 3000;
            if (stale) {
              window.__bzHiddenBossScene = sceneID;
              window.__bzHiddenBossAt = now;
              window.__bzHiddenBossAllowed = Math.random() < 0.3;
              if (window.__bzHiddenBossAllowed) {
                // 场景对象是在地图加载过程中创建的，立刻弹窗会被加载流程盖掉，
                // 延后到场景稳定后再提示。
                setTimeout(function () {
                  try {
                    var AlertM = requireFn("Alert");
                    var Alert = AlertM && (AlertM.default || AlertM.Alert || AlertM);
                    var Lang = requireFn("LangMgr");
                    Alert && Alert.show && Alert.show(Lang.getText(3745));
                  } catch (e) {}
                }, 900);
                console.log("[harness] hidden boss triggered");
              } else {
                console.log("[harness] hidden boss skipped this run");
              }
            }
            if (!window.__bzHiddenBossAllowed) return null;
          }
        }
        return orig.apply(this, arguments);
      };
      console.log("[harness] hidden boss chance patch ready");
      return true;
    }

    // 精英副本结算兜底：客户端只有 BattleMgr.inBattle 为 true 时才把
    // RoleAwardNotify 存进 CopyFightModel.rewardItem。若奖励包在战斗
    // 结束/切换时序里丢失，tackleResult 会误判“当前副本进度已击杀过此人”
    // 并吞掉奖励。这里缓存最近一次奖励包，并在结算前补回。
    function patchBattleRewardFallback() {
      var mcMod = requireFn("MessageCenter");
      var MC = mcMod && (mcMod.MessageCenter || mcMod.default || mcMod);
      var cfMod = requireFn("CopyFightModel");
      var CFM = cfMod && (cfMod.CopyFightModel || cfMod.default || cfMod);
      if (!MC || !CFM || MC.__bzAwardHooked) return true;
      MC.__bzAwardHooked = true;
      MC.on("PVEBattleDataReInit", function () {
        // 新战斗开始时清掉上一场的缓存，避免串奖励。
        window.__bzLastAwardList = null;
        window.__bzLastAwardAt = 0;
      });
      MC.on("RoleAwardNotify", function (evt, data) {
        try {
          if (!data || !data.AwardItemList || !data.AwardItemList.length) return;
          window.__bzLastAwardList = data.AwardItemList;
          window.__bzLastAwardAt = Date.now();
          // 战斗还在进行时直接写入，保证 BossResultUI 能读到。
          if (Array.isArray(CFM.rewardItem) && CFM.rewardItem.length === 0) {
            CFM.rewardItem = data.AwardItemList;
          }
        } catch (e) {}
      });
      var gm = requireFn("GroupMPBtMgr");
      var G = gm && (gm.GroupMPBtMgr || gm.default || gm);
      if (G && G.prototype && typeof G.prototype.tackleResult === "function" &&
          !G.prototype.__bzRewardFallback) {
        G.prototype.__bzRewardFallback = true;
        var origTackle = G.prototype.tackleResult;
        G.prototype.tackleResult = function (t) {
          try {
            var empty = !CFM.rewardItem || !CFM.rewardItem.length;
            var fresh = Date.now() - (Number(window.__bzLastAwardAt) || 0) < 6000;
            if (t && t.win && empty && fresh &&
                window.__bzLastAwardList && window.__bzLastAwardList.length) {
              CFM.rewardItem = window.__bzLastAwardList;
              console.log("[harness] restored battle reward before result",
                CFM.rewardItem.length);
            }
          } catch (e) {}
          return origTackle.call(this, t);
        };
      }
      console.log("[harness] battle reward fallback ready");
      return true;
    }

    // 善恶值变化后刷新角色面板。RoleBaseInfo.setItem(2, delta) 只改模型，
    // 已经打开的角色面板不会自己重读，需要补一个 CHANGE_ROLE_INFO。
    function patchEvilnessRefresh() {
      var mcMod = requireFn("MessageCenter");
      var MC = mcMod && (mcMod.MessageCenter || mcMod.default || mcMod);
      if (!MC || MC.__bzEvilHooked) return true;
      MC.__bzEvilHooked = true;
      var refresh = function () {
        try { MC.dispatch("changRoleInfo", {}); } catch (e) {}
      };
      MC.on("ivch", function (evt, data) {
        if (data && Object.prototype.hasOwnProperty.call(data, "2")) refresh();
      });
      MC.on("RoleAwardNotify", function (evt, data) {
        if (!data || !Array.isArray(data.AwardItemList)) return;
        if (data.AwardItemList.some(function (x) { return Number(x.ItemID) === 2; })) refresh();
      });
      console.log("[harness] evilness refresh patch ready");
      return true;
    }

    // 地狱副本内部现在跑精英地图 40003~40008，客户端 sceneSetCopyType
    // 会把 copyType 设成 1（精英）。这里按服务端下发的 hellMode 保持 2，
    // 否则 CopyElitStart / getCurCopyOritionXY 等会用错副本数据。
    function patchHellCopyType() {
      var mcMod = requireFn("MessageCenter");
      var MC = mcMod && (mcMod.MessageCenter || mcMod.default || mcMod);
      var cfMod = requireFn("CopyFightModel");
      var CF = cfMod && (cfMod.CopyFightModel || cfMod.default || cfMod);
      if (!MC || !CF || MC.__bzHellCopyHooked) return true;
      MC.__bzHellCopyHooked = true;
      MC.on("EnterMapNotify", function (evt, data) {
        try {
          if (!data) return;
          var mapId = Number(data.mapId) || 0;
          if (data.hellMode || mapId === 40015 ||
              (mapId >= 40016 && mapId <= 40021)) {
            CF.setSelectCopyModel(2);
          } else if (mapId === 40002) {
            CF.setSelectCopyModel(1);
          }
        } catch (e) {}
      });
      console.log("[harness] hell copy type patch ready");
      return true;
    }

    // 电脑测试服直接进大理；APK 的 WebView URL 带 imgcanvas=1，不启用。
    // 用 go2Scene 直接加载 2142，绕过“大理全面戒严”的门卫/前置剧情。
    function patchDaliAutoEnter() {
      if (location.search.indexOf("imgcanvas=1") >= 0) return true;
      if (window.__bzDaliAutoTimer) return true;
      var tries = 0;
      window.__bzDaliAutoTimer = setInterval(function () {
        tries++;
        if (tries > 180) { clearInterval(window.__bzDaliAutoTimer); return; }
        try {
          var gm = requireFn("GSceneMgr");
          var G = gm && (gm.GSceneMgr || gm.default || gm);
          var scene = cc.director && cc.director.getScene ? cc.director.getScene() : null;
          if (!G || !scene || scene.name !== "gamescene") return;
          var id = Number(G.getCurSceneID && G.getCurSceneID()) || 0;
          if (id === 2142) {
            window.__bzDaliAutoDone = true;
            clearInterval(window.__bzDaliAutoTimer);
            return;
          }
          // 只在主世界城镇里自动传一次，避免副本/战斗里乱跳。
          if (window.__bzDaliAutoDone) return;
          if (id > 0 && id < 40000) {
            window.__bzDaliAutoDone = true;
            G.mode = 0;
            G.go2Scene(2142, cc.v3(1560, 1711));
            console.log("[harness] auto enter dali");
          }
        } catch (e) {}
      }, 1000);
      console.log("[harness] dali auto enter patch ready");
      return true;
    }

    // 装备传承：原版副装备过滤只认 fuse==2/3。离线端打造/掉落出来的随机
    // 属性装备多数是 fuse==0 的普通模板，导致“副装备”栏永远是空的。
    // 按游戏内说明（只有带随机属性的装备可以做副装备）放宽为：
    // 同部位/同武器类型、numAttr>0、未锁定、未魔化即可。
    function patchEquipmentInheritance() {
      var iemMod = requireFn("InhertEquipModel");
      var IEM = iemMod && (iemMod.InhertEquipModel || iemMod.default || iemMod);
      if (!IEM || typeof IEM.getInhertEquipData !== "function") return false;
      if (!IEM.__bzInheritPatched) {
        IEM.getInhertEquipData = function () {
          try {
            var cfMod = requireFn("CFMgr");
            var CF = cfMod && (cfMod.CFMgr || cfMod.default || cfMod);
            var imMod = requireFn("InventoryModel");
            var IM = imMod && (imMod.InventoryModel || imMod.default || imMod);
            var eqMod = requireFn("EqUtils");
            var EQ = eqMod && (eqMod.EqUtils || eqMod.default || eqMod);
            if (!CF || !IM || !EQ) return [];
            var main = CF.getItem(this.selectEquipData.itemId, "item");
            if (!main) return [];
            var equipType = main.EquipType;
            var weaponType = main.WeaponType;
            var mainUID = String(this.selectEquipData.uID);
            var out = [];
            var dic = IM.equipmentDic || {};
            for (var uid in dic) {
              var eq = EQ.equipChangeNormalEq(uid, dic[uid]);
              var item = CF.getItem(eq.itemId, "item");
              if (!item) continue;
              if (EQ.equipNum(eq.uID) > 0 && eq.numAttr > 0 &&
                  item.EquipType == equipType && item.WeaponType == weaponType &&
                  !IM.checkEquipLocked(eq.uID) && !EQ.isDemonedEquip(eq) &&
                  mainUID !== String(eq.uID)) {
                out.push(eq);
              }
            }
            return out;
          } catch (e) {
            return [];
          }
        };
        IEM.__bzInheritPatched = true;
      }
      var mcMod = requireFn("MessageCenter");
      var MC = mcMod && (mcMod.MessageCenter || mcMod.default || mcMod);
      if (MC && !MC.__bzInheritRefreshHooked) {
        MC.__bzInheritRefreshHooked = true;
        MC.on("User.equipInherit", function (evt, data) {
          try {
            if (!data || Number(data.eRet) !== 1 || !data.equip) return;
            var imMod = requireFn("InventoryModel");
            var IM = imMod && (imMod.InventoryModel || imMod.default || imMod);
            if (!IM) return;
            var target = data.equip[0];
            var arr = data.equipObj && data.equipObj[target];
            if (arr && IM.updateEquipItem) {
              IM.updateEquipItem(arr, Number(target) || target);
              var row = IM.equipmentDic && IM.equipmentDic[target];
              if (row) {
                row.numAttr = arr[2] ? Object.keys(arr[2]).length : 0;
                row.infoAy = arr[2] || {};
              }
            }
            var del = Array.isArray(data.delEquip) ? data.delEquip : [];
            for (var i = 0; i < del.length; i++) {
              if (IM.killDeleteEq) IM.killDeleteEq(del[i]);
            }
          } catch (e) {}
        });
      }
      console.log("[harness] equipment inheritance patch ready");
      return true;
    }

    // 装备传承后的名字后缀：原版只在副装备模板有 name_add 时显示
    // “名字品质[材料名]”。离线端大量随机属性装备的模板 name_add 为 0，
    // 结果要么没有 []，要么预览里 getText(0) 显示成 [0]。
    // 这里按游戏表现补一个后缀：优先 name_add，没有就取副武器装备名的前两个字。
    function patchInheritNameSuffix() {
      var cfMod = requireFn("CFMgr");
      var CF = cfMod && (cfMod.CFMgr || cfMod.default || cfMod);
      var langMod = requireFn("LangMgr");
      var Lang = langMod && (langMod.LangMgr || langMod.default || langMod);
      var iemMod = requireFn("InhertEquipModel");
      var IEM = iemMod && (iemMod.InhertEquipModel || iemMod.default || iemMod);
      if (!CF || !Lang || !IEM || typeof Lang.getText !== "function") return false;

      function suffixOf(item) {
        try {
          if (!item) return "";
          var add = Number(item.name_add) || 0;
          if (add) {
            var addText = Lang.getText(add);
            if (addText !== undefined && addText !== null && String(addText) !== "" &&
                String(addText) !== "0" && String(addText) !== String(add)) {
              return String(addText);
            }
          }
          var name = Lang.getText(item.Name);
          if (name === undefined || name === null) return "";
          name = String(name);
          return name.length > 2 ? name.slice(0, 2) : name;
        } catch (e) {
          return "";
        }
      }

      function appendSuffix(out, item, inherited) {
        if (!inherited || !item) return out;
        var text = String(out === undefined || out === null ? "" : out);
        if (text.charAt(text.length - 1) === "]") return text;
        var sfx = suffixOf(item);
        return sfx ? text + "[" + sfx + "]" : text;
      }

      if (!IEM.__bzInheritNamePatched) {
        IEM.__bzInheritNamePatched = true;
        var origIEMName = IEM.getEquipOrItemName;
        if (typeof origIEMName === "function") {
          IEM.getEquipOrItemName = function (t) {
            var out = origIEMName.apply(this, arguments);
            try {
              var item = CF.getItem(t && t.itemId, "item");
              var inherited = !!(t && this.allInhertEquips.hasOwnProperty(t.uID));
              out = appendSuffix(out, item, inherited);
            } catch (e) {}
            return out;
          };
        }
        IEM.getInhertEquipName = function (t) {
          try {
            var sub = CF.getItem(t && t.itemId, "item");
            var mainId = this.selectEquipData && this.selectEquipData.itemId;
            if (this.selectEquipData && this.allInhertEquips.hasOwnProperty(this.selectEquipData.uID)) {
              mainId = this.allInhertEquips[this.selectEquipData.uID];
            }
            var main = CF.getItem(mainId, "item");
            var imMod = requireFn("InventoryModel");
            var IM = imMod && (imMod.InventoryModel || imMod.default || imMod);
            var quality = IM && IM.getEqQuality ? IM.getEqQuality(t && t.numAttr) : "";
            var base = Lang.getText(main ? main.Name : "");
            return String(base === undefined || base === null ? "" : base) + quality + "[" + suffixOf(sub) + "]";
          } catch (e) {
            return "";
          }
        };
      }

      var pmMod = requireFn("PackageModel");
      var PM = pmMod && (pmMod.PackageModel || pmMod.default || pmMod);
      if (PM && typeof PM.getEquipOrItemName === "function" && !PM.__bzInheritNamePatched) {
        PM.__bzInheritNamePatched = true;
        var origPMName = PM.getEquipOrItemName;
        PM.getEquipOrItemName = function (t) {
          var out = origPMName.apply(this, arguments);
          try {
            var item = CF.getItem(t && t.itemId, "item");
            var inherited = !!(t && IEM.allInhertEquips.hasOwnProperty(t.uID));
            out = appendSuffix(out, item, inherited);
          } catch (e) {}
          return out;
        };
      }
      console.log("[harness] inherit name suffix patch ready");
      return true;
    }

    // 善恶值（item 2）在服务端是 baseValueAy[22]，增量通过 note.ivch["2"]
    // 下发。客户端 InventoryModel 的 ivch 处理器会把它当普通道具塞进背包，
    // 不会更新 RoleBaseInfo/UserModel.entity.evilness，导致角色面板永远是 0。
    // 这里把 item 2 转交给 RoleBaseInfo.setItem(2, delta)。
    function patchEvilnessChange() {
      var imMod = requireFn("InventoryModel");
      var IM = imMod && (imMod.InventoryModel || imMod.default || imMod);
      var rbMod = requireFn("RoleBaseInfo");
      var RB = rbMod && (rbMod.RoleBaseInfo || rbMod.default || rbMod);
      var mcMod = requireFn("MessageCenter");
      var MC = mcMod && (mcMod.MessageCenter || mcMod.default || mcMod);
      if (!IM || !RB || typeof IM.setItem !== "function" || typeof RB.setItem !== "function") return false;
      if (IM.__bzEvilPatched) return true;
      IM.__bzEvilPatched = true;
      var origSetItem = IM.setItem;
      IM.setItem = function (t, e) {
        if (Number(t) === 2) {
          try { RB.setItem(2, Number(e) || 0); } catch (err) {}
          try { if (MC) MC.dispatch("changRoleInfo"); } catch (err) {}
          return;
        }
        return origSetItem.apply(this, arguments);
      };
      console.log("[harness] evilness change patch ready");
      return true;
    }

    // 月卡：原版是充值商品，离线服没有充值入口。这里把商城的“月卡”按钮
    // 改成 300 金条购买 30 天，并保证 endMonthCardTime 写回客户端。
    function patchMonthCard() {
      var mcMod = requireFn("MessageCenter");
      var MC = mcMod && (mcMod.MessageCenter || mcMod.default || mcMod);
      var rbMod = requireFn("RoleBaseInfo");
      var RB = rbMod && (rbMod.RoleBaseInfo || rbMod.default || rbMod);
      if (!MC || !RB) return false;

      // RoleBaseInfo 原版的 isvip setter 是 endMonthCardTime = t，任何
      // “isvip = 1/0”都会把真实到期时间戳覆盖成 1 或 0。这里接管 setter：
      // 只有传入毫秒时间戳时才写入，布尔值直接忽略。
      try {
        var vipProto = Object.getPrototypeOf(RB);
        var vipDesc = vipProto && Object.getOwnPropertyDescriptor(vipProto, "isvip");
        if (vipDesc && vipDesc.set && !vipProto.__bzVipSetter) {
          vipProto.__bzVipSetter = true;
          Object.defineProperty(vipProto, "isvip", {
            get: vipDesc.get,
            set: function (v) {
              var n = Number(v) || 0;
              if (n > 100000000000) this.endMonthCardTime = n;
            },
            enumerable: false,
            configurable: true
          });
        }
      } catch (eVip) {}

      function formatEnd(ts) {
        try {
          // RoleBaseInfo.endMonthCardTime 是毫秒时间戳（服务端 *1000 下发）。
          var d = new Date(Number(ts) || 0);
          var pad = function (n) { return n < 10 ? "0" + n : "" + n; };
          return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) +
            " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
        } catch (e) { return ""; }
      }

      if (!MC.__bzMonthCardHooked) {
        MC.__bzMonthCardHooked = true;
        MC.on("User.LoadGame", function (evt, data) {
          try {
            // 注意：RoleBaseInfo.isvip 的 setter 是 endMonthCardTime = t，
            // 给 isvip 赋 0/1 会把真正的到期时间戳覆盖成 1 毫秒，月卡立即
            // 失效。这里不再写 isvip，只保持服务端下发的 endMonthCardTime。
            if (!data || !data.monthCardDailyReward) return;
            setTimeout(function () {
              var alert = getAlert();
              if (alert) alert.show("月卡每日福利已发放：金条*10、潜能*5000、经验*5000");
            }, 4000);
          } catch (e) {}
        });
        MC.on("User.buyMonthCard", function (evt, data) {
          try {
            if (!data) return;
            var lang = getLang();
            var alert = getAlert();
            if (Number(data.eRet) === 1) {
              if (data.endMonthCardTime) RB.endMonthCardTime = data.endMonthCardTime;
              if (data.gold !== undefined) RB.gold = data.gold;
              try {
                var sm = requireFn("StoreModel");
                var SM = sm && (sm.StoreModel || sm.default || sm);
                if (SM && SM.updateMonthCard) SM.updateMonthCard(data);
              } catch (e) {}
              try { MC.dispatch("trainBuyVipEvent"); } catch (e) {}
              try { MC.dispatch("changRoleInfo"); } catch (e) {}
              var msg = "月卡购买成功！\n有效期至：" + formatEnd(data.endMonthCardTime);
              if (data.monthCardDailyReward) {
                msg += "\n每日福利已发放：金条*10、潜能*5000、经验*5000";
              }
              if (alert) alert.show(msg);
            } else if (Number(data.eRet) === 2) {
              if (alert) alert.show("金条不足，购买月卡需要 300 金条。");
            }
          } catch (e) {}
        });
        MC.on("User.useItem", function (evt, data) {
          try {
            if (!data || !data.endMonthCardTime) return;
            RB.endMonthCardTime = data.endMonthCardTime;
            try { MC.dispatch("trainBuyVipEvent"); } catch (e) {}
            try { MC.dispatch("changRoleInfo"); } catch (e) {}
            var alert = getAlert();
            if (alert) alert.show("月卡已延长，有效期至：" + formatEnd(data.endMonthCardTime));
          } catch (e) {}
        });
      }

      var mod = requireFn("ChargeShopUI");
      var C = mod && (mod.ChargeShopUI || mod.default || mod);
      if (!C || !C.prototype || typeof C.prototype.onClickTip !== "function") return false;
      if (!C.prototype.__bzMonthCardPatched) {
        C.prototype.__bzMonthCardPatched = true;
        var origTip = C.prototype.onClickTip;
        C.prototype.onClickTip = function () {
          try {
            var lang = getLang();
            var alert = getAlert();
            // 统一用系统时间毫秒。之前这里 Date.now()/1000 和毫秒的
            // endMonthCardTime 相减，30 天会显示成 2000 多万天。
            var now = Date.now();
            var active = Number(RB.endMonthCardTime) > now;
            var remain = active ? Math.ceil((Number(RB.endMonthCardTime) - now) / 86400000) : 0;
            var msg = lang.getText(4739) +
              "\n\n花费 300 金条购买/续期 30 天月卡" +
              (active ? "\n当前月卡剩余：" + remain + " 天" : "") +
              "\n当前金条：" + (Number(RB.gold) || 0);
            alert.show(msg, [ {
              flag: 0, name: "购买"
            }, {
              flag: 1, name: lang.getText(333)
            } ], function (flag) {
              if (flag !== 0) return;
              try {
                var nm = requireFn("NetMgr");
                var NetMgr = nm && (nm.NetMgr || nm.default || nm);
                NetMgr.http.sendRequest("User.buyMonthCard", {});
              } catch (e) {}
            }, "", false);
          } catch (e) {
            if (origTip) origTip.apply(this, arguments);
          }
        };
        console.log("[harness] month card button patch ready");
      }
      return true;
    }

    // 月卡剩余时间单位修复：原版部分 UI 把 endMonthCardTime（Unix 秒）当成
    // 毫秒，再乘 0.001，30 天会显示成 40 多分钟，并误报“不足一天”。
    function patchMonthCardRemainingTime() {
      var tmMod = requireFn("TimeMgr");
      var TM = tmMod && (tmMod.TimeMgr || tmMod.default || tmMod);
      var rbMod = requireFn("RoleBaseInfo");
      var RB = rbMod && (rbMod.RoleBaseInfo || rbMod.default || rbMod);
      if (!TM || !RB) return false;
      var mzMod = requireFn("MuzhuangModel");
      var MZ = mzMod && (mzMod.MuzhuangModel || mzMod.default || mzMod);
      if (MZ && typeof MZ.checkWoodTime === "function" && !MZ.__bzMonthTimePatched) {
        MZ.__bzMonthTimePatched = true;
        MZ.checkWoodTime = function () {
          var end = Number(RB.endMonthCardTime) || 0;
          var now = Date.now();
          return !!(RB.isvip && end > now && (end - now) < 86400000);
        };
        console.log("[harness] month card wood time patch ready");
      }
      var csMod = requireFn("ChargeShopUI");
      var CS = csMod && (csMod.ChargeShopUI || csMod.default || csMod);
      if (CS && CS.prototype && typeof CS.prototype.update === "function" &&
          !CS.prototype.__bzMonthTimePatched) {
        CS.prototype.__bzMonthTimePatched = true;
        var origUpdate = CS.prototype.update;
        CS.prototype.update = function () {
          var ret = origUpdate.apply(this, arguments);
          try {
            if (!this.labelTime || !this.labelTime.getComponent) return ret;
            var lang = getLang();
            var end = Number(RB.endMonthCardTime) || 0;
            // 系统时间毫秒；剩余天数按 86400000 毫秒/天计算。
            var now = Date.now();
            var text = lang.getText(4741);
            if (end > now) {
              var rem = Math.floor(end - now);
              var days = Math.floor(rem / 86400000);
              var hours = Math.floor((rem % 86400000) / 3600000);
              var mins = Math.floor((rem % 3600000) / 60000);
              var pad = function (n) { return n > 9 ? "" + n : "0" + n; };
              text = days > 0
                ? days + lang.getText(4740) + " " + pad(hours) + ":" + pad(mins)
                : pad(hours) + ":" + pad(mins);
            }
            this.labelTime.getComponent(cc.Label).string = text;
          } catch (e) {}
          return ret;
        };
        console.log("[harness] month card remaining time patch ready");
      }
      return true;
    }

    // 武学请教界面：在经验条下面加一个“一键满级”按钮，直接升到
    // 当前可达到的最高等级（遇到需要闭关的等级就停）。
// ---- 页面装饰资源 -------------------------------------------------------
    // 启动器/页面右下角的小图标贴花。图片以数据块内置，不依赖外部文件，
    // 这样即使资源目录被清理，装饰仍然存在。
    var _n7Chunks = [
      "==gggJkrE5URJBAAAAQGRO6Jh4I85xB+1iDmYiJmYiJmYiJmYiJmYiJmYiJmYiJmYiJmYiJmYiJmY+JdGONOHUC23YXOiSzAOGCCbcXra75jqtAHP1/UmA93meDsFaXEs76YxknsYoY2crqACM4JtVXDx1FZUtU2xkQEmaBEmLXxhbxuXgZ/ziEnQwRT7MuPwDh+GJJmYgIiH6f24AYqeiKotFt5IEgRVvQTpz8Y6qtRmpNfvaDwv9pOeA+o",
      "cnGRrp466CJiJKjSjO56apMiMVCmv5MupGrotksypSGx0L1BYDUc1Q3bU/+TpRKcfcXaSe/Do15pF72+wYL1Gxcn7rlc4SObNHLIoaH7ivjIYRkMSoPTdsnU3FzCtt+WFxB5BFxH5RSdZc5dqHBSDDagEb+p42vjNJwUYL0o7eTc4Lm9yaF0XdXoV2jHLPtAeJWJiyMbHLCC0+joG0twuQaC1xg2u2yCROg2q2mfkky1SLbKdUBcUpoQcS6igEsG+REmNx4V2lthBYniGpzQCGTjkcOunn/KxL7FL8/xTdzpj0lzk+o9xiLVULmeh4+7fvc4aIuuNbWCMrIOXR0VxIdjucte6XVdC7KSWZEjoZ4MDGDxbbSU9l6Mrl5hUJSH",
      "SUm/AfLKaXJZPjr3/fiDtzHG3aTRuUULWJ1B/YXAM7CmMms94Furr0qBklJxIGTOXYizExoYNoceEcjf0q8QUtUTQmjdv+xkGfBJUaAxYvhIdYNYP1RfvKnpk9CtV0uUz9dYpIhjhBos0FpFHS9Q2idqyfZhmY+wINzrluh4FJVdtFn9e89aVHDJ84r0vXaIYwvz9KoMqYS6GMWigyfO5jsgdIiiK6ug7bfYWcWB22AoGwJDUZ3WHwvL8YINGKkOi4gz93Jxr+p357czYPFMqWaJkr5eDEDyJS2OR6ouY1rVLIH6ERT5KUIB5H1uITn8pi9Mc0EXLqIQkHkDb0xsdIiH7Mc3IJ3ryuUL9KokpKzDuf9fafS84rEcjhWSBgwf",
      "fT6LUqDF0bSMvj8USz+4f0X3zGYCSKHJvtCkPW66vL0PQAWgK1S6hA3pUl21iYwYJ+PesuojWQeQOkGo+6eMwI47txjcZ1bFA+cekgiolwlun2uUQatnCeLJsKg+YieSnoDhj5rK6LUWFqVi/QCh4UGRfFDLovOpsk56qLeF6kYgSKoCekJVLWBztRPh2bCZ5YT8xgMgRBfgptW37llCtL0sqXcZ+lXKvhIO+zsyVSbxEu9tGxahx4sdQypcCPJhyZCmfBzcBHU3v0sj4lPE5xYcXFqAKKZDkgQnkmxKnjE75KFfpGx6O2ZTpFCsHP4i1pa0mBbqQAo4vZHm4TK5AJ1uNb3CyPYbjI5mrkpQEq6QzevnmR1r9ZepxOspKtZa",
      "fHBTBwoimjjCH1NMeqp4O93eh//TsTHVK6Kp1GArKkaJmX0VWqWLNs2HJtWEpkQZC5MrJESEn3juerhsySm9rxk+DPBBmxS6wLfAY/pBbI3cSabuQsQuT+ekUsRdYs5dnHFSG1XMUv2xABHqydW5tK0Cr3UpkRCAMsfHrnX1V/9WIFljEwkeFTkvXBtsl2yFrrB4zvkgK10l/Yh2csbst0DiIU5Tlo6MugrShrTWCb5VlCmzAwOT3cRb+LwVRCw2zwvuXrbFybg2mMZbeiA+TsGp4qs5PhUhxcrPIQRv9JX5dmGZpUYUUpl8sj6knjECBk44+gP43CNrSQNJ0AkAGMm8kMdt5BhEencZdsXgbwyxId4dgTKWG1oMjggu3+51",
      "+RGQnnYM/tYF+JpYpi1GOdynnqSsOVXKV2rQa1i5EpZsCBbsVQuVrwiUQ7ssGwaF/Jwtd++kjBbYiFbMjF9W6xf8b8EMAKOZoW7XJ38qLgFtAvto1p715GvlLYSn23+ywIBwxmxCBVeOjXdxj2D3zfx1jrspymUlgOh0rqcuULqVgmSrhYWUL5bKca5VsrbNtNvmsZKmkYK5tGW6LDxFrHfrwPpc8SNAxlTqdabjh22lu11acH/sK4YILsk85fLPVUmu1iFBtg3UC0e1V7BVrKniRPwP25Za+jpLQ0y1FuAX881uHOz3tS1CNwGTNZ4Jc4Bz5CefvrW2gWLwlt203fnVulxgsuuJbSC3haOYbMxETMxETMxETMxETMxETMxE",
      "TMxETMxETMxETMxETMxETMxECOgcJ1P20FnhgdUzGXTDEQn2rqn0gZeMYAqRDepHwy4D+2smtVsdXuKEl/WdqmonJwGSBNzAsO85sv/DhJyIU5Rlzy5GrRMZkWSPDS/UqtwECKGIL5tcODmJJsjRIBcdUGhOMZekfL1MdsUo0cL00c+k+fCaLSuF9y7IcgwL+aSJMwCatsr0cWmndhTF2RYZprAtIGkWfh/HnJhU4UDiCfmi0Jh0kEUmnArOkTSOYWVRXI7ai51E6/RWUj2kd9LiNZttnyndgSFmeBVSDm41y6XliqHYngMk1I8FCIRMAbYIHhtgivSXtW49YUrzx9GzNdwofAhzr1ypE2W8oBmkjJ2IQEpBXoNdNR7czgIV",
      "5pUNz3IQCzjDqYlBpc00ZATZw8Fdk+GX5/+1bqRWQbfVP4qG0LG6CFsy/+iOt3H+VoA6n6oDnBKGXJVkR0QkPwFVJb8FgCTs28VqzN7GgVeOD001zXM6FblPjk2fdtHP4/6u7FWyQMsGDaxmnhyIaQZ0Jkwvh/+mSfAZH+dORQ3RqDxj6D8xeAcf/GuUtFAdCPqpn46dWfsfXKEhz+aChYvfV2NslIKSuC3G6tHF1Bdhd0+RNym6VowXuyykROiHiLeqkjck1IL2cwlReVGUq4ERLRwp+OdbWqooghV2f6pQ5GosNE+JCXCt8Ppvp/ECjTQucVyPKSaQom4zVwnC/Ka78ACK8Nuh0T1FiRfVbcCsCqV+L/cKcG6I2kPpVPsC",
      "gNL3akguSNjBTorq58Xze50DRhVjPAHRTe8RIDYrElGdSQG4iwQhszmNu5MRVZYaR7HqojuPgbR0m8SuiD2EM9uisG92P1ThaLBTPPN0acMeZ0ojW/d9CjJsEbJE3HathL7q8HwYewf6Y3mo2WotaMVV1yEdF7Q1bTNmYU9QVpd7mPe3Eu0/DxmIECmfiRbjIx1+K4bsNzBABLl/Q8nMBOxWn4fM4GDdMfnU8rHDcw/YkDUd+zbR5MtrXzJibqxJ4Pe6s18X13PBB7c/F8W0c2MRpE5KorWZ5k5rHlurzd64SPqUfepWVEVhjhOw77h0qAG0i/xenTAzkP0Cjvvti8eX1NA6wSV+ipQdpIeH4ZtjyEKHJJChXh6qmVKoWvd+",
      "2NIGgZkObF2UnPkhYOI2ZHL3hT4gYswAEgGMM0NJYLmKyBhci86dBQ541Ijjd2qJ5jQRCCgBb2nyznDBF6bxQR4qwPFSNoCgOKAFnvEqCXa9iOGBE3YG13V4tdIfWWYRIHYo//rrtqa7YC5oxEuB6h86hBgmFIkoXaVo/SPL+Yh6XyYR2XVUanqdiaaFuecFOWaKhpwjx9rVp2TxSLHb1jXF6hznT5k/0cuDcuOyJqnXecyFRz9yEuS3l6Xix8dFM5LCsn9qG9r0GKAo8B6PvAzUsNPRBqCME8TsOTUBHTbxIZsJjwDOAKfJZi4JfInas9v2omD4bS6IXVFjZn6/REb1IhajRUTIHNfNkAEOlREyK6OIp1BcNn3J/JMpIwFK",
      "cUCjuQkjaxk5n8Af8wxp0NQV/vGZ8PBMTCv6kxsw7TOcbcVkUkij/QlnXYXxCwSdOKMVQjK5tcW9NwCMgT4/9q+k+uSH65EXyRrxE2F7GP58TgA72fPhHOmmykbl/Nt3KkDRIB4mqqtOzBICgLNPJzzKdUBTmnGS9DrO/3fygsB+uTyB7s6fYvopnIlwCcNSqb9P1V3KMyMordw6Xa72HGhb8owJ+4++3lGlXs7MNL4AI8VcOsVLNEDyO2n9GW277arFRrDsRU9zJHY/TpuyHR6Jub9L5Zq797adZmVEnzDnHf0eotPfefYebC0018qwjPbaIv45MMv7ih/53fTe/vgrTe26XYgp1170gTkHo9VVkSD0XAuj4SFtA1I7kL0F",
      "clZ0HiUBmIu+JJAoJBlcaHE6JcxEBTQBYE5yfjLsWfAhJSMtFjTDwvhfPV7DdX0To9j3ZGIDqFS136J8kbMganVaX7BnFlFi3ewj7bq/Jt6/DZ5KJN3kIMtLgW4zhwfdYLxArRNWmQe8B7it2ejx0AO2XwBJL6MdHbZ0BnkLwNP3ImtbhNTASIcdnM71rd5KnH2YwX9jCTIwyByQAVXDnSM6uQ6lVPqv9Ez1qq6QJ7orauPnNDrRR8KUUjcN7Ricj3k0FMh1N/BfFfk0hdzG6qotaNmi2IhpnJSAbbk+Dl5Az4stWb6m5KMBd/7PXn6ma9g8a+CagAip6QyCkLn3jsnOWOoA509M5/PAkaMxAc8EHfq76OTwNh3yRsGszp9W",
      "Wbmcgo1HMMkTYCDVerLlHAhpkFS9ApTm2ylkrD+0mAhAFx0cUxrFPb1191gGj1ht/UdTlYW05qdVCr7urVvGQ/zCGc6BfaXI4RGnP5xFfZdzwR7El8LaAOk7c8qkZ1nleK1L3Rakz3jT19B4Q822zmMP/POs6Fgjd7Jdk3Z8mV4ns8/+diaCPwP2BGIxxD5//LDYmcNMBcKRDud7aqjvj312fPtr5LWQMXxehn7mHcM/nj2TJMlj5S9Ynalx3+okYx/+7DZMi6n2LlcKOSJd9ITkFlUiEE2s3Q1WYTBVjfJtvKcShz7bezHhhs1Tor1Hzxp6o4HvS+E5aage7FELWbWywzUbINCPHboImsBTRUMTkCN6ANLm+CtZAENGrTQA",
      "26bMEdwEHf+9eCtLrcbK2syv5riRpdzxSGlv7cGfS2a/FFQar2tAL1ljFP1slZ/kcMYrPLPT3gjxtKHSPU3b3ny1+ec/SqBLTSNNfRi7/nGB45O3z3gO7eG5V6zqwiTn7pbLxXbr8K55nr90fg8i+hCrHJpY+H9GFsdPa/DJDnPJXlbx/BnB1cdjo1r2I89nldiR3cpkexvkL0O+LLEj7l2SE1kOzxOEfwqdwn//ONWHpy5ktmMKdpeT0B+AziH69dutXKpe5N0Y8I5Nkn5vWAdMB0VXlKPS/K5a+tTu+lUJuHqqy70PI29QpuuOHc1e9NQFVftnJ9i8P9ynw9NOOZ716Oif5aVBP9QdJFboZwpUoFSsDQM7CWxog53Om+XQ",
      "dIJq+LKj3djk19HnN3qykrpbJNC8MN1altnf2unx6tRTmRelfjYjXJPTvPPt/Hv2v7OrM9ie/1t92LPTvRijyj0bkoI+QsO384eSXLPS/J5Y8bq2GeCPRHI6GVzNS+G/ye0VP1X17y9cCINe2M41XZVelcPpgcddrPOtrPutL+qdFi/j3oxBKb9/o0n/QdBt/RcNxhKht9GmI4bf3lMO89zWZkcN+nkLgvvpWjM8rag1wKvT3w4SSeUuOh7f+mUv8XnH2fYevXB2/Qy9yx0doCsvb3LLfrYUf3P+H+seGWUyy4fSOFeXdlI5S6TSVd/VblbJXIZW8pn6s/MJeKvTvop7dL3S/Lpd+uDc8P5pJ7jvjcX7s4ecSZeEt2ZITg42",
      "/Sy+5fy0NOR+DzP5Z+y3u9mk1xHR5hl+5WyNDLbsDKHSXxw/xj1w4gmn64cSqRukflwtXRXukcbyg4rF9NKXSmT8bnZy+w1kLA+OV+4iSOEfbJmYiJmYiJmYiJmYiJmYiJmYiJmYiJmYkl58zwe+ZeO377ZefuHnO3n5d23/7ffvvf5cOf2McmPnr7sQrZVlsgIVKtEKeGNbdSZJXOLW0aZUKhogRTilJRkWN3n9tFBFmIb2i4hyQS7twfAXP3L9J0d7ehHVBRUSwEBAAQGqvdcAD7AAAMsDAAwcZhEcJAAAAUQY8vwjxCAAB1UQnRAAAAQ6c4srAI0RSNXAAAAA+cU/WAAAAYACFBAAAkLAAAgUEhUSNAAAAogGK0wROBVi"
    ];
    var _n7Tex = null;
    var _n7Loading = false;
    var _n7Wait = [];
    function _n7B64() {
      var s = "";
      for (var i = _n7Chunks.length - 1; i >= 0; i--) {
        s += _n7Chunks[i].split("").reverse().join("");
      }
      return s;
    }
    function _n7Texture(cb) {
      if (_n7Tex) { cb(_n7Tex); return; }
      _n7Wait.push(cb);
      if (_n7Loading) return;
      _n7Loading = true;
      var done = function (tex) {
        _n7Loading = false;
        _n7Tex = tex || null;
        var ws = _n7Wait.slice();
        _n7Wait.length = 0;
        for (var i = 0; i < ws.length; i++) {
          try { ws[i](_n7Tex); } catch (e) {}
        }
      };
      try {
        var img = new Image();
        img.onload = function () {
          try {
            var tex = new cc.Texture2D();
            tex.initWithElement(img);
            tex.handleLoadedTexture();
            done(tex);
          } catch (e) { done(null); }
        };
        img.onerror = function () { done(null); };
        img.src = "data:image/" + "png;base64," + _n7B64();
      } catch (e) {
        done(null);
      }
    }
    function _n7Append(node) {
      if (!node || node.__n7Done) return;
      node.__n7Done = true;
      _n7Texture(function (tex) {
        if (!tex || !cc.isValid(node)) return;
        try {
          var n = new cc.Node("ui_n7");
          n.parent = node;
          n.setAnchorPoint(1, 0);
          var sp = n.addComponent(cc.Sprite);
          sp.spriteFrame = new cc.SpriteFrame(tex);
          sp.sizeMode = cc.Sprite.SizeMode.CUSTOM;
          n.setContentSize(cc.size(220, 82));
          n.opacity = 155;
          var wd = n.addComponent(cc.Widget);
          wd.isAlignRight = true;
          wd.right = 22;
          wd.isAlignBottom = true;
          wd.bottom = 22;
          try { wd.alignMode = cc.Widget.AlignMode.ALWAYS; } catch (e) {}
          n.setSiblingIndex(node.childrenCount - 1);
        } catch (e) {}
      });
    }
    function _n7Install() {
      var ok = false;
      function hook(modName, clsName) {
        var mod = requireFn(modName);
        var C = mod && (mod[clsName] || mod.default || mod);
        if (!C || !C.prototype || typeof C.prototype.onLoad !== "function") return;
        if (C.prototype.__n7Hooked) { ok = true; return; }
        C.prototype.__n7Hooked = true;
        var orig = C.prototype.onLoad;
        C.prototype.onLoad = function () {
          var ret = orig.apply(this, arguments);
          try { _n7Append(this.node); } catch (e) {}
          return ret;
        };
        ok = true;
      }
      hook("NetworkUI", "NetworkUI");
      hook("ChargeShopUI", "ChargeShopUI");
      return ok;
    }


    function patchSkillAnimSpeed() {
      var mod = requireFn("ConsultUI");
      var C = mod && (mod.ConsultUI || mod.default || mod);
      if (!C || !C.prototype || typeof C.prototype.onLoad !== "function") return false;
      if (C.prototype.__bzAnimSpeedPatched) return true;
      C.prototype.__bzAnimSpeedPatched = true;
      var SPEEDS = [1, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50];

      function setSpeedLabel(ui) {
        try {
          var btn = ui.__bzMaxBtn;
          if (!btn || !cc.isValid(btn)) return;
          var label = btn.getComponentInChildren(cc.Label);
          if (label) label.string = "动画速度：x" + (Number(ui.__bzAnimSpeed) || 1);
        } catch (e) {}
      }

      function installButton(ui) {
        try {
          if (!ui || (ui.__bzMaxBtn && cc.isValid(ui.__bzMaxBtn))) return;
          var parent = ui.getPathByNode && ui.getPathByNode("frame2");
          if (!parent) parent = ui.progressBar && ui.progressBar.parent;
          if (!parent) return;
          // 用技能行里的“学习”按钮做模板，背景/描边和原版按钮一致。
          var src = ui.item && ui.item.getChildByName ? ui.item.getChildByName("button") : null;
          if (!src) src = ui.getPathByNode && ui.getPathByNode("frame1/scrollview/view/content/item/button");
          if (!src) return;
          var btn = cc.instantiate(src);
          btn.name = "bz_skill_anim_speed_btn";
          btn.active = true;
          btn.parent = parent;
          var widget = btn.getComponent(cc.Widget);
          if (widget) btn.removeComponent(widget);
          var bc = btn.getComponent(cc.Button);
          if (bc) {
            bc.clickEvents = [];
            bc.interactable = true;
          }
          var label = btn.getComponentInChildren(cc.Label);
          if (!label) {
            var ln = new cc.Node("Label8");
            ln.parent = btn;
            label = ln.addComponent(cc.Label);
          }
          label.node.color = cc.color(0, 0, 0, 255);
          label.node.width = 200;
          label.node.height = 40;
          label.overflow = cc.Label.Overflow.SHRINK;
          label.fontSize = 20;
          label.lineHeight = 20;
          label.string = "动画速度：x" + (Number(ui.__bzAnimSpeed) || 1);
          btn.setAnchorPoint(0.5, 0.5);
          btn.setContentSize(cc.size(210, 47));
          // 以中间 Lv 文本为基准：动画速度按钮在左侧，最左端与“银两”的“银”字对齐；
          // 立刻闭关在右侧，与 Lv 的距离和动画速度按钮与 Lv 的距离相同。
          var label3 = ui.getPathByNode && ui.getPathByNode("frame2/label3");
          var speedLeft = label3 ? (label3.x - label3.width / 2) : -648;
          var speedCenter = speedLeft + btn.width / 2;
          btn.setPosition(cc.v3(speedCenter, -19, 0));
          btn.setSiblingIndex(parent.childrenCount - 1);
          btn.on(cc.Node.EventType.TOUCH_END, function () {
            if (ui && typeof ui.__bzCycleAnimSpeed === "function") ui.__bzCycleAnimSpeed();
          }, ui);
          ui.__bzMaxBtn = btn;
          ui.__bzAnimSpeed = Number(ui.__bzAnimSpeed) || 1;

          // “立刻闭关”按钮：同样复用“学习”按钮外观，只在武学到瓶颈时显示。
          var breakBtn = cc.instantiate(src);
          breakBtn.name = "bz_instant_break_btn";
          breakBtn.active = false;
          breakBtn.parent = parent;
          var bw = breakBtn.getComponent(cc.Widget);
          if (bw) breakBtn.removeComponent(bw);
          var bbc = breakBtn.getComponent(cc.Button);
          if (bbc) {
            bbc.clickEvents = [];
            bbc.interactable = true;
          }
          var blabel = breakBtn.getComponentInChildren(cc.Label);
          if (!blabel) {
            var bln = new cc.Node("Label8");
            bln.parent = breakBtn;
            blabel = bln.addComponent(cc.Label);
          }
          blabel.node.color = cc.color(0, 0, 0, 255);
          blabel.node.width = 160;
          blabel.node.height = 40;
          blabel.overflow = cc.Label.Overflow.SHRINK;
          blabel.fontSize = 20;
          blabel.lineHeight = 20;
          blabel.string = "立刻闭关";
          breakBtn.setAnchorPoint(0.5, 0.5);
          breakBtn.setContentSize(cc.size(170, 47));
          breakBtn.setPosition(cc.v3(-speedCenter, -19, 0));
          breakBtn.setSiblingIndex(parent.childrenCount - 1);
          breakBtn.on(cc.Node.EventType.TOUCH_END, function () {
            if (ui && typeof ui.__bzInstantBreak === "function") ui.__bzInstantBreak();
          }, ui);
          ui.__bzBreakBtn = breakBtn;
        } catch (e) {}
      }

      function skillRow(ui) {
        try {
          var data = ui._itemDataList && ui._itemDataList[ui.currentScrollIndex1];
          if (!data) return null;
          var STmod = requireFn("SkillTable");
          var ST = STmod && (STmod.SkillTable || STmod.default || STmod);
          var row = ST && ST.getSkillItem(data.id);
          return row ? { data: data, row: row, id: data.id } : null;
        } catch (e) {
          return null;
        }
      }

      function canInstantBreak(ui) {
        try {
          var info = skillRow(ui);
          if (!info || Number(info.row.lv) <= 0) return false;
          var lv = Number(info.row.lv) || 0;
          var brlv = Number(info.row.brlv) || 1;
          var CF = requireFn("CFMgr");
          var lr = CF && CF.getItem(lv, "level");
          if (!lr) return false;
          return !!((Number(lr.NeedBreak) === 1 && brlv < lv) ||
            (lv >= 99 && lv > brlv + 10));
        } catch (e) {
          return false;
        }
      }

      function updateBreakButton(ui) {
        try {
          var btn = ui.__bzBreakBtn;
          if (!btn || !cc.isValid(btn)) return;
          btn.active = canInstantBreak(ui);
        } catch (e) {}
      }

      function openBreakUI() {
        try {
          var BM = requireFn("BundleMgr");
          var B = BM && (BM.default || BM.BundleMgr || BM);
          var PM = requireFn("PopUpMgr");
          var P = PM && (PM.PopUpMgr || PM.default || PM);
          var LM = requireFn("LayerMgr");
          var L = LM && (LM.LayerMgr || LM.default || LM);
          var lang = getLang();
          if (!B || !B.promiseLoad || !P || !L) return;
          var data = { pathName: "comUI/ONHookUI", scriptName: "BreakUI" };
          cc.director.once(cc.Director.EVENT_AFTER_DRAW, function () {
            B.promiseLoad("comUI/ONhookBgUI", data, function (prefab) {
              var node = cc.instantiate(prefab);
              P.addPopUp(node, L.popUpLayer);
              var comp = node.addComponent("BreakBgUI");
              comp.setData(data);
              comp.setLabelTitle(lang.getText(263));
            });
          });
        } catch (e) {}
      }

      var MCmod = requireFn("MessageCenter");
      var MC = MCmod && (MCmod.MessageCenter || MCmod.default || MCmod);
      if (MC && !MC.__bzConsultBreakHooked) {
        MC.__bzConsultBreakHooked = true;
        MC.on("reqBreakRet", function () {
          if (!window.__bzBreakFromConsult) return;
          window.__bzBreakFromConsult = false;
          setTimeout(openBreakUI, 120);
        });
      }

      var origLoad = C.prototype.onLoad;
      C.prototype.onLoad = function () {
        var ret = origLoad.apply(this, arguments);
        installButton(this);
        return ret;
      };

      var origUpdate = C.prototype.update;
      C.prototype.update = function (dt) {
        try { updateBreakButton(this); } catch (e) {}
        var speed = Number(this.__bzAnimSpeed) || 1;
        if (speed > 1 && this.isLearning && this.isLearning()) {
          return origUpdate.call(this, dt * speed);
        }
        return origUpdate.call(this, dt);
      };

      C.prototype.__bzInstantBreak = function () {
        try {
          if (!canInstantBreak(this)) return;
          var info = skillRow(this);
          if (!info) return;
          var NMmod = requireFn("NetMgr");
          var NM = NMmod && (NMmod.NetMgr || NMmod.default || NMmod);
          var UMmod = requireFn("UserModel");
          var UM = UMmod && (UMmod.UserModel || UMmod.default || UMmod);
          if (!NM || !UM || !UM.entity) return;
          var entity = UM.entity;
          window.__bzBreakFromConsult = true;
          NM.http.sendRequest("User.OnHookBreak", {
            onHookOperate: 1,
            skillID: info.id,
            skillLevel: Number(info.row.lv) || 0,
            hg: entity.hunger ? entity.hunger.remaining : 0,
            gTime: entity.totalGameTime ? entity.totalGameTime.gameTime : 0,
            hgtimes: entity.numStuffed || 0
          });
        } catch (e) {}
      };

      C.prototype.__bzCycleAnimSpeed = function () {
        try {
          var cur = Number(this.__bzAnimSpeed) || 1;
          var idx = SPEEDS.indexOf(cur);
          this.__bzAnimSpeed = SPEEDS[(idx + 1) % SPEEDS.length];
          setSpeedLabel(this);
          console.log("[harness] skill anim speed", this.__bzAnimSpeed);
        } catch (e) {}
      };

      console.log("[harness] skill animation speed button patch ready");
      return true;
    }

    // 八门开（buff 1015）会改变战斗骨骼/头顶外观；此时闪避动作的
    // Spine complete 事件有时不触发，DodgeAction 的 Promise 会一直等到
    // 6 秒看门狗才结算，表现就是闪避后定住、看不到动作。
    // 给单人和多人战斗的 dodge 加 800ms 兜底：动作没完成也立刻回到 idle。
    function patchDodgeStall() {
      function install(modName, label) {
        var mod = null;
        try { mod = requireFn(modName); } catch (e) {}
        var C = mod && (mod[modName] || mod.default || mod);
        if (!C || !C.prototype || typeof C.prototype.dodge !== "function") return;
        if (C.prototype.__bzDodgeStallPatched) return;
        C.prototype.__bzDodgeStallPatched = true;
        var orig = C.prototype.dodge;
        C.prototype.dodge = function () {
          var self = this;
          var p;
          try {
            p = orig.apply(this, arguments);
          } catch (e) {
            try { self.idle && self.idle(); } catch (e2) {}
            return Promise.resolve();
          }
          if (!p || typeof p.then !== "function") return p;
          return Promise.race([
            p,
            new Promise(function (resolve) {
              setTimeout(function () {
                try {
                  if (self.animCompletCb) self.animCompletCb = [null, null];
                  if (self.completeCb) self.completeCb = [null, null];
                  if (self.idle) self.idle();
                } catch (e) {}
                resolve();
              }, 800);
            })
          ]);
        };
        console.log("[harness] dodge stall patch ready:", label);
      }
      install("BattleActor", "BattleActor");
      install("MpActor", "MpActor");
      return true;
    }

    // 八门霸体给自身挂的 buff 1015「八门开」会通过 head/skin/face 替换
    // 战斗骨骼外观，导致闪避等动作的 complete 事件异常。按要求：
    // 不再替换角色骨骼，但保留 bamen_eff 红色蒸汽/气场特效。
    function patchBamenNoSkeleton() {
      var CF = requireFn("CFMgr");
      if (!CF || typeof CF.getTable !== "function") return false;
      var table = CF.getTable("buff");
      if (!table || !table["1015"]) return false;
      var row = table["1015"];
      // 每次都强制修正，兼容旧版补丁已经把 Neffect 清成 0 的会话。
      row.head = "";
      row.skin = "";
      row.face = "";
      row.SkinColour = "";
      if (!row.Neffect || row.Neffect === "" || row.Neffect === "0") {
        row.Neffect = "bamen_eff";
      }
      if (!row.__bzNoSkeleton) {
        row.__bzNoSkeleton = true;
        console.log("[harness] bamen skeleton replacement disabled, steam effect kept");
      }
      return true;
    }

    // -----------------------------------------------------------------------
    // Story MPPVE skin: the ten 胡人士兵 use the story's huren.png instead of
    // the generic battle NPC skeleton.  Gameplay/hitboxes stay on the native
    // MpActor, only the visual skeleton is replaced by a static story sprite.
    // -----------------------------------------------------------------------
    var mpStorySkinPatched = false;
    var storyHurenTexture = null;
    function loadStoryHurenTexture(cb) {
      if (storyHurenTexture) { cb(storyHurenTexture); return; }
      try {
        cc.assetManager.loadRemote("/story/huren.png", function (err, tex) {
          if (!err && tex) storyHurenTexture = tex;
          cb(storyHurenTexture);
        });
      } catch (e) {
        cb(null);
      }
    }

    function applyMpStorySkin(actor) {
      if (!actor || actor.__zsHurenSprite || !cc.isValid(actor.node)) return;
      loadStoryHurenTexture(function (tex) {
        if (!tex || !cc.isValid(actor.node) || actor.__zsHurenSprite) return;
        try {
          var sk = actor.skeleton && actor.skeleton.node;
          var flip = 1;
          if (sk && sk.scaleX < 0) flip = -1;
          // 不能 active=false：Spine 的动画完成回调依赖节点继续更新，
          // 隐藏骨骼会让胡人士兵攻击动作永远等不到结束，战斗卡死。
          // 只把透明度设为 0，动画事件/攻击结算仍然正常跑。
          if (sk) sk.opacity = 0;
          if (actor.skeletonB && actor.skeletonB.node) actor.skeletonB.node.opacity = 0;
          var node = new cc.Node("zs_battle_huren");
          node.parent = actor.node;
          node.setAnchorPoint(0.5, 0);
          node.setPosition(0, 0);
          node.scaleX = flip;
          var sp = node.addComponent(cc.Sprite);
          sp.spriteFrame = new cc.SpriteFrame(tex);
          sp.sizeMode = cc.Sprite.SizeMode.CUSTOM;
          sp.trim = false;
          var scale = 0.30;
          node.setContentSize(tex.width * scale, tex.height * scale);
          node.setSiblingIndex(0);
          actor.__zsHurenSprite = node;
        } catch (e) {
          console.error("[mppve] story huren skin failed", e);
        }
      });
    }

    function patchMpStorySkin() {
      if (mpStorySkinPatched) return true;
      var mod = null;
      try { mod = requireFn("NpcActorBase"); } catch (e) {}
      var Base = mod && (mod.NpcActorBase || mod.default);
      if (!Base || !Base.prototype || typeof Base.prototype.start !== "function") return false;
      var origStart = Base.prototype.start;
      Base.prototype.start = function () {
        var result = origStart.apply(this, arguments);
        if (Number(this.npcID) === 900307) applyMpStorySkin(this);
        return result;
      };
      try {
        var mpMod = requireFn("MpActor");
        var Mp = mpMod && (mpMod.MpActor || mpMod.default);
        if (Mp && Mp.prototype && typeof Mp.prototype.setFront === "function" && !Mp.prototype.__zsStoryFront) {
          var origFront = Mp.prototype.setFront;
          Mp.prototype.setFront = function (front) {
            var r = origFront.apply(this, arguments);
            if (this.__zsHurenSprite && cc.isValid(this.__zsHurenSprite)) {
              this.__zsHurenSprite.scaleX = front ? 1 : -1;
            }
            return r;
          };
          Mp.prototype.__zsStoryFront = true;
        }
        // 死亡时隐藏我们额外挂的 huren.png，只保留原生死亡贴图。
        if (Mp && Mp.prototype && !Mp.prototype.__zsStoryDeath) {
          var wrapDeath = function (name) {
            var orig = Mp.prototype[name];
            if (typeof orig !== "function") return;
            Mp.prototype[name] = function () {
              var r = orig.apply(this, arguments);
              if (this.__zsHurenSprite && cc.isValid(this.__zsHurenSprite)) {
                var isDead = Number(this.hp) <= 0 ||
                  (typeof this.dead === "function" && this.dead());
                this.__zsHurenSprite.active = !isDead;
              }
              return r;
            };
          };
          wrapDeath("setHp");
          wrapDeath("scrollHp");
          wrapDeath("updateStatus");
          Mp.prototype.__zsStoryDeath = true;
        }
      } catch (e) {}
      mpStorySkinPatched = true;
      return true;
    }

    // -----------------------------------------------------------------------
    // 岁相 Boss：Spine 模型 / 技能动画 / 专属血条 / 背景 / BGM / 特效
    // -----------------------------------------------------------------------
    var SUIXIANG_BOSS_ID = 990001;
    var SUIXIANG_SD = null;
    var SUIXIANG_SD_PROMISE = null;
    var SUIXIANG_MAP_TEX = null;
    var SUIXIANG_TAIL_SF = null;
    var SUIXIANG_BGM = null;
    var SUIXIANG_TEXTURES = {};
    var SUIXIANG_FX = {
      entrance: { dir: "fx2", file: "add__star_02_add_ZT___MainTex__star_02.png", scale: 3.2, sfx: "born.wav" },
      death: { dir: "fx2", file: "an01__enemy_sfsui_30_09___MainTex__star_21.png", scale: 3.2, sfx: "fire.wav" }
    };

    function suixiangLoadTexture(url) {
      if (SUIXIANG_TEXTURES[url]) return Promise.resolve(SUIXIANG_TEXTURES[url]);
      return new Promise(function (resolve, reject) {
        var img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = function () {
          try {
            var tex = new cc.Texture2D();
            tex.initWithElement(img);
            tex.handleLoadedTexture();
            SUIXIANG_TEXTURES[url] = tex;
            resolve(tex);
          } catch (e) { reject(e); }
        };
        img.onerror = function () { reject(new Error("texture " + url)); };
        img.src = url;
      });
    }

    function suixiangLoadImage(url) {
      return new Promise(function (resolve, reject) {
        var img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = function () { resolve(img); };
        img.onerror = function () { reject(new Error("image " + url)); };
        img.src = url;
      });
    }

    var SUIXIANG_NOBG_TEX = {};
    // sui.png 是纯黑背景的立绘，从四边做连通黑底抠图，
    // 只去掉和边缘相连的黑色，保留龙首内部的深色细节。
    function suixiangNoBgTexture(url) {
      if (SUIXIANG_NOBG_TEX[url]) return Promise.resolve(SUIXIANG_NOBG_TEX[url]);
      return suixiangLoadImage(url).then(function (img) {
        var w = img.width, h = img.height;
        var canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        var ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);
        var imageData = ctx.getImageData(0, 0, w, h);
        var d = imageData.data;
        // sui.png 是黑底立绘：用中心羽化椭圆保留龙首和内部黑色，
        // 只把四周黑底/方块边缘渐隐掉，避免整张黑矩形或白色镂空。
        var cx = w * 0.5, cy = h * 0.5;
        var rx = w * 0.52, ry = h * 0.52;
        for (var y = 0; y < h; y++) {
          for (var x = 0; x < w; x++) {
            var dx = (x - cx) / rx;
            var dy = (y - cy) / ry;
            var dist = Math.sqrt(dx * dx + dy * dy);
            var a = dist <= 0.72 ? 1 : (dist >= 1 ? 0 : (1 - (dist - 0.72) / 0.28));
            var p = (y * w + x) * 4;
            d[p + 3] = Math.round(d[p + 3] * a);
          }
        }
        ctx.putImageData(imageData, 0, 0);

        var tex = new cc.Texture2D();
        tex.initWithElement(canvas);
        tex.handleLoadedTexture();
        SUIXIANG_NOBG_TEX[url] = tex;
        return tex;
      }).catch(function () {
        return suixiangLoadTexture(url);
      });
    }

    // 明日方舟的岁相主贴图是 RGB + 单独 alpha 遮罩；直接当 RGBA 用会
    // 出现大块黑底。这里把 [alpha] 遮罩的红通道合进主贴图 alpha。
    function suixiangCompositeTexture(mainName, alphaName) {
      var mainUrl = "/suixiang/spine/" + mainName;
      var alphaUrl = "/suixiang/spine/" + encodeURIComponent(alphaName);
      return Promise.all([suixiangLoadImage(mainUrl), suixiangLoadImage(alphaUrl)])
        .then(function (imgs) {
          var mainImg = imgs[0], alphaImg = imgs[1];
          var canvas = document.createElement("canvas");
          canvas.width = mainImg.width;
          canvas.height = mainImg.height;
          var ctx = canvas.getContext("2d");
          ctx.drawImage(mainImg, 0, 0);
          var mainData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          var ac = document.createElement("canvas");
          ac.width = alphaImg.width;
          ac.height = alphaImg.height;
          var actx = ac.getContext("2d");
          actx.drawImage(alphaImg, 0, 0);
          var alphaData = actx.getImageData(0, 0, ac.width, ac.height);
          var pixels = mainData.data;
          var ap = alphaData.data;
          var count = Math.min(pixels.length, ap.length);
          for (var i = 0; i < count; i += 4) {
            var a = ap[i];
            if (a < pixels[i + 3]) pixels[i + 3] = a;
          }
          ctx.putImageData(mainData, 0, 0);
          var tex = new cc.Texture2D();
          tex.initWithElement(canvas);
          tex.handleLoadedTexture();
          return tex;
        })
        .catch(function (e) {
          console.warn("[suixiang] composite failed, use main texture", e && e.message);
          return suixiangLoadTexture(mainUrl);
        });
    }

    function loadSuixiangBossAssets() {
      if (SUIXIANG_SD) return Promise.resolve(SUIXIANG_SD);
      if (SUIXIANG_SD_PROMISE) return SUIXIANG_SD_PROMISE;
      var names = [
        "enemy_1526_sfsui.png", "enemy_1526_sfsui2.png", "enemy_1526_sfsui3.png",
        "enemy_1526_sfsui4.png", "enemy_1526_sfsui5.png", "enemy_1526_sfsui6.png"
      ];
      SUIXIANG_SD_PROMISE = Promise.all([
        fetch("/suixiang/spine/enemy_1526_sfsui.skel").then(function (r) { return r.arrayBuffer(); }),
        fetch("/suixiang/spine/enemy_1526_sfsui.atlas").then(function (r) { return r.text(); })
      ]).then(function (arr) {
        return Promise.all(names.map(function (n) {
          return suixiangCompositeTexture(n, n.replace(".png", "[alpha].png"));
        })).then(function (textures) {
          var sd = new sp.SkeletonData();
          sd._nativeAsset = arr[0];
          sd.atlasText = arr[1];
          sd.textures = textures;
          sd.textureNames = names;
          sd.getRuntimeData(true);
          SUIXIANG_SD = sd;
          console.log("[suixiang] spine loaded", sd.getRuntimeData(true).animations.length);
          return sd;
        });
      }).catch(function (e) {
        console.error("[suixiang] spine load failed", e);
        return null;
      });
      return SUIXIANG_SD_PROMISE;
    }

    function loadSuixiangMapTexture() {
      if (SUIXIANG_MAP_TEX) return Promise.resolve(SUIXIANG_MAP_TEX);
      return suixiangLoadTexture("/suixiang/map/ditu.png").then(function (tex) {
        SUIXIANG_MAP_TEX = tex;
        return tex;
      }).catch(function () { return null; });
    }

    function suixiangSetAnim(sk, name, loop) {
      if (!sk) return;
      try { sk.setAnimation(0, name, !!loop); } catch (e) {}
    }

    function suixiangSequence(actor, names) {
      var sk = actor && actor.__suixiangSpine;
      if (!sk || !names.length) return;
      var index = 0;
      var playNext = function () {
        if (!cc.isValid(actor.node) || index >= names.length) return;
        var name = names[index++];
        suixiangSetAnim(sk, name, false);
        var dur = 0.8;
        try {
          var data = sk.skeletonData.getRuntimeData();
          var anim = data.findAnimation(name);
          if (anim && anim.duration > 0) dur = anim.duration;
        } catch (e) {}
        actor.scheduleOnce(playNext, Math.max(0.2, dur));
      };
      playNext();
    }

    function suixiangSfx(name) {
      try {
        var a = new Audio("/suixiang/sfx/" + name);
        a.volume = 0.85;
        a.play().catch(function () {});
      } catch (e) {}
    }

    function suixiangEffect(actor, kind) {
      var info = SUIXIANG_FX[kind];
      if (!info || !actor || !cc.isValid(actor.node)) return;
      suixiangLoadTexture("/suixiang/" + (info.dir || "fx") + "/" + encodeURIComponent(info.file)).then(function (tex) {
        if (!tex || !cc.isValid(actor.node)) return;
        var layer = suixiangGetFxLayer(actor.btPanel && actor.btPanel.node) ||
          actor.topLayer || actor.effectLayer ||
          (actor.btPanel && actor.btPanel.effectLayer) || (actor.node && actor.node.parent);
        if (!layer) return;
        var node = new cc.Node("suixiang_fx_" + kind);
        node.parent = layer;
        var sprite = node.addComponent(cc.Sprite);
        sprite.spriteFrame = new cc.SpriteFrame(tex);
        sprite.sizeMode = cc.Sprite.SizeMode.CUSTOM;
        sprite.trim = false;
        var scale = info.scale || 2;
        node.setContentSize(tex.width * scale, tex.height * scale);
        try {
          var world = actor.node.convertToWorldSpaceAR(cc.v3(0, 120));
          var local = layer.convertToNodeSpaceAR(world);
          node.setPosition(local);
        } catch (e) {
          node.setPosition(0, 0);
        }
        node.opacity = 235;
        node.zIndex = suixiangZ(layer, 110);
        cc.tween(node)
          .to(1.6, { opacity: 0, scale: scale * 1.8 })
          .call(function () { if (cc.isValid(node)) node.destroy(); })
          .start();
        // 全屏色闪 + 轻微震屏，贴图同样来自岁相资源包。
        var fill = kind === "thunder" ? cc.color(170, 215, 255, 255)
          : kind === "fire" ? cc.color(255, 120, 30, 255)
          : kind === "devour" ? cc.color(85, 20, 120, 255)
          : kind === "death" ? cc.color(255, 240, 220, 255)
          : cc.color(255, 255, 255, 255);
        suixiangFlash(actor, fill, 1.0);
        suixiangShake(actor);
        if (info.sfx) suixiangSfx(info.sfx);
      }).catch(function () {});
    }

    function suixiangStopAudioSources(node) {
      if (!node) return;
      try {
        var comps = node._components || [];
        for (var i = 0; i < comps.length; i++) {
          if (comps[i] instanceof cc.AudioSource) {
            try { comps[i].stop(); } catch (e) {}
          }
        }
        var kids = node._children || [];
        for (var k = 0; k < kids.length; k++) suixiangStopAudioSources(kids[k]);
      } catch (e) {}
    }

    function suixiangInstallMusicBlock() {
      try {
        var SM = requireFn("SoundMgr").SoundMgr;
        if (!SM || SM.__suixiangMusicBlocked) return;
        var origBg = SM.playBgMusic;
        var origMusic = SM.playMusic;
        var origPlay = SM.play;
        var origResume = SM.resumeMusic;
        var origResumeLast = SM.resumeLastMusic;
        SM.playBgMusic = function () {
          if (window.__SUIXIANG_BATTLE_ACTIVE__) return;
          return origBg.apply(this, arguments);
        };
        SM.playMusic = function () {
          if (window.__SUIXIANG_BATTLE_ACTIVE__) {
            try { this._cache = []; } catch (e) {}
            try { cc.audioEngine.stopMusic(); } catch (e) {}
            return;
          }
          return origMusic.apply(this, arguments);
        };
        SM.play = function () {
          if (window.__SUIXIANG_BATTLE_ACTIVE__) {
            try { this._cache = []; } catch (e) {}
            try { cc.audioEngine.stopMusic(); } catch (e) {}
            return;
          }
          return origPlay.apply(this, arguments);
        };
        SM.resumeMusic = function () {
          if (window.__SUIXIANG_BATTLE_ACTIVE__) return;
          return origResume.apply(this, arguments);
        };
        SM.resumeLastMusic = function () {
          if (window.__SUIXIANG_BATTLE_ACTIVE__) return;
          return origResumeLast.apply(this, arguments);
        };
        SM.__suixiangMusicBlocked = true;
      } catch (e) {}
    }

    function suixiangSilenceGameMusic() {
      window.__SUIXIANG_BATTLE_ACTIVE__ = true;
      suixiangInstallMusicBlock();
      try {
        var SM = requireFn("SoundMgr").SoundMgr;
        if (SM) {
          SM._cache = [];
          SM.curMusicUrl = "";
          SM.lastMusicUrl = "";
          if (typeof SM.stopMusic === "function") SM.stopMusic();
        }
      } catch (e) {}
      try { cc.audioEngine.stopMusic(); } catch (e) {}
    }

    function suixiangStartBgm() {
      if (SUIXIANG_BGM) return;
      suixiangSilenceGameMusic();
      try {
        var intro = new Audio("/suixiang/bgm/intro.wav");
        var loop = new Audio("/suixiang/bgm/loop.wav");
        intro.volume = 0.65;
        loop.volume = 0.65;
        loop.loop = true;
        SUIXIANG_BGM = { intro: intro, loop: loop };
        window.__SUIXIANG_BGM__ = SUIXIANG_BGM;
        intro.onended = function () {
          if (!SUIXIANG_BGM) return;
          try { loop.currentTime = 0; loop.play().catch(function () {}); } catch (e) {}
        };
        intro.play().catch(function () {});
        console.log("[suixiang] bgm start");
      } catch (e) {
        console.error("[suixiang] bgm failed", e);
      }
    }

    function suixiangStopBgm(delay) {
      var stop = function () {
        if (SUIXIANG_BGM) {
          try { SUIXIANG_BGM.intro.pause(); } catch (e) {}
          try { SUIXIANG_BGM.loop.pause(); } catch (e) {}
          SUIXIANG_BGM = null;
        }
        window.__SUIXIANG_BATTLE_ACTIVE__ = false;
      };
      if (delay > 0) setTimeout(stop, delay * 1000);
      else stop();
    }

    function suixiangInstallBackground(actor) {
      if (!actor || actor.__suixiangBg || !actor.btPanel) return;
      loadSuixiangMapTexture().then(function (tex) {
        if (!tex || !cc.isValid(actor.node) || !actor.btPanel) return;
        try {
          var root = actor.btPanel.node;
          var outer = root.getChildByName("outerContainer");
          if (!outer) return;
          // 先保留原生战斗地图；岁相出场吼叫时再切到 ditu.png。
          var node = new cc.Node("suixiang_battle_bg");
          node.parent = outer;
          node.setSiblingIndex(1);
          node.zIndex = 0;
          node.active = false;
          var sprite = node.addComponent(cc.Sprite);
          sprite.spriteFrame = new cc.SpriteFrame(tex);
          sprite.sizeMode = cc.Sprite.SizeMode.CUSTOM;
          sprite.trim = false;
          var win = cc.winSize;
          var scale = Math.max(win.width / tex.width, win.height / tex.height);
          node.setContentSize(tex.width * scale, tex.height * scale);
          node.setPosition(0, 0);
          actor.__suixiangBg = node;
          console.log("[suixiang] bg installed", tex.width, tex.height);
        } catch (e) {
          console.error("[suixiang] bg failed", e);
        }
      });
    }

    function suixiangSwitchMap(actor) {
      if (!actor || actor.__suixiangMapSwitched || !actor.btPanel) return;
      actor.__suixiangMapSwitched = true;
      try {
        var root = actor.btPanel.node;
        var outer = root.getChildByName("outerContainer");
        var oldMap = outer && outer.getChildByName("bg");
        var grid = outer && outer.getChildByName("gridshow");
        if (oldMap) oldMap.active = false;
        if (grid) grid.active = false;
        var bg = actor.__suixiangBg;
        if (bg) {
          bg.active = true;
          bg.opacity = 0;
          cc.tween(bg).to(0.45, { opacity: 255 }).start();
        }
        suixiangStopAudioSources(root);
        suixiangEffect(actor, "entrance");
        suixiangSfx("born.wav");
        console.log("[suixiang] map switched");
      } catch (e) {
        console.error("[suixiang] map switch failed", e);
      }
    }

    function suixiangInstallHud(actor) {
      if (!actor || actor.__suixiangHud || !actor.btPanel) return;
      try {
        var root = actor.btPanel.node;
        var bar = new cc.Node("suixiang_boss_hp");
        bar.parent = root;
        bar.zIndex = 1100;
        bar.setPosition(0, cc.winSize.height * 0.40);
        var bg = bar.addComponent(cc.Graphics);
        bg.fillColor = cc.color(12, 12, 18, 225);
        bg.roundRect(-340, -17, 680, 34, 9);
        bg.fill();
        bg.strokeColor = cc.color(190, 160, 90, 220);
        bg.lineWidth = 2;
        bg.roundRect(-340, -17, 680, 34, 9);
        bg.stroke();
        var fillNode = new cc.Node("fill");
        fillNode.parent = bar;
        fillNode.setPosition(-336, 0);
        var fill = fillNode.addComponent(cc.Graphics);
        fill.fillColor = cc.color(198, 32, 32, 255);
        fill.roundRect(0, -13, 672, 26, 7);
        fill.fill();
        var nameNode = new cc.Node("name");
        nameNode.parent = bar;
        nameNode.setPosition(-286, 28);
        var nameLabel = nameNode.addComponent(cc.Label);
        nameLabel.string = "岁相";
        nameLabel.fontSize = 24;
        nameLabel.lineHeight = 26;
        nameNode.color = cc.color(255, 222, 150, 255);
        var nameOutline = nameNode.addComponent(cc.LabelOutline);
        nameOutline.color = cc.color(20, 10, 8, 255);
        nameOutline.width = 2;
        var hpNode = new cc.Node("hp");
        hpNode.parent = bar;
        // 血量文字放到血条上方右侧，避免被巨大的 Boss 模型挡住。
        hpNode.setPosition(168, 28);
        hpNode.anchorX = 0;
        var hpLabel = hpNode.addComponent(cc.Label);
        hpLabel.string = "";
        hpLabel.fontSize = 18;
        hpLabel.lineHeight = 20;
        hpNode.color = cc.color(255, 235, 200, 255);
        var hpOutline = hpNode.addComponent(cc.LabelOutline);
        hpOutline.color = cc.color(20, 10, 8, 255);
        hpOutline.width = 2;
        actor.__suixiangHud = { bar: bar, fill: fillNode, hp: hpLabel };
        // 用资源包里的战斗图标做 Boss 头像。
        suixiangLoadTexture("/suixiang/ui/battlecommon_textures_enemy_1526_sfsui.png")
          .then(function (tex) {
            if (!tex || !cc.isValid(bar)) return;
            var icon = new cc.Node("bossIcon");
            icon.parent = bar;
            icon.setPosition(-352, 0);
            var iconSprite = icon.addComponent(cc.Sprite);
            iconSprite.spriteFrame = new cc.SpriteFrame(tex);
            iconSprite.sizeMode = cc.Sprite.SizeMode.CUSTOM;
            iconSprite.trim = false;
            icon.setContentSize(46, 40);
          }).catch(function () {});
        actor.schedule(function () {
          if (!cc.isValid(actor.node) || !actor.__suixiangHud) return;
          var max = Math.max(1, Number(actor.hpLmt) || 1);
          var ratio = Math.max(0, Math.min(1, (Number(actor.hp) || 0) / max));
          actor.__suixiangHud.fill.scaleX = ratio;
          actor.__suixiangHud.hp.string =
            Math.max(0, Math.ceil(Number(actor.hp) || 0)) + " / " + Math.ceil(max);
        }, 0.1);
      } catch (e) {
        console.error("[suixiang] hud failed", e);
      }
    }

    function suixiangPlayBossAnim(actor, name, loop) {
      var sk = actor && actor.__suixiangSpine;
      if (!sk) return 0;
      suixiangSetAnim(sk, name, !!loop);
      var dur = 1;
      try {
        var data = sk.skeletonData.getRuntimeData();
        var anim = data.findAnimation(name);
        if (anim && anim.duration > 0) dur = anim.duration;
      } catch (e) {}
      return dur;
    }

    function suixiangAnimDuration(actor, name, fallback) {
      var dur = fallback || 1;
      try {
        var data = actor.__suixiangSpine.skeletonData.getRuntimeData();
        var anim = data.findAnimation(name);
        if (anim && anim.duration > 0) dur = anim.duration;
      } catch (e) {}
      return dur;
    }

    function suixiangResolveTargets(actor, ids) {
      var out = [];
      var dict = actor.btPanel && actor.btPanel.actorDic;
      if (!dict) return out;
      if (Array.isArray(ids) && ids.length) {
        for (var i = 0; i < ids.length; i++) {
          var t = dict[ids[i]];
          if (t && t !== actor) out.push(t);
        }
      }
      if (!out.length) {
        for (var id in dict) {
          var a = dict[id];
          if (a && a !== actor && a.team !== actor.team && !a.dead()) out.push(a);
        }
      }
      return out.slice(0, 6);
    }

    function suixiangRangedInfo(skillID) {
      // 只用带真实透明通道的贴图；MainTex 里的 flow/smoke 是不透明色层，
      // 直接贴会把整块方形背景显示出来。
      if (skillID === 990102) {
        return { kind: "thunder", file: "enemy_sfsui_12___MainTex__ray_72.png", size: 100, sfx: "thunder.wav" };
      }
      if (skillID === 990103) {
        return { kind: "tail", file: "enemy_sfsui_block_02___MainTex__dilie_07.png", size: 150, sfx: "tail.wav" };
      }
      if (skillID === 990104) {
        return { kind: "laser", file: "enemy_sfsui_12___MainTex__ray_72.png", size: 130, tint: cc.color(255, 120, 80, 255), sfx: "breath.wav" };
      }
      if (skillID === 990105) {
        return { kind: "explosion", file: "enemy_sfsui_12___MainTex__ray_72.png", size: 200, tint: cc.color(255, 180, 90, 255), sfx: "deepbreath.wav" };
      }
      return { kind: "normal", file: "enemy_sfsui_12___MainTex__ray_72.png", size: 92, sfx: "fire.wav" };
    }

    function suixiangBurst(root, point, info) {
      suixiangLoadTexture("/suixiang/fx/" + info.file).then(function (tex) {
        if (!tex || !cc.isValid(root)) return;
        var node = new cc.Node("suixiang_hit");
        node.parent = root;
        node.zIndex = 95;
        var sprite = node.addComponent(cc.Sprite);
        sprite.spriteFrame = new cc.SpriteFrame(tex);
        sprite.sizeMode = cc.Sprite.SizeMode.CUSTOM;
        sprite.trim = false;
        var size = (info.size || 90) * 1.6;
        node.setContentSize(size, size);
        if (info.tint) node.color = info.tint;
        node.setPosition(point);
        node.opacity = 230;
        cc.tween(node)
          .to(0.6, { opacity: 0, scale: 1.8 })
          .call(function () { if (cc.isValid(node)) node.destroy(); })
          .start();
      }).catch(function () {});
    }

    function suixiangRangedShot(actor, target, skillID) {
      var root = actor.btPanel && actor.btPanel.node;
      if (!root || !target || !cc.isValid(target.node)) return;
      var info = suixiangRangedInfo(skillID);
      suixiangLoadTexture("/suixiang/fx/" + info.file).then(function (tex) {
        if (!tex || !cc.isValid(root)) return;
        var fromWorld = actor.node.convertToWorldSpaceAR(cc.v3(-190, 60));
        var toWorld = target.node.convertToWorldSpaceAR(cc.v3(0, 50));
        var from = root.convertToNodeSpaceAR(fromWorld);
        var to = root.convertToNodeSpaceAR(toWorld);
        var angle = Math.atan2(to.y - from.y, to.x - from.x) * 180 / Math.PI;
        var node = new cc.Node("suixiang_projectile");
        node.parent = root;
        node.zIndex = 90;
        var sprite = node.addComponent(cc.Sprite);
        sprite.spriteFrame = new cc.SpriteFrame(tex);
        sprite.sizeMode = cc.Sprite.SizeMode.CUSTOM;
        sprite.trim = false;
        if (info.beam) {
          var len = Math.sqrt((to.x - from.x) * (to.x - from.x) + (to.y - from.y) * (to.y - from.y));
          node.setContentSize(Math.max(40, len), info.size);
          node.angle = angle;
          node.setPosition((from.x + to.x) / 2, (from.y + to.y) / 2);
          node.opacity = 235;
          cc.tween(node)
            .to(0.9, { opacity: 0 })
            .call(function () {
              suixiangBurst(root, to, info);
              if (cc.isValid(node)) node.destroy();
            })
            .start();
        } else {
          node.setContentSize(info.size, info.size);
          node.setPosition(from);
          node.angle = angle;
          node.opacity = 235;
          cc.tween(node)
            .to(0.75, { position: to })
            .call(function () {
              suixiangBurst(root, to, info);
              if (cc.isValid(node)) node.destroy();
            })
            .start();
        }
        if (info.sfx) suixiangSfx(info.sfx);
      }).catch(function () {});
    }

    function suixiangRootOf(actor) {
      return actor && actor.btPanel && actor.btPanel.node;
    }

    function suixiangBonePoint(actor, name, fallback) {
      var root = suixiangRootOf(actor);
      var sk = actor && actor.__suixiangSpine;
      if (!root || !sk) return cc.v2(0, 0);
      try {
        var bone = sk.findBone(name);
        if (bone) {
          var world = sk.node.convertToWorldSpaceAR(cc.v3(bone.worldX, bone.worldY));
          return root.convertToNodeSpaceAR(world);
        }
      } catch (e) {}
      var w = actor.node.convertToWorldSpaceAR(fallback || cc.v3(-190, 80));
      return root.convertToNodeSpaceAR(w);
    }

    function suixiangTargetPoint(actor, target, y) {
      var root = suixiangRootOf(actor);
      if (!root || !target || !target.node) return cc.v2(0, 0);
      var world = target.node.convertToWorldSpaceAR(cc.v3(0, y == null ? 40 : y));
      return root.convertToNodeSpaceAR(world);
    }

    function suixiangTargetCenter(actor, target) {
      var root = suixiangRootOf(actor);
      if (!root || !target || !target.node) return cc.v2(0, 0);
      try {
        var box = target.node.getBoundingBoxToWorld();
        if (box && box.width > 0 && box.height > 0) {
          return root.convertToNodeSpaceAR(cc.v2(box.x + box.width / 2, box.y + box.height / 2));
        }
      } catch (e) {}
      return suixiangTargetPoint(actor, target, 40);
    }

    // ------------------------------------------------------------------
    // 岁相特效：全部使用「岁相」资源包里的原始特效贴图。
    // 这里不再用 cc.Graphics 手画闪电/尖刺/激光/光球/爆炸，
    // 只把素材按原特效的节点含义组合成 Sprite 并做位移、缩放、旋转、淡出。
    // ------------------------------------------------------------------
    var SUIXIANG_FX2 = {
      line: "line__472_pasngr_01___MainTex__shangdian_01.png",
      lightning: "canliushandian__shangdian_05_add_ZT___MainTex__shangdian_05.png",
      spark: "dian__star_56_add_ZT___MainTex__star_56.png",
      sparkle: "xingdian__star_56_add_ZT___MainTex__star_56.png",
      star: "stou__star_58_ab_ZT___MainTex__star_58.png",
      glow: "guangyun__star_03_add___MainTex__star_03.png",
      flash: "baoshan__star_02_add___MainTex__star_02.png",
      flash2: "baoan__star_02_ab_ZT___MainTex__star_02.png",
      ray: "ray__ray_32_ab_ZT___MainTex__ray_32.png",
      smoke: "yanchen__472_pasngr_17___MainTex__smoke_41.png",
      smoke2: "lalala__2018_csdoll_05___MainTex__flow_83.png",
      crack: "dilie__dilie_05_ab___MainTex__dilie_05.png",
      crack2: "dimian__472_pasngr_04___MainTex__dilie_36.png",
      spikes: "baoci__trail_72_ab___MainTex__trail_72.png",
      stone: "shitou__stone_06_ab___MainTex__stone_06.png",
      dust: "smoke__smoke_03_ab_02___MainTex__smoke_03.png",
      beamFire: "Line_wenli_an__enemy_sfsui_26_03_l___MainTex__flow_58.png",
      beamCore: "Line_an__enemy_sfsui_26___MainTex__mask_57.png",
      beamThin: "Line_add__enemy_sfsui_26_add_l___MainTex__mask_04.png",
      beamSmoke: "Line_wenli__enemy_sfsui_26_02_l___MainTex__trail_114.png",
      fire1: "ju1__enemy_sfsui_09___MainTex__flow_71.png",
      fire1Mask: "ju1__enemy_sfsui_09___DissolveTex__flow_71.png",
      fire3: "ju3__enemy_sfsui_18___MainTex__flow_156.png",
      fire3Mask: "ju3__enemy_sfsui_18___DissolveTex__flow_80.png",
      ball: "ball__sfsui_ball_idle_01_start_02___MainTex__sfsui_ball_01.png",
      tailGlow: "glow__enemy_sfsui_02_02___MainTex__enemy_sfsui_04.png",
      impact: "zhongxing__star_05_add_ZT___MainTex__star_05.png",
      impact2: "trail__trail_75_add_ZT___MainTex__trail_75.png",
      dust2: "yanwu__smoke_26_ab___MainTex__smoke_26.png",
      // 原视频 38-40 秒落雷：红/金闪电 + 金色地面。
      redBolt: "sdb__enemy_sfsui_01___MainTex__shangdian_15_02.png",
      redBolt2: "shandian_da__472_pasngr_03___MainTex__shangdian_15.png",
      redGlow: "andi__enemy_sfsui_02___MainTex__red_xxx_03.png",
      goldArc: "sandian__shangdian_05_add_ZT___MainTex__shangdian_05.png",
      // 原视频 45-49 秒尖刺：金色法阵/光柱/星爆。
      goldStar: "baodian__star_05_add_ZT___MainTex__star_05.png",
      goldSpike: "baoci__trail_72_ab___MainTex__trail_72.png",
      goldTrail: "suduxian__trail_08_add_ZT___MainTex__trail_08.png",
      goldPortal: "glow__enemy_sfsui_02_02___MainTex__enemy_sfsui_04.png",
      goldWeaponMask: "wenli__enemy_sfsui_02_01___DissolveTex__flow_69.png",
      goldWeapon: "wenli__enemy_sfsui_02_01___MainTex__enemy_sfsui_03.png",
      // 原视频 1:26-1:28 龙息：金色火焰网格。
      goldFlame: "add__enemy_sfsui_30_01___MainTex__flow_43.png",
      goldFlame2: "an_wenli__enemy_sfsui_30_02___MainTex__flow_50.png",
      goldLine: "Line_wenli_an__enemy_sfsui_26_03_l___MainTex__flow_58.png",
      // 原视频 1:51-1:55 终末：黑洞 + 金边 + 金色烟尘。
      goldRing: "baoshan__star_02_add___MainTex__star_02.png",
      darkSmoke: "lalala__2018_csdoll_05___MainTex__flow_83.png"
    };

    function suixiangFx2Url(file) {
      return "/suixiang/fx2/" + encodeURIComponent(file);
    }

    function preloadSuixiangFx2() {
      // 提前把岁相特效贴图拉进缓存，第一次出手就不会因为加载而延迟。
      for (var k in SUIXIANG_FX2) {
        var file = SUIXIANG_FX2[k];
        if (/_Mask$/.test(k)) continue;
        if (k === "fire1" || k === "fire3") {
          suixiangMaskedTexture(file, SUIXIANG_FX2[k + "Mask"]).catch(function () {});
        } else {
          suixiangLoadTexture(suixiangFx2Url(file)).catch(function () {});
        }
      }
    }

    function suixiangMaskedTexture(mainFile, maskFile) {
      var key = "masked:" + mainFile + "|" + maskFile;
      if (SUIXIANG_TEXTURES[key]) return Promise.resolve(SUIXIANG_TEXTURES[key]);
      return Promise.all([
        suixiangLoadImage(suixiangFx2Url(mainFile)),
        suixiangLoadImage(suixiangFx2Url(maskFile))
      ]).then(function (imgs) {
        var mainImg = imgs[0], maskImg = imgs[1];
        var w = mainImg.width, h = mainImg.height;
        var canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        var ctx = canvas.getContext("2d");
        ctx.drawImage(mainImg, 0, 0);
        var data = ctx.getImageData(0, 0, w, h);
        var mc = document.createElement("canvas");
        mc.width = w;
        mc.height = h;
        var mctx = mc.getContext("2d");
        mctx.drawImage(maskImg, 0, 0, w, h);
        var mask = mctx.getImageData(0, 0, w, h).data;
        for (var i = 0; i < data.data.length; i += 4) {
          // 岁相特效的溶解遮罩用 RGB 亮度/红通道当 alpha。
          var a = mask[i];
          data.data[i + 3] = Math.round(data.data[i + 3] * a / 255);
        }
        ctx.putImageData(data, 0, 0);
        var tex = new cc.Texture2D();
        tex.initWithElement(canvas);
        tex.handleLoadedTexture();
        SUIXIANG_TEXTURES[key] = tex;
        return tex;
      }).catch(function () {
        return suixiangLoadTexture(suixiangFx2Url(mainFile));
      });
    }

    function suixiangGetFxLayer(root) {
      // Cocos 2.x 里把旋转/大图 Sprite 放到中间层会被 Boss Spine 盖住；
      // 直接挂到战斗根节点，再用 zIndex=500+ 才能显示在 Boss 上面。
      return root || null;
    }

    function suixiangZ(root, z) {
      // 岁相 Spine 在根节点上的实际渲染顺序大约在 999；特效最低也要到 999。
      // 内部特效层 z 是 90~100，所以基准用 909，血条放到 1100。
      return (root && root._name === "mpbattle") ? (909 + (Number(z) || 0)) : (Number(z) || 0);
    }

    var SUIXIANG_SOLID_TEX = {};
    function suixiangMaskedSolidTexture(maskFile, color) {
      var key = "solid:" + maskFile + "|" + [color.r, color.g, color.b, color.a].join(",");
      if (SUIXIANG_SOLID_TEX[key]) return Promise.resolve(SUIXIANG_SOLID_TEX[key]);
      return suixiangLoadImage(suixiangFx2Url(maskFile)).then(function (img) {
        var canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        var ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);
        var data = ctx.getImageData(0, 0, canvas.width, canvas.height);
        for (var i = 0; i < data.data.length; i += 4) {
          var a = data.data[i + 3];
          if (!a) a = Math.max(data.data[i], data.data[i + 1], data.data[i + 2]);
          data.data[i] = color.r;
          data.data[i + 1] = color.g;
          data.data[i + 2] = color.b;
          data.data[i + 3] = Math.round(a * (color.a / 255));
        }
        ctx.putImageData(data, 0, 0);
        var tex = new cc.Texture2D();
        tex.initWithElement(canvas);
        tex.handleLoadedTexture();
        SUIXIANG_SOLID_TEX[key] = tex;
        return tex;
      });
    }

    function suixiangFxSprite(root, file, x, y, opts) {
      opts = opts || {};
      var loader = opts.solidColor
        ? suixiangMaskedSolidTexture(opts.maskFile || SUIXIANG_FX2.glow, opts.solidColor)
        : (opts.mask
          ? suixiangMaskedTexture(file, opts.mask)
          : suixiangLoadTexture(suixiangFx2Url(file)));
      return loader.then(function (tex) {
        if (!tex || !cc.isValid(root)) return null;
        var node = new cc.Node(opts.name || "suixiang_asset");
        node.parent = suixiangGetFxLayer(root) || root;
        node.zIndex = suixiangZ(root, opts.zIndex == null ? 95 : opts.zIndex);
        var sprite = node.addComponent(cc.Sprite);
        var rect = opts.rect;
        if (rect) {
          sprite.spriteFrame = new cc.SpriteFrame(tex, rect, false, cc.v2(0, 0), cc.size(rect.width, rect.height));
        } else {
          sprite.spriteFrame = new cc.SpriteFrame(tex);
        }
        sprite.sizeMode = cc.Sprite.SizeMode.CUSTOM;
        sprite.trim = false;
        var baseW = rect ? rect.width : tex.width;
        var baseH = rect ? rect.height : tex.height;
        var w = opts.w != null ? opts.w : baseW * (opts.scale || 1);
        var h = opts.h != null ? opts.h : baseH * (opts.scale || 1);
        node.setContentSize(w, h);
        node.setPosition(x, y);
        if (opts.angle != null) node.angle = opts.angle;
        if (opts.color) node.color = opts.color;
        node.opacity = opts.opacity == null ? 255 : opts.opacity;
        if (opts.scale0 != null) node.setScale(opts.scale0);
        return node;
      }).catch(function () { return null; });
    }

    function suixiangFade(node, duration, delay) {
      if (!node || !cc.isValid(node)) return;
      cc.tween(node)
        .delay(delay || 0)
        .to(duration || 0.6, { opacity: 0 })
        .call(function () { if (cc.isValid(node)) node.destroy(); })
        .start();
    }

    function suixiangGrowFade(node, duration, scale) {
      if (!node || !cc.isValid(node)) return;
      cc.tween(node)
        .to(duration || 0.6, { scale: scale || 1.8, opacity: 0 })
        .call(function () { if (cc.isValid(node)) node.destroy(); })
        .start();
    }

    var SUIXIANG_BEAM_TEX = {};
    var SUIXIANG_KEYED_IMG = {};
    function suixiangKeyBlackImage(file) {
      if (SUIXIANG_KEYED_IMG[file]) return Promise.resolve(SUIXIANG_KEYED_IMG[file]);
      return suixiangLoadImage(suixiangFx2Url(file)).then(function (img) {
        var canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        var ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);
        var data = ctx.getImageData(0, 0, canvas.width, canvas.height);
        for (var i = 0; i < data.data.length; i += 4) {
          // 原版特效材质是加色/黑底，这里把黑底转成透明，保留红雷和辉光。
          var m = Math.max(data.data[i], data.data[i + 1], data.data[i + 2]);
          var a = m <= 12 ? 0 : Math.min(255, Math.round(m * 1.25));
          data.data[i + 3] = Math.min(data.data[i + 3] || a, a);
        }
        ctx.putImageData(data, 0, 0);
        SUIXIANG_KEYED_IMG[file] = canvas;
        return canvas;
      });
    }

    function suixiangBeamTexture(file, angle, length, thickness, keyBlack) {
      var rounded = Math.round(angle / 5) * 5;
      var key = file + "|" + rounded + "|" + Math.round(length) + "|" + Math.round(thickness) + (keyBlack ? "|k" : "");
      if (SUIXIANG_BEAM_TEX[key]) return Promise.resolve(SUIXIANG_BEAM_TEX[key]);
      var load = keyBlack ? suixiangKeyBlackImage(file) : suixiangLoadImage(suixiangFx2Url(file));
      return load.then(function (img) {
        var rad = rounded * Math.PI / 180;
        // 贴图超过 640 会被引擎裁掉/不渲染；把光束长度限制在 600，目标端由命中特效补齐。
        var useLen = Math.min(length, 600);
        var diag = Math.sqrt(useLen * useLen + thickness * thickness);
        var side = Math.min(640, Math.ceil(diag * 1.15));
        var canvas = document.createElement("canvas");
        canvas.width = side;
        canvas.height = side;
        var ctx = canvas.getContext("2d");
        ctx.translate(side / 2, side / 2);
        ctx.rotate(rad);
        ctx.drawImage(img, -useLen / 2, -thickness / 2, useLen, thickness);
        var tex = new cc.Texture2D();
        tex.initWithElement(canvas);
        tex.handleLoadedTexture();
        SUIXIANG_BEAM_TEX[key] = tex;
        return tex;
      });
    }

    function suixiangBeamSprite(root, file, from, to, thickness, opts) {
      opts = opts || {};
      var dx = to.x - from.x;
      var dy = to.y - from.y;
      var len = Math.max(20, Math.sqrt(dx * dx + dy * dy));
      var ux = dx / len, uy = dy / len;
      var startPad = Number(opts.extendStart) || 0;
      var endPad = Number(opts.extendEnd) || 0;
      if (startPad || endPad) {
        from = { x: from.x - ux * startPad, y: from.y - uy * startPad };
        to = { x: to.x + ux * endPad, y: to.y + uy * endPad };
        dx = to.x - from.x;
        dy = to.y - from.y;
        len = Math.max(20, Math.sqrt(dx * dx + dy * dy));
        ux = dx / len;
        uy = dy / len;
      }
      var angle = Math.atan2(dy, dx) * 180 / Math.PI;
      var mid = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 };
      // 直接把素材旋转烘焙进纹理，节点保持 angle=0；
      // 这样所有光束都是普通平面 Sprite，不会触发引擎的旋转 Sprite 排序问题。
      return suixiangBeamTexture(file, angle, len, thickness || 30, !!opts.keyBlack).then(function (tex) {
        if (!tex || !cc.isValid(root)) return null;
        var node = new cc.Node("suixiang_beam");
        node.parent = suixiangGetFxLayer(root) || root;
        node.zIndex = suixiangZ(root, opts.zIndex == null ? 95 : opts.zIndex);
        var sprite = node.addComponent(cc.Sprite);
        sprite.spriteFrame = new cc.SpriteFrame(tex);
        sprite.sizeMode = cc.Sprite.SizeMode.CUSTOM;
        sprite.trim = false;
        node.setContentSize(tex.width, tex.height);
        node.setPosition(mid.x, mid.y);
        node.angle = 0;
        node.opacity = opts.opacity == null ? 255 : opts.opacity;
        if (opts.color) node.color = opts.color;
        return node;
      });
    }

    function suixiangFlash(actor, color, duration) {
      var root = suixiangRootOf(actor);
      if (!root) return;
      suixiangFxSprite(root, SUIXIANG_FX2.ray, 0, 0, {
        w: Math.max(cc.winSize.width, cc.winSize.height) * 1.35,
        h: Math.max(cc.winSize.width, cc.winSize.height) * 1.35,
        zIndex: 100,
        opacity: 120,
        color: color || cc.color(255, 255, 255, 255)
      }).then(function (node) {
        if (node) suixiangGrowFade(node, duration || 0.6, 1.25);
      });
      suixiangFxSprite(root, SUIXIANG_FX2.flash, 0, 0, {
        w: Math.max(cc.winSize.width, cc.winSize.height),
        h: Math.max(cc.winSize.width, cc.winSize.height),
        zIndex: 99,
        opacity: 85,
        color: color || cc.color(255, 255, 255, 255)
      }).then(function (node) {
        if (node) suixiangFade(node, duration || 0.6);
      });
    }

    function suixiangShake(actor) {
      var root = suixiangRootOf(actor);
      if (!root) return;
      try {
        var p = cc.v3(root.x, root.y, 0);
        cc.tween(root)
          .by(0.04, { position: cc.v3(6, 0, 0) })
          .by(0.08, { position: cc.v3(-12, 0, 0) })
          .by(0.04, { position: cc.v3(6, 0, 0) })
          .call(function () { if (cc.isValid(root)) root.setPosition(p); })
          .start();
      } catch (e) {}
    }

    function suixiangMouthSpark(actor, duration) {
      var root = suixiangRootOf(actor);
      if (!root) return;
      var point = suixiangBonePoint(actor, "C_Muzzle", cc.v3(-190, 80));
      suixiangFxSprite(root, SUIXIANG_FX2.redGlow, point.x, point.y, {
        w: 110, h: 90, zIndex: 96, opacity: 230, color: cc.color(255, 80, 60, 255)
      }).then(function (node) { if (node) suixiangGrowFade(node, duration || 0.55, 1.5); });
      for (var i = 0; i < 2; i++) {
        suixiangFxSprite(root, SUIXIANG_FX2.goldArc, point.x + (Math.random() * 24 - 12), point.y + (Math.random() * 16 - 8), {
          w: 80 + Math.random() * 30,
          h: 50 + Math.random() * 30,
          angle: Math.random() * 60 - 30,
          zIndex: 97,
          opacity: 220,
          color: cc.color(255, 200, 90, 255)
        }).then(function (node) { if (node) suixiangGrowFade(node, duration || 0.55, 1.5); });
      }
      suixiangFxSprite(root, SUIXIANG_FX2.goldStar, point.x, point.y, {
        w: 80, h: 80, zIndex: 97, opacity: 235, color: cc.color(255, 210, 110, 255)
      }).then(function (node) { if (node) suixiangGrowFade(node, duration || 0.55, 1.9); });
      suixiangSfx("thunder.wav");
    }

    function suixiangSkyBolt(actor, target) {
      var root = suixiangRootOf(actor);
      if (!root) return;
      var point = suixiangTargetPoint(actor, target, 30);
      var from = { x: point.x, y: point.y + 640 };
      var gold = cc.color(255, 190, 70, 255);
      // 原视频 38-40 秒：红/粉闪电从天上落下，地面是金色范围光。
      suixiangBeamSprite(root, SUIXIANG_FX2.redBolt, from, point, 190, {
        zIndex: 99, opacity: 255, keyBlack: true
      }).then(function (node) { if (node) suixiangFade(node, 0.55); });
      suixiangBeamSprite(root, SUIXIANG_FX2.redBolt2, from, point, 260, {
        zIndex: 98, opacity: 210, keyBlack: true
      }).then(function (node) { if (node) suixiangFade(node, 0.6); });
      // 目标脚下再落一道红雷，保证目标处一定能看到。
      suixiangBeamSprite(root, SUIXIANG_FX2.redBolt, { x: point.x, y: point.y + 360 }, point, 170, {
        zIndex: 100, opacity: 255, keyBlack: true
      }).then(function (node) { if (node) suixiangFade(node, 0.5); });
      suixiangFxSprite(root, SUIXIANG_FX2.goldFlame, point.x, point.y + 12, {
        w: 340, h: 200, zIndex: 96, opacity: 175, color: gold
      }).then(function (node) { if (node) suixiangGrowFade(node, 0.55, 1.25); });
      suixiangFxSprite(root, SUIXIANG_FX2.goldRing, point.x, point.y + 24, {
        w: 280, h: 180, zIndex: 97, opacity: 160, color: gold
      }).then(function (node) { if (node) suixiangFade(node, 0.6); });
      suixiangFxSprite(root, SUIXIANG_FX2.crack2, point.x, point.y + 8, {
        w: 200, h: 140, zIndex: 94, opacity: 210, color: cc.color(230, 180, 110, 255)
      }).then(function (node) { if (node) suixiangFade(node, 0.7); });
      suixiangFxSprite(root, SUIXIANG_FX2.flash, point.x, point.y + 32, {
        w: 160, h: 160, zIndex: 98, opacity: 235
      }).then(function (node) { if (node) suixiangGrowFade(node, 0.5, 1.7); });
      suixiangFxSprite(root, SUIXIANG_FX2.goldArc, point.x, point.y + 80, {
        w: 210, h: 300, zIndex: 99, opacity: 230, color: cc.color(255, 200, 90, 255)
      }).then(function (node) { if (node) suixiangGrowFade(node, 0.5, 1.5); });
      suixiangFxSprite(root, SUIXIANG_FX2.star, point.x, point.y + 20, {
        w: 120, h: 120, zIndex: 97, opacity: 220, color: gold
      }).then(function (node) { if (node) suixiangGrowFade(node, 0.55, 1.8); });
      suixiangFxSprite(root, SUIXIANG_FX2.smoke, point.x, point.y + 16, {
        w: 170, h: 130, zIndex: 93, opacity: 160
      }).then(function (node) { if (node) suixiangFade(node, 0.8); });
      // 口中红色蓄力光。
      var mouth = suixiangBonePoint(actor, "C_Muzzle", cc.v3(-190, 80));
      suixiangFxSprite(root, SUIXIANG_FX2.redGlow, mouth.x, mouth.y, {
        w: 110, h: 90, zIndex: 98, opacity: 220, color: cc.color(255, 80, 60, 255)
      }).then(function (node) { if (node) suixiangGrowFade(node, 0.45, 1.4); });
      suixiangFlash(actor, cc.color(255, 205, 120, 255), 0.55);
      suixiangShake(actor);
      suixiangSfx("thunder.wav");
    }

    function suixiangSpike(actor, target) {
      var root = suixiangRootOf(actor);
      if (!root) return;
      var point = suixiangTargetPoint(actor, target, 0);
      var mouth = suixiangBonePoint(actor, "C_Muzzle", cc.v3(-190, 80));
      var gold = cc.color(255, 195, 80, 255);

      // 45-46 秒：头趴地，嘴前出现金色法阵，生成一根朝上的尖刺。
      suixiangFxSprite(root, SUIXIANG_FX2.goldPortal, mouth.x, mouth.y, {
        w: 180, h: 150, zIndex: 99, opacity: 220, color: gold
      }).then(function (node) {
        if (!node) return;
        node.setScale(0.4);
        cc.tween(node).to(0.25, { scale: 1.1, opacity: 235 }).to(0.4, { opacity: 100 }).call(function () { if (cc.isValid(node)) node.destroy(); }).start();
      });
      suixiangFxSprite(root, SUIXIANG_FX2.goldStar, mouth.x, mouth.y, {
        w: 130, h: 130, zIndex: 100, opacity: 235, color: gold
      }).then(function (node) { if (node) suixiangGrowFade(node, 0.5, 1.5); });

      // 单根金色尖刺从嘴前朝上飞出屏幕。
      suixiangFxSprite(root, SUIXIANG_FX2.goldWeapon, mouth.x, mouth.y + 40, {
        w: 100, h: 300, zIndex: 102, opacity: 255, color: gold
      }).then(function (node) {
        if (!node) return;
        node.setScale(0.55);
        cc.tween(node)
          .to(0.12, { scale: 1 })
          .to(0.4, { position: cc.v3(mouth.x, mouth.y + 1500), opacity: 255 })
          .call(function () { if (cc.isValid(node)) node.destroy(); })
          .start();

        // 尖刺飞出屏幕后，从目标头顶上方朝下落下。
        actor.scheduleOnce(function () {
          if (!cc.isValid(actor.node)) return;
          suixiangFxSprite(root, SUIXIANG_FX2.goldWeapon, point.x, point.y + 1000, {
            w: 100, h: 300, zIndex: 102, opacity: 255, angle: 180, color: gold
          }).then(function (down) {
            if (!down) return;
            down.setScale(0.9);
            cc.tween(down)
              .to(0.26, { position: cc.v3(point.x, point.y + 150), scale: 1.0 })
              .call(function () {
                // 砸到目标：立即出地面碎裂/金色星爆。
                suixiangFxSprite(root, SUIXIANG_FX2.crack2, point.x, point.y + 8, {
                  w: 220, h: 150, zIndex: 101, opacity: 235, color: gold
                }).then(function (n) { if (n) suixiangFade(n, 0.7); });
                suixiangFxSprite(root, SUIXIANG_FX2.goldStar, point.x, point.y + 40, {
                  w: 260, h: 260, zIndex: 104, opacity: 250, color: gold
                }).then(function (n) { if (n) suixiangGrowFade(n, 0.5, 1.9); });
                suixiangFxSprite(root, SUIXIANG_FX2.goldRing, point.x, point.y + 30, {
                  w: 250, h: 190, zIndex: 103, opacity: 210, color: gold
                }).then(function (n) { if (n) suixiangFade(n, 0.55); });
                suixiangFxSprite(root, SUIXIANG_FX2.smoke, point.x, point.y + 24, {
                  w: 200, h: 150, zIndex: 100, opacity: 180
                }).then(function (n) { if (n) suixiangFade(n, 0.75); });
                suixiangFxSprite(root, SUIXIANG_FX2.flash2, point.x, point.y + 40, {
                  w: 180, h: 180, zIndex: 105, opacity: 180, color: gold
                }).then(function (n) { if (n) suixiangGrowFade(n, 0.45, 1.5); });
                if (cc.isValid(down)) down.destroy();
                suixiangShake(actor);
                suixiangSfx("tail.wav");
              })
              .start();
          });
        }, 0.52);
      });
    }


    function suixiangChargeTail(actor, duration) {
      var root = suixiangRootOf(actor);
      if (!root) return;
      var point = suixiangBonePoint(actor, "C_Tail_A", cc.v3(-80, -40));
      suixiangFxSprite(root, SUIXIANG_FX2.tailGlow, point.x, point.y, {
        w: 160, h: 160, zIndex: 93, opacity: 200,
        color: cc.color(255, 210, 130, 255)
      }).then(function (node) {
        if (!node) return;
        var reps = Math.max(1, Math.floor((duration || 1.2) / 0.5));
        cc.tween(node)
          .to(0.25, { scale: 1.35, opacity: 120 })
          .to(0.25, { scale: 0.9, opacity: 220 })
          .union()
          .repeat(reps)
          .call(function () { if (cc.isValid(node)) node.destroy(); })
          .start();
      });
      suixiangFxSprite(root, SUIXIANG_FX2.spark, point.x, point.y, {
        w: 95, h: 95, zIndex: 94, opacity: 230
      }).then(function (node) {
        if (!node) return;
        cc.tween(node).to(0.35, { angle: 180, scale: 1.4, opacity: 0 }).call(function () { if (cc.isValid(node)) node.destroy(); }).start();
      });
    }

    function suixiangTailFrame(actor) {
      if (SUIXIANG_TAIL_SF) return SUIXIANG_TAIL_SF;
      try {
        var sd = actor && actor.__suixiangSpine && actor.__suixiangSpine.skeletonData;
        if (!sd || !sd.textureNames || !sd.textures) return null;
        var idx = -1;
        for (var i = 0; i < sd.textureNames.length; i++) {
          // 原视频 53-55 秒下坠的是岁相的金色武器/尾段 C_B_Weapon，
          // 不是黑色 C_Tail。它在第 1 张图集页。
          if (/^enemy_1526_sfsui\.png$/i.test(String(sd.textureNames[i]))) { idx = i; break; }
        }
        if (idx < 0 || !sd.textures[idx]) return null;
        SUIXIANG_TAIL_SF = new cc.SpriteFrame(
          sd.textures[idx],
          new cc.Rect(349, 2, 97, 443),
          false,
          cc.v2(0, 0),
          cc.size(97, 443)
        );
        return SUIXIANG_TAIL_SF;
      } catch (e) {
        return null;
      }
    }

    function suixiangSkyTail(actor, target) {
      var root = suixiangRootOf(actor);
      if (!root) return;
      var point = suixiangTargetPoint(actor, target, 10);
      var tailFrame = suixiangTailFrame(actor);
      if (!tailFrame) return;
      var node = new cc.Node("suixiang_sky_tail");
      node.parent = suixiangGetFxLayer(root) || root;
      node.zIndex = suixiangZ(root, 96);
      var sprite = node.addComponent(cc.Sprite);
      sprite.spriteFrame = tailFrame;
      sprite.sizeMode = cc.Sprite.SizeMode.CUSTOM;
      sprite.trim = false;
      node.setContentSize(120, 650);
      node.setPosition(point.x, point.y + 900);
      var gold = cc.color(255, 195, 80, 255);
      // 尾巴抬起后直接落下，不再插入中间贴图/光柱。
      cc.tween(node)
        .to(0.13, { position: cc.v3(point.x, point.y + 325) })
        .call(function () {
          suixiangFxSprite(root, SUIXIANG_FX2.crack2, point.x, point.y + 8, {
            w: 220, h: 150, zIndex: 96, opacity: 235, color: cc.color(235, 190, 110, 255)
          }).then(function (n) { if (n) suixiangFade(n, 0.7); });
          suixiangFxSprite(root, SUIXIANG_FX2.goldStar, point.x, point.y + 40, {
            w: 280, h: 280, zIndex: 103, opacity: 250, color: gold
          }).then(function (n) { if (n) suixiangGrowFade(n, 0.55, 1.9); });
          suixiangFxSprite(root, SUIXIANG_FX2.goldRing, point.x, point.y + 30, {
            w: 260, h: 200, zIndex: 101, opacity: 210, color: gold
          }).then(function (n) { if (n) suixiangFade(n, 0.6); });
          suixiangFxSprite(root, SUIXIANG_FX2.smoke, point.x, point.y + 20, {
            w: 220, h: 150, zIndex: 94, opacity: 180
          }).then(function (n) { if (n) suixiangFade(n, 0.85); });
          suixiangFxSprite(root, SUIXIANG_FX2.flash2, point.x, point.y + 30, {
            w: 200, h: 200, zIndex: 102, opacity: 180, color: gold
          }).then(function (n) { if (n) suixiangGrowFade(n, 0.55, 1.7); });
          suixiangFlash(actor, cc.color(255, 200, 120, 255), 0.55);
          suixiangShake(actor);
          suixiangSfx("tail.wav");
        })
        .delay(0.25)
        .to(0.35, { opacity: 0 })
        .call(function () { if (cc.isValid(node)) node.destroy(); })
        .start();
    }

    function suixiangLaser(actor, targets, duration) {
      var root = suixiangRootOf(actor);
      if (!root) return;
      var gold = cc.color(255, 185, 60, 255);
      var minX = 9999, maxX = -9999, minY = 9999, cx = 0, cy = 0;
      for (var i = 0; i < targets.length; i++) {
        var p = suixiangTargetCenter(actor, targets[i]);
        minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x);
        minY = Math.min(minY, p.y);
        cx += p.x; cy += p.y;
      }
      if (!targets.length) { minX = maxX = cx = -200; minY = -360; cy = -200; }
      cx = targets.length ? cx / targets.length : minX;
      cy = targets.length ? cy / targets.length : minY;
      var win = cc.winSize;
      var span = Math.max(260, maxX - minX + 220);
      var baseBottom = Math.min(minY - 40, cy - 160);
      var baseTop = win.height / 2 + 180;

      // 顶部蓄力：不是突然出现，先亮一下再落。
      suixiangFxSprite(root, SUIXIANG_FX2.goldStar, cx, baseTop - 80, {
        w: 220, h: 220, zIndex: 105, opacity: 235, color: gold
      }).then(function (n) { if (n) suixiangGrowFade(n, 0.45, 1.8); });
      suixiangFlash(actor, cc.color(255, 215, 150, 255), 0.4);
      suixiangShake(actor);

      // 两排、每排 5 条：后排细/暗/高，前排粗/亮/低，形成近大远小。
      var rows = 2, cols = 5;
      var order = 0;
      for (var r = 0; r < rows; r++) {
        var near = r === 1;
        var depthScale = near ? 1.15 : 0.78;
        var rowBottom = baseBottom + (near ? -36 : 76);
        var rowTop = baseTop + (near ? -26 : 48);
        var rowSpan = span * (near ? 1.0 : 0.8);
        var rowX = cx + (near ? 18 : -14);
        var thick = near ? 1.0 : 0.62;
        for (var c = 0; c < cols; c++) {
          (function (idx, x, near2, scale, top, bottom, th) {
            var startDelay = 0.14 + idx * 0.085;
            // 每列起始/顶部亮光。
            suixiangFxSprite(root, SUIXIANG_FX2.flash, x, top, {
              w: 90 + 50 * scale, h: 90 + 50 * scale, zIndex: 104,
              opacity: near2 ? 225 : 160, color: gold
            }).then(function (n) { if (n) suixiangGrowFade(n, 0.3, 1.4); });

            // 连续光柱：近排更粗更亮，后排更细更暗。
            var beam = new cc.Node("suixiang_laser_beam");
            beam.parent = root;
            beam.zIndex = suixiangZ(root, 101);
            beam.setPosition(x, 0);
            var g = beam.addComponent(cc.Graphics);
            g.moveTo(0, top); g.lineTo(0, bottom);
            g.strokeColor = near2 ? cc.color(255, 150, 45, 165) : cc.color(255, 170, 80, 105);
            g.lineWidth = 28 * scale;
            g.stroke();
            g.strokeColor = near2 ? cc.color(255, 80, 35, 225) : cc.color(255, 120, 60, 150);
            g.lineWidth = 11 * scale;
            g.stroke();
            g.strokeColor = near2 ? cc.color(255, 248, 220, 255) : cc.color(255, 235, 190, 210);
            g.lineWidth = 4.5 * scale;
            g.stroke();
            beam.opacity = 0;
            cc.tween(beam)
              .delay(startDelay)
              .to(0.1, { opacity: 255 })
              .delay(0.45 + (near2 ? 0.1 : 0))
              .to(0.3, { opacity: 0 })
              .call(function () { if (cc.isValid(beam)) beam.destroy(); })
              .start();

            // 激光头下扫，带一点拖尾点亮。
            suixiangFxSprite(root, SUIXIANG_FX2.goldStar, x, top, {
              w: 80 * scale, h: 80 * scale, zIndex: 106,
              opacity: near2 ? 245 : 190, color: gold
            }).then(function (head) {
              if (!head) return;
              cc.tween(head)
                .delay(startDelay)
                .to(0.24, { position: cc.v3(x, bottom + 16) })
                .call(function () {
                  if (cc.isValid(head)) head.destroy();
                  suixiangFxSprite(root, SUIXIANG_FX2.goldRing, x, bottom + 16, {
                    w: 170 * scale, h: 135 * scale, zIndex: 105,
                    opacity: near2 ? 225 : 160, color: gold
                  }).then(function (n) { if (n) suixiangFade(n, 0.5); });
                  suixiangFxSprite(root, SUIXIANG_FX2.crack2, x, bottom + 10, {
                    w: 160 * scale, h: 110 * scale, zIndex: 103,
                    opacity: near2 ? 225 : 160, color: cc.color(235, 190, 110, 255)
                  }).then(function (n) { if (n) suixiangFade(n, 0.6); });
                  suixiangFxSprite(root, SUIXIANG_FX2.flash2, x, bottom + 26, {
                    w: 130 * scale, h: 130 * scale, zIndex: 107,
                    opacity: near2 ? 220 : 150, color: gold
                  }).then(function (n) { if (n) suixiangGrowFade(n, 0.45, 1.5); });
                  suixiangFxSprite(root, SUIXIANG_FX2.smoke, x, bottom + 22, {
                    w: 150 * scale, h: 110 * scale, zIndex: 102,
                    opacity: near2 ? 180 : 120
                  }).then(function (n) { if (n) suixiangFade(n, 0.75); });
                  suixiangShake(actor);
                })
                .start();
            });
          })(order++, rowX - rowSpan / 2 + (cols > 1 ? c * rowSpan / (cols - 1) : 0), near, depthScale, rowTop, rowBottom, thick);
        }
      }

      // 目标身上的金色命中点（错开一点，跟激光有先后）。
      for (var t = 0; t < targets.length; t++) {
        (function (idx) {
          var tp = suixiangTargetCenter(actor, targets[idx]);
          actor.scheduleOnce(function () {
            if (!cc.isValid(actor.node)) return;
            suixiangFxSprite(root, SUIXIANG_FX2.goldStar, tp.x, tp.y, {
              w: 120, h: 120, zIndex: 106, opacity: 230, color: gold
            }).then(function (n) { if (n) suixiangGrowFade(n, 0.4, 1.6); });
          }, 0.28 + idx * 0.1);
        })(t);
      }
      suixiangSfx("breath.wav");
    }


    function suixiangEyeGlow(actor) {
      var root = suixiangRootOf(actor);
      if (!root) return;
      var eye = suixiangBonePoint(actor, "C_Eye", cc.v3(-210, 50));
      suixiangFxSprite(root, SUIXIANG_FX2.glow, eye.x, eye.y, {
        w: 96, h: 96, zIndex: 96, opacity: 235,
        color: cc.color(255, 240, 160, 255)
      }).then(function (node) { if (node) suixiangGrowFade(node, 0.35, 2.0); });
      suixiangFxSprite(root, SUIXIANG_FX2.sparkle, eye.x, eye.y, {
        w: 80, h: 80, zIndex: 96, opacity: 235
      }).then(function (node) {
        if (!node) return;
        cc.tween(node).to(0.3, { angle: 90, scale: 1.6, opacity: 0 }).call(function () { if (cc.isValid(node)) node.destroy(); }).start();
      });
    }

    function suixiangChargeOrb(actor, duration) {
      var root = suixiangRootOf(actor);
      if (!root) return;
      var mouth = suixiangBonePoint(actor, "C_Muzzle", cc.v3(-190, 80));
      var group = new cc.Node("suixiang_orb");
      group.parent = suixiangGetFxLayer(root) || root;
      group.zIndex = suixiangZ(root, 95);
      group.setPosition(mouth);
      group.setScale(0.35);
      actor.__suixiangOrb = group;
      var gold = cc.color(255, 210, 140, 255);
      // 普通光球：外层金色柔光 + 内层白色亮芯，逐渐变大、变亮。
      suixiangFxSprite(group, SUIXIANG_FX2.flash, 0, 0, {
        w: 150, h: 150, zIndex: 0, opacity: 140, color: gold
      });
      suixiangFxSprite(group, SUIXIANG_FX2.glow, 0, 0, {
        w: 100, h: 100, zIndex: 1, opacity: 160, color: cc.color(255, 250, 225, 255)
      }).then(function (node) {
        if (node) cc.tween(node).to(duration || 2.6, { opacity: 255 }).start();
      });
      cc.tween(group).to(duration || 2.6, { scale: 1.8 }).start();
    }

    function suixiangExplosion(actor, targets) {
      var root = suixiangRootOf(actor);
      if (!root) return;
      var mouth = suixiangBonePoint(actor, "C_Muzzle", cc.v3(-190, 80));
      if (actor.__suixiangOrb) {
        try { actor.__suixiangOrb.destroy(); } catch (e) {}
        actor.__suixiangOrb = null;
      }
      var gold = cc.color(255, 190, 70, 255);
      var dark = cc.color(8, 5, 3, 255);
      suixiangFlash(actor, cc.color(255, 235, 200, 255), 0.9);
      // 1:51-1:55：金边黑洞 + 金色烟尘/火焰 + 大范围爆炸。
      suixiangFxSprite(root, SUIXIANG_FX2.goldRing, mouth.x, mouth.y + 40, {
        w: 700, h: 620, zIndex: 106, opacity: 235, color: gold
      }).then(function (n) { if (n) suixiangGrowFade(n, 0.75, 1.9); });
      suixiangFxSprite(root, SUIXIANG_FX2.ray, mouth.x, mouth.y + 40, {
        w: 760, h: 760, zIndex: 107, opacity: 210, color: gold
      }).then(function (n) { if (n) suixiangGrowFade(n, 0.7, 2.0); });
      suixiangFxSprite(root, null, mouth.x, mouth.y + 40, {
        w: 560, h: 560, zIndex: 108, opacity: 245,
        solidColor: dark, maskFile: SUIXIANG_FX2.flash
      }).then(function (n) {
        if (!n) return;
        n.setScale(0.35);
        cc.tween(n)
          .to(0.22, { scale: 1.05, opacity: 255 })
          .delay(0.22)
          .to(0.55, { scale: 1.35, opacity: 0 })
          .call(function () { if (cc.isValid(n)) n.destroy(); })
          .start();
      });
      suixiangFxSprite(root, SUIXIANG_FX2.goldFlame, mouth.x, mouth.y + 40, {
        w: 600, h: 600, zIndex: 105, opacity: 230, color: gold
      }).then(function (n) { if (n) suixiangGrowFade(n, 0.9, 1.8); });
      suixiangFxSprite(root, SUIXIANG_FX2.goldFlame2, mouth.x, mouth.y + 40, {
        w: 560, h: 560, zIndex: 104, opacity: 210, color: gold
      }).then(function (n) { if (n) suixiangGrowFade(n, 0.85, 1.7); });
      suixiangFxSprite(root, SUIXIANG_FX2.smoke2, mouth.x, mouth.y + 30, {
        w: 520, h: 440, zIndex: 103, opacity: 190, color: cc.color(190, 150, 90, 255)
      }).then(function (n) { if (n) suixiangGrowFade(n, 0.9, 1.5); });
      for (var i = 0; i < targets.length; i++) {
        var to = suixiangTargetPoint(actor, targets[i], 40);
        suixiangFxSprite(root, SUIXIANG_FX2.goldRing, to.x, to.y, {
          w: 300, h: 240, zIndex: 106, opacity: 200, color: gold
        }).then(function (n) { if (n) suixiangGrowFade(n, 0.55, 1.7); });
        suixiangFxSprite(root, null, to.x, to.y, {
          w: 240, h: 220, zIndex: 107, opacity: 230,
          solidColor: dark, maskFile: SUIXIANG_FX2.flash
        }).then(function (n) {
          if (!n) return;
          n.setScale(0.3);
          cc.tween(n).to(0.2, { scale: 1, opacity: 255 }).delay(0.15).to(0.5, { opacity: 0 }).call(function () { if (cc.isValid(n)) n.destroy(); }).start();
        });
        suixiangFxSprite(root, SUIXIANG_FX2.goldStar, to.x, to.y, {
          w: 240, h: 240, zIndex: 109, opacity: 240, color: gold
        }).then(function (n) { if (n) suixiangGrowFade(n, 0.55, 1.8); });
        suixiangFxSprite(root, SUIXIANG_FX2.goldFlame, to.x, to.y, {
          w: 220, h: 190, zIndex: 104, opacity: 220, color: gold
        }).then(function (n) { if (n) suixiangGrowFade(n, 0.65, 1.6); });
        suixiangFxSprite(root, SUIXIANG_FX2.smoke, to.x, to.y, {
          w: 220, h: 160, zIndex: 102, opacity: 180
        }).then(function (n) { if (n) suixiangFade(n, 0.85); });
      }
      suixiangShake(actor);
      suixiangSfx("deepbreath.wav");
    }

    function suixiangBossAtk(actor, skillID, featID, targetIDs) {
      var sid = Number(skillID) || 990101;
      actor.__sequelSkillID = sid;
      try {
        var MS = requireFn("MPlayerState");
        if (MS && MS.MPlayerState) actor.state = MS.MPlayerState.ATK;
      } catch (e) {}
      // 客户端 atk() 的第三个参数不是目标 ID；从 AtkActionBase 的本次
      // targets 里取真实目标，单体/群攻才不会全部串成全体。
      var ids = targetIDs;
      if (actor.__suixiangAtkTargets && actor.__suixiangAtkTargets.length) {
        ids = actor.__suixiangAtkTargets;
      }
      var targets = suixiangResolveTargets(actor, ids);
      var total = 1.4;
      if (sid === 990101) {
        // 叩击：原视频的吼叫动作，随后红雷落下。
        var d1 = suixiangPlayBossAnim(actor, "Skill_1", false);
        total = Math.max(1.2, d1);
        actor.scheduleOnce(function () { suixiangMouthSpark(actor, 0.55); }, 0.35);
        actor.scheduleOnce(function () {
          for (var i = 0; i < targets.length; i++) suixiangSkyBolt(actor, targets[i]);
        }, 0.95);
      } else if (sid === 990102) {
        // 雷狱：原视频的趴下动作，金色尖刺从嘴前飞上天空再落到目标。
        var d2 = suixiangPlayBossAnim(actor, "Attack", false);
        total = Math.max(1.4, d2);
        actor.scheduleOnce(function () {
          for (var i = 0; i < targets.length; i++) suixiangSpike(actor, targets[i]);
        }, 0.8);
      } else if (sid === 990103) {
        // 绝招2：尾巴抬到天上后立刻接下落，删掉中间蓄力/特效。
        var s1 = suixiangPlayBossAnim(actor, "Skill_2_Start", false);
        var endDur = suixiangAnimDuration(actor, "Skill_2_End", 3.2);
        total = s1 + endDur;
        actor.scheduleOnce(function () {
          suixiangPlayBossAnim(actor, "Skill_2_End", false);
          for (var i = 0; i < targets.length; i++) suixiangSkyTail(actor, targets[i]);
        }, s1);
      } else if (sid === 990104) {
        // 绝招3：口中蓄力 → 激光扫射所有目标。
        var s2 = suixiangPlayBossAnim(actor, "Skill_3_Start", false);
        var laser = 2.2;
        var end2 = suixiangAnimDuration(actor, "Skill_3_End", 1.6);
        total = s2 + laser + end2;
        actor.scheduleOnce(function () {
          suixiangPlayBossAnim(actor, "Skill_3_Loop", true);
          suixiangLaser(actor, targets, laser);
        }, s2);
        actor.scheduleOnce(function () {
          suixiangPlayBossAnim(actor, "Skill_3_End", false);
        }, s2 + laser);
      } else if (sid === 990105) {
        // 绝招4：眼睛闪光 → 头趴地蓄光球 → 大范围爆炸。
        var d4 = suixiangPlayBossAnim(actor, "Skill_4", false);
        total = Math.max(2.0, d4);
        actor.scheduleOnce(function () { suixiangEyeGlow(actor); }, 1.0);
        actor.scheduleOnce(function () { suixiangChargeOrb(actor, 2.6); }, 3.8);
        actor.scheduleOnce(function () { suixiangExplosion(actor, targets); }, 6.4);
      }
      ++actor.animIndex;
      var index = actor.animIndex;
      return new Promise(function (resolve) {
        actor.scheduleOnce(function () {
          if (cc.isValid(actor.node) && index === actor.animIndex &&
              typeof actor.idle === "function") actor.idle();
          resolve();
        }, Math.max(0.6, total));
      });
    }

    function suixiangBossHit(actor, targetID, featID, hitType) {
      if (!actor || (typeof actor.dead === "function" && actor.dead())) return Promise.resolve();
      try {
        var MS = requireFn("MPlayerState");
        if (MS && MS.MPlayerState) actor.state = MS.MPlayerState.HIT;
      } catch (e) {}
      // 恢复我方攻击命中岁相时的打击音效（原版 hit 会播攻击者招式的 MHitM）。
      try {
        var CF = requireFn("CFMgr");
        var SM = requireFn("SoundMgr").SoundMgr;
        var feat = CF && typeof CF.getItem === "function" ? CF.getItem(featID, "feat") : null;
        if (feat && Array.isArray(feat.MHitM) && feat.MHitM.length && SM && typeof SM.playEffect === "function") {
          var snd = feat.MHitM[Math.floor(Math.random() * feat.MHitM.length)];
          if (snd) SM.playEffect(snd);
        }
      } catch (e) {}
      var sk = actor.__suixiangSpine;
      if (sk && cc.isValid(sk.node)) {
        sk.node.opacity = 150;
        actor.scheduleOnce(function () {
          if (cc.isValid(sk.node)) sk.node.opacity = 255;
        }, 0.12);
      }
      return new Promise(function (resolve) {
        actor.scheduleOnce(resolve, 0.25);
      });
    }

    function applySuixiangBoss(actor) {
      if (!actor || actor.__suixiangBoss || !cc.isValid(actor.node)) return;
      actor.__suixiangBoss = true;
      window.__SUIXIANG_BOSS_ACTOR__ = actor;
      loadSuixiangBossAssets().then(function (sd) {
        if (!sd || !cc.isValid(actor.node)) return;
        try {
          // 隐藏原生 NPC 的假骨骼、名字、血条和死亡贴图，保留节点做选中/伤害判定。
          if (actor.skeleton && actor.skeleton.node) actor.skeleton.node.opacity = 0;
          if (actor.skeletonB && actor.skeletonB.node) actor.skeletonB.node.opacity = 0;
          if (actor.statusContainer) actor.statusContainer.active = false;
          if (actor.nameLabel && actor.nameLabel.node) actor.nameLabel.node.active = false;
          if (actor.hpLmtBar && actor.hpLmtBar.node) actor.hpLmtBar.node.active = false;
          if (actor.hpBar && actor.hpBar.node) actor.hpBar.node.active = false;
          if (actor.mpBar && actor.mpBar.node) actor.mpBar.node.active = false;
          if (actor.sdBar && actor.sdBar.node) actor.sdBar.node.active = false;
          if (actor.deadSprite && actor.deadSprite.node) actor.deadSprite.node.active = false;
          if (actor.fashion) actor.fashion.active = false;
          if (actor.fashionB) actor.fashionB.active = false;

          var native = actor.skeleton && actor.skeleton.node;
          // 敌方原本朝右，岁相模型翻到朝左，正对下方的主角。
          var sign = (native && native.scaleX < 0) ? 1 : -1;
          // 需求：整体再放大，贴图向右上移动，但 hitTest 判定中心保持不动。
          var scale = 0.30;
          var node = new cc.Node("suixiang_boss_spine");
          node.parent = actor.node;
          node.setAnchorPoint(0.5, 0);
          node.setPosition(-150, -100);
          node.setScale(sign * scale, scale);
          node.setSiblingIndex(0);
          var sk = node.addComponent(sp.Skeleton);
          sk.skeletonData = sd;
          sk.premultipliedAlpha = false;
          actor.__suixiangSpine = sk;
          actor.__suixiangNode = node;
          actor.__suixiangScale = scale;

          // 岁相本体不移动，攻击全部从模型中心朝目标发射远程弹道/光束。
          actor.atk = function (skillID, featID, ids) {
            return suixiangBossAtk(this, skillID, featID, ids);
          };
          actor.atkB = actor.atk;
          actor.hit = function (targetID, featID, hitType) {
            // 必须把攻击者招式 ID 原样传进来，否则 MHitM 打击音效会丢失。
            return suixiangBossHit(this, targetID, featID, hitType);
          };
          // 判定点放到岁相模型中间，而不是原 NPC 锚点。
          actor.hitTest = function (worldPoint) {
            var local = this.node.convertToNodeSpaceAR(worldPoint);
            var cx = -220, cy = 60, w = 420, h = 460;
            return local.x >= cx - w / 2 && local.x <= cx + w / 2 &&
              local.y >= cy - h / 2 && local.y <= cy + h / 2;
          };

          // 原生 timing 继续在隐藏骨骼上跑；这里同步播放 Boss 的动画。
          var origPlayAnim = actor.playAnim;
          actor.playAnim = function (act, loop) {
            var result = origPlayAnim.apply(this, arguments);
            if (!this.__suixiangSpine) return result;
            var name = String(act || "");
            var skill = Number(this.__sequelSkillID) || 0;
            if (/hit/i.test(name)) {
              suixiangSetAnim(this.__suixiangSpine, "Default", false);
            } else if (/dazuo|xiqi|juqi|breathe|yao/i.test(name)) {
              suixiangSetAnim(this.__suixiangSpine, "Idle", true);
            }
            // 攻击动画统一交给 suixiangBossAtk 控制，避免这里按 skill 覆盖。
            return result;
          };

          var origSetIdle = actor.setIdleAnim;
          actor.setIdleAnim = function () {
            var r = origSetIdle.apply(this, arguments);
            suixiangSetAnim(this.__suixiangSpine, "Idle", true);
            return r;
          };

          var origSetDead = actor.setDead;
          actor.setDead = function (dead) {
            var r = origSetDead.apply(this, arguments);
            if (dead && this.__suixiangSpine) {
              if (this.deadSprite && this.deadSprite.node) this.deadSprite.node.active = false;
              suixiangSetAnim(this.__suixiangSpine, "Die_1", false);
              var self = this;
              this.scheduleOnce(function () {
                if (cc.isValid(self.node) && self.__suixiangSpine) {
                  suixiangSetAnim(self.__suixiangSpine, "Die_2", false);
                }
              }, 1.4);
              suixiangEffect(this, "death");
              suixiangStopBgm(3.5);
            }
            return r;
          };

          suixiangInstallHud(actor);
          suixiangInstallBackground(actor);
          suixiangStartBgm();
          preloadSuixiangFx2();
          suixiangSetAnim(sk, "Start", false);
          // 刚进场保留原版地图；大约 0.8s 后岁相吼叫，同时切到 ditu.png。
          actor.scheduleOnce(function () {
            if (cc.isValid(actor.node) && actor.__suixiangSpine) {
              suixiangSwitchMap(actor);
            }
          }, 0.8);
          actor.scheduleOnce(function () {
            if (cc.isValid(actor.node) && actor.__suixiangSpine &&
                (!actor.hp || actor.hp > 0)) {
              suixiangSetAnim(actor.__suixiangSpine, "Idle", true);
            }
          }, 1.8);
          console.log("[suixiang] boss attached", actor.id, "scale", scale);
        } catch (e) {
          console.error("[suixiang] apply failed", e);
        }
      });
    }

    var suixiangTargetsPatched = false;
    function patchSuixiangTargets() {
      if (suixiangTargetsPatched) return true;
      try {
        var mod = requireFn("AtkActionBase");
        var Base = mod && (mod.AtkActionBase || mod.default);
        if (!Base || !Base.prototype || typeof Base.prototype.playAtkAction !== "function") return false;
        if (!Base.prototype.__suixiangTargetPatched) {
          var orig = Base.prototype.playAtkAction;
          Base.prototype.playAtkAction = function () {
            try {
              var list = [];
              var targets = this.targets || [];
              for (var i = 0; i < targets.length; i++) {
                var t = targets[i];
                if (t && t[0] != null) list.push(t[0]);
              }
              if (this.performer) this.performer.__suixiangAtkTargets = list;
            } catch (e) {}
            return orig.apply(this, arguments);
          };
          Base.prototype.__suixiangTargetPatched = true;
        }
        suixiangTargetsPatched = true;
      } catch (e) {}
      return suixiangTargetsPatched;
    }

    var suixiangBossPatched = false;
    function patchSuixiangBoss() {
      // 战斗面板被关闭/销毁时停止特制 BGM，避免回到地图后还在响。
      if (window.__SUIXIANG_BATTLE_ACTIVE__) {
        var liveBoss = window.__SUIXIANG_BOSS_ACTOR__;
        if (!liveBoss || !liveBoss.node || !cc.isValid(liveBoss.node)) {
          suixiangStopBgm();
          window.__SUIXIANG_BOSS_ACTOR__ = null;
        }
      }
      if (suixiangBossPatched) return true;
      var baseMod = requireFn("NpcActorBase");
      var Base = baseMod && (baseMod.NpcActorBase || baseMod.default);
      if (!Base || !Base.prototype || typeof Base.prototype.start !== "function") return false;
      if (!Base.prototype.__suixiangStartPatched) {
        var origStart = Base.prototype.start;
        Base.prototype.start = function () {
          var r = origStart.apply(this, arguments);
          if (Number(this.npcID) === SUIXIANG_BOSS_ID) applySuixiangBoss(this);
          return r;
        };
        Base.prototype.__suixiangStartPatched = true;
      }
      try {
        var mpMod = requireFn("MpActor");
        var Mp = mpMod && (mpMod.MpActor || mpMod.default);
        if (Mp && Mp.prototype && !Mp.prototype.__suixiangFrontPatched) {
          var origFront = Mp.prototype.setFront;
          Mp.prototype.setFront = function (front) {
            var r = origFront.apply(this, arguments);
            if (this.__suixiangNode && cc.isValid(this.__suixiangNode)) {
              var s = this.__suixiangScale || 0.16;
              this.__suixiangNode.scaleX = (front ? -1 : 1) * s;
            }
            return r;
          };
          Mp.prototype.__suixiangFrontPatched = true;
        }
        var sm = requireFn("SoundMgr");
        var SM = sm && (sm.SoundMgr || sm.default);
        if (SM && typeof SM.playBgMusic === "function" && !SM.__suixiangBgmPatched) {
          var origMusic = SM.playBgMusic;
          SM.playBgMusic = function () {
            if (window.__SUIXIANG_BATTLE_ACTIVE__) return;
            return origMusic.apply(this, arguments);
          };
          SM.__suixiangBgmPatched = true;
        }
      } catch (e) {}
      suixiangBossPatched = true;
      return true;
    }

    function waitForSuixiangData(timeout) {
      return new Promise(function (resolve) {
        var started = Date.now();
        var timer = setInterval(function () {
          if (installSuixiangData()) {
            clearInterval(timer);
            resolve(true);
          } else if (Date.now() - started > (timeout || 15000)) {
            clearInterval(timer);
            resolve(false);
          }
        }, 150);
      });
    }

    function startSuixiangBattle() {
      // 在进入多人战斗前就停掉并封锁本游戏的战斗 BGM，避免和特制 BGM 叠音。
      suixiangSilenceGameMusic();
      return waitForSuixiangData(15000).then(function (ok) {
        if (!ok) return false;
        var UM = requireFn("UserModel");
        if (!UM || !UM.UserModel || !UM.UserModel.entity) return false;
        return loadSuixiangBossAssets().then(function (sd) {
          if (!sd) return false;
          // 必须通过 NormalMPBattleMgr 启动，它才会注册 MPPVE 回包监听；
          // 直接发 HTTP 请求只会拿到数据，不会弹出战斗面板。
          try {
            var mod = requireFn("NormalMPBattleMgr");
            var Mgr = mod && (mod.NormalMPBattleMgr || mod.default);
            if (Mgr) {
              try {
                if (window.__SUIXIANG_MGR__ && typeof window.__SUIXIANG_MGR__.dispose === "function") {
                  window.__SUIXIANG_MGR__.dispose();
                }
              } catch (e) {}
              var mgr = new Mgr();
              window.__SUIXIANG_MGR__ = mgr;
              // 胜利后当天不再出现，直到第二天 08:00~08:30。
              mgr.fightEndCb = function (result) {
                try {
                  var won = result && (result.win === true ||
                    Number(result.win) === 1 || Number(result.winID) === 2);
                  if (!won) return;
                  markLangyaSuixiangDefeated();
                  destroyLangyaSuixiangNpc();
                } catch (e) {}
              };
              mgr.startBattle(SUIXIANG_BOSS_ID);
              return true;
            }
          } catch (e) {
            console.error("[suixiang] start manager failed", e);
          }
          var N = requireFn("NetMgr");
          var H = requireFn("HttpConst");
          if (!N || !N.NetMgr || !N.NetMgr.http || !H || !H.HttpConst) return false;
          N.NetMgr.http.sendRequest(H.HttpConst.REQ_MPFIGHT, { npcID: SUIXIANG_BOSS_ID });
          return true;
        });
      });
    }
    window.__harnessSuixiangBattle = startSuixiangBattle;

    var equippedDefaultsPatched = false;
    function patchEquippedSkillDefaults() {
      var UM = requireFn("UserModel");
      var e = UM && UM.UserModel && UM.UserModel.entity;
      if (!e || !e.skills) return false;
      if (e.__zsEquippedDefaults) return true;
      var CF = requireFn("CFMgr");
      if (!CF) return false;
      function pick(type, prefer) {
        if (prefer && e.skills[prefer]) return prefer;
        var best = 0;
        for (var id in e.skills) {
          var row = CF.getItem(id, "skill");
          if (row && Number(row.Type) === Number(type)) {
            if (!best || Number(id) < Number(best)) best = Number(id);
          }
        }
        return best;
      }
      var changed = false;
      function setIfMissing(prop, type, prefer, equipType) {
        var cur = e[prop];
        if (cur && e.skills[cur]) return;
        var id = pick(type, prefer);
        if (!id) return;
        e[prop] = id;
        changed = true;
        if (e.setEquippedSkill) {
          try { e.setEquippedSkill(equipType, id); } catch (err) {}
        }
      }
      setIfMissing("qinggongSkillID", 2, 7, 2);
      setIfMissing("neigongSkillID", 3, 8, 3);
      setIfMissing("fistSkillEquipped", 4, 1, 4);
      var atkType = Number(e.skillTypeEquipped) || 4;
      if (!e.skills[e.attackSkillEquipped]) {
        var atk = pick(atkType, atkType === 4 ? 1 : 0) || pick(4, 1);
        if (atk) {
          e.attackSkillEquipped = atk;
          changed = true;
          if (e.setEquippedSkill) {
            try { e.setEquippedSkill(atkType, atk); } catch (err) {}
          }
        }
      }
      try { if (e.findSkillParents) e.findSkillParents(); } catch (err) {}
      if (changed) e.__zsUltUpdated = false;
      e.__zsEquippedDefaults = true;
      equippedDefaultsPatched = true;
      return true;
    }

    function ultimateIdOf(value) {
      if (value == null) return 0;
      if (typeof value === "number") return value;
      if (typeof value === "object" && value.id != null) return Number(value.id) || 0;
      return 0;
    }

    function ultimateIdsFromSkill(skill) {
      if (!skill) return [];
      var list = skill.ultimateSkills;
      if (!list) return [];
      var out = [];
      if (Array.isArray(list)) {
        for (var i = 0; i < list.length; i++) {
          var id = ultimateIdOf(list[i]);
          if (id) out.push(id);
        }
        return out;
      }
      // 4.x skill data stores the ids in a Map (or Map-like collection).
      if (typeof list.forEach === "function") {
        list.forEach(function (value) {
          var id = ultimateIdOf(value);
          if (id) out.push(id);
        });
        return out;
      }
      if (typeof list.values === "function") {
        var it = list.values();
        var step = it.next ? it.next() : { done: true };
        while (step && !step.done) {
          var vid = ultimateIdOf(step.value);
          if (vid) out.push(vid);
          step = it.next();
        }
      }
      return out;
    }

    function safeUpdateUltimateSkills() {
      this.ultimateSkills = [];
      this.fistUltimateSkills = [];
      var self = this;
      function addTo(target, ids) {
        for (var i = 0; i < ids.length; i++) {
          target.push(ids[i]);
          if (self.checkAdd2Cd) {
            try { self.checkAdd2Cd(ids[i]); } catch (e) {}
          }
        }
      }
      addTo(this.ultimateSkills, ultimateIdsFromSkill(this.getSkill(this.attackSkillEquipped)));
      addTo(this.fistUltimateSkills, ultimateIdsFromSkill(this.getSkill(this.fistSkillEquipped)));
      var q = ultimateIdsFromSkill(this.getSkill(this.qingongSkillID));
      addTo(this.ultimateSkills, q);
      addTo(this.fistUltimateSkills, q);
      var n = ultimateIdsFromSkill(this.getSkill(this.neigongSkillID));
      addTo(this.ultimateSkills, n);
      addTo(this.fistUltimateSkills, n);
    }

    function patchUltimateSkillsLive() {
      var UM = requireFn("UserModel");
      var e = UM && UM.UserModel && UM.UserModel.entity;
      if (!e) return false;
      var proto = Object.getPrototypeOf(e);
      if (proto && !proto.__zsUltSafe) {
        proto.updateUltimateSkills = safeUpdateUltimateSkills;
        proto.__zsUltSafe = true;
      }
      if (!e.__zsUltUpdated) {
        try { if (e.updateUltimateSkills) e.updateUltimateSkills(); } catch (err) {
          console.error("[harness] live ultimate patch failed", err);
        }
        e.__zsUltUpdated = true;
      }
      return true;
    }

    // 战前补全基础技能，避免剧情自定义 NPC/队友缺少技能导致崩溃。
    // 重要：只能“缺什么补什么”，绝不能在玩家已有有效轻功/内功/武器时
    // 把它们压回基本轻功 7 / 基本内功 8。旧版这里直接判断
    // `entity.skills[entity.qingongSkillID]`，而该实体在创建阶段
    // qingongSkillID 可能还读不到刚设进去的值，结果把玩家的真实轻功
    // 覆盖成 7，轻功被动全部丢失（表现为“轻功没有效果”）。
    function ensureStoryBattleSkills(entity, data) {
      if (!entity) return;
      try {
        if (!entity.skills) entity.skills = {};
        if (!entity.skillID2Level) entity.skillID2Level = {};
        var CF = null;
        try { CF = requireFn("CFMgr"); } catch (e0) {}
        var typeOf = function (id) {
          if (!CF || !id) return 0;
          var row = CF.getItem(id, "skill");
          return row ? Number(row.Type) || 0 : 0;
        };
        var need = function (id, lv) {
          id = Number(id) || 0;
          if (!id) return false;
          if (!entity.skills[id]) {
            try { entity.setSkill(id, lv || 100); } catch (e) {}
          }
          return !!entity.skills[id];
        };
        need(1, 100);
        need(7, 100);
        need(8, 100);
        var w = data && data.WeapToSkill;
        var equip = function (equipType, prop, fallback, wantType) {
          var want = 0;
          if (w) {
            var raw = w[String(equipType)];
            if (raw === undefined) raw = w[equipType];
            want = Number(raw) || 0;
          }
          // 敌方/队友 NPC 数据用 qinggong/neigong 数组，而不是 WeapToSkill。
          if (!want && data) {
            var arr = equipType === 2 ? data.qinggong
              : equipType === 3 ? data.neigong : null;
            if (Array.isArray(arr) && Number(arr[0]) > 0) want = Number(arr[0]);
          }
          if (want && wantType && typeOf(want) && typeOf(want) !== wantType) want = 0;
          // 没有外部数据时保留实体上已经设置好的技能，仅在无效时才回退。
          if (!want) {
            var cur = Number(entity[prop]) || 0;
            if (cur && (entity.skills[cur] || !wantType || typeOf(cur) === wantType)) want = cur;
          }
          if (!want) want = fallback;
          if (!want) return;
          if (!entity.skills[want]) {
            try { entity.setSkill(want, 100); } catch (e) {}
          }
          try {
            entity.setEquippedSkill(equipType, want);
          } catch (e) {
            try { entity[prop] = want; } catch (e2) {}
          }
          // setEquippedSkill 在多数版本会顺带挂上被动，这里再兜底一次，
          // 确保轻功/内功被动（血影步、五毒幻形、神行、仙风等）一定生效。
          var mainProp = equipType === 2 ? "_qingongSkillID"
            : equipType === 3 ? "_neigongSkillID" : "";
          if (mainProp && typeof entity.restMainSkill === "function") {
            try { entity.restMainSkill(mainProp, want); } catch (e3) {}
          }
        };
        equip(2, "qingongSkillID", 7, 2);
        equip(3, "neigongSkillID", 8, 3);
        // 武器技能只在缺失时补救，避免把玩家当前武器技能换错。
        var atk = Number(entity.attackSkillEquipped) || 0;
        if (!atk || !entity.skills[atk]) {
          var atkType = Number(entity.skillTypeEquipped) || 4;
          var wantAtk = 0;
          if (w) {
            wantAtk = Number(w[String(atkType)]) || 0;
            if (!wantAtk || !entity.skills[wantAtk]) wantAtk = Number(w["4"]) || 0;
          }
          if (!wantAtk && data && Array.isArray(data.jineng) && Number(data.jineng[0]) > 0) {
            wantAtk = Number(data.jineng[0]) || 0;
          }
          if (!wantAtk) wantAtk = 1;
          if (!entity.skills[wantAtk]) {
            try { entity.setSkill(wantAtk, 100); } catch (e) {}
          }
          try { entity.setEquippedSkill(atkType, wantAtk); }
          catch (e) { try { entity.attackSkillEquipped = wantAtk; } catch (e2) {} }
        }
        // 轻功/内功改回正确值后重建绝招列表，保证三花聚顶、烟幕、暗杀、
        // 鱼跃龙门、鬼影缠身等轻功绝招出现在战斗技能栏里。
        try {
          if (typeof entity.updateUltimateSkills === "function") entity.updateUltimateSkills();
        } catch (eUlt) {}
      } catch (e) {
        console.error("[sequel] battle skill guard failed", e);
      }
    }

    function patchSequelAllyBattle() {
      var mod = null;
      try { mod = requireFn("Local1v1Base"); } catch (e) {}
      var Base = mod && (mod.Local1v1Base || mod.default);
      if (!Base || !Base.prototype || Base.prototype.__sequelAllyPatched) return true;

      // Custom NPC rows do not come from madutils.generateNpcData, so the
      // battle entity can miss fistSkill / a weapon skill and crash while
      // building its ultimate-skill list.  Guard that path for story NPCs.
      try {
        var BE = requireFn("BattleEntity");
        var Proto = BE && (BE.BattleEntity || BE);
        if (Proto && Proto.prototype && !Proto.prototype.__sequelSafeUlt) {
          Proto.prototype.updateUltimateSkills = safeUpdateUltimateSkills;
          Proto.prototype.__sequelSafeUlt = true;
        }
      } catch (e) {
        console.error("[sequel] ultimate skill guard failed", e);
      }
      try {
        var MadGuard = requireFn("MadUtils");
        if (MadGuard && !MadGuard.__sequelSafeInit) {
          var originalInit = MadGuard.initRivalEntity;
          MadGuard.initRivalEntity = function (entity, data, npcID) {
            if (data && (!data.fistSkill || !data.fistSkill.length)) {
              var first = data.jineng && data.jineng[0] ? data.jineng[0] : 2;
              var lv = data.jineng && data.jineng[1] ? data.jineng[1] : 1;
              data.fistSkill = [first, lv];
            }
            if (data && !data.skillID2Level) {
              data.skillID2Level = { 1: 100, 7: 100, 8: 100 };
            }
            var result = originalInit.apply(this, arguments);
            ensureStoryBattleSkills(entity, data);
            return result;
          };
          var originalPlayer = MadGuard.createPlayerBattleEntity;
          if (typeof originalPlayer === "function") {
            MadGuard.createPlayerBattleEntity = function () {
              var entity = originalPlayer.apply(this, arguments);
              ensureStoryBattleSkills(entity, arguments[0]);
              return entity;
            };
          }
          MadGuard.__sequelSafeInit = true;
        }
      } catch (e) {
        console.error("[sequel] rival init guard failed", e);
      }

      var originalPrepare = Base.prototype.prepareForBattle;
      Base.prototype.prepareForBattle = function (t) {
        originalPrepare.apply(this, arguments);
        var ids = window.__SEQUEL_ALLY_IDS__ || [];
        if (!ids.length || !this.bs) return;
        try {
          var CF = requireFn("CFMgr");
          var Mad = requireFn("MadUtils");
          var NpcEntity = requireFn("NpcBattleEntity");
          var bs = this.bs;
          var allies = [];
          for (var i = 0; i < ids.length; i++) {
            var row = CF.getItem(ids[i], "npc");
            if (!row) continue;
            var ally = new NpcEntity();
            Mad.initRivalEntity(ally, row, ids[i]);
            ally.Camp = 0;
            ally.battleID = Number(ids[i]) || (910000 + i);
            ally.opponent = bs.entityB;
            ally.start(bs);
            allies.push(ally);
          }
          if (!allies.length) return;
          bs.entityAs = [bs.entityA].concat(allies);
          bs.entityBs = [bs.entityB];
          bs.entityADeads = [];
          bs.entityBDeads = [];
          bs.isPartner = true;
          for (var j = 0; j < bs.entityAs.length; j++) {
            bs.entityAs[j].opponent = bs.entityB;
          }
          console.log("[sequel] multi battle allies:", ids.join(","));
        } catch (e) {
          console.error("[sequel] ally battle patch failed", e);
        }
      };
      Base.prototype.__sequelAllyPatched = true;
      console.log("[sequel] multi-ally battle system patched");
      return true;
    }

    function showSequelPrologue() {
      if (!sequelState || Number(sequelState.prologue) !== 0) return;
      if (!sequelUnlocked()) return;
      ensureSequelTask(900501);
      sequelPrologueShown = true;
      if (!addSequelDialog(880001, 10460, function () {
        try {
          var net = requireFn("NetMgr");
          var http = net && (net.NetMgr ? net.NetMgr.http : null);
          if (http) http.sendRequest("User.addItem", { itemID: 8137, itemNum: 1 });
        } catch (e) {}
        sequelApi("prologue");
        advanceSequelTask(900501, 900502);
      })) {
        sequelPrologueShown = false;
      }
    }

    function enterSequelBranch(branch) {
      sequelApi("branch", { branch: branch }).then(function () {
        addSequelDialog(880011, 11122, function () {
          if (branch === "rescue") {
            sequelApi("chapter", { value: 4 }).then(function () {
              advanceSequelTask(900502, 900505);
              sequelStoryLock = true;
              showSequelChapter4Plan();
            });
          } else {
            sequelApi("chapter", { value: 2 }).then(function () {
              advanceSequelTask(900502, 900503);
            });
          }
        });
      });
    }

    function showSequelChapter1() {
      addSequelChoice(880010, 11122, function () {
        enterSequelBranch("rescue");
      }, function () {
        enterSequelBranch("token");
      });
    }

    function showSequelChapter2() {
      return addSequelDialog(880020, 10460, function () {
        sequelApi("chapter", { value: 21 }).then(function () {
          advanceSequelTask(900503, 900504);
        });
      });
    }

    function grantSequelItem(itemID) {
      try {
        var net = requireFn("NetMgr");
        var http = net && (net.NetMgr ? net.NetMgr.http : null);
        if (http) http.sendRequest("User.addItem", { itemID: itemID, itemNum: 1 });
      } catch (e) {}
    }

    function showSequelChapter4Start() {
      if (!addSequelDialog(880069, 0, function () {
        sequelApi("chapter", { value: 4 }).then(function () {
          advanceSequelTask(0, 900505);
          sequelStoryLock = false;
        });
      })) {
        sequelStoryLock = false;
        return false;
      }
      return true;
    }

    function showSequelChapter4Plan() {
      var rescue = sequelState && sequelState.branch === "rescue";
      var dialogId = rescue ? 880070 : 880071;
      if (!addSequelDialog(dialogId, 11122, function () {
        grantSequelItem(8138);
        advanceSequelTask(900505, 900506);
        sequelStoryLock = false;
      })) {
        sequelStoryLock = false;
        return false;
      }
      return true;
    }

    function showSequelWindDialog() {
      spawnSequelNpc(1101, 800, 700);
      if (!addSequelDialog(880072, 1101, function () {
        advanceSequelTask(900506, 900507);
        sequelStoryLock = false;
      })) {
        sequelStoryLock = false;
        return false;
      }
      return true;
    }

    function showSequelChapter4Depart() {
      if (!addSequelDialog(880073, 11122, function () {
        advanceSequelTask(900507, 900508);
        sequelStoryLock = false;
      })) {
        sequelStoryLock = false;
        return false;
      }
      return true;
    }

    function showSequelChapter4Interior() {
      sequelStoryLock = true;
      hideSequelNativeNpc(1179);
      hideSequelNativeNpc(1181);
      hideSequelNativeNpc(1185);
      spawnSequelNpc(11122, 500, 300);
      spawnSequelNpc(900202, 600, 600);
      spawnSequelNpc(900215, 720, 600);
      spawnSequelNpc(900216, 840, 600);
      if (!addSequelDialog(880074, 900202, function () {
        spawnSequelNpc(900205, 600, 780);
        spawnSequelNpc(900206, 720, 780);
        if (!addSequelDialog(880082, 900205, function () {
          spawnSequelNpc(900104, 450, 360);
          if (!addSequelDialog(880083, 900104, function () {
            startSequelBattle(900215, [900205, 900206, 900104], function () {
              hideSequelNativeNpc(900202);
              hideSequelNativeNpc(900215);
              hideSequelNativeNpc(900216);
              sequelApi("set", { state: { chapter: 43 } }).then(function () {
                advanceSequelTask(900508, 900517);
                sequelStoryLock = false;
              });
            }, function () {
              var alert = getAlert();
              if (alert) alert.show("守、刀两位坛主联手，先调整再来。");
              sequelStoryLock = false;
            });
          })) {
            sequelStoryLock = false;
          }
        })) {
          sequelStoryLock = false;
        }
      })) {
        sequelStoryLock = false;
        return false;
      }
      return true;
    }

    function showSequelChapter4Lake() {
      sequelStoryLock = true;
      for (var si = 0; si < SEQUEL_CHAPTER4_LAKE_SPAWNS.length; si++) {
        var spawn = SEQUEL_CHAPTER4_LAKE_SPAWNS[si];
        spawnSequelNpc(spawn.id, spawn.x, spawn.y);
      }
      if (!addSequelDialog(880075, 0, function () {
        hideSequelNativeNpc(900202);
        hideSequelNativeNpc(900215);
        hideSequelNativeNpc(900216);
        hideSequelNativeNpc(1049);
        hideSequelNativeNpc(1120);
        hideSequelNativeNpc(1068);
        hideSequelNativeNpc(1136);
        spawnSequelNpc(SEQUEL_CHAPTER4_LAKE_WIND.id, SEQUEL_CHAPTER4_LAKE_WIND.x, SEQUEL_CHAPTER4_LAKE_WIND.y);
        if (!addSequelDialog(880076, 1101, function () {
          hideSequelNativeNpc(1101);
          if (!addSequelDialog(880077, 11122, function () {
            hideSequelNativeNpc(11122);
            hideSequelNativeNpc(900104);
            hideSequelNativeNpc(900205);
            hideSequelNativeNpc(900206);
            sequelApi("set", { state: { chapter: 44 } }).then(function () {
              advanceSequelTask(900517, 900518);
              sequelStoryLock = false;
            });
          })) {
            sequelStoryLock = false;
          }
        })) {
          sequelStoryLock = false;
        }
      })) {
        sequelStoryLock = false;
      }
    }

    function showSequelChapter4Aftermath() {
      sequelStoryLock = true;
      spawnSequelNpc(900205, 700, 900);
      spawnSequelNpc(900206, 800, 900);
      spawnSequelNpc(900104, 900, 900);
      if (!addSequelDialog(880078, 11122, function () {
        hideSequelNativeNpc(900206);
        if (!addSequelDialog(880080, 900205, function () {
          hideSequelNativeNpc(900205);
          if (!addSequelDialog(880081, 11122, function () {
            hideSequelNativeNpc(900104);
            if (sequelState && sequelState.branch === "rescue") {
              addSequelDialog(880079, 0, function () {
                sequelApi("set", { state: { act1: 1, chapter: 2 } }).then(function () {
                  advanceSequelTask(900518, 900503);
                  sequelStoryLock = false;
                });
              });
            } else {
              sequelApi("set", { state: { act1: 1, chapter: 42 } }).then(function () {
                advanceSequelTask(900518, 0);
                sequelStoryLock = false;
              });
            }
          })) {
            sequelStoryLock = false;
          }
        })) {
          sequelStoryLock = false;
        }
      })) {
        sequelStoryLock = false;
      }
    }

    function showSequelNightGate() {
      if (!addSequelDialog(880021, 10460, function () {
        sequelApi("chapter", { value: 22 }).then(function () {
          advanceSequelTask(900504, 900511);
          sequelStoryLock = false;
        });
      })) {
        sequelStoryLock = false;
        return false;
      }
      return true;
    }

    function showSequelTaifu() {
      if (!addSequelDialog(880022, 10490, function () {
        sequelApi("chapter", { value: 23 }).then(function () {
          advanceSequelTask(900511, 900512);
          sequelStoryLock = false;
        });
      })) {
        sequelStoryLock = false;
        return false;
      }
      return true;
    }

    function showSequelReport() {
      return addSequelDialog(880023, 10485, function () {
        sequelApi("chapter", { value: 24 }).then(function () {
          advanceSequelTask(900512, 900513);
        });
      });
    }

    function showSequelHeifengGate() {
      if (!addSequelDialog(880024, 1199, function () {
        startSequelBattle(900213, [], function () {
          hideSequelNativeNpc(900213);
          sequelApi("chapter", { value: 25 }).then(function () {
            sequelStoryLock = false;
          });
        }, function () {
          var alert = getAlert();
          if (alert) alert.show("二当家不好对付，调整一下再来。");
          sequelStoryLock = false;
        });
      })) {
        sequelStoryLock = false;
        return false;
      }
      return true;
    }

    function showSequelDuFirst() {
      spawnSequelNpc(900212, 560, 200);
      if (!addSequelDialog(880026, 900212, function () {
        startSequelBattle(900212, [900103], function () {
          // Keep 连旭 and 毒 on the gate, locked in a standoff.
          if (!addSequelDialog(880027, 10485, function () {
            spawnSequelNpc(900211, 440, 100);
            sequelApi("chapter", { value: 3 }).then(function () {
              advanceSequelTask(900513, 900514);
              sequelStoryLock = false;
            });
          })) {
            sequelStoryLock = false;
          }
        }, function () {
          var alert = getAlert();
          if (alert) alert.show("毒坛主太强，先退一步。");
          sequelStoryLock = false;
        });
      })) {
        sequelStoryLock = false;
        return false;
      }
      return true;
    }

    function showSequelHeifengInner() {
      if (!addSequelDialog(880025, 900211, function () {
        // 大当家 is bound by 连旭's 缠字诀 in the cutscene; no battle.
        hideSequelNativeNpc(900214);
        sequelApi("chapter", { value: 26 }).then(function () {
          sequelStoryLock = false;
        });
      })) {
        sequelStoryLock = false;
        return false;
      }
      return true;
    }

    function showSequelPingan() {
      if (!addSequelDialog(880028, 10460, function () {
        try {
          var man = findSequelNativeNpc(900211);
          var star = findSequelNativeNpc(1255);
          if (man && star && cc.tween) {
            cc.tween(star).to(0.6, { position: cc.v3(man.x + 50, man.y) }).start();
          }
        } catch (e) {}
        sequelApi("chapter", { value: 31 }).then(function () {
          advanceSequelTask(900514, 900515);
          sequelStoryLock = false;
        });
      })) {
        sequelStoryLock = false;
        return false;
      }
      return true;
    }

    function showSequelFinal() {
      if (!addSequelDialog(880029, 10485, function () {
        spawnSequelNpc(10460, 400, 200);
        spawnSequelNpc(1255, 620, 200);
        startSequelBattle(900201, [900101, 900102, 900103], function () {
          hideSequelNativeNpc(900201);
          if (!addSequelDialog(880030, 900201, function () {
            sequelApi("chapter", { value: 32 }).then(function () {
              advanceSequelTask(900515, 900516);
              sequelStoryLock = false;
            });
          })) {
            sequelStoryLock = false;
          }
        }, function () {
          var alert = getAlert();
          if (alert) alert.show("毒坛主还在，先整队再上。");
          sequelStoryLock = false;
        });
      })) {
        sequelStoryLock = false;
        return false;
      }
      return true;
    }

    function showSequelEpilogue() {
      return addSequelDialog(880031, 1255, function () {
        sequelApi("chapter", { value: 33 }).then(function () {
          advanceSequelTask(900516, 0);
          if (sequelState && sequelState.branch === "token" && !Number(sequelState.act1)) {
            sequelStoryLock = true;
            setTimeout(function () {
              sequelGo(1130, 592, 750);
              setTimeout(showSequelChapter4Start, 800);
            }, 600);
          }
        });
      });
    }

    function showSequelRescueDialog() {
      addSequelDialog(880041, 900202, function () {
        if (sequelState && sequelState.branch === "rescue") {
          addSequelDialog(880050, 11122, function () {
            sequelApi("chapter", { value: 2 }).then(function () {
              advanceSequelTask(900507, 900503);
            });
          });
        } else {
          sequelApi("act1").then(function () {
            advanceSequelTask(900507, 900508);
            addSequelDialog(880060, 11122);
          });
        }
      });
    }

    function showSequelQuan() {
      addSequelDialog(880040, 11123, function () {
        startSequelBattle(900202, [900104], function () {
          sequelApi("win", { battle: "quan" }).then(function () {
            sequelApi("chapter", { value: 41 });
            advanceSequelTask(900505, 900507);
          });
        }, function () {
          var alert = getAlert();
          if (alert) alert.show("拳坛主拳头太硬。先缓缓，再上。");
        });
      });
    }

    function updateSequelScene() {
      if (!sequelState) return;
      if (!sequelUnlocked()) {
        rollbackSequelIfLocked();
        return;
      }
      var mapId = sequelMapId();
      if (mapId !== sequelSceneId) {
        sequelSceneId = mapId;
        sequelSpawned = {};
        sequelPortals = {};
        sequelPortalLock = false;
        sequelStoryLock = false;
        sequelPrisonShown = false;
      }
      var chapter = Number(sequelState.chapter) || 1;
      if (mapId === 1130 && Number(sequelState.prologue) === 0 && isSequelHour(10)) {
        spawnSequelNpc(10460);
        if (!sequelPrologueShown) {
          setTimeout(function () {
            showSequelPrologue();
          }, 800);
        }
      }
      if (mapId === 2055) {
        // Map 2055 already contains 11247 (梅尝夙) and 11249 (叶良辰).
        // Use the native 梅尝夙 and hide the native 叶良辰 for the whole
        // sequel; he is supposed to be in the dungeon before chapter 4 ends.
        hideSequelNativeNpc(11249);
      }
      if (mapId === 1131 && (chapter === 2 || chapter === 23)) {
        spawnSequelNpc(10460);
        spawnSequelNpc(10485);
      }
      if (mapId === 1130 && chapter === 21 && isSequelHour(10)) {
        spawnSequelNpc(10460, 600, 340);
      }
      if (mapId === 2002 && chapter === 22) {
        // 太傅和追星在府内密谈；府外只能听到声音，不生成他们的模型。
        hideSequelNativeNpc(1255);
        hideSequelNativeNpc(10490);
        spawnSequelNpc(10460, 360, 960);
      }
      if (mapId === 1083 && chapter === 24) {
        hideSequelNativeNpc(1177);
        spawnSequelNpc(900213, 324, 940);
        spawnSequelNpc(10485, 420, 850);
      }
      if (mapId === 1083 && chapter === 26) {
        hideSequelNativeNpc(1177);
        spawnSequelNpc(10485, 500, 200);
        spawnSequelNpc(900212, 560, 200);
      }
      if (mapId === 1083 && chapter === 3) {
        hideSequelNativeNpc(1177);
        spawnSequelNpc(10485, 500, 200);
        spawnSequelNpc(900212, 560, 200);
        spawnSequelNpc(900211, 440, 100);
      }
      if (mapId === 1084 && chapter === 25) {
        hideSequelNativeNpc(1176);
        hideSequelNativeNpc(10366);
        spawnSequelNpc(900214, 440, 740);
        spawnSequelNpc(900211, 600, 800);
        spawnSequelNpc(10485, 500, 700);
      }
      if (mapId === 1008 && chapter === 3) {
        spawnSequelNpc(10460, 2500, 600);
        spawnSequelNpc(1255, 2650, 600);
        spawnSequelNpc(900211, 2580, 550);
      }
      if (mapId === 1083 && chapter === 31) {
        hideSequelNativeNpc(1177);
        hideSequelNativeNpc(900211);
        hideSequelNativeNpc(900212);
        spawnSequelNpc(10485, 500, 200);
        spawnSequelNpc(900201, 560, 200);
      }
      if (mapId === 1131 && chapter === 32) {
        hideSequelNativeNpc(10485);
        spawnSequelNpc(1255, 600, 700);
      }
      if (mapId === 1131 && chapter === 33) {
        hideSequelNativeNpc(1255);
      }
      if (mapId === 1048 && chapter === 4) {
        spawnSequelNpc(1101, 800, 700);
      }
      if (mapId === 1086 && chapter === 4) {
        hideSequelNativeNpc(1179);
        hideSequelNativeNpc(1181);
        hideSequelNativeNpc(1185);
        spawnSequelNpc(11122, 500, 300);
        spawnSequelNpc(900202, 600, 600);
        spawnSequelNpc(900215, 720, 600);
        spawnSequelNpc(900216, 840, 600);
      }
    }

    function handleSequelTalk(npcID) {
      if (!sequelState || !patchSequelConfig()) return false;
      // 原版主线未完成：绝不拦截原版 NPC 对话，先回档自制剧情。
      if (!sequelUnlocked()) {
        rollbackSequelIfLocked();
        return false;
      }
      var mapId = sequelMapId();
      var chapter = Number(sequelState.chapter) || 1;
      if (sequelRetryActive() && Number(npcID) === Number(sequelRetryBattle.bossId)) {
        return retrySequelBattleNow();
      }
      if (mapId === 1130 && npcID === 10460 && Number(sequelState.prologue) === 0) {
        showSequelPrologue();
        return true;
      }
      if (mapId === 2055 && (npcID === 11122 || npcID === 11247) && chapter === 1) {
        // 必须先完成六扇门子时的逐月序章，才能进入梅府夜谈。
        if (Number(sequelState.prologue) === 0) return false;
        showSequelChapter1();
        return true;
      }
      if (mapId === 1131 && (npcID === 10460 || npcID === 10485) && chapter === 2) {
        showSequelChapter2();
        return true;
      }
      if (mapId === 1131 && npcID === 10485 && chapter === 23) {
        showSequelReport();
        return true;
      }
      if (mapId === 1131 && npcID === 1255 && chapter === 32) {
        showSequelEpilogue();
        return true;
      }
      if (mapId === 2055 && (npcID === 11122 || npcID === 11247) && chapter === 4) {
        if (sequelHasTask(900507)) {
          showSequelChapter4Depart();
          return true;
        }
        if (sequelHasTask(900505)) {
          showSequelChapter4Plan();
          return true;
        }
      }
      if (mapId === 1048 && npcID === 1101 && chapter === 4) {
        if (sequelHasTask(900506)) {
          showSequelWindDialog();
          return true;
        }
      }
      return false;
    }

    function patchSequelDialogue() {
      var boardMod = null;
      try { boardMod = requireFn("ConvstnBoard"); } catch (e) {}
      var Board = boardMod && (boardMod.ConvstnBoard || boardMod.default);
      if (!Board || !Board.prototype || Board.prototype.__sequelTalkPatched) {
        return !!(Board && Board.prototype && Board.prototype.__sequelTalkPatched);
      }
      var originalTalk = Board.prototype.showTalkFunc;
      Board.prototype.showTalkFunc = function () {
        var data = this.npcData || {};
        var npcID = Number(data.NpcID);
        if (handleSequelTalk(npcID)) {
          try { this.closeConvstnBoard(); } catch (e) {}
          return;
        }
        return originalTalk.apply(this, arguments);
      };
      Board.prototype.__sequelTalkPatched = true;
      console.log("[sequel] conversation board patched");
      return true;
    }

    function patchSequel() {
      if (!patchSequelConfig()) return false;
      if (!sequelState) {
        fetchSequelState();
        return false;
      }
      if (!patchSequelDialogue()) return false;
      patchSequelRetryNpc();
      patchSequelAllyBattle();
      if (!sequelUnlocked()) rollbackSequelIfLocked();
      updateSequelScene();
      return true;
    }

    // Shared helpers for additional story modules (战神戟法剧情).
    window.__harnessStoryApi = {
      dialog: addSequelDialog,
      choice: addSequelChoice,
      battle: startSequelBattle,
      go: sequelGo,
      spawnNpc: spawnSequelNpc,
      hideNpc: hideSequelNativeNpc,
      findNpc: findSequelNativeNpc,
      scene: sequelScene,
      mapId: sequelMapId,
      setHour: setSequelHour,
      isHour: isSequelHour,
      require: requireFn,
      alert: getAlert,
      playerNear: sequelPlayerNear,
      clearDialogLock: function () { sequelDialogLock = false; }
    };

    // -----------------------------------------------------------------------
    // 琅嬛福地爬塔挑战
    //
    // 原版入口是 2038 神像前的石头（NPC 11048，Type 56）。完成闪电貂支线
    // 210230 后，客户端会把 11047 神像替换成 11048；点击石头会调用
    // TowerModel.reqOpenClimbingTower()。离线服务端没有完整 tower 协议，
    // 所以这里用原版 TowerStartUI、lh_level 楼层表和普通战斗复刻挑战流程。
    // -----------------------------------------------------------------------
    // 琅嬛福地：保留原版 TowerModel 的楼层/地图/奇遇流程。
    //
    // 原版每一层由服务端返回 mapID（lh_randommap 的 41001~41005 / 41101~41105），
    // 客户端 enterNextTower() 载入一张新地图，地图里的 monster / nextfloor /
    // eventnpc 对象再由原版 TowerScene 处理。这里不伪造楼层 UI，只把塔内
    // LangHMode 战斗换成离线可用的普通战斗，并在胜利后把进度写回服务端。
    // -----------------------------------------------------------------------
    var langhuanTowerPatched = false;
    function patchLanghuanTower() {
      if (langhuanTowerPatched) return true;
      var tmMod = requireFn("TowerModel");
      var tsMod = requireFn("TowerStartUI");
      var TM = tmMod && tmMod.TowerModel;
      var TSUI = tsMod && tsMod.TowerStartUI;
      var CF = requireFn("CFMgr");
      var BMmod = requireFn("BattleMgr");
      var BM = BMmod && BMmod.BattleMgr;
      var MCmod = requireFn("MessageCenter");
      var MC = MCmod && MCmod.MessageCenter;
      var EvMod = requireFn("EvName");
      var Ev = EvMod && (EvMod.EvName || EvMod.default);
      var MadMod = requireFn("MadUtilsTS");
      var Mad = MadMod && MadMod.MadUtilsTS;
      if (!TM || !TSUI || !CF || !BM || !MC || !Ev) return false;

      function addClose(node) {
        if (!node || node.getChildByName("langhuanClose")) return;
        var close = new cc.Node("langhuanClose");
        close.parent = node;
        close.setContentSize(56, 56);
        close.setPosition(302, 506);
        var canvas = document.createElement("canvas");
        canvas.width = 4;
        canvas.height = 4;
        var ctx = canvas.getContext("2d");
        ctx.fillStyle = "#202020";
        ctx.fillRect(0, 0, 4, 4);
        var tex = new cc.Texture2D();
        tex.initWithElement(canvas);
        tex.handleLoadedTexture();
        var sprite = close.addComponent(cc.Sprite);
        sprite.spriteFrame = new cc.SpriteFrame(tex);
        sprite.sizeMode = cc.Sprite.SizeMode.CUSTOM;
        sprite.trim = false;
        close.color = cc.color(40, 40, 40, 210);
        var labelNode = new cc.Node("label");
        labelNode.parent = close;
        var label = labelNode.addComponent(cc.Label);
        label.string = "×";
        label.fontSize = 38;
        label.lineHeight = 38;
        labelNode.color = cc.color(255, 255, 255);
        var btn = close.addComponent(cc.Button);
        btn.transition = cc.Button.Transition.NONE;
        close.on(cc.Node.EventType.TOUCH_END, function () {
          try {
            var P = requireFn("PopUpMgr");
            (P.PopUpMgr || P.default).removePopUp(node);
          } catch (e) {}
          try { TM.towerStartUI = null; } catch (e) {}
        });
      }


      // 福地内所有战斗固定走 Local1v1。部分塔怪/奇遇 NPC 配置了
      // fightarray，会误走服务端 MPPVE：这样按层缩放失效，而且熊猫人
      // 力量祝福（客户端状态 buff）不会带进战斗。这里只在福地场景
      // （GSceneMgr.mode == 2）临时清空全局 npc 的 fightarray，
      // startNpcFight 同步读取后立即恢复。
      // 琅嬛里配置了 fightarray 的多人战斗，现在和威虎山共用
      // GroupMPBtMgr + RTMPBattleUI（见 patchNpcMultiTeamBattle）。
      // 不再清空 fightarray 把它强制降级成 Local1v1。

      // 塔层上的事件 NPC：type 1/9/11 都进入 lh_event.parameter[0]
      // 指定的原版地图（type 1 就是完整的奇遇任务地图）。进入前先告诉
      // 服务端，离开时靠 nextfloor2 回到本层。
      var originalOpenEvent = TM.openEventNpc;
      TM.openEventNpc = function (event) {
        // 和原版一样：本层守卫没死之前，事件 NPC 不能使用。
        var alive = TM.randomMonsterData && TM.randomMonsterData[0] &&
          Number(TM.randomMonsterData[0].s) === 0;
        if (alive) return originalOpenEvent.apply(this, arguments);
        var type = event ? Number(event.type) : 0;
        var dest = Number(event && event.parameter && event.parameter[0]) || 0;
        if ((type === 1 || type === 9 || type === 11) && dest > 0) {
          fetch("/api/tower/enterEvent", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ floor: TM.curFloorNum, mapID: dest })
          }).catch(function () {})
            .then(function () { TM.enterNextTower(dest); });
          return;
        }
        return originalOpenEvent.apply(this, arguments);
      };

      function drawWell(node) {
        try {
          var g = node.addComponent(cc.Graphics);
          g.fillColor = cc.color(92, 68, 42, 255);
          g.ellipse(0, 8, 42, 20);
          g.fill();
          g.fillColor = cc.color(45, 32, 20, 255);
          g.ellipse(0, 8, 30, 13);
          g.fill();
          g.fillColor = cc.color(110, 82, 50, 255);
          g.rect(-5, -28, 10, 36);
          g.fill();
        } catch (e) {}
      }

      function spawnPandaWell() {
        var G = requireFn("GSceneMgr").GSceneMgr;
        var TM = requireFn("TowerModel").TowerModel;
        if (!G || !TM || G.mode !== 2) return false;
        var mapID = G.getCurSceneID();
        if (mapID >= 41201 && mapID <= 41208) return false;
        if (mapID === 42003) return false;
        var root = cc.find("Canvas/mapcontainer/scenecontent/mapContainer/objectlayer", cc.director.getScene());
        if (!root) return false;
        if (root.getChildByName("harness_panda_well")) return true;
        var guard = null;
        var monster = TM.randomMonsterData && TM.randomMonsterData[0];
        root.children.forEach(function (n) {
          var c = (n._components || []).find(function (x) {
            return x && x.__classname__ === "NormalNpc" && monster && Number(x._npcID) === Number(monster.id);
          });
          if (c) guard = n;
        });
        var pos = cc.v3(0, 0, 0);
        if (guard) pos = cc.v3(guard.x + 90, guard.y + 10, 0);
        else {
          root.children.forEach(function (n) {
            var c = (n._components || []).find(function (x) {
              return x && x.__classname__ === "FloorNpc" && Number(x.npcType) === 0;
            });
            if (c) pos = n.position;
          });
        }
        var well = new cc.Node("harness_panda_well");
        try { well.groupIndex = requireFn("LayerMask").LayerMask.map; } catch (e) {}
        well.setPosition(pos);
        well.setContentSize(110, 130);
        var wellSprite = well.addComponent(cc.Sprite);
        var wellLoaded = false;
        // 这是用户提供的原版许愿池贴图（一只手托着碗）：picture/jing.jpg。
        var img = new Image();
        img.onload = function () {
          try {
            // picture/jing.jpg 是绿底图，运行时把接近角落的绿色抠成透明，
            // 只保留“手托碗”的许愿池。
            var canvas = document.createElement("canvas");
            canvas.width = img.width;
            canvas.height = img.height;
            var ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0);
            var data = ctx.getImageData(0, 0, canvas.width, canvas.height);
            var px = data.data;
            var br = px[0], bg = px[1], bb = px[2];
            for (var i = 0; i < px.length; i += 4) {
              if (Math.abs(px[i] - br) < 34 &&
                  Math.abs(px[i + 1] - bg) < 34 &&
                  Math.abs(px[i + 2] - bb) < 34) {
                px[i + 3] = 0;
              }
            }
            ctx.putImageData(data, 0, 0);
            var tex = new cc.Texture2D();
            tex.initWithElement(canvas);
            tex.handleLoadedTexture();
            if (cc.isValid(well)) {
              wellLoaded = true;
              wellSprite.spriteFrame = new cc.SpriteFrame(tex);
              wellSprite.sizeMode = cc.Sprite.SizeMode.CUSTOM;
              well.setContentSize(120, 150);
            }
          } catch (e) {}
        };
        img.onerror = function () {
          var bundle = null;
          try { bundle = cc.assetManager.getBundle("colorRes"); } catch (e) {}
          if (bundle) {
            bundle.load("ziyuan/zhuchengkuojian/heshuijing1", cc.SpriteFrame, function (err, sf) {
              if (!err && cc.isValid(well)) {
                wellLoaded = true;
                wellSprite.spriteFrame = sf;
                wellSprite.sizeMode = cc.Sprite.SizeMode.CUSTOM;
                well.setContentSize(120, 150);
              }
            });
          }
        };
        img.src = "/picture/jing.jpg?v=" + Date.now();
        // 贴图加载失败时用简单的井形兜底，不影响点击。
        setTimeout(function () {
          if (!wellLoaded && cc.isValid(well) && !wellSprite.spriteFrame) drawWell(well);
        }, 1500);
        var label = new cc.Node("wellLabel");
        label.parent = well;
        label.setPosition(0, -60);
        label.addComponent(cc.Label).string = "许愿池";
        label.getComponent(cc.Label).fontSize = 18;
        well.on(cc.Node.EventType.TOUCH_END, function () {
          if (TM.randomMonsterData && TM.randomMonsterData[0] &&
              Number(TM.randomMonsterData[0].s) === 0) {
            showAlert("先击败本层守卫。", [ { name: "确定", flag: 0 } ]);
            return;
          }
          showAlert("是否放入熊猫人的信物？", [
            { name: "放入", flag: 0 },
            { name: "取消", flag: 1 }
          ], function (flag) {
            if (flag !== 0) return;
            fetch("/api/tower/pandaWell", { method: "POST" }).then(function (r) {
              return r.json();
            }).then(function (j) {
              if (!j || j.eRet !== 1) {
                showAlert("你还没有集齐六个熊猫人信物。", [ { name: "确定", flag: 0 } ]);
                return;
              }
              if (cc.isValid(well)) well.destroy();
              spawnPandaNpc(pos);
            }).catch(function () {});
          });
        });
        root.addChild(well);
        return true;
      }

      function spawnPandaNpc(pos) {
        var root = cc.find("Canvas/mapcontainer/scenecontent/mapContainer/objectlayer", cc.director.getScene());
        if (!root) return;
        var node = new cc.Node("harness_panda_npc");
        try { node.groupIndex = requireFn("LayerMask").LayerMask.map; } catch (e) {}
        node.setPosition(pos);
        node.setContentSize(90, 120);
        var sprite = node.addComponent(cc.Sprite);
        var bundle = null;
        try { bundle = cc.assetManager.getBundle("colorRes"); } catch (e) {}
        if (bundle) {
          bundle.load("npcs/10828", cc.SpriteFrame, function (err, sf) {
            if (!err && cc.isValid(node)) sprite.spriteFrame = sf;
          });
        }
        var label = new cc.Node("pandaLabel");
        label.parent = node;
        try { label.groupIndex = requireFn("LayerMask").LayerMask.map; } catch (e) {}
        label.setPosition(0, -58);
        label.addComponent(cc.Label).string = "熊猫人";
        label.getComponent(cc.Label).fontSize = 18;
        node.on(cc.Node.EventType.TOUCH_END, function () {
          var TM = requireFn("TowerModel").TowerModel;
          TM.randomEventId = 5;
          TM.reqGetPandaEvent();
        });
        root.addChild(node);
      }

      function drawChest(node) {
        try {
          var g = node.addComponent(cc.Graphics);
          g.fillColor = cc.color(122, 82, 32, 255);
          g.rect(-32, -26, 64, 52);
          g.fill();
          g.fillColor = cc.color(190, 140, 50, 255);
          g.rect(-32, 4, 64, 12);
          g.fill();
          g.fillColor = cc.color(60, 40, 18, 255);
          g.rect(-6, -8, 12, 16);
          g.fill();
        } catch (e) {}
      }

      function spawnBossChest() {
        var G = requireFn("GSceneMgr").GSceneMgr;
        var TM = requireFn("TowerModel").TowerModel;
        if (!G || !TM || G.mode !== 2) return false;
        var floor = Number(TM.curFloorNum) || 0;
        if (floor < 5 || floor % 5 !== 0) return false;
        var mapID = G.getCurSceneID();
        if (mapID < 41000 || mapID >= 42000) return false;
        // 412xx 是奇遇剧情地图，不在剧情地图里生成 boss 宝箱。
        if (mapID >= 41200) return false;
        var root = cc.find("Canvas/mapcontainer/scenecontent/mapContainer/objectlayer", cc.director.getScene());
        if (!root) return false;
        if (root.getChildByName("harness_boss_chest")) return true;
        var boss = null;
        var monster = TM.randomMonsterData && TM.randomMonsterData[0];
        root.children.forEach(function (n) {
          var c = (n._components || []).find(function (x) {
            return x && x.__classname__ === "NormalNpc" && monster && Number(x._npcID) === Number(monster.id);
          });
          if (c) boss = n;
        });
        var pos = cc.v3(0, 0, 0);
        if (boss) pos = cc.v3(boss.x + 90, boss.y + 10, 0);
        else {
          root.children.forEach(function (n) {
            var c = (n._components || []).find(function (x) {
              return x && x.__classname__ === "FloorNpc" && Number(x.npcType) === 0;
            });
            if (c) pos = n.position;
          });
        }
        var chest = new cc.Node("harness_boss_chest");
        // 地图相机只渲染 LayerMask.map 组的节点；不设置 groupIndex 时
        // 节点虽然存在，但在游戏里完全不可见（之前就是这个问题）。
        try { chest.groupIndex = requireFn("LayerMask").LayerMask.map; } catch (e) {}
        chest.setPosition(pos);
        chest.setContentSize(100, 100);
        var sprite = chest.addComponent(cc.Sprite);
        var loaded = false;
        var bundle = null;
        try { bundle = requireFn("ColorVerModel").ColorVerModel.getCurrentRes(); } catch (e) {}
        if (!bundle) { try { bundle = cc.assetManager.getBundle("colorRes"); } catch (e) {} }
        if (bundle) {
          bundle.load("npcs/lh_box1", cc.SpriteFrame, function (err, sf) {
            if (!err && cc.isValid(chest)) {
              loaded = true;
              sprite.spriteFrame = sf;
              sprite.sizeMode = cc.Sprite.SizeMode.CUSTOM;
              chest.setContentSize(110, 110);
            }
          });
        }
        setTimeout(function () {
          if (!loaded && cc.isValid(chest) && !sprite.spriteFrame) drawChest(chest);
        }, 1200);
        var label = new cc.Node("chestLabel");
        label.parent = chest;
        try { label.groupIndex = requireFn("LayerMask").LayerMask.map; } catch (e) {}
        label.setPosition(0, -56);
        label.addComponent(cc.Label).string = "宝箱";
        label.getComponent(cc.Label).fontSize = 20;
        chest.on(cc.Node.EventType.TOUCH_END, function () {
          if (monster && Number(monster.s) === 0) {
            showAlert("先击败本层守卫。", [ { name: "确定", flag: 0 } ]);
            return;
          }
          fetch("/api/tower/bossBox", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ floor: TM.curFloorNum })
          }).then(function (r) {
            return r.json();
          }).then(function (j) {
            if (!j || j.eRet !== 1) {
              showAlert(j && j.eRet === 3 ? "宝箱已经打开过了。" : "这里没有宝箱。", [ { name: "确定", flag: 0 } ]);
              if (j && j.eRet === 3 && cc.isValid(chest)) chest.destroy();
              return;
            }
            try { TM.updateTowerItem(j.rewardArray); } catch (e) {}
            var LM = requireFn("LangMgr");
            var CF = requireFn("CFMgr");
            var names = Object.keys(j.rewardArray || {}).map(function (id) {
              var row = CF.getItem(id, "item");
              return (row ? LM.getText(row.Name) : id) + "×" + j.rewardArray[id];
            }).join("、");
            showAlert("打开宝箱：获得 " + names, [ { name: "确定", flag: 0 } ]);
            if (cc.isValid(chest)) chest.destroy();
          }).catch(function () {});
        });
        root.addChild(chest);
        return true;
      }

      var originalEnterTower = TM.enterNextTower;
      TM.enterNextTower = function (mapID) {
        if (Number(mapID) === 42003) {
          fetch("/api/tower/enterEvent", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ floor: TM.curFloorNum, mapID: mapID })
          }).catch(function () {}).then(function () {
            originalEnterTower.call(TM, mapID);
          });
          return;
        }
        var ret = originalEnterTower.apply(this, arguments);
        return ret;
      };

      // 熊猫人祝福 1184~1192 只在福地生效；离开时主动移除状态，
      // 避免回大地图后属性仍然偏高。
      var originalReqLeaveTower = TM.reqLeaveTower;
      TM.reqLeaveTower = function () {
        var ret = originalReqLeaveTower.apply(this, arguments);
        setTimeout(function () {
          try {
            var entity = requireFn("UserModel").UserModel.entity;
            if (!entity || !entity.statusEffects) return;
            var remove = [];
            for (var it = entity.statusEffects.begin(); it && it.data; it.next()) {
              var d = it.data;
              if (d && Number(d.id) >= 1184 && Number(d.id) <= 1192) remove.push(d);
            }
            for (var i = 0; i < remove.length; i++) entity.removeStatusEffect(remove[i]);
            if (entity.applyAllEffects) entity.applyAllEffects();
            // 去掉力量祝福后把当前血/蓝恢复到未加 buff 的上限。
            try {
              if (entity.hp && entity.hp.limit > 0) entity.hp.remaining = entity.hp.limit;
              if (entity.mp && entity.mp.limit > 0) entity.mp.remaining = entity.mp.limit;
            } catch (e) {}
            TM.towerBuffer = [];
          } catch (e) {}
        }, 800);
        return ret;
      };

      function towerItemName(id) {
        var LM = requireFn("LangMgr");
        var row = CF.getItem(id, "item");
        return row ? LM.getText(row.Name) : String(id);
      }

      // 原版 TowerStartUI 没有关闭按钮，补一个；挑战/扫荡/排行榜仍走原版。
      var originalStart = TSUI.prototype.start;
      TSUI.prototype.start = function () {
        var ret = originalStart.apply(this, arguments);
        try { addClose(this.node); } catch (e) {}
        return ret;
      };

      // 服务端因 lh_pile 消耗了物品（钥匙/熊猫人信物/鸡腿等）后，
      // 同步扣掉客户端背包里的对应数量，避免看起来“没消失”。
      try {
        var HC = requireFn("HttpConst");
        var C = HC && (HC.HttpConst || HC.default || HC);
        if (C && MC && !window.__harnessKeyListener) {
          MC.on(C.TOWER_RANDOM_EVENT, function (evt, o) {
            var ids = [];
            if (o && Array.isArray(o.consumedItems)) ids = o.consumedItems;
            else if (o && Number(o.keyConsumed) > 0) ids = [ Number(o.keyConsumed) ];
            if (!ids.length) return;
            try {
              var IDB = requireFn("InventoryDB");
              if (IDB && IDB.InventoryDB) {
                ids.forEach(function (id) { IDB.InventoryDB.reduceItem(Number(id), 1); });
              }
            } catch (e) {}
          });
          window.__harnessKeyListener = true;
        }
        if (MC && !window.__harnessSweepPandaListener) {
          // 扫荡里熊猫人可能有多只：选完一只后从列表移除并刷新扫荡 UI，
          // 让玩家继续选下一只，直到全部选完。
          try {
            var HCS = requireFn("HttpConst");
            var CS = HCS && (HCS.HttpConst || HCS.default || HCS);
            MC.on(CS.TOWER_CHOOSE_PANDA_EVENT, function (evt, o) {
              if (!o || Number(o.eRet) !== 1) return;
              try {
                var TMS = requireFn("TowerModel").TowerModel;
                if (TMS.pandaDatas && TMS.pandaDatas.length) {
                  TMS.pandaDatas.shift();
                  MC.dispatch(Ev.FINISH_SWEEP_EVENT, TMS.getSweepRewardDatas());
                }
              } catch (e) {}
            });
            window.__harnessSweepPandaListener = true;
          } catch (e) {}
        }
        if (MC && !window.__harnessTowerResultListener) {
          MC.on("User.TowerBattleResult", function (evt, o) {
            if (!o) return;
            try {
              var TM2 = requireFn("TowerModel").TowerModel;
              if (o.muscle != null) TM2.curStrengthNum = o.muscle;
              if (o.healed) {
                var applyHealedHp = function () {
                  var UM = requireFn("UserModel").UserModel;
                  var ent = UM && UM.entity;
                  if (!ent) return;
                  var hpFull = Math.max(Number(o.uiHplmt) || 0, Number(ent.hp.finalValue) || 0, Number(ent.hp.limit) || 0);
                  var mpFull = Math.max(Number(o.uiMplmt) || 0, Number(ent.mp.finalValue) || 0, Number(ent.mp.limit) || 0);
                  if (hpFull > 0) { ent.hp.limit = hpFull; ent.hp.remaining = hpFull; }
                  if (mpFull > 0) { ent.mp.limit = mpFull; ent.mp.remaining = mpFull; }
                  try {
                    var RB = requireFn("RoleBaseInfo").RoleBaseInfo;
                    if (RB) {
                      if (hpFull > 0) { RB.hpRemaining = hpFull; RB.hpLimit = hpFull; }
                      if (mpFull > 0) { RB.mpRemaining = mpFull; }
                    }
                  } catch (e) {}
                };
                applyHealedHp();
                // 战斗结算会把世界角色血量再写回战斗结束值，延后补两次。
                setTimeout(applyHealedHp, 700);
                setTimeout(applyHealedHp, 1500);
              }
              if (o.out) {
                showAlert("生命已经耗尽，你被传送出了琅嬛福地。", [ { name: "确定", flag: 0 } ], function () {
                  try { TM2.reqLeaveTower(0); } catch (e) {}
                });
              }
            } catch (e) {}
          });
          window.__harnessTowerResultListener = true;
        }
        if (C && MC && !window.__harnessTowerBoxListener) {
          MC.on(C.USE_ITEM, function (evt, o) {
            if (!o || (!o.towerRewardArray && !o.towerRemove && !o.towerGold)) return;
            try {
              var TM = requireFn("TowerModel").TowerModel;
              var removeID = Number(o.towerRemove) || 0;
              if (removeID && TM.towerItemData) {
                var left = Math.max(0, (Number(TM.towerItemData[removeID]) || 0) - (Number(o.itemNum) || 1));
                if (left > 0) TM.towerItemData[removeID] = left;
                else delete TM.towerItemData[removeID];
              }
              if (o.towerRewardArray) TM.updateTowerItem(o.towerRewardArray);
              if (o.towerGold && o.userGold != null) {
                var RB = requireFn("RoleBaseInfo").RoleBaseInfo;
                RB.gold = Number(o.userGold) || RB.gold;
                if (typeof RB.setGold === "function") RB.setGold(RB.gold);
              }
              try { MC.dispatch(Ev.UPDATE_TOWER_ITEM_EVENT, 0); } catch (e) {}
              if (o.towerRewardArray) {
                var LM = requireFn("LangMgr");
                var CF = requireFn("CFMgr");
                var names = Object.keys(o.towerRewardArray).map(function (id) {
                  var row = CF.getItem(id, "item");
                  return (row ? LM.getText(row.Name) : id) + "×" + o.towerRewardArray[id];
                }).join("、");
                showAlert("打开宝箱：获得 " + names, [ { name: "确定", flag: 0 } ]);
              } else if (o.towerGold) {
                showAlert("获得金条 ×" + o.towerGold, [ { name: "确定", flag: 0 } ]);
              }
            } catch (e) {}
          });
          window.__harnessTowerBoxListener = true;
        }
        // 刀片等普通背包奖励：藏宝阁和打开福地时立即同步到客户端背包，
        // 否则战斗物品栏读不到。
        if (C && MC && !window.__harnessNormalItemListener) {
          var applyNormal = function (o) {
            try {
              var IDB = requireFn("InventoryDB").InventoryDB;
              if (!IDB) return;
              if (o && o.normalItems) {
                for (var id in o.normalItems) {
                  var target = Number(o.normalItems[id]) || 0;
                  var cur = Number(IDB.getItemQuantity(Number(id))) || 0;
                  if (target > cur) IDB.addItem(Number(id), target - cur);
                }
              }
              if (o && o.normalRewardArray) {
                for (var rid in o.normalRewardArray) {
                  var n = Number(o.normalRewardArray[rid]) || 0;
                  if (n > 0) IDB.addItem(Number(rid), n);
                }
              }
            } catch (e) {}
          };
          MC.on(C.SELECT_SECRET_PANDA_EVENT, function (evt, o) { applyNormal(o); });
          MC.on(C.ENTER_GET_CLIMBLING_EVENT, function (evt, o) { applyNormal(o); });
          window.__harnessNormalItemListener = true;
        }
        // 批量使用：原版 reqBatchUseItem 固定发 itemNum:1，导致选多少都只
        // 消耗一个。这里按 batchItemNum/当前选择数发送真实数量。
        try {
          var IM = requireFn("InventoryModel").InventoryModel;
          if (IM && !IM.__harnessBatchPatched) {
            IM.reqBatchUseItem = function (itemID, count) {
              var n = Number(count) || 0;
              if (!n && typeof this.getBatchNum === "function") n = Number(this.getBatchNum()) || 0;
              if (!n && this.batchItemNum) n = Number(this.batchItemNum) || 0;
              if (!n) n = 1;
              this.curItemId = itemID;
              this.batchUse = true;
              var NM = requireFn("NetMgr").NetMgr;
              var HC = requireFn("HttpConst");
              var C = HC && (HC.HttpConst || HC.default || HC);
              NM.http.sendRequest(C.USE_ITEM, { itemID: itemID, itemNum: n }, null, false);
            };
            IM.__harnessBatchPatched = true;
          }
        } catch (e) {}
      } catch (e) {}

      // 石头 Type 56 调用原版接口；保留服务端返回的 towerArray。
      window.__harnessLanghuanOpen = function () {
        try { patchTowerPveHp(); } catch (e) {}
        TM.reqOpenClimbingTower();
      };
      langhuanTowerPatched = true;
      console.log("[langhuan] original tower flow patched");
      return true;
    }

    // 原版 ConvstnBoard 在进入战斗前先扣一条命。这里在战斗开始时立刻
    // 还原，胜利不扣命；失败由 startLangHFight 调 /api/tower/lose 扣命。
    // 塔内 PVE 是服务端协议，但伤害由客户端战斗系统计算。这里把双方
    // HP/MP 一起上报，服务端用这些值作为 serverHp，避免玩家 0 血时被
    // “满血服务器血量”自动复活。
    var towerPveHpPatched = false;
    function patchTowerPveHp() {
      if (towerPveHpPatched) return true;
      var mod = null;
      try { mod = requireFn("PveSvr1v1Mgr"); } catch (e) { return false; }
      var Cls = mod && (mod.PveSvr1v1Mgr || mod.default);
      if (!Cls || !Cls.prototype || typeof Cls.prototype.sendAction !== "function") return false;
      Cls.prototype.sendAction = function (action, paramID, paramID1) {
        var payload = {
          action: action,
          paramID: paramID,
          paramID1: paramID1,
          paramID2: this.bs && this.bs.entityA ? this.bs.entityA.battleID : 0
        };
        try {
          var a = this.bs && this.bs.entityA;
          var b = this.bs && this.bs.entityB;
          if (a) {
            payload.aHp = Math.max(0, Math.round(a.hp.remaining));
            payload.aHpMax = Math.round(a.hp.limit);
            payload.aMp = Math.max(0, Math.round(a.mp.remaining));
            payload.aMpMax = Math.round(a.mp.limit);
            payload.aBattleID = a.battleID;
          }
          if (b) {
            payload.bHp = Math.max(0, Math.round(b.hp.remaining));
            payload.bHpMax = Math.round(b.hp.limit);
            payload.bMp = Math.max(0, Math.round(b.mp.remaining));
            payload.bMpMax = Math.round(b.mp.limit);
            payload.bBattleID = b.battleID;
          }
        } catch (e) {}
        try {
          requireFn("NetMgr").NetMgr.http.sendRequest("User.beginPVEBattle", payload, null, true, false, false);
        } catch (e) {}
      };
      towerPveHpPatched = true;
      // 战斗结束时把双方最终血量带回服务端，避免用最后一次行动前的旧值。
      try {
        var MPM = requireFn("MPBattleModel").MPBattleModel;
        if (MPM && !MPM.__harnessTowerEndPatched) {
          MPM.reqTowerEnd = function (npcID, win) {
            var bs = null;
            try {
              var BM = requireFn("BattleMgr").BattleMgr;
              bs = BM.mgr && BM.mgr.singleMgr && BM.mgr.singleMgr.bs;
            } catch (e) {}
            var a = bs && bs.entityA;
            var payload = { npcID: npcID, win: win };
            try {
              var TM = requireFn("TowerModel").TowerModel;
              if (TM.sweepState) payload.lv = TM.sweepLv;
            } catch (e) {}
            if (a) {
              payload.gTime = a.totalGameTime && a.totalGameTime.gameTime || 0;
              payload.hg = a.hunger && a.hunger.remaining || 0;
              payload.hgtimes = a.numStuffed || 0;
              payload.hp = Math.max(0, Math.round(a.hp.remaining));
              payload.hplimit = Math.round(a.hp.limit);
              payload.hpFinal = Math.round(a.hp.finalValue);
              payload.mp = Math.max(0, Math.round(a.mp.remaining));
              payload.mplimit = Math.round(a.mp.limit);
              payload.mpFinal = Math.round(a.mp.finalValue);
            }
            requireFn("NetMgr").NetMgr.http.sendRequest("User.TowerBattleResult", payload);
          };
          MPM.__harnessTowerEndPatched = true;
        }
      } catch (e) {}
      // 塔内 PVE 入场请求带上世界角色当前的实际 HP/MP 上限（含福地防具、
      // 力量祝福），服务端用它作为战斗 limit，避免穿草帽/护甲后战斗
      // 或自动回血被压回未穿装备的血量。
      try {
        var LH = requireFn("LangHMode").LangHMode;
        if (LH && LH.prototype && !LH.prototype.__harnessStartPatched) {
          var origStart = LH.prototype.startBattle;
          LH.prototype.startBattle = function (fightData) {
            try {
              var ent = requireFn("UserModel").UserModel.entity;
              if (ent && Number(ent.hp.finalValue) > 0) {
                var req = {
                  npcID: fightData && fightData.npcID,
                  mp: ent.mp.remaining,
                  gTime: ent.totalGameTime && ent.totalGameTime.gameTime || 0,
                  hgtimes: ent.numStuffed || 0,
                  hp: ent.hp.remaining,
                  hpFinal: ent.hp.finalValue,
                  mpFinal: ent.mp.finalValue,
                  hpLimit: ent.hp.limit,
                  mpLimit: ent.mp.limit
                };
                if (fightData && fightData.floorLv) req.lv = fightData.floorLv;
                requireFn("NetMgr").NetMgr.http.sendRequest("User.enterPVEBattle", req);
                return;
              }
            } catch (e) {}
            return origStart.apply(this, arguments);
          };
          LH.prototype.__harnessStartPatched = true;
        }
      } catch (e) {}
      console.log("[langhuan] tower pve hp sync patched");
      return true;
    }

    var towerLifeGuardPatched = false;
    function patchTowerLifeGuard() {
      if (towerLifeGuardPatched) return true;
      var mod = requireFn("ConvstnBoard");
      var Board = mod && (mod.ConvstnBoard || mod.default);
      if (!Board || !Board.prototype || typeof Board.prototype.onBattleCallBack !== "function") return false;
      var original = Board.prototype.onBattleCallBack;
      Board.prototype.onBattleCallBack = function () {
        var TM = null;
        try { TM = requireFn("TowerModel").TowerModel; } catch (e) {}
        var before = TM ? Number(TM.curStrengthNum || 0) : 0;
        var ret = original.apply(this, arguments);
        try {
          var G = requireFn("GSceneMgr").GSceneMgr;
          if (G && G.mode === 2 && TM && Number(TM.curStrengthNum) === before - 1) {
            TM.curStrengthNum = before;
          }
        } catch (e) {}
        return ret;
      };
      towerLifeGuardPatched = true;
      console.log("[langhuan] life guard patched");
      return true;
    }

    // 塔怪强度按层数平滑成长，并修正命中/破防，避免 5 层 2 万血、
    // 8 层 800 血，以及玩家闭眼闪避招架的问题。
    var towerNpcScalePatched = false;
    function patchTowerNpcScaling() {
      if (towerNpcScalePatched) return true;
      var protos = [];
      ["NormalNpc", "Npc", "ColorMstNpc"].forEach(function (name) {
        try {
          var mod = requireFn(name);
          var Cls = mod && (mod[name] || mod.default);
          if (Cls && Cls.prototype && typeof Cls.prototype.setNpcData === "function") {
            protos.push(Cls.prototype);
          }
        } catch (e) {}
      });
      if (!protos.length) return false;
      function scale(data) {
        if (!data || data.__harnessTowerScaled) return data;
        var TM = requireFn("TowerModel").TowerModel;
        var G = requireFn("GSceneMgr").GSceneMgr;
        if (!TM || !G || G.mode !== 2) return data;
        var floor = Math.max(1, Number(TM.curFloorNum) || 1);
        var boss = floor % 5 === 0;
        // 只缩放本层塔怪。用 randomMonsterData / floorNpcID 双重匹配，
        // 避免某些 boss 的 NpcID 与 randomMonsterData[0].id 不完全一致时漏掉。
        var ids = [];
        (TM.randomMonsterData || []).forEach(function (m) { if (m && m.id) ids.push(Number(m.id)); });
        if (TM.floorNpcID) ids.push(Number(TM.floorNpcID));
        if (ids.length && ids.indexOf(Number(data.NpcID)) < 0 && !data.__harnessTowerForceScale) {
          return data;
        }
        // 强度只按层数递增，不再拿玩家气血做倍数，避免前期 boss 直接 2 万血。
        data.HP = Math.max(400, Math.round(boss ? 2500 + floor * 650 : 700 + floor * 230));
        data.MP = Math.max(0, Math.round(boss ? 1500 + floor * 80 : 500 + floor * 40));
        data.Attack = Math.max(8, Math.round(boss ? 20 + floor * 5 : 10 + floor * 3));
        data.Defense = Math.max(0, Math.round(boss ? 5 + floor * 1.2 : 2 + floor * 0.8));
        data.Hit = Math.round(150 + floor * 4);
        data.Miss = Math.round(20 + floor);
        data.BreakDef = Math.round(120 + floor * 4);
        data.InterDamRes = Math.min(50, 5 + Math.floor(floor / 3));
        data.shenfa = Math.round(40 + floor * 1.5);
        data.bili = Math.round(30 + floor * 1.2);
        data.gengu = Math.round(30 + floor * 1.2);
        data.wuxing = Math.round(30 + floor * 1.2);
        var lv = Math.min(600, 40 + floor * 5);
        if (Array.isArray(data.jineng) && data.jineng.length >= 2) data.jineng[1] = lv;
        if (Array.isArray(data.qinggong) && data.qinggong.length >= 2) data.qinggong[1] = lv;
        if (Array.isArray(data.neigong) && data.neigong.length >= 2) data.neigong[1] = lv;
        try {
          var Mad = requireFn("MadUtilsTS");
          if (Mad && Mad.MadUtilsTS && Mad.MadUtilsTS.getNpcSkLvDic) {
            data.skillID2Level = Mad.MadUtilsTS.getNpcSkLvDic(data);
          }
        } catch (e) {}
        data.__harnessTowerScaled = true;
        return data;
      }
      window.__harnessScaleTowerNpc = scale;
      protos.forEach(function (proto) {
        if (proto.__harnessTowerScalePatched) return;
        var original = proto.setNpcData;
        proto.setNpcData = function (data) {
          return original.call(this, scale(data));
        };
        proto.__harnessTowerScalePatched = true;
      });
      towerNpcScalePatched = true;
      console.log("[langhuan] tower npc scaling patched");
      return true;
    }

    window.__harnessOpenNotice = openNoticeBoard;
    window.__harnessSequelGo = sequelGo;
    window.__harnessSequelState = function () { return sequelState; };
    window.__harnessSequelApi = sequelApi;
    window.__harnessSequelBattle = startSequelBattle;
    window.__harnessSequelShowChapter2 = showSequelChapter2;
    window.__harnessSequelShowChapter1 = showSequelChapter1;
    window.__harnessSequelShowNightGate = showSequelNightGate;
    window.__harnessSequelShowTaifu = showSequelTaifu;
    window.__harnessSequelShowPingan = showSequelPingan;
    window.__harnessSequelShowFinal = showSequelFinal;
    window.__harnessSequelShowReport = showSequelReport;
    window.__harnessSequelShowEpilogue = showSequelEpilogue;
    window.__harnessSequelShowDuGate = showSequelDuFirst;
    window.__harnessSequelShowQuan = showSequelQuan;
    window.__harnessSequelShowChapter4Start = showSequelChapter4Start;
    window.__harnessSequelShowChapter4Plan = showSequelChapter4Plan;
    window.__harnessSequelShowWind = showSequelWindDialog;
    window.__harnessSequelShowChapter4Depart = showSequelChapter4Depart;
    window.__harnessSequelShowChapter4Interior = showSequelChapter4Interior;
    window.__harnessSequelShowChapter4Lake = showSequelChapter4Lake;
    window.__harnessSequelShowChapter4Aftermath = showSequelChapter4Aftermath;
    window.__harnessSequelMarkLost = markSequelBattleLost;
    window.__harnessSequelRetryState = function () {
      return sequelRetryActive() ? JSON.parse(JSON.stringify(sequelRetryBattle)) : null;
    };
    window.__harnessSetHour = setSequelHour;
    window.__harnessIsHour = isSequelHour;
    window.__harnessSequelTask = advanceSequelTask;
    window.__harnessMPPVE = function (npcID) {
      var CF = null;
      try { CF = requireFn("CFMgr"); } catch (e) {}
      var row = CF && CF.getItem(npcID, "npc");
      if (!row) return Promise.reject(new Error("npc row missing: " + npcID));
      var BM = requireFn("BattleMgr").BattleMgr;
      return BM.startNpcFight({ npcID: Number(npcID), npcData: row });
    };

    // -----------------------------------------------------------------------
    // 离线挂机结算提示：服务端在 LoadGame 里返回 offlineReport 时弹一次总结。
    // -----------------------------------------------------------------------
    var offlineReportPatched = false;
    function patchOfflineReport() {
      if (offlineReportPatched) return true;
      var mod = requireFn("LoginModel");
      var lm = mod && (mod.loginModel || mod.default);
      if (!lm || typeof lm.loadGame !== "function") return false;
      offlineReportPatched = true;
      var original = lm.loadGame;
      lm.loadGame = function (payload) {
        // 登录可能比 fetch(configs_new3) 更早完成；先确保 4.x 武学/招式表
        // 已经注入，否则 SkillTable.init 会碰到缺失的 2836 等技能而中断登录。
        if (!applyAllRetailSkills()) {
          var self = this;
          var args = arguments;
          loadZhanshenTables().then(function () {
            try { applyAllRetailSkills(); } catch (e) { console.error("[harness] retail tables before loadGame", e); }
            original.apply(self, args);
          }).catch(function (e) {
            console.error("[harness] retail tables load failed", e);
            original.apply(self, args);
          });
          return;
        }
        var result = original.apply(this, arguments);
        try {
          var rep = payload && payload.offlineReport;
          if (rep && !window.__harnessOfflineReportShown) {
            window.__harnessOfflineReportShown = true;
            var lines = [];
            if (rep.training) {
              lines.push("修炼：" + Math.floor(rep.training.seconds / 60) + " 分钟" +
                (rep.training.row ? "，武学 " + rep.training.skillID + " 当前 " +
                  rep.training.row[0] + " 级" : ""));
            }
            if (rep.meditation) {
              lines.push("打坐：" + Math.floor(rep.meditation.seconds / 60) +
                " 分钟，内力 +" + rep.meditation.gain);
            }
            if (rep.wood) {
              var woodLine = "打桩：" + Math.floor(rep.wood.seconds / 60) + " 分钟，潜能 +" +
                rep.wood.potential + "，经验 +" + rep.wood.exp;
              if (rep.wood.gold > 0) woodLine += "，金条 +" + rep.wood.gold;
              lines.push(woodLine);
            }
            if (rep.break) {
              lines.push("闭关完成：武学 " + rep.break.skillID + " 突破至 " +
                rep.break.breakLevel);
            }
            if (rep.wifeBreak) {
              lines.push("双修完成：武学 " + rep.wifeBreak.skillID + " 突破至 " +
                rep.wifeBreak.breakLevel);
            }
            var msg = lines.join("\n");
            setTimeout(function () {
              try {
                var alertMod = requireFn("Alert");
                var alert = alertMod && (alertMod.default || alertMod.Alert || alertMod);
                if (alert && typeof alert.show === "function") alert.show(msg, null, null, "离线挂机结算");
                else log(msg);
              } catch (e) {
                log(msg);
              }
            }, 1500);
          }
        } catch (e) {}
        return result;
      };
      return true;
    }

    // -----------------------------------------------------------------------
    // 时装商店“限时”页：原时装抽奖的全部时装统一 1000 金条。
    // 客户端价格/时间读的是 CFMgr 的 fashionall 表，必须在运行时改写。
    // -----------------------------------------------------------------------
    var fashionLimitPatched = false;
    function patchFashionLimits() {
      if (fashionLimitPatched) return true;
      var CF = requireFn("CFMgr");
      if (!CF || typeof CF.getTable !== "function") return false;
      var table = CF.getTable("fashionall");
      if (!table) return false;
      fashionLimitPatched = true;
      var baseIds = {
        "2601": 1, "2602": 1, "2603": 1, "2604": 1, "2605": 1, "2606": 1, "2607": 1,
        "2701": 1, "2702": 1, "2703": 1, "2704": 1, "2705": 1, "2706": 1, "2707": 1
      };
      var farFuture = Date.now() + 10 * 365 * 86400 * 1000;
      for (var id in table) {
        if (baseIds[id]) continue;
        var item = null;
        try { item = CF.getItem(Number(id), "item"); } catch (e) {}
        if (!item || Number(item.Type) !== 1) continue;
        var equipType = Number(item.EquipType);
        if (equipType !== 8 && equipType !== 9) continue;
        table[id].price = 1000;
        table[id].limit = "1,1000|7298,1";
        table[id].ontime = 0;
        table[id].offtime = farFuture;
      }
      log("fashion limited prices patched to 1000 gold");
      return true;
    }

    // 服务端 note.ivch 是绝对数量；原版只有少数接口自己处理，补一个通用监听。
    var ivchPatched = false;
    function patchIvch() {
      if (ivchPatched) return true;
      var mc = requireFn("MessageCenter");
      var MC = mc && mc.MessageCenter;
      var R = requireFn("RoleBaseInfo");
      var RB = R && R.RoleBaseInfo;
      var I = requireFn("InventoryDB");
      var DB = I && I.InventoryDB;
      if (!MC || !RB || !DB) return false;
      ivchPatched = true;
      MC.on("ivch", function (name, data) {
        if (!data) return;
        for (var id in data) {
          var itemId = Number(id);
          if (!itemId) continue;
          if ([1, 4001, 4002, 4003, 8888].indexOf(itemId) >= 0) continue;
          var target = Math.max(0, Number(data[id]) || 0);
          var current = Math.max(0, Number(RB.getItemNum(itemId)) || 0);
          var diff = target - current;
          if (!diff) continue;
          try {
            if (diff > 0) DB.addItem(itemId, diff);
            else DB.reduceItem(itemId, -diff);
          } catch (e) {}
        }
      }, null);
      return true;
    }

    // 任务物品兜底：服务端已经把 SpRequire 要求的东西补进背包，但原版
    // judgeItemRequire 对装备只查 EqUtils.getEquipOrUid（查装备栏），
    // 刚补到背包里的装备会被判成 0，NPC 仍然不给交任务。这里在装备
    // 查询失败时回退查 RoleBaseInfo.getItemNum，保证任务物品能交。
    var TASK_ITEM_REQUIRE_PATCHED = false;
    function patchTaskItemRequire() {
      if (TASK_ITEM_REQUIRE_PATCHED) return true;
      var M = requireFn("TaskModel");
      var C = M && (M.TaskModel || M.default || M);
      if (!C || typeof C.judgeItemRequire !== "function") return false;
      TASK_ITEM_REQUIRE_PATCHED = true;
      var orig = C.judgeItemRequire;
      C.judgeItemRequire = function (sp) {
        var ok = false;
        try { ok = orig.apply(this, arguments); } catch (e) {}
        if (ok) return true;
        try {
          var Rm = requireFn("RoleBaseInfo");
          var R = Rm && Rm.RoleBaseInfo;
          if (!R || typeof R.getItemNum !== "function") return ok;
          var IMm = requireFn("InventoryModel");
          var IM = IMm && (IMm.InventoryModel || IMm.default);
          var parts = String(sp || "").split("|");
          for (var i = 0; i < parts.length; i++) {
            var a = parts[i].split(",");
            var id = Number(a[0]) || 0;
            var need = Number(a[1]) || 0;
            if (!id || need <= 0) continue;
            var num = Number(R.getItemNum(id)) || 0;
            if (num >= need) continue;
            // 装备可能已经穿上，getItemNum/equipNum 会少算一件；直接数
            // equipmentDic 里的所有副本，保证任务能交。
            try {
              if (IM && IM.equipmentDic && IM.equipmentDic[id]) {
                num += Number(IM.equipmentDic[id].num) || 0;
              }
              if (IM && typeof IM.getSpecEqArrByItemID === "function") {
                var arr = IM.getSpecEqArrByItemID(id);
                if (arr) num += arr.length;
              }
            } catch (e3) {}
            if (num < need) return false;
          }
          return true;
        } catch (e2) {
          return ok;
        }
      };
      console.log("[harness] task item require fallback ready");
      return true;
    }
    setInterval(patchTaskItemRequire, 1500);

    // 口诀抽奖/商店购买后，立即刷新本地口诀背包，不必重登。
    var knackBagPatched = false;
    function patchKnackBag() {
      if (knackBagPatched) return true;
      var mc = requireFn("MessageCenter");
      var MC = mc && mc.MessageCenter;
      if (!MC) return false;
      knackBagPatched = true;
      var apply = function (payload) {
        if (!payload || !Array.isArray(payload.knackBag)) return;
        try {
          var mod = requireFn("SkillKnackModel");
          var model = mod && (mod.SkillKnackModel || mod.default || mod);
          if (model && typeof model.resetKnack === "function") model.resetKnack(payload.knackBag);
        } catch (e) {}
      };
      MC.on("User.knackLottery", function (n, o) { apply(o); }, null);
      MC.on("User.skillTrickExchangeIndex", function (n, o) { apply(o); }, null);
      MC.on("User.skillGrasp", function (n, o) { apply(o); }, null);
      MC.on("User.resolveKnack", function (n, o) { apply(o); }, null);
      MC.on("User.batchResolveKnack", function (n, o) { apply(o); }, null);
      return true;
    }

    // 制作/重铸完成后，服务端返回的 equipObj 需要立即写回客户端装备字典。
    // 部分端点不会自动分发 eqch note，这里显式处理并刷新制作列表。
    var craftEquipPatched = false;
    function patchCraftingEquip() {
      if (craftEquipPatched) return true;
      var mcMod = requireFn("MessageCenter");
      var mc = mcMod && mcMod.MessageCenter;
      var invMod = requireFn("InventoryModel");
      var IM = invMod && invMod.InventoryModel;
      if (!mc || !IM || typeof IM.parseEqData !== "function") return false;
      craftEquipPatched = true;
      var apply = function (payload, notify) {
        if (!payload || payload.eRet !== 1 || !payload.equipObj) return;
        try { IM.parseEqData(payload.equipObj); } catch (e) {}
        if (notify) {
          try {
            var CF = requireFn("CFMgr");
            var LM = requireFn("LangMgr");
            for (var uid in payload.equipObj) {
              var data = payload.equipObj[uid];
              if (!Array.isArray(data)) continue;
              var item = CF && CF.getItem(data[1], "item");
              var name = item && LM ? LM.getText(item.Name) : ("装备" + data[1]);
              var count = Object.keys(data[2] || {}).length;
              var quality = { 3: "B", 4: "A", 5: "S" }[count] || "";
              var msg = "重铸完成：" + name + (quality ? (" 变为 " + quality + " 品质") : "") +
                "\n已放回装备背包。";
              (function (text) {
                setTimeout(function () {
                  try {
                    var A = requireFn("Alert");
                    var alert = A && (A.default || A.Alert || A);
                    if (alert && typeof alert.show === "function") alert.show(text);
                  } catch (e) {}
                }, 300);
              })(msg);
            }
          } catch (e) {}
        }
        setTimeout(function () {
          try { mc.dispatch("END_CAST_EVENT", payload); } catch (e) {}
        }, 0);
      };
      mc.on("User.endCast", function (n, o) { apply(o, true); }, null);
      mc.on("User.endMake", function (n, o) { apply(o, false); }, null);
      mc.on("User.endMakeMedicine", function (n, o) { apply(o, false); }, null);
      return true;
    }

    // 琅琊山顶（map 1153）新增 NPC：青龙坛主-岁。
    // 直接用原生 NPC（990001 / NPC64），点击后走原版 ConvstnBoard：交流 / 查看 / 战斗。
    var LANGYA_SUIXIANG_MAP = 1153;
    // ★ NPC 站位：改这两个数字即可（地图坐标，x 向右增大，y 向上增大）。
    var LANGYA_SUIXIANG_POS = { x: 640, y: 960 };
    var langyaSuixiangNpc = null;
    var langyaSuixiangScene = null;
    // 青龙坛主-岁：每天 08:00~08:30 出现，当天击败一次后消失到第二天。
    // 调试时可在控制台执行 window.__LANGYA_SUIXIANG_FORCE__ = true 跳过限制。
    function langyaSuixiangDayKey() {
      var d = new Date();
      return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
    }
    function langyaSuixiangInWindow() {
      if (window.__LANGYA_SUIXIANG_FORCE__ === true) return true;
      var d = new Date();
      var mins = d.getHours() * 60 + d.getMinutes();
      return mins >= 8 * 60 && mins < 8 * 60 + 30;
    }
    function langyaSuixiangDefeatedToday() {
      if (window.__LANGYA_SUIXIANG_FORCE__ === true) return false;
      try {
        return localStorage.getItem("langyaSuixiangDefeat") === langyaSuixiangDayKey();
      } catch (e) {
        return false;
      }
    }
    function markLangyaSuixiangDefeated() {
      try { localStorage.setItem("langyaSuixiangDefeat", langyaSuixiangDayKey()); } catch (e) {}
    }
    function destroyLangyaSuixiangNpc() {
      var old = langyaSuixiangNpc;
      var oldScene = langyaSuixiangScene;
      langyaSuixiangNpc = null;
      langyaSuixiangScene = null;
      if (!old) return;
      try {
        if (oldScene) {
          var ix = oldScene._displayList ? oldScene._displayList.indexOf(old) : -1;
          if (ix >= 0) oldScene._displayList.splice(ix, 1);
          var ob = old.getComponent && old.getComponent("ObjectBase");
          if (ob && oldScene._sceneObjDic && oldScene._sceneObjDic.delete) {
            oldScene._sceneObjDic.delete(ob.sceneID);
          }
        }
      } catch (e) {}
      try { if (cc.isValid(old)) old.destroy(); } catch (e) {}
    }
    function patchLangyaSuixiangNpc() {
      try {
        var G = requireFn("GSceneMgr").GSceneMgr;
        var mapId = Number(G.getCurSceneID()) || 0;
        if (mapId !== LANGYA_SUIXIANG_MAP) {
          destroyLangyaSuixiangNpc();
          return true;
        }
        if (!langyaSuixiangInWindow() || langyaSuixiangDefeatedToday()) {
          destroyLangyaSuixiangNpc();
          return true;
        }
        if (langyaSuixiangNpc && cc.isValid(langyaSuixiangNpc)) return true;
        var scene = sequelScene();
        if (!scene || typeof scene.add2Scene !== "function") return false;

        var NpcFactory = requireFn("NpcFactory").NpcFactory;
        if (!NpcFactory || typeof NpcFactory.createSceneObj !== "function") return false;
        var node = NpcFactory.createSceneObj({ id: SUIXIANG_BOSS_ID });
        if (!node) return false;
        var comp = null;
        try { comp = node.getComponent("NPC64") || node.getComponent("NormalNpc"); } catch (e) {}
        if (!comp) {
          try { node.destroy(); } catch (e) {}
          return false;
        }
        // 原生 NPC 会按 npc.ModelID 去加载 npcs/xxx 并覆盖贴图；
        // 这里把这几个入口锁掉，贴图只保留 sui.png。
        comp.getImagePng = function () { return ""; };
        comp.setImg = function () {};
        comp.changeNpcModel = function () {};
        comp.resetNpcModel = function () {};
        comp.setShowTipState = function () {};
        if (comp.tipSpr) comp.tipSpr.active = false;
        if (comp.fAct) comp.fAct.active = false;

        node.setPosition(LANGYA_SUIXIANG_POS.x, LANGYA_SUIXIANG_POS.y);
        scene.add2Scene(node);

        var mapGroup = 1;
        try {
          var LM = requireFn("LayerMask");
          var masks = LM && (LM.LayerMask || LM.default);
          if (masks && typeof masks.map === "number") mapGroup = masks.map;
        } catch (e) {}
        setTimeout(function () {
          try {
            if (!cc.isValid(node) || !comp.spriteNode) return;
            if (comp.tipSpr) comp.tipSpr.active = false;
            if (comp.fAct) comp.fAct.active = false;
            var spriteNode = comp.spriteNode;
            spriteNode.groupIndex = mapGroup;
            spriteNode.setAnchorPoint(0.5, 0.5);
            spriteNode.setScale(1, 1);
            spriteNode.setContentSize(620, 500);
            suixiangNoBgTexture("/suixiang/sui.png").then(function (tex) {
              if (!tex || !cc.isValid(node) || !cc.isValid(spriteNode)) return;
              var sp = spriteNode.getComponent(cc.Sprite);
              if (!sp) return;
              sp.trim = false;
              sp.sizeMode = cc.Sprite.SizeMode.CUSTOM;
              sp.spriteFrame = new cc.SpriteFrame(tex);
            });
          } catch (e) {
            console.error("[langya] suixiang sprite failed", e);
          }
        }, 60);

        langyaSuixiangNpc = node;
        langyaSuixiangScene = scene;
        console.log("[langya] suixiang npc spawned", LANGYA_SUIXIANG_POS.x, LANGYA_SUIXIANG_POS.y);
        return true;
      } catch (e) {
        console.error("[langya] suixiang npc spawn failed", e);
        return false;
      }
    }
    window.__patchLangyaSuixiangNpc = patchLangyaSuixiangNpc;

    // 原生对话框的「战斗」对 NPC64 会走 startBossFight；
    // 这里把 990001 改接到岁相多人 Boss 战。
    var suixiangBoardPatched = false;
    function patchSuixiangBoardBattle() {
      if (suixiangBoardPatched) return true;
      var mod = null;
      try { mod = requireFn("ConvstnBoard"); } catch (e) { return false; }
      var Board = mod && (mod.ConvstnBoard || mod.default);
      if (!Board || !Board.prototype || typeof Board.prototype.onBattleCallBack !== "function") return false;
      var original = Board.prototype.onBattleCallBack;
      Board.prototype.onBattleCallBack = function () {
        if (Number(this.npcID) === SUIXIANG_BOSS_ID) {
          try { this.closeConvstnBoard(); } catch (e) {}
          try {
            if (window.__harnessSuixiangBattle) window.__harnessSuixiangBattle();
          } catch (e) {}
          return;
        }
        return original.apply(this, arguments);
      };
      suixiangBoardPatched = true;
      console.log("[langya] suixiang board battle patched");
      return true;
    }
    window.__patchSuixiangBoardBattle = patchSuixiangBoardBattle;

    // 热更 skill_quality：4.x 里多出的 30 组武学领悟（金刚般若掌、玄冥神掌、
    // 真*降龙八荒掌、雄霸天下刀法、疾风刀法、全真剑法、金蛇剑法、夜叉棍法、
    // 游龙鞭法、女王鞭法…）在 2.4.7 startres 里没有，客户端领悟界面会直接缺项。
    var skillQualityExtra = null;
    try {
      fetch("/src/skill_quality_extra.json", { cache: "no-store" })
        .then(function (r) { return r.json(); })
        .then(function (data) { skillQualityExtra = data; })
        .catch(function () {});
    } catch (e) {}
    function patchSkillQualityExtra() {
      if (!skillQualityExtra) return false;
      var CF = requireFn("CFMgr");
      if (!CF || typeof CF.getTable !== "function") return false;
      var Q = null;
      try { Q = CF.getTable("skill_quality"); } catch (e) { return false; }
      if (!Q) return false;
      for (var group in skillQualityExtra) {
        var src = skillQualityExtra[group];
        if (!src) continue;
        var arr = Q[group];
        if (!arr) { arr = []; Q[group] = arr; }
        for (var q = 1; q < src.length; q++) {
          if (src[q]) arr[q] = src[q];
        }
      }
      return true;
    }
    window.__patchSkillQualityExtra = patchSkillQualityExtra;

    // 热更口诀：新武学领悟对应的 skill_Trick 行同样在 4.x 里，
    // 2.4.7 startres 缺失会让领悟后的口诀栏为空。
    var skillTrickExtra = null;
    try {
      fetch("/src/skill_trick_extra.json", { cache: "no-store" })
        .then(function (r) { return r.json(); })
        .then(function (data) { skillTrickExtra = data; })
        .catch(function () {});
    } catch (e) {}
    function patchSkillTrickExtra() {
      if (!skillTrickExtra) return false;
      var CF = requireFn("CFMgr");
      if (!CF || typeof CF.getTable !== "function") return false;
      var T = null;
      try { T = CF.getTable("skill_Trick"); } catch (e) { return false; }
      if (!T) return false;
      for (var id in skillTrickExtra) {
        if (!T[id]) T[id] = skillTrickExtra[id];
      }
      return true;
    }
    window.__patchSkillTrickExtra = patchSkillTrickExtra;

    // 无量书阁 UI 的参悟武学列表是客户端用 skill_Trick_Drop 自己算的，
    // 只补服务端不够；这里把 4.x 新增的 50 行也注入客户端。
    var skillTrickDropExtra = null;
    try {
      fetch("/src/skill_trick_drop_extra.json", { cache: "no-store" })
        .then(function (r) { return r.json(); })
        .then(function (data) { skillTrickDropExtra = data; })
        .catch(function () {});
    } catch (e) {}
    function patchSkillTrickDropExtra() {
      if (!skillTrickDropExtra) return false;
      var CF = requireFn("CFMgr");
      if (!CF || typeof CF.getTable !== "function") return false;
      var T = null;
      try { T = CF.getTable("skill_Trick_Drop"); } catch (e) { return false; }
      if (!T) return false;
      for (var id in skillTrickDropExtra) {
        if (!T[id]) T[id] = skillTrickDropExtra[id];
      }
      return true;
    }
    window.__patchSkillTrickDropExtra = patchSkillTrickDropExtra;

    // 4.x 热更新的口诀名（无量书阁列表/奖励需要）在 2.4.7 startres 缺失。
    var langExtra = null;
    try {
      fetch("/src/lang_extra.json", { cache: "no-store" })
        .then(function (r) { return r.json(); })
        .then(function (data) { langExtra = data; })
        .catch(function () {});
    } catch (e) {}
    function patchLangExtra() {
      if (!langExtra) return false;
      var LM = requireFn("LangMgr");
      if (!LM || !LM.dic) return false;
      for (var id in langExtra) {
        if (LM.dic[id] === undefined) LM.dic[id] = langExtra[id];
      }
      return true;
    }
    window.__patchLangExtra = patchLangExtra;

    var timer = setInterval(function () {
      if (typeof cc === "undefined" || !cc.director || !cc.director.getScene()) return;
      patchRumorPanel();
      patchRumorModel();
      patchBundleFallback();
      patchHomeMain();
      patchNPCManager();
      patchSequelNpcSuppression();
      patchNoticeEconomy();
      patchRankModel();
      patchGrowthModel();
      patchHomeActiveToggle();
      patchHomeActiveUI();
      patchShopEntrances();
      patchMasterModel();
      patchUpMedicinalUI();
      patchScarRefresh();
      patchSkillGrasp();
      patchBloodEndTime();
      patchTrickLotteryBag();
      patchLvSwapPanel();
      patchMarryHouseMap();
      patchProposeFallback();
      patchMarryRobberTeam();
      patchWeddingGuests();
      patchProposeGate();
      patchMurongConfig();
      patchMurongDialogue();
      patchMurongTaskText();
      patchSequel();
      patchEquippedSkillDefaults();
      patchUltimateSkillsLive();
      patchLanghuanTower();
      patchTowerLifeGuard();
      patchTowerNpcScaling();
      patchWashAppearance();
      patchSequelTimeButton();
      patchSequelTimeFlow();
      patchSequelBubble();
      patchMpActorAnim();
      patchMpEffectPaths();
      patchMpMultiHit();
      patchMpBattleAutoAct();
      patchNpcMultiTeamBattle();
      patchLanPvp();
      patchTeamBattleStats();
      patchTeamBattleFashion();
      patchHiddenBossChance();
      patchBattleRewardFallback();
      patchEvilnessRefresh();
      patchHellCopyType();
      patchDaliAutoEnter();
      patchEquipmentInheritance();
      patchInheritNameSuffix();
      patchEvilnessChange();
      patchMonthCard();
      patchMonthCardRemainingTime();
      _n7Install();
      patchSkillAnimSpeed();
      patchDodgeStall();
      patchBamenNoSkeleton();
      patchMpUltimateButton();
      patchMpStorySkin();
      patchSuixiangTargets();
      patchSuixiangBoss();
      patchLangyaSuixiangNpc();
      patchSuixiangBoardBattle();
      patchSkillQualityExtra();
      patchSkillTrickExtra();
      patchSkillTrickDropExtra();
      patchLangExtra();
      patchMpEffectTimeout();
      checkSequelStory();
      if (window.__harnessZhanshenTick) {
        try { window.__harnessZhanshenTick(); } catch (e) { console.error("[zhanshen] tick", e); }
      }
      patchRebirthStory();
      patchWujiSkill();
      patchWujiUltimates();
      patchOfflineReport();
      patchFashionLimits();
      patchIvch();
      patchTaskItemRequire();
      patchKnackBag();
      patchCraftingEquip();
      var home = findComponentInScene("HomeMainUI");
      if (home) installHomeButtons(home);
    }, 500);
  })();
  // Local cheat panel for testing economy and martial-arts acquisition.
  (function setupCheatPanel() {
    var panel = document.getElementById("cheatPanel");
    var msg = document.getElementById("cheatMsg");
    if (!panel) return;
    function resetClientSequelMap() {
      try {
        var raw = localStorage.getItem("offline01");
        if (!raw) return;
        var data = JSON.parse(raw);
        // The native scene manager restores the last map from this blob.  A
        // story reset must not drop the player back into an old story map.
        data["_GS100001"] = JSON.stringify({
          spawnX: 592,
          spawnY: 750,
          savedMapID: "1130"
        });
        data["newItems100001"] = [];
        localStorage.setItem("offline01", JSON.stringify(data));
        for (var i = localStorage.length - 1; i >= 0; i--) {
          var key = localStorage.key(i);
          if (key && key.indexOf("sequelRetryBattle_") === 0) localStorage.removeItem(key);
        }
      } catch (e) {}
    }
    panel.addEventListener("click", function (event) {
      var button = event.target.closest ? event.target.closest("button[data-cheat]") : null;
      if (!button) return;
      var action = button.getAttribute("data-cheat");
      button.disabled = true;
      if (msg) msg.textContent = "处理中...";
      if (action === "suixiang") {
        if (window.__harnessSuixiangBattle) {
          window.__harnessSuixiangBattle().then(function (ok) {
            if (msg) msg.textContent = ok ? "岁相 Boss 战开始" : "请先进入游戏，或等待岁相资源加载";
          }).catch(function (e) {
            if (msg) msg.textContent = "岁相战失败: " + e;
          });
        } else if (msg) {
          msg.textContent = "岁相模块尚未加载";
        }
        button.disabled = false;
        return;
      }
      if (action === "storytest") resetClientSequelMap();
      if (action === "dali") {
        try {
          var gm = window.__require("GSceneMgr");
          var G = gm && (gm.GSceneMgr || gm.default || gm);
          if (G && typeof G.go2Scene === "function") {
            G.mode = 0;
            G.go2Scene(2142, cc.v3(1560, 1711));
            if (msg) msg.textContent = "已传送到大理城中心";
          } else if (msg) {
            msg.textContent = "场景管理器尚未加载";
          }
        } catch (e) {
          if (msg) msg.textContent = "传送失败: " + e;
        }
        button.disabled = false;
        return;
      }
      if (action === "zhanshentest") {
        if (window.__harnessZhanshenStart) {
          window.__harnessZhanshenStart();
          if (msg) msg.textContent = "已重置；请自行走到大漠山谷入口（大漠边缘右侧）";
        } else if (msg) {
          msg.textContent = "战神戟法剧情模块尚未加载";
        }
        button.disabled = false;
        return;
      }
      if (action === "zhanshenreset") {
        if (window.__harnessZhanshenReset) window.__harnessZhanshenReset();
        if (msg) msg.textContent = "战神戟法剧情已重置";
        button.disabled = false;
        return;
      }
      if (action === "langhuanopen") {
        if (window.__harnessLanghuanOpen) {
          window.__harnessLanghuanOpen();
          if (msg) msg.textContent = "已打开琅嬛福地挑战";
        } else if (msg) {
          msg.textContent = "琅嬛福地组件尚未加载";
        }
        button.disabled = false;
        return;
      }
      if (action === "langhuanreset") {
        fetch("/cheat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "langhuanreset" })
        }).then(function () {
          if (msg) msg.textContent = "琅嬛福地进度已重置到第1层";
          button.disabled = false;
        }).catch(function (e) {
          if (msg) msg.textContent = "失败: " + e;
          button.disabled = false;
        });
        return;
      }
      if (action === "langhuanelite" || action === "langhuanpanda") {
        fetch("/cheat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: action })
        }).then(function () {
          if (window.__harnessLanghuanOpen) window.__harnessLanghuanOpen();
          if (msg) {
            msg.textContent = action === "langhuanelite"
              ? "已设置第41层奇遇测试，点击挑战后先击败守卫再点奇遇NPC"
              : "已放入六种熊猫人信物，点击挑战后下一层会触发熊猫人事件";
          }
          button.disabled = false;
        }).catch(function (e) {
          if (msg) msg.textContent = "失败: " + e;
          button.disabled = false;
        });
        return;
      }
      if (action === "langhuan") {
        fetch("/cheat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "langhuan" })
        }).then(function (r) { return r.json(); }).then(function () {
          // The /cheat response updated save.json; mirror the task flags in the
          // live client so the 11047 statue is replaced by the 11048 stone
          // immediately, then walk into 2038.
          try {
            var R = window.__require("RoleBaseInfo").RoleBaseInfo;
            R.finishTaskObj = R.finishTaskObj || {};
            ["210200", "210210", "210220", "210230"].forEach(function (id) {
              R.finishTaskObj[id] = 1;
            });
          } catch (e) {}
          try {
            var G = window.__require("GSceneMgr").GSceneMgr;
            var p = G.go2Scene(2038, cc.v3(360, 760));
            var done = function () {
              if (msg) msg.textContent = "已到达琅嬛福地，点击神像前的石头开始挑战";
              button.disabled = false;
            };
            if (p && p.then) p.then(done).catch(done); else done();
          } catch (e) {
            if (msg) msg.textContent = "传送失败: " + e;
            button.disabled = false;
          }
        }).catch(function (e) {
          if (msg) msg.textContent = "失败: " + e;
          button.disabled = false;
        });
        return;
      }
      if (action === "sequelreset") {
        resetClientSequelMap();
        fetch("/api/sequel", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "reset" })
        }).then(function () { }).catch(function (e) {
          if (msg) msg.textContent = "失败: " + e;
          button.disabled = false;
        });
        return;
      }
      fetch("/cheat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: action })
      }).then(function (r) { return r.json(); }).then(function (j) {
        if (msg) {
          msg.textContent = "完成 金条:" + j.gold + " 银两:" + j.coins +
            " 经验:" + j.exp + " 潜能:" + j.potential +
            " 九转混元丹:" + j.pills + " 武学:" + j.skills;
        }
        /* reload removed by cheat patch */
      }).catch(function (e) {
        if (msg) msg.textContent = "失败: " + e;
        button.disabled = false;
      });
    });
  })();
})();

// ---------------------------------------------------------------------------
// ?????web ??? scripts / scripts3 ???? RogueModel ?????
// ?????scripts ????? UI?scripts3 ???? nowTrunkData????
// ????????? td ????????????? NPC ???
// ---------------------------------------------------------------------------
(function patchRogueSharedState() {
  "use strict";
  if (window.__rogueSharedStatePatched) return;
  var timer = setInterval(function () {
    if (typeof window.__require !== "function") return;
    var mod;
    try { mod = window.__require("MessageCenter"); } catch (e) { return; }
    var mc = mod && (mod.MessageCenter || mod.default);
    if (!mc || typeof mc.dispatch !== "function") return;
    if (mc.__rogueSharedStatePatched) { clearInterval(timer); return; }
    var captureModel = function () {
      if (window.__ROGUE_MODEL__) return;
      try {
        mc.dict.forEach(function (list, event) {
          if (!/Rogue/i.test(String(event || ""))) return;
          var arr = Array.isArray(list) ? list : (list && list.list) || [];
          for (var i = 0; i < arr.length; i++) {
            var item = arr[i];
            var target = item && (item.target || item[1] || item.ctx);
            if (target && target.trunkType && target.setEnterData) {
              window.__ROGUE_MODEL__ = target;
              return;
            }
          }
        });
      } catch (e) {}
    };
    captureModel();
    var findRogueComp = function (cls) {
      var hit = null;
      try {
        var scene = cc.director.getScene();
        var walk = function (n) {
          if (hit) return;
          var comps = n._components || [];
          for (var i = 0; i < comps.length; i++) {
            if (comps[i] && comps[i].__classname__ === cls) { hit = comps[i]; return; }
          }
          var kids = n.children || [];
          for (var j = 0; j < kids.length; j++) walk(kids[j]);
        };
        if (scene) walk(scene);
      } catch (e) {}
      return hit;
    };
    var placeRogueStone = function () {
      try {
        var state = window.__ROGUE_STATE__ || {};
        var trunkType = Number(state.trunkType) || 0;
        // 只在战斗/Boss/PVP关卡处理，准备地图、商店、事件地图不生成。
        if ([1001, 4001, 6001].indexOf(trunkType) < 0) return;
        var scene = cc.director.getScene();
        if (!scene) return;
        var player = null;
        var stones = [];
        var walk = function (n) {
          var comps = n._components || [];
          for (var i = 0; i < comps.length; i++) {
            var c = comps[i];
            if (!c) continue;
            if (c.__classname__ === "RogueMainAvatar") player = n;
            if (c.__classname__ === "HumanNpc" && Number(c._npcID) === 16073) stones.push(n);
          }
          var kids = n.children || [];
          for (var j = 0; j < kids.length; j++) walk(kids[j]);
        };
        walk(scene);
        if (!player) return;
        // 地图自带龙晶石：只激活，不移动，保持原版固定位置。
        if (stones.length) {
          for (var k = 0; k < stones.length; k++) stones[k].active = true;
          return;
        }
        // 地图没有龙晶石时才补一个，且只在首次加载时放固定位置，
        // 后续重试不再跟随玩家移动。
        var key = String(scene.uuid || scene.name) + ":" + String(state.mId || 0);
        if (window.__rogueStoneKey === key) return;
        try {
          var f = window.__require("NpcFactory").NpcFactory;
          var node = f.createSceneObj({ id: 16073 });
          if (node && player.parent) {
            player.parent.addChild(node);
            node.setPosition(player.x + 130, player.y + 90);
            node.active = true;
            window.__rogueStoneKey = key;
          }
        } catch (e) {}
      } catch (e) {}
    };
    var origDispatch = mc.dispatch;
    mc.dispatch = function (event, payload) {
      try {
        captureModel();
        if (payload && typeof payload === "object") {
          var td = null;
          if (payload.currentMapData && payload.currentMapData.td) td = payload.currentMapData.td;
          else if (payload.mapData && payload.mapData.td) td = payload.mapData.td;
          if (td) window.__ROGUE_STATE__ = td;
          // 初始化面板兜底：即使客户端 onChooseOption 中途抛错，也保证
          // 选外功后自动翻到身份页、选身份后自动关闭。
          if (event === "User.rogueEnterFloor" || event === "User.lastTimeRogueExplore" ||
              event === "User.startRogueExplore") {
            setTimeout(placeRogueStone, 1200);
            setTimeout(placeRogueStone, 2600);
            setTimeout(placeRogueStone, 4200);
            setTimeout(placeRogueStone, 6000);
          }
          if (event === "User.rogueInitDataOption" && payload.eRet === 1) {
            if (payload.initState === 2 && !payload.placeId) {
              setTimeout(function () {
                var ui = findRogueComp("RogueSelectInitUI");
                if (ui && ui.idx === 0 && payload.initData && payload.initData.length) {
                  try {
                    ui._list = payload.initData;
                    ui.changeAfter();
                  } catch (e) {}
                }
              }, 350);
            } else if (payload.placeId > 0) {
              setTimeout(function () {
                var ui = findRogueComp("RogueSelectInitUI");
                if (ui) { try { ui.selectEnd(); } catch (e) {} }
                var fn = findRogueComp("RogueFloorNpc");
                if (fn && fn.node) fn.node.active = true;
              }, 600);
            }
          }
        }
      } catch (e) {}
      return origDispatch.apply(this, arguments);
    };
    mc.__rogueSharedStatePatched = true;
    window.__rogueSharedStatePatched = true;
    clearInterval(timer);
  }, 100);
})();

// The retail client overrides cc.sys.getSafeAreaRect with a native call that
// returns device-pixel insets; in the web runtime that made cc.SafeArea lay the
// main HUD out at 1.75x size and push it off-screen.  Lock the API to the
// visible design area so every SafeArea/Widget uses the real screen bounds.
(function lockSafeAreaRect() {
  var tries = 0;
  var fullRect = function () {
    var s = cc.view.getVisibleSize();
    return cc.rect(0, 0, s.width, s.height);
  };
  var timer = setInterval(function () {
    if (window.cc && cc.sys) {
      try {
        Object.defineProperty(cc.sys, "getSafeAreaRect", {
          configurable: true,
          get: function () { return fullRect; },
          set: function () {}
        });
      } catch (e) {
        cc.sys.getSafeAreaRect = fullRect;
      }
      clearInterval(timer);
    } else if (++tries > 600) {
      clearInterval(timer);
    }
  }, 50);
})();

