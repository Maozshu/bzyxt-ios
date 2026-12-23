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
      var suixiangDataOk = installSuixiangData();
      if (baseOk && retailOk && crystalOk && effect79Ok && worldClockOk
        && signinOk && skillGroupOk && gaimingOk && customGiftsOk && suixiangDataOk) {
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
        // The native update is gated by scene.weatherLayer.  Offline maps
        // often have no weather layer, so the clock stayed at 辰时 forever.
        if (!this.scene || !this.scene.weatherLayer) {
          this.time += dt;
          if (this.time >= 1800) {
            this.time -= 1800;
            if (typeof this.setupHour === "function") this.setupHour();
          }
          return;
        }
        return original.apply(this, arguments);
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

    // circle_story has no matching row in the offline save, so
    // ReincarnatMgr.judgeCondition returns {} and enterRebirthDialog would
    // crash.  The skill-inheritance UI has already chosen the skills by then,
    // so finish the native cycle request directly.
    function patchRebirthStory() {
      var mgr = null;
      try { mgr = requireFn("ReincarnatMgr"); } catch (e) {}
      var reincarnat = mgr && mgr.ReincarnatMgr;
      if (!reincarnat || reincarnat.__murongRebirthPatched) return true;
      reincarnat.enterRebirthDialog = function () {
        try {
          requireFn("RebirthModel").RebirthModel.reqEndCycle();
        } catch (e) {
          console.error("[rebirth] reqEndCycle failed", e);
        }
      };
      reincarnat.__murongRebirthPatched = true;
      console.log("[harness] reincarnation story bypass patched");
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
      entrance: { file: "enemy_sfsui_01.png", scale: 3.2, sfx: "born.wav" },
      thunder: { file: "enemy_sfsui_12___MainTex__ray_72.png", scale: 2.6, sfx: "thunder.wav" },
      slash: { file: "enemy_sfsui_09___MainTex__flow_71.png", scale: 2.4, sfx: "tail.wav" },
      fire: { file: "enemy_sfsui_13___MainTex__smoke_35_02.png", scale: 3.0, sfx: "breath.wav" },
      devour: { file: "enemy_sfsui_11___MainTex__flow_154.png", scale: 2.8, sfx: "deepbreath.wav" },
      death: { file: "enemy_sfsui_30_04___MainTex__flow_13_m.png", scale: 3.2, sfx: "fire.wav" }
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
      suixiangLoadTexture("/suixiang/fx/" + info.file).then(function (tex) {
        if (!tex || !cc.isValid(actor.node)) return;
        var layer = actor.topLayer || actor.effectLayer ||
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
        node.zIndex = 50;
        cc.tween(node)
          .to(1.6, { opacity: 0, scale: scale * 1.8 })
          .call(function () { if (cc.isValid(node)) node.destroy(); })
          .start();
        // 全屏色闪 + 轻微震屏，保证技能特效明显可见。
        if (actor.btPanel && cc.isValid(actor.btPanel.node)) {
          try {
            var root = actor.btPanel.node;
            var flash = new cc.Node("suixiang_flash");
            flash.parent = root;
            flash.zIndex = 100;
            var g = flash.addComponent(cc.Graphics);
            var fill = kind === "thunder" ? cc.color(170, 215, 255, 160)
              : kind === "fire" ? cc.color(255, 120, 30, 150)
              : kind === "devour" ? cc.color(85, 20, 120, 170)
              : kind === "death" ? cc.color(255, 240, 220, 180)
              : cc.color(255, 255, 255, 120);
            g.fillColor = fill;
            g.rect(-360, -650, 720, 1300);
            g.fill();
            cc.tween(flash)
              .to(1.0, { opacity: 0 })
              .call(function () { if (cc.isValid(flash)) flash.destroy(); })
              .start();
            var p = root.position;
            cc.tween(root)
              .by(0.04, { position: cc.v3(5, 0, 0) })
              .by(0.08, { position: cc.v3(-10, 0, 0) })
              .by(0.04, { position: cc.v3(5, 0, 0) })
              .call(function () { if (cc.isValid(root)) root.setPosition(p); })
              .start();
          } catch (e) {}
        }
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
        bar.zIndex = 999;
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

    function suixiangFlash(actor, color, duration) {
      var root = suixiangRootOf(actor);
      if (!root) return;
      try {
        var flash = new cc.Node("suixiang_flash");
        flash.parent = root;
        flash.zIndex = 100;
        var g = flash.addComponent(cc.Graphics);
        g.fillColor = color || cc.color(255, 255, 255, 120);
        g.rect(-360, -650, 720, 1300);
        g.fill();
        cc.tween(flash)
          .to(duration || 0.6, { opacity: 0 })
          .call(function () { if (cc.isValid(flash)) flash.destroy(); })
          .start();
      } catch (e) {}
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
      suixiangLoadTexture("/suixiang/fx/enemy_sfsui_12___MainTex__ray_72.png").then(function (tex) {
        if (!tex || !cc.isValid(root)) return;
        var node = new cc.Node("suixiang_mouth_spark");
        node.parent = root;
        node.zIndex = 96;
        var sp = node.addComponent(cc.Sprite);
        sp.spriteFrame = new cc.SpriteFrame(tex);
        sp.sizeMode = cc.Sprite.SizeMode.CUSTOM;
        sp.trim = false;
        node.setContentSize(90, 90);
        node.setPosition(point);
        node.opacity = 230;
        cc.tween(node)
          .to(duration || 0.45, { scale: 1.8, opacity: 0 })
          .call(function () { if (cc.isValid(node)) node.destroy(); })
          .start();
        var arc = new cc.Node("suixiang_mouth_arc");
        arc.parent = root;
        arc.zIndex = 96;
        var g = arc.addComponent(cc.Graphics);
        g.strokeColor = cc.color(200, 235, 255, 230);
        g.lineWidth = 2;
        for (var i = 0; i < 5; i++) {
          var a = Math.random() * Math.PI * 2;
          var r = 18 + Math.random() * 30;
          g.moveTo(point.x, point.y);
          g.lineTo(point.x + Math.cos(a) * r, point.y + Math.sin(a) * r);
        }
        g.stroke();
        cc.tween(arc)
          .to(duration || 0.45, { opacity: 0 })
          .call(function () { if (cc.isValid(arc)) arc.destroy(); })
          .start();
        suixiangSfx("thunder.wav");
      }).catch(function () {});
    }

    function suixiangSkyBolt(actor, target) {
      var root = suixiangRootOf(actor);
      if (!root) return;
      var point = suixiangTargetPoint(actor, target, 30);
      try {
        var node = new cc.Node("suixiang_sky_bolt");
        node.parent = root;
        node.zIndex = 96;
        var g = node.addComponent(cc.Graphics);
        var topY = point.y + 620;
        g.moveTo(point.x, topY);
        for (var i = 1; i <= 6; i++) {
          var yy = topY - (620 / 6) * i;
          g.lineTo(point.x + (Math.random() * 40 - 20), yy);
        }
        g.lineTo(point.x, point.y);
        g.strokeColor = cc.color(215, 240, 255, 255);
        g.lineWidth = 7;
        g.stroke();
        g.strokeColor = cc.color(120, 170, 255, 150);
        g.lineWidth = 18;
        g.stroke();
        cc.tween(node)
          .to(0.5, { opacity: 0 })
          .call(function () { if (cc.isValid(node)) node.destroy(); })
          .start();
      } catch (e) {}
      suixiangBurst(root, point, suixiangRangedInfo(990102));
      suixiangFlash(actor, cc.color(180, 220, 255, 120), 0.45);
      suixiangShake(actor);
      suixiangSfx("thunder.wav");
    }

    function suixiangSpike(actor, target) {
      var root = suixiangRootOf(actor);
      if (!root) return;
      var point = suixiangTargetPoint(actor, target, 0);
      suixiangLoadTexture("/suixiang/fx/enemy_sfsui_block_02___MainTex__dilie_07.png").then(function (tex) {
        if (!tex || !cc.isValid(root)) return;
        var crack = new cc.Node("suixiang_crack");
        crack.parent = root;
        crack.zIndex = 92;
        var sp = crack.addComponent(cc.Sprite);
        sp.spriteFrame = new cc.SpriteFrame(tex);
        sp.sizeMode = cc.Sprite.SizeMode.CUSTOM;
        sp.trim = false;
        crack.setContentSize(180, 140);
        crack.setPosition(point.x, point.y + 10);
        crack.opacity = 220;
        cc.tween(crack)
          .to(0.55, { opacity: 0 })
          .call(function () { if (cc.isValid(crack)) crack.destroy(); })
          .start();
      }).catch(function () {});
      try {
        var spike = new cc.Node("suixiang_spike");
        spike.parent = root;
        spike.zIndex = 94;
        spike.setPosition(point);
        var g = spike.addComponent(cc.Graphics);
        g.fillColor = cc.color(94, 80, 66);
        g.strokeColor = cc.color(28, 20, 16);
        g.lineWidth = 3;
        var specs = [[0, 178, 27], [-48, 112, 20], [48, 100, 18]];
        for (var i = 0; i < specs.length; i++) {
          var sx = specs[i][0], hh = specs[i][1], hw = specs[i][2];
          g.moveTo(sx - hw, 0);
          g.lineTo(sx, hh);
          g.lineTo(sx + hw, 0);
          g.close();
        }
        g.fill();
        g.stroke();
        // 左侧高光，避免看起来像纯黑三角形。
        g.fillColor = cc.color(160, 142, 114, 175);
        for (var j = 0; j < specs.length; j++) {
          var hx = specs[j][0], hy = specs[j][1], hwid = specs[j][2];
          g.moveTo(hx - hwid * 0.62, 0);
          g.lineTo(hx, hy - 8);
          g.lineTo(hx - hwid * 0.12, 0);
          g.close();
        }
        g.fill();
        // 地裂处的红热光。
        g.strokeColor = cc.color(255, 120, 60, 210);
        g.lineWidth = 5;
        g.ellipse(0, 2, 64, 17);
        g.stroke();
        spike.setScale(1, 0.01);
        cc.tween(spike)
          .to(0.16, { scaleY: 1 })
          .call(function () {
            suixiangBurst(root, cc.v2(point.x, point.y + 40), suixiangRangedInfo(990102));
            suixiangShake(actor);
          })
          .start();
        cc.tween(spike)
          .delay(0.75)
          .to(0.35, { opacity: 0 })
          .call(function () { if (cc.isValid(spike)) spike.destroy(); })
          .start();
      } catch (e) {}
      suixiangSfx("tail.wav");
    }

    function suixiangChargeTail(actor, duration) {
      var root = suixiangRootOf(actor);
      if (!root) return;
      var point = suixiangBonePoint(actor, "C_Tail", cc.v3(-80, -40));
      try {
        var node = new cc.Node("suixiang_tail_charge");
        node.parent = root;
        node.zIndex = 93;
        node.setPosition(point);
        var g = node.addComponent(cc.Graphics);
        g.strokeColor = cc.color(210, 70, 60, 230);
        g.lineWidth = 4;
        g.circle(0, 0, 42);
        g.stroke();
        cc.tween(node)
          .to(0.25, { scale: 1.4, opacity: 120 })
          .to(0.25, { scale: 1, opacity: 255 })
          .union()
          .repeat(3)
          .call(function () { if (cc.isValid(node)) node.destroy(); })
          .start();
      } catch (e) {}
    }

    function suixiangTailFrame(actor) {
      if (SUIXIANG_TAIL_SF) return SUIXIANG_TAIL_SF;
      try {
        var sd = actor && actor.__suixiangSpine && actor.__suixiangSpine.skeletonData;
        if (!sd || !sd.textureNames || !sd.textures) return null;
        var idx = -1;
        for (var i = 0; i < sd.textureNames.length; i++) {
          if (/sfsui3\.png$/i.test(String(sd.textureNames[i]))) { idx = i; break; }
        }
        if (idx < 0 || !sd.textures[idx]) return null;
        // enemy_1526_sfsui3.png 里 C_Tail 的 atlas 区域（xy 2,112 512x512）。
        SUIXIANG_TAIL_SF = new cc.SpriteFrame(
          sd.textures[idx],
          new cc.Rect(2, 2, 295, 398),
          false,
          cc.v2(0, 0),
          cc.size(295, 398)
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
      try {
        var node = new cc.Node("suixiang_sky_tail");
        node.parent = root;
        node.zIndex = 96;
        var tailFrame = suixiangTailFrame(actor);
        if (tailFrame) {
          // 直接用岁相自己的尾部贴图，从画面顶部垂下。
          var sprite = node.addComponent(cc.Sprite);
          sprite.spriteFrame = tailFrame;
          sprite.sizeMode = cc.Sprite.SizeMode.CUSTOM;
          sprite.trim = false;
          node.setContentSize(260, 900);
        } else {
          // 极端情况下贴图未就绪，退回简化尾形。
          var g = node.addComponent(cc.Graphics);
          g.fillColor = cc.color(38, 26, 38, 242);
          g.strokeColor = cc.color(232, 92, 70, 235);
          g.lineWidth = 3;
          g.moveTo(-26, 0);
          g.bezierCurveTo(-64, -190, 26, -430, -14, -860);
          g.lineTo(16, -860);
          g.bezierCurveTo(44, -430, 38, -190, 26, 0);
          g.close();
          g.fill();
          g.stroke();
          node.setContentSize(60, 900);
        }
        node.setPosition(point.x, point.y + 1100);
        cc.tween(node)
          .to(0.24, { position: cc.v3(point.x, point.y + 450) })
          .call(function () {
            suixiangBurst(root, point, suixiangRangedInfo(990103));
            suixiangFlash(actor, cc.color(255, 110, 80, 150), 0.5);
            suixiangShake(actor);
            suixiangSfx("tail.wav");
          })
          .delay(0.22)
          .to(0.35, { opacity: 0 })
          .call(function () { if (cc.isValid(node)) node.destroy(); })
          .start();
      } catch (e) {}
    }

    function suixiangLaser(actor, targets, duration) {
      var root = suixiangRootOf(actor);
      if (!root) return;
      var mouth = suixiangBonePoint(actor, "C_Muzzle", cc.v3(-190, 80));
      var beams = [];
      for (var i = 0; i < targets.length; i++) {
        var to = suixiangTargetPoint(actor, targets[i], 50);
        try {
          var beam = new cc.Node("suixiang_laser");
          beam.parent = root;
          beam.zIndex = 95;
          var g = beam.addComponent(cc.Graphics);
          g.moveTo(mouth.x, mouth.y);
          g.lineTo(to.x, to.y);
          // 外层光晕 -> 红色光束 -> 白热核心。
          g.strokeColor = cc.color(255, 150, 70, 90);
          g.lineWidth = 32;
          g.stroke();
          g.strokeColor = cc.color(255, 70, 40, 235);
          g.lineWidth = 12;
          g.stroke();
          g.strokeColor = cc.color(255, 245, 210, 245);
          g.lineWidth = 4;
          g.stroke();
          beams.push(beam);
        } catch (e) {}
        suixiangBurst(root, to, suixiangRangedInfo(990104));
      }
      suixiangBurst(root, mouth, suixiangRangedInfo(990104));
      var holder = new cc.Node("suixiang_laser_holder");
      holder.parent = root;
      cc.tween(holder)
        .delay(duration || 1.2)
        .call(function () {
          for (var i = 0; i < beams.length; i++) {
            if (cc.isValid(beams[i])) beams[i].destroy();
          }
          if (cc.isValid(holder)) holder.destroy();
        })
        .start();
      suixiangSfx("breath.wav");
    }

    function suixiangEyeGlow(actor) {
      var root = suixiangRootOf(actor);
      if (!root) return;
      var eye = suixiangBonePoint(actor, "C_Eye", cc.v3(-210, 50));
      try {
        var node = new cc.Node("suixiang_eye_glow");
        node.parent = root;
        node.zIndex = 96;
        node.setPosition(eye);
        var g = node.addComponent(cc.Graphics);
        g.fillColor = cc.color(255, 240, 150, 255);
        g.circle(0, 0, 22);
        g.fill();
        g.fillColor = cc.color(255, 255, 255, 200);
        g.circle(0, 0, 10);
        g.fill();
        cc.tween(node)
          .to(0.25, { scale: 2.2, opacity: 0 })
          .call(function () { if (cc.isValid(node)) node.destroy(); })
          .start();
      } catch (e) {}
    }

    function suixiangChargeOrb(actor, duration) {
      var root = suixiangRootOf(actor);
      if (!root) return;
      var mouth = suixiangBonePoint(actor, "C_Muzzle", cc.v3(-190, 80));
      try {
        var node = new cc.Node("suixiang_orb");
        node.parent = root;
        node.zIndex = 95;
        node.setPosition(mouth);
        node.setScale(0.3);
        var g = node.addComponent(cc.Graphics);
        g.fillColor = cc.color(255, 220, 120, 235);
        g.circle(0, 0, 34);
        g.fill();
        g.fillColor = cc.color(255, 255, 230, 160);
        g.circle(0, 0, 20);
        g.fill();
        cc.tween(node)
          .to(duration || 1.1, { scale: 1.7 })
          .start();
        actor.__suixiangOrb = node;
      } catch (e) {}
    }

    function suixiangExplosion(actor, targets) {
      var root = suixiangRootOf(actor);
      if (!root) return;
      var mouth = suixiangBonePoint(actor, "C_Muzzle", cc.v3(-190, 80));
      if (actor.__suixiangOrb) {
        try { actor.__suixiangOrb.destroy(); } catch (e) {}
        actor.__suixiangOrb = null;
      }
      suixiangFlash(actor, cc.color(255, 230, 180, 185), 0.95);
      try {
        var ring = new cc.Node("suixiang_ring");
        ring.parent = root;
        ring.zIndex = 97;
        ring.setPosition(mouth);
        var g = ring.addComponent(cc.Graphics);
        g.strokeColor = cc.color(255, 180, 80, 235);
        g.lineWidth = 12;
        g.circle(0, 0, 50);
        g.stroke();
        cc.tween(ring)
          .to(0.7, { scale: 5, opacity: 0 })
          .call(function () { if (cc.isValid(ring)) ring.destroy(); })
          .start();
      } catch (e) {}
      suixiangBurst(root, mouth, suixiangRangedInfo(990105));
      for (var i = 0; i < targets.length; i++) {
        suixiangBurst(root, suixiangTargetPoint(actor, targets[i], 40), suixiangRangedInfo(990105));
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
        // 普攻：吼叫 → 嘴中雷电 → 天降闪电打单个目标。
        var d1 = suixiangPlayBossAnim(actor, "Attack", false);
        total = Math.max(1.2, d1);
        actor.scheduleOnce(function () { suixiangMouthSpark(actor, 0.55); }, 0.35);
        actor.scheduleOnce(function () {
          for (var i = 0; i < targets.length; i++) suixiangSkyBolt(actor, targets[i]);
        }, 0.95);
      } else if (sid === 990102) {
        // 绝招1：头趴地 → 地面尖刺打单个目标。
        var d2 = suixiangPlayBossAnim(actor, "Skill_1", false);
        total = Math.max(1.4, d2);
        actor.scheduleOnce(function () {
          for (var i = 0; i < targets.length; i++) suixiangSpike(actor, targets[i]);
        }, 0.8);
      } else if (sid === 990103) {
        // 绝招2：头趴地、尾抬起蓄力 → 升空 → 尾部从天而降。
        var s1 = suixiangPlayBossAnim(actor, "Skill_2_Start", false);
        var loop = 1.2;
        var endDur = suixiangAnimDuration(actor, "Skill_2_End", 3.2);
        total = s1 + loop + endDur;
        actor.scheduleOnce(function () {
          suixiangPlayBossAnim(actor, "Skill_2_Loop", true);
          suixiangChargeTail(actor, loop);
        }, s1);
        actor.scheduleOnce(function () {
          suixiangPlayBossAnim(actor, "Skill_2_End", false);
        }, s1 + loop);
        actor.scheduleOnce(function () {
          for (var i = 0; i < targets.length; i++) suixiangSkyTail(actor, targets[i]);
        }, s1 + loop + 0.95);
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
            } else if (skill === 990102) {
              suixiangSetAnim(this.__suixiangSpine, "Skill_1", false);
              suixiangEffect(this, "thunder");
            } else if (skill === 990103) {
              suixiangSequence(this, ["Skill_2_Start", "Skill_2_Loop", "Skill_2_End"]);
              suixiangEffect(this, "slash");
            } else if (skill === 990104) {
              suixiangSequence(this, ["Skill_3_Start", "Skill_3_Loop", "Skill_3_End"]);
              suixiangEffect(this, "fire");
            } else if (skill === 990105) {
              suixiangSetAnim(this.__suixiangSpine, "Skill_4", false);
              suixiangEffect(this, "devour");
            } else {
              suixiangSetAnim(this.__suixiangSpine, "Attack", false);
            }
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

    function ensureStoryBattleSkills(entity) {
      if (!entity) return;
      try {
        if (!entity.skills) entity.skills = {};
        if (!entity.skillID2Level) entity.skillID2Level = {};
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
        if (!entity.skills[entity.qinggongSkillID]) {
          entity.qinggongSkillID = 7;
          try { entity.setEquippedSkill(2, 7); } catch (e) {}
        }
        if (!entity.skills[entity.neigongSkillID]) {
          entity.neigongSkillID = 8;
          try { entity.setEquippedSkill(3, 8); } catch (e) {}
        }
        if (!entity.skills[entity.attackSkillEquipped]) {
          entity.attackSkillEquipped = 1;
          try { entity.setEquippedSkill(4, 1); } catch (e) {}
        }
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
            ensureStoryBattleSkills(entity);
            return result;
          };
          var originalPlayer = MadGuard.createPlayerBattleEntity;
          if (typeof originalPlayer === "function") {
            MadGuard.createPlayerBattleEntity = function () {
              var entity = originalPlayer.apply(this, arguments);
              ensureStoryBattleSkills(entity);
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
      if (Number(sequelState.prologue) === 0 && !sequelUnlocked()) return;
      if (Number(sequelState.prologue) === 0) ensureSequelTask(900501);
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
      if (mapId === 1130 && Number(sequelState.prologue) === 0) {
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
      var originalStartNpcFight = BM.startNpcFight;
      BM.startNpcFight = function (fightData) {
        var mode = 0;
        try { mode = requireFn("GSceneMgr").GSceneMgr.mode; } catch (e) {}
        if (mode !== 2 || !fightData || !fightData.npcID) {
          return originalStartNpcFight.apply(this, arguments);
        }
        var npcRow = null;
        try { npcRow = CF.getItem(Number(fightData.npcID), "npc"); } catch (e) {}
        var savedFightArray = npcRow && Array.isArray(npcRow.fightarray) ? npcRow.fightarray : null;
        if (npcRow && savedFightArray && savedFightArray.length) npcRow.fightarray = [];
        var fightResult;
        try {
          fightResult = originalStartNpcFight.apply(this, arguments);
        } finally {
          if (npcRow && savedFightArray) npcRow.fightarray = savedFightArray;
        }
        return fightResult;
      };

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
      patchMpUltimateButton();
      patchMpStorySkin();
      patchSuixiangTargets();
      patchSuixiangBoss();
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
        }).then(function () { location.reload(); }).catch(function (e) {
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
        setTimeout(function () { location.reload(); }, 700);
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
