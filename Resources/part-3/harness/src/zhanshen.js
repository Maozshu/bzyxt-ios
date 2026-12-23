// ---------------------------------------------------------------------------
// 战神戟法剧情（大漠山谷 / 幻境军营）
//
// 数据文件：analysis/harness/zhanshen.json（由 tools/build_zhanshen.js 生成）
// 状态保存：save.json -> savedRole.zhanshen
// 场景：2290 大漠山谷、2295 大漠峡谷（使用 newziyuan 4.x 资源包里的官方
// 大漠地图；人物/帐篷/剧情路标仍由本文件生成）
// ---------------------------------------------------------------------------
(function () {
  "use strict";

  if (typeof window === "undefined") return;

  var Z = {
    data: null,
    dataLoading: false,
    state: null,
    stateLoading: false,
    merged: false,
    busy: false,
    pending: null,
    actors: {},
    props: {},
    corpses: [],
    gates: [],
    skull: null,
    stageRunning: 0,
    map: 0,
    taskEnsured: false,
    zeroRunning: false,
    battleRunning: false,
    portraitPatched: false,
    namePatched: false,
    narratorPatched: false,
    npcBattlePatched: false,
    npcModelPatched: false,
    forcedSkill: null,
    lastHint: 0
  };

  var ART = {
    lifeng: { file: "lifeng.png", scale: 0.28 },
    zhaoshu: { file: "zhaoshu.png", scale: 0.28 },
    zhangyuan: { file: "zhangyuan.png", scale: 0.28 },
    jiangjun: { file: "jiangjun.png", scale: 0.29 },
    huren: { file: "huren.png", scale: 0.28 },
    hurenjia: { file: "huren-jia.png", scale: 0.38 },
    hurenyi: { file: "huren-yi.png", scale: 0.28 },
    tent: { file: "tent.png", scale: 0.48 }
  };

  var PORTRAIT = {
    900301: "lifeng.png",
    900302: "zhaoshu.png",
    900303: "zhangyuan.png",
    900304: "jiangjun.png",
    900305: "huren-jia.png",
    900306: "huren-yi.png",
    900307: "huren.png",
    900312: "huren.png"
  };
  // 对话立绘高度：整体比原来的 300 略小；胡人甲原图很宽，单独再缩。
  var PORTRAIT_HEIGHT = {
    "huren-jia.png": 150,
    "huren-yi.png": 225,
    "huren.png": 225,
    "jiangjun.png": 245
  };
  var PORTRAIT_DEFAULT_HEIGHT = 240;

  var D = {
    intro: 882001,
    afterBattle: 882002,
    illusionCamp: 882003,
    dawn: 882004,
    patrol: 882005,
    headache: 882006,
    noon: 882007,
    afternoon: 882008,
    dinner: 882009,
    night: 882010,
    attack: 882011,
    aftermath: 882012,
    general1: 882013,
    general2: 882014,
    finale: 882015
  };

  var MAP_VALLEY = 2290;
  var MAP_CANYON = 2295;
  // 剧情人物使用真实 NPC（HumanNpc），可以点击、打开对话面板、进入战斗。
  var ACTOR_NPC = {
    lifeng: 900301,
    zhaoshu: 900302,
    zhangyuan: 900303,
    jiangjun: 900304,
    hurenjia: 900305,
    hurenyi: 900306,
    huren: 900307
  };
  // 这些说话人只显示上方对话框，不画立绘（旁白、胡人士兵、传令兵）。
  // 胡人甲/乙仍保留立绘，只是尺寸缩小。
  var NO_PORTRAIT_NPC = { 900307: 1, 11630: 1 };
  // 每个剧情阶段需要等待到的时辰（1=卯，3=巳，5=未，7=酉，9=亥，10=子）。
  var STAGE_HOUR = { 2: 1, 4: 3, 5: 5, 6: 7, 7: 9, 8: 9 };
  var LIFENG_POS = { x: 560, y: 1010 };
  var CAMP_POS = { x: 600, y: 900 };
  var TENTS = [
    { x: 300, y: 1120, s: 1.0 },
    { x: 900, y: 1120, s: 1.0 },
    { x: 260, y: 780, s: 0.85 },
    { x: 940, y: 770, s: 0.85 },
    { x: 600, y: 1320, s: 1.1 }
  ];

  var artCache = {};
  var gateSeq = 0;

  function api() {
    return window.__harnessStoryApi || null;
  }

  function requireFn(name) {
    var a = api();
    return a ? a.require(name) : null;
  }

  function langText(id) {
    try {
      var L = requireFn("LangMgr");
      return L && L.getText ? String(L.getText(id)) : "";
    } catch (e) { return ""; }
  }

  function mapId() {
    var a = api();
    return a ? a.mapId() : 0;
  }

  function player() {
    var a = api();
    var scene = a && a.scene();
    return scene && scene.player ? scene.player : null;
  }

  function near(x, y, r) {
    var p = player();
    if (!p) return false;
    var dx = p.x - x;
    var dy = p.y - y;
    return Math.sqrt(dx * dx + dy * dy) <= (r || 170);
  }

  function alertText(text) {
    try {
      var A = requireFn("Alert");
      var alert = A && (A.default || A.Alert || A);
      if (alert && alert.show) alert.show(text);
    } catch (e) {}
  }

  // -------------------------------------------------------------------------
  // 配置注入
  // -------------------------------------------------------------------------
  function mergeConfig() {
    if (Z.merged) return true;
    if (!Z.data) return false;
    var CF = requireFn("CFMgr");
    if (!CF || !CF.dic || !CF.dic.npc) return false;
    function merge(table, rows) {
      if (!rows) return;
      if (!CF.dic[table]) CF.dic[table] = {};
      for (var id in rows) {
        if (Object.prototype.hasOwnProperty.call(rows, id)) CF.dic[table][id] = rows[id];
      }
    }
    merge("npc", Z.data.npc);
    merge("item", Z.data.item);
    merge("dialog", Z.data.dialog);
    merge("tasknew", Z.data.tasknew);
    merge("fightarray", Z.data.fightarray);
    var L = requireFn("LangMgr");
    if (L && L.dic && Z.data.lang) {
      for (var k in Z.data.lang) {
        if (Object.prototype.hasOwnProperty.call(Z.data.lang, k)) L.dic[k] = Z.data.lang[k];
      }
    }
    Z.merged = true;
    console.log("[zhanshen] config merged");
    return true;
  }

  function fetchData() {
    if (Z.dataLoading || Z.data) return;
    Z.dataLoading = true;
    fetch("/zhanshen.json", { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (json) { Z.data = json; Z.dataLoading = false; })
      .catch(function (e) {
        Z.dataLoading = false;
        console.error("[zhanshen] config fetch failed", e);
      });
  }

  function fetchState() {
    if (Z.stateLoading || Z.state) return;
    Z.stateLoading = true;
    fetch("/api/zhanshen", { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (json) {
        if (json && json.state) Z.state = json.state;
        Z.stateLoading = false;
      })
      .catch(function (e) {
        Z.stateLoading = false;
        console.error("[zhanshen] state fetch failed", e);
      });
  }

  function setState(stage, done) {
    Z.state = Z.state || {};
    Z.state.stage = Number(stage) || 0;
    if (typeof done === "number") Z.state.done = done;
    if (Z.state.stage >= 11) Z.state.done = 1;
    setTaskGuide(Z.state.stage);
    try {
      fetch("/api/zhanshen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "set",
          stage: Z.state.stage,
          done: Z.state.done || 0
        })
      }).catch(function () {});
    } catch (e) {}
  }

  function zsTask(action, nextId, doneId) {
    try {
      fetch("/api/zhanshen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: action || "task",
          nextId: nextId || 0,
          doneId: doneId || 0
        })
      }).catch(function () {});
    } catch (e) {}
  }

  function ensureTask() {
    if (Z.taskEnsured) return;
    var CF = requireFn("CFMgr");
    var RB = requireFn("RoleBaseInfo");
    RB = RB && RB.RoleBaseInfo;
    if (!CF || !RB) return;
    var row = CF.getItem(900601, "tasknew");
    if (!row) return;
    if (!RB.finishTaskObj) RB.finishTaskObj = {};
    if (RB.finishTaskObj[900601]) return;
    if (!RB.requireTaskObj) RB.requireTaskObj = {};
    if (!RB.requireTaskObj[900601]) {
      RB.requireTaskObj[900601] = {
        circleTaskObj: {},
        taskId: 900601,
        taskObj: row,
        taskState: 0
      };
      if (!Array.isArray(RB.taskOrder)) RB.taskOrder = [];
      if (RB.taskOrder.indexOf(900601) < 0) RB.taskOrder.push(900601);
      zsTask("task", 900601, 0);
    } else {
      // 旧存档里的 taskObj 可能是旧的 TaskType/Requiretips，直接换成本次注入的行。
      RB.requireTaskObj[900601].taskObj = row;
    }
    Z.taskEnsured = true;
    setTaskGuide(Number(Z.state && Z.state.stage) || 0);
  }

  function finishTask() {
    var RB = requireFn("RoleBaseInfo");
    RB = RB && RB.RoleBaseInfo;
    if (RB) {
      if (!RB.finishTaskObj) RB.finishTaskObj = {};
      RB.finishTaskObj[900601] = 1;
      if (RB.requireTaskObj) delete RB.requireTaskObj[900601];
      if (Array.isArray(RB.taskOrder)) {
        RB.taskOrder = RB.taskOrder.filter(function (id) { return Number(id) !== 900601; });
      }
    }
    zsTask("task", 0, 900601);
  }

  // 任务指引随剧情阶段变化。任务面板每次打开都会读取 tasknew.Requiretips，
  // 同时把场景里已经显示的旧指引文本替换掉，避免追踪栏停在第一句。
  function setTaskGuide(stage) {
    try {
      var CF = requireFn("CFMgr");
      var L = requireFn("LangMgr");
      if (!CF || !L || !Z.data || !Z.data.meta || !Z.data.meta.guide) return;
      var tid = Number(Z.data.meta.guide[String(stage)] || 0);
      var row = CF.getItem(900601, "tasknew");
      if (!tid || !row) return;
      var oldId = Number(row.Requiretips) || 0;
      if (oldId === tid) return;
      row.Requiretips = tid;
      var RB = requireFn("RoleBaseInfo");
      RB = RB && RB.RoleBaseInfo;
      if (RB && RB.requireTaskObj && RB.requireTaskObj[900601]) {
        RB.requireTaskObj[900601].taskObj = row;
      }
      var oldText = oldId ? L.getText(oldId) : "";
      var newText = L.getText(tid);
      if (!oldText || !newText || oldText === newText) return;
      var root = cc.director.getScene();
      if (!root) return;
      function walk(n) {
        var lb = n.getComponent && n.getComponent(cc.Label);
        if (lb && lb.string === oldText) {
          lb.string = newText;
          try { lb._forceUpdateRenderData(); } catch (e) {}
        }
        for (var i = 0; i < (n.children || []).length; i++) walk(n.children[i]);
      }
      walk(root);
    } catch (e) {}
  }

  // -------------------------------------------------------------------------
  // 立绘 / 场景贴图
  // -------------------------------------------------------------------------
  function loadArt(file, cb) {
    if (artCache[file]) { cb(artCache[file]); return; }
    var url = "/story/" + file;
    try {
      cc.assetManager.loadRemote(url, function (err, tex) {
        if (err || !tex) {
          console.error("[zhanshen] load art failed", file, err);
          cb(null);
          return;
        }
        artCache[file] = tex;
        cb(tex);
      });
    } catch (e) {
      try {
        cc.loader.load({ url: url, type: "png" }, function (err, tex) {
          if (err || !tex) { cb(null); return; }
          artCache[file] = tex;
          cb(tex);
        });
      } catch (e2) {
        console.error("[zhanshen] load art failed", file, e2);
        cb(null);
      }
    }
  }

  function mapGroup(node) {
    if (!node) return;
    var L = requireFn("LayerMask");
    var g = L && L.LayerMask && typeof L.LayerMask.map === "number" ? L.LayerMask.map : 1;
    function walk(n) {
      n.groupIndex = g;
      for (var i = 0; i < (n.children || []).length; i++) walk(n.children[i]);
    }
    walk(node);
  }

  function sceneObj() {
    var a = api();
    return a && a.scene();
  }

  function removeNode(node) {
    if (!node || !cc.isValid(node)) return;
    var scene = sceneObj();
    try {
      if (scene && scene.removeFromScene) scene.removeFromScene(node);
      else node.destroy();
    } catch (e) {
      try { node.destroy(); } catch (e2) {}
    }
  }

  function addProp(key, file, x, y, scale, label) {
    if (Z.props[key] && cc.isValid(Z.props[key])) return Z.props[key];
    var scene = sceneObj();
    if (!scene) return null;
    var node = new cc.Node("zs_prop_" + key);
    node.addComponent("ObjectBase");
    node.setAnchorPoint(0.5, 0);
    var artNode = new cc.Node("art");
    artNode.parent = node;
    artNode.setAnchorPoint(0.5, 0);
    var sp = artNode.addComponent(cc.Sprite);
    sp.sizeMode = cc.Sprite.SizeMode.CUSTOM;
    sp.trim = false;
    node.setPosition(x, y, 0);
    scene.add2Scene(node);
    mapGroup(node);
    loadArt(file, function (tex) {
      if (!tex || !cc.isValid(node)) return;
      sp.spriteFrame = new cc.SpriteFrame(tex);
      var s = scale || 1;
      var w = tex.width * s;
      var h = tex.height * s;
      artNode.setContentSize(w, h);
      if (label) {
        var labNode = new cc.Node("name");
        labNode.parent = node;
        var lab = labNode.addComponent(cc.Label);
        lab.string = label;
        lab.fontSize = 18;
        lab.lineHeight = 22;
        labNode.setPosition(0, h + 8);
        labNode.color = cc.color(255, 240, 200);
        try { labNode.addComponent(cc.LabelOutline).color = cc.color(40, 25, 10); } catch (e) {}
        mapGroup(node);
      }
    });
    Z.props[key] = node;
    return node;
  }

  function addActor(key, artKey, x, y, label, scaleOverride) {
    if (Z.actors[key] && cc.isValid(Z.actors[key])) {
      Z.actors[key].setPosition(x, y, 0);
      return Z.actors[key];
    }
    var npcID = ACTOR_NPC[artKey] || ACTOR_NPC[key];
    if (!npcID) return null;
    var scene = sceneObj();
    if (!scene) return null;
    // 使用游戏自己的 HumanNpc，保留点击、对话面板、战斗按钮等原版行为。
    var mod = requireFn("NpcFactory");
    var factory = mod && (mod.NpcFactory || mod.default);
    if (!factory || typeof factory.createSceneObj !== "function") return null;
    var node = factory.createSceneObj({ id: npcID });
    if (!node) return null;
    node.name = "zs_actor_" + key;
    node.setPosition(x, y, 0);
    scene.add2Scene(node);
    applyStorySkin(node, artKey);
    Z.actors[key] = node;
    return node;
  }

  // 真实 NPC 负责点击/面板/战斗，显示仍然使用剧情自己的 PNG 立绘。
  // 原生 HumanNpc 会在 onLoad/changeNpcModel 里重置 spriteNode，所以不直接
  // 改它的贴图，而是隐藏原生精灵，额外挂一个 zs_skin 立绘节点。
  function applyStorySkin(node, artKey) {
    var art = ART[artKey];
    if (!art) return;
    node.__zsArtKey = artKey;
    function apply() {
      if (!node || !cc.isValid(node)) return true;
      var npc = node.getComponent && node.getComponent("HumanNpc");
      var spriteNode = npc && npc.spriteNode;
      if (!spriteNode) return false;
      loadArt(art.file, function (tex) {
        if (!tex || !cc.isValid(node)) return;
        var skin = node.getChildByName("zs_skin");
        if (!skin) {
          skin = new cc.Node("zs_skin");
          node.addChild(skin);
          skin.setAnchorPoint(0.5, 0);
          skin.setPosition(0, 0);
          var sprite = skin.addComponent(cc.Sprite);
          sprite.sizeMode = cc.Sprite.SizeMode.CUSTOM;
          sprite.trim = false;
          skin.__zsSprite = sprite;
        }
        var sprite = skin.__zsSprite || skin.getComponent(cc.Sprite);
        if (!sprite) return;
        sprite.spriteFrame = new cc.SpriteFrame(tex);
        sprite.sizeMode = cc.Sprite.SizeMode.CUSTOM;
        sprite.trim = false;
        var displayW = tex.width * art.scale;
        var displayH = tex.height * art.scale;
        skin.setContentSize(displayW, displayH);
        // 点击判定仍然走 HumanNpc.testMethod 的 spriteNode，给它一个匹配的
        // 包围盒；原生精灵本身隐藏，不再显示模型。
        var npcScale = Math.abs(Number(spriteNode.scaleY) || Number(spriteNode.scaleX) || 0.5);
        if (spriteNode.setContentSize) {
          spriteNode.setContentSize(displayW / npcScale, displayH / npcScale);
        }
        spriteNode.active = false;
        skin.active = true;
      });
      return true;
    }
    if (!apply()) setTimeout(apply, 80);
    // 原生 NPC 可能晚一帧才初始化完 spriteNode。
    setTimeout(apply, 300);
  }

  function addCorpse(key, artKey, x, y, angle, scale, tint) {
    var scene = sceneObj();
    if (!scene) return;
    var node = new cc.Node("zs_corpse_" + key);
    node.addComponent("ObjectBase");
    node.setAnchorPoint(0.5, 0);
    var artNode = new cc.Node("art");
    artNode.parent = node;
    artNode.setAnchorPoint(0.5, 0);
    var sp = artNode.addComponent(cc.Sprite);
    sp.sizeMode = cc.Sprite.SizeMode.CUSTOM;
    sp.trim = false;
    var art = ART[artKey];
    if (!art) return;
    node.setPosition(x, y, 0);
    node.angle = angle || 0;
    scene.add2Scene(node);
    mapGroup(node);
    loadArt(art.file, function (tex) {
      if (!tex || !cc.isValid(node)) return;
      sp.spriteFrame = new cc.SpriteFrame(tex);
      var w = tex.width * (scale || 0.4);
      var h = tex.height * (scale || 0.4);
      artNode.setContentSize(w, h);
      if (tint) artNode.color = tint;
    });
    Z.corpses.push(node);
  }

  function hideActor(key) {
    var node = Z.actors[key];
    if (node && cc.isValid(node)) {
      removeNode(node);
    }
    delete Z.actors[key];
  }

  function hideAllActors() {
    for (var k in Z.actors) hideActor(k);
    for (var p in Z.props) {
      removeNode(Z.props[p]);
      delete Z.props[p];
    }
    for (var i = 0; i < Z.corpses.length; i++) removeNode(Z.corpses[i]);
    Z.corpses = [];
  }

  function spawnTents() {
    for (var i = 0; i < TENTS.length; i++) {
      var t = TENTS[i];
      addProp("tent" + i, "tent.png", t.x, t.y, ART.tent.scale * t.s, "");
    }
  }

  function removeSkull() {
    if (Z.skull && cc.isValid(Z.skull)) removeNode(Z.skull);
    Z.skull = null;
  }

  function flash(color, cb) {
    try {
      var LM = requireFn("LayerMgr");
      var parent = LM && LM.LayerMgr && LM.LayerMgr.topLayer;
      if (!parent) parent = cc.director.getScene();
      var node = new cc.Node("zs_flash");
      var g = node.addComponent(cc.Graphics);
      g.fillColor = color || cc.color(255, 255, 255, 255);
      g.rect(-3000, -3000, 6000, 6000);
      g.fill();
      node.zIndex = 100000;
      node.parent = parent;
      node.setPosition(0, 0);
      cc.tween(node)
        .to(0.9, { opacity: 0 })
        .call(function () { if (cc.isValid(node)) node.destroy(); if (cb) cb(); })
        .start();
      return true;
    } catch (e) {
      if (cb) cb();
      return false;
    }
  }

  // -------------------------------------------------------------------------
  // 对话
  // -------------------------------------------------------------------------
  function hasStoryDialog() {
    try {
      var pops = requireFn("PopUpMgr").PopUpMgr.getPopUps();
      for (var i = 0; i < pops.length; i++) {
        if (pops[i][0] && pops[i][0].name === "TaskFrameWork") return true;
      }
    } catch (e) {}
    return false;
  }

  function playDialog(dialogId, npcId, onDone) {
    if (Z.busy) return false;
    var a = api();
    if (!a) return false;
    Z.busy = true;
    var ok = a.dialog(dialogId, npcId || 0, function () {
      Z.busy = false;
      try { if (onDone) onDone(); } catch (e) { console.error("[zhanshen] dialog callback", e); }
    });
    if (!ok) {
      Z.busy = false;
      // 如果锁被上一次被强制关闭的对话占着，清掉后重试。
      if (!hasStoryDialog() && a.clearDialogLock) a.clearDialogLock();
      Z.pending = { id: dialogId, npc: npcId || 0, done: onDone };
      return false;
    }
    return true;
  }

  function runPending() {
    if (!Z.pending || Z.busy) return;
    var p = Z.pending;
    Z.pending = null;
    playDialog(p.id, p.npc, p.done);
  }

  // -------------------------------------------------------------------------
  // 战斗
  // -------------------------------------------------------------------------
  function forceSkill(on) {
    var UM = requireFn("UserModel");
    var e = UM && UM.UserModel && UM.UserModel.entity;
    if (!e) return;
    if (on) {
      if (!Z.forcedSkill) {
        Z.forcedSkill = {
          attack: e.attackSkillEquipped,
          type: e.skillTypeEquipped,
          fist: e.fistSkillEquipped
        };
      }
      e.attackSkillEquipped = 2559;
      e.skillTypeEquipped = 6;
      window.__ZS_FORCE_SKILL__ = 2559;
    } else {
      var s = Z.forcedSkill;
      if (s) {
        e.attackSkillEquipped = s.attack;
        e.skillTypeEquipped = s.type;
        e.fistSkillEquipped = s.fist;
      }
      Z.forcedSkill = null;
      window.__ZS_FORCE_SKILL__ = 0;
    }
  }

  function closeBattleUI() {
    try {
      var P = requireFn("PopUpMgr").PopUpMgr;
      var pops = P.getPopUps();
      for (var i = 0; i < pops.length; i++) {
        var name = pops[i][0] && pops[i][0].name;
        if (name === "normalBattle" || name === "BattlePanel" || name === "DeadNpc") {
          try { P.removePopUp(pops[i][0]); } catch (e) {}
        }
      }
    } catch (e) {}
  }

  function startBattle(bossId, allies, onWin, onLose) {
    var a = api();
    if (!a || Z.battleRunning) return;
    Z.battleRunning = true;
    forceSkill(true);
    // 剧情战斗前补满气血/内力，避免带着残血进入必败局。
    try {
      var UM = requireFn("UserModel");
      var e = UM && UM.UserModel && UM.UserModel.entity;
      if (e) {
        if (e.hp) e.hp.remaining = e.hp.finalValue || e.hp.limit;
        if (e.mp) e.mp.remaining = e.mp.limit;
      }
      // 不要替玩家开启自动战斗；进入剧情战斗默认手动。
      var RO = requireFn("RoleOtherInfo");
      if (RO && RO.RoleOtherInfo) RO.RoleOtherInfo.autoFightState = 0;
    } catch (err) {}
    var settled = false;
    function win() {
      if (settled) return;
      settled = true;
      Z.battleRunning = false;
      forceSkill(false);
      closeBattleUI();
      setTimeout(function () { if (onWin) onWin(); }, 500);
    }
    function lose() {
      if (settled) return;
      settled = true;
      Z.battleRunning = false;
      forceSkill(false);
      closeBattleUI();
      setTimeout(function () { if (onLose) onLose(); }, 500);
    }
    a.battle(bossId, allies || [], win, lose);
    // 不再用“超时=胜利”的兜底，否则玩家还没打完就会被强行推进剧情。
    // 只接受原生战斗结算回调的胜负结果；卡住时由玩家重试。
  }

  // -------------------------------------------------------------------------
  // 各阶段
  // -------------------------------------------------------------------------
  function clearGates() {
    for (var i = 0; i < Z.gates.length; i++) removeNode(Z.gates[i].node);
    Z.gates = [];
  }

  function spawnGate(key, x, y, label, targetMap, targetX, targetY) {
    for (var i = 0; i < Z.gates.length; i++) {
      if (Z.gates[i].key === key) return;
    }
    var scene = sceneObj();
    if (!scene) return;
    var node = new cc.Node("zs_gate_" + key);
    node.addComponent("ObjectBase");
    node.setAnchorPoint(0.5, 0.5);
    var g = node.addComponent(cc.Graphics);
    g.circle(0, 0, 38);
    g.fillColor = cc.color(255, 225, 120, 60);
    g.fill();
    g.circle(0, 0, 38);
    g.strokeColor = cc.color(255, 230, 150, 230);
    g.lineWidth = 3;
    g.stroke();
    g.circle(0, 0, 22);
    g.strokeColor = cc.color(255, 245, 190, 170);
    g.stroke();
    var labNode = new cc.Node("label");
    labNode.parent = node;
    var lab = labNode.addComponent(cc.Label);
    lab.string = label;
    lab.fontSize = 22;
    lab.lineHeight = 26;
    labNode.setPosition(0, 66);
    labNode.color = cc.color(255, 232, 140);
    try { labNode.addComponent(cc.LabelOutline).color = cc.color(60, 40, 10); } catch (e) {}
    node.setPosition(x, y, 0);
    scene.add2Scene(node);
    mapGroup(node);
    try {
      cc.tween(node).repeatForever(cc.tween().to(0.8, { scale: 1.08 }).to(0.8, { scale: 1 })).start();
    } catch (e) {}
    Z.gates.push({
      key: key, node: node, x: x, y: y,
      targetMap: targetMap, targetX: targetX || 600, targetY: targetY || 900
    });
  }

  function checkGates() {
    if (!Z.gates.length) return false;
    for (var i = 0; i < Z.gates.length; i++) {
      var gate = Z.gates[i];
      if (near(gate.x, gate.y, 95)) {
        var a = api();
        var targetMap = gate.targetMap;
        var tx = gate.targetX;
        var ty = gate.targetY;
        clearGates();
        if (a) a.go(targetMap, tx, ty);
        return true;
      }
    }
    return false;
  }

  function movePlayerTo(x, y) {
    var scene = sceneObj();
    if (!scene || !scene.player) return;
    try { scene.player.setPosition(cc.v3(x, y, 0)); } catch (e) {}
    try {
      if (typeof scene.setCameraPos === "function") scene.setCameraPos(cc.v2(x, y));
      else if (scene.cameraPos) scene.cameraPos = cc.v2(x, y);
    } catch (e2) {}
  }

  function setStoryMapTitle(title) {
    try {
      var root = cc.director.getScene();
      function setIn(n) {
        var lab = n.getComponent && n.getComponent(cc.Label);
        if (lab && /^大漠/.test(String(lab.string || "")) && lab.string !== title) {
          lab.string = title;
        }
        for (var i = 0; i < (n.children || []).length; i++) setIn(n.children[i]);
      }
      function walk(n) {
        if (n.name === "HomeButton") setIn(n);
        for (var i = 0; i < (n.children || []).length; i++) walk(n.children[i]);
      }
      walk(root);
    } catch (e) {}
  }

  function stage1Illusion() {
    if (Z.stageRunning === 1) return;
    Z.stageRunning = 1;
    hideActor("lifeng");
    spawnTents();
    addActor("zhaoshu", "zhaoshu", 760, 1030, "赵戍");
    addActor("zhangyuan", "zhangyuan", 440, 1020, "张垣");
    playDialog(D.illusionCamp, 900302, function () {
      hideActor("zhaoshu");
      hideActor("zhangyuan");
      setState(2);
      Z.stageRunning = 0;
    });
  }

  function stage2Dawn() {
    if (Z.stageRunning === 2) return;
    Z.stageRunning = 2;
    spawnTents();
    addActor("zhaoshu", "zhaoshu", 640, 1250, "赵戍");
    addActor("zhangyuan", "zhangyuan", 700, 1010, "张垣");
    playDialog(D.dawn, 900302, function () {
      hideActor("zhaoshu");
      hideActor("zhangyuan");
      setState(3);
      Z.stageRunning = 0;
      spawnGate("toCanyon", 1400, 900, "前往大漠峡谷", MAP_CANYON, 600, 900);
    });
  }

  function stage3Patrol() {
    if (Z.stageRunning === 3) return;
    Z.stageRunning = 3;
    addActor("zhaoshu", "zhaoshu", 760, 1030, "赵戍");
    addActor("zhangyuan", "zhangyuan", 440, 1020, "张垣");
    playDialog(D.patrol, 900302, function () {
      hideActor("zhaoshu");
      hideActor("zhangyuan");
      playDialog(D.headache, 0, function () {
        setState(4);
        Z.stageRunning = 0;
        spawnGate("toValley", 1400, 900, "返回大漠山谷", MAP_VALLEY, 600, 900);
      });
    });
  }

  function stage4Noon() {
    if (Z.stageRunning === 4) return;
    Z.stageRunning = 4;
    spawnTents();
    addActor("zhaoshu", "zhaoshu", 760, 1030, "赵戍");
    addActor("zhangyuan", "zhangyuan", 440, 1020, "张垣");
    playDialog(D.noon, 900302, function () {
      setState(5);
      Z.stageRunning = 0;
      // 未时的巡边剧情在大漠峡谷触发，让玩家自己走过去。
      spawnGate("toCanyonNoon", 1400, 900, "前往大漠峡谷（未时）", MAP_CANYON, 600, 900);
    });
  }

  function stage5Afternoon() {
    if (Z.stageRunning === 5) return;
    Z.stageRunning = 5;
    addActor("zhaoshu", "zhaoshu", 760, 1030, "赵戍");
    addActor("zhangyuan", "zhangyuan", 440, 1020, "张垣");
    playDialog(D.afternoon, 900302, function () {
      setState(6);
      Z.stageRunning = 0;
      spawnGate("toValleyAfternoon", 1400, 900, "返回大漠山谷", MAP_VALLEY, 600, 900);
    });
  }

  function stage6Dinner() {
    if (Z.stageRunning === 6) return;
    Z.stageRunning = 6;
    spawnTents();
    addActor("zhaoshu", "zhaoshu", 760, 1030, "赵戍");
    addActor("zhangyuan", "zhangyuan", 440, 1020, "张垣");
    playDialog(D.dinner, 900302, function () {
      setState(7);
      Z.stageRunning = 0;
    });
  }

  function stage7Night() {
    if (Z.stageRunning === 7) return;
    Z.stageRunning = 7;
    addActor("zhaoshu", "zhaoshu", 760, 1030, "赵戍");
    addActor("zhangyuan", "zhangyuan", 440, 1020, "张垣");
    playDialog(D.night, 900302, function () {
      setState(8);
      Z.stageRunning = 0;
      spawnGate("toCanyon2", 1400, 900, "前往大漠峡谷", MAP_CANYON, 600, 900);
    });
  }

  function spawnAttackScene() {
    spawnTents();
    addActor("zhaoshu", "zhaoshu", 760, 1030, "赵戍");
    addActor("zhangyuan", "zhangyuan", 440, 1020, "张垣");
    var spots = [
      [950, 1120], [1080, 980], [1180, 1160], [1250, 930], [900, 1320],
      [700, 1220], [560, 1160], [420, 900], [1320, 1080], [840, 820]
    ];
    for (var i = 0; i < spots.length; i++) {
      addActor("huren" + (i + 1), "huren", spots[i][0], spots[i][1], "胡人");
    }
    var a = api();
    if (a) {
      a.spawnNpc(11630, 780, 1250);
      a.spawnNpc(11631, 880, 720);
    }
  }

  function clearCorpses() {
    for (var i = 0; i < Z.corpses.length; i++) removeNode(Z.corpses[i]);
    Z.corpses = [];
  }

  function spawnCorpses() {
    // 先清掉上一轮的尸体和还站着的胡人，避免重试时叠出两套。
    clearCorpses();
    for (var h = 1; h <= 10; h++) hideActor("huren" + h);
    var spots = [
      [840, 1120], [920, 1080], [1010, 1180], [1100, 1040], [1180, 1220],
      [1260, 1000], [1320, 1130], [760, 1260], [980, 860], [1120, 1360],
      [700, 1080], [620, 1180], [520, 1080], [440, 1180], [360, 1040],
      [880, 1240], [1040, 1280], [1240, 1180], [660, 900], [560, 900]
    ];
    for (var i = 0; i < spots.length; i++) {
      addCorpse("huren" + i, "huren", spots[i][0], spots[i][1], 90, 0.22,
        cc.color(110, 95, 90));
    }
    addCorpse("hurenjia", "hurenjia", 900, 1000, 0, 0.3, cc.color(150, 130, 125));
    addCorpse("hurenyi", "hurenyi", 1050, 930, 0, 0.28, cc.color(170, 150, 145));
  }

  function stage8Attack() {
    if (Z.stageRunning === 8) return;
    Z.stageRunning = 8;
    clearCorpses();
    spawnAttackScene();
    playDialog(D.attack, 900302, function () {
      // 赵戍中箭倒下
      hideActor("zhaoshu");
      addCorpse("zhaoshu_dead", "zhaoshu", 700, 930, 90, 0.36, cc.color(130, 120, 115));
      startBattle(900312, [], function () {
        // 张垣在战斗结束后不应继续站在战场里；只保留尸体/后续剧情。
        hideActor("zhangyuan");
        spawnCorpses();
        playDialog(D.aftermath, 900305, function () {
          // 战斗结束后先回大漠山谷；将军对话必须等玩家进入山谷再触发。
          setState(9);
          Z.stageRunning = 0;
          spawnGate("toValleyGeneral", 1400, 900, "返回大漠山谷", MAP_VALLEY, 600, 900);
        });
      }, function () {
        Z.stageRunning = 0;
      });
    });
  }

  function stage9General() {
    if (Z.stageRunning === 9) return;
    Z.stageRunning = 9;
    addActor("jiangjun", "jiangjun", 760, 1030, "将军");
    playDialog(D.general1, 900304, function () {
      playDialog(D.general2, 900304, function () {
        hideActor("jiangjun");
        // 将军对话最后一句“谢过将军”由开篇李烽立绘说出；
        // 说完直接切到子时，不再等玩家调时间。
        var a = api();
        if (a) {
          a.setHour(10);
          movePlayerTo(600, 900);
        }
        setState(10);
        Z.stageRunning = 0;
      });
    });
  }

  function stage10Finale() {
    if (Z.stageRunning === 10) return;
    var a = api();
    if (!a) return;
    // 骷髅先出现在开篇李烽所在的位置，玩家靠近后才触发最后一段剧情。
    if (!Z.skull || !cc.isValid(Z.skull)) {
      Z.skull = a.spawnNpc(10906, LIFENG_POS.x, LIFENG_POS.y);
    }
    if (Z.skull && cc.isValid(Z.skull)) Z.skull.active = true;
    if (!near(LIFENG_POS.x, LIFENG_POS.y, 90)) return;
    Z.stageRunning = 10;
    hideAllActors();
    flash(cc.color(20, 16, 12, 255), function () {
      playDialog(D.finale, 0, function () {
        try {
          var N = requireFn("NetMgr");
          var http = N && N.NetMgr && N.NetMgr.http;
          if (http) http.sendRequest("User.addItem", { itemID: 10734, itemNum: 1 });
        } catch (e) {}
        finishTask();
        setState(11, 1);
        Z.stageRunning = 0;
      });
    });
    // 若 flash 因层级问题没有执行回调，5 秒后兜底
    setTimeout(function () {
      if (Z.stageRunning === 10 && !Z.busy) {
        playDialog(D.finale, 0, function () {
          try {
            var N = requireFn("NetMgr");
            var http = N && N.NetMgr && N.NetMgr.http;
            if (http) http.sendRequest("User.addItem", { itemID: 10734, itemNum: 1 });
          } catch (e) {}
          finishTask();
          setState(11, 1);
          Z.stageRunning = 0;
        });
      }
    }, 5000);
  }

  // -------------------------------------------------------------------------
  // 触发（stage 0）
  // -------------------------------------------------------------------------
  function staffLevel() {
    try {
      var ST = requireFn("SkillTable");
      return ST && ST.SkillTable ? Number(ST.SkillTable.getSkillLevel(3)) || 0 : 0;
    } catch (e) { return 0; }
  }

  function runTrigger() {
    if (!Z.state || Number(Z.state.stage) !== 0) return;
    if (mapId() !== MAP_VALLEY) return;
    if (Z.zeroRunning) return;
    var a = api();
    if (!a) return;
    if (!a.isHour(10)) {
      return;
    }
    if (staffLevel() < 400) {
      return;
    }
    if (!near(LIFENG_POS.x, LIFENG_POS.y, 190)) return;
    Z.zeroRunning = true;
    playDialog(D.intro, 900301, function () {
      startBattle(900301, [], function () {
        playDialog(D.afterBattle, 900301, function () {
          flash(cc.color(255, 255, 255, 255), function () {
            Z.zeroRunning = false;
            setState(1);
          });
        });
      }, function () {
        Z.zeroRunning = false;
        Z.stageRunning = 0;
      });
    });
  }

  // -------------------------------------------------------------------------
  // 立绘 / 名字补丁
  // -------------------------------------------------------------------------
  function patchPortraitClass(className) {
    var mod = requireFn(className);
    var Cls = mod && (mod[className] || mod.default);
    if (!Cls || !Cls.prototype || Cls.prototype.__zsPortraitPatched) return !!Cls;
    var orig = Cls.prototype.changeNpcHeadSprite;
    Cls.prototype.changeNpcHeadSprite = function (npcId) {
      var file = PORTRAIT[Number(npcId)];
      if (!file) return orig.apply(this, arguments);
      var self = this;
      loadArt(file, function (tex) {
        if (!tex || !cc.isValid(self.spr1)) return;
        var sp = self.spr1.getComponent ? self.spr1.getComponent(cc.Sprite) : self.spr1;
        if (!sp) return;
        sp.spriteFrame = new cc.SpriteFrame(tex);
        sp.sizeMode = cc.Sprite.SizeMode.CUSTOM;
        sp.trim = false;
        var h = PORTRAIT_HEIGHT[file] || PORTRAIT_DEFAULT_HEIGHT;
        var w = tex.width / tex.height * h;
        if (w > 260) {
          w = 260;
          h = tex.height / tex.width * w;
        }
        var target = self.spr1.getComponent ? self.spr1 : self.spr1.node;
        target.setContentSize(w, h);
        target.active = true;
      });
    };
    Cls.prototype.__zsPortraitPatched = true;
    return true;
  }

  function patchPortrait() {
    if (Z.portraitPatched) return true;
    var a = patchPortraitClass("BrothelStoryUI");
    var b = patchPortraitClass("StoryDialogueShow");
    if (!a && !b) return false;
    Z.portraitPatched = true;
    console.log("[zhanshen] portrait patched");
    return true;
  }

  function patchNameClass(className) {
    var mod = requireFn(className);
    var Cls = mod && (mod[className] || mod.default);
    if (!Cls || !Cls.prototype || typeof Cls.prototype.getCurrentDialogString !== "function") return false;
    if (Cls.prototype.__zsNamePatched) return true;
    var orig = Cls.prototype.getCurrentDialogString;
    Cls.prototype.getCurrentDialogString = function (textId) {
      var s = orig.call(this, textId);
      if (typeof s === "string" && s.indexOf("[1]") >= 0) {
        var RB = requireFn("RoleBaseInfo");
        RB = RB && RB.RoleBaseInfo;
        s = s.split("[1]").join((RB && (RB.userName || RB.roleName)) || "少侠");
      }
      return s;
    };
    Cls.prototype.__zsNamePatched = true;
    return true;
  }

  function patchNameReplace() {
    if (Z.namePatched) return true;
    patchNameClass("BrothelStoryUI");
    patchNameClass("StoryDialogueShow");
    Z.namePatched = true;
    return true;
  }

  // 旁白：类型 2 的对话不显示任何立绘，只保留居中的对话框。
  // 让 900301~900340 这些真实剧情 NPC 的“战斗”按钮直接调用原版战斗。
  // ConvstnBoard 对 Type 121 默认不会进入战斗，这里只补剧情 NPC。
  function patchStoryNpcBattle() {
    if (Z.npcBattlePatched) return true;
    var mod = requireFn("ConvstnBoard");
    var Cls = mod && (mod.ConvstnBoard || mod.default);
    if (!Cls || !Cls.prototype || typeof Cls.prototype.onBattleCallBack !== "function") return false;
    var orig = Cls.prototype.onBattleCallBack;
    Cls.prototype.onBattleCallBack = function () {
      var npcID = Number(this.npcID || (this.npcData && this.npcData.NpcID) || 0);
      if (npcID >= 900301 && npcID <= 900340) {
        try {
          this.closeConvstnBoard();
          var BM = requireFn("BattleMgr").BattleMgr;
          var fightData = this.fightData || {};
          BM.startNpcFight({
            npcSceneID: Number(fightData.npcSceneID) || 1,
            npcID: npcID,
            npcData: this.npcData
          });
        } catch (e) {
          console.error("[zhanshen] story npc battle failed", e);
        }
        return;
      }
      return orig.apply(this, arguments);
    };
    Cls.prototype.__zsNpcBattlePatched = true;
    Z.npcBattlePatched = true;
    return true;
  }

  // HumanNpc.changeNpcModel 会重新设置原生精灵；剧情 NPC 每次被刷新后
  // 都要把 zs_skin 重新盖回去，避免赵戍/张垣在换图或换时间后变成原模型。
  function patchStoryNpcModel() {
    if (Z.npcModelPatched) return true;
    var mod = requireFn("HumanNpc");
    var Cls = mod && (mod.HumanNpc || mod.default);
    if (!Cls || !Cls.prototype || typeof Cls.prototype.changeNpcModel !== "function") return false;
    var orig = Cls.prototype.changeNpcModel;
    Cls.prototype.changeNpcModel = function () {
      var result = orig.apply(this, arguments);
      try {
        if (this.node && this.node.__zsArtKey) {
          applyStorySkin(this.node, this.node.__zsArtKey);
        }
      } catch (e) {}
      return result;
    };
    Cls.prototype.__zsSkinModelPatched = true;
    Z.npcModelPatched = true;
    return true;
  }

  function patchNarrator() {
    if (Z.narratorPatched) return true;
    var mod = requireFn("BrothelStoryUI");
    var Cls = mod && (mod.BrothelStoryUI || mod.default);
    if (!Cls || !Cls.prototype || typeof Cls.prototype.calculationBgAndWord !== "function") return false;
    var orig = Cls.prototype.calculationBgAndWord;
    Cls.prototype.calculationBgAndWord = function () {
      var arr = this.dialogArray && this.dialogArray[this.curIndex]
        ? String(this.dialogArray[this.curIndex]).split(",") : [];
      var type = parseInt(arr[0], 10);
      var who = parseInt(arr[1], 10) || 0;
      if (!this.__zsTalkPos) {
        this.__zsTalkPos = {
          t1: this.talk1 ? this.talk1.position.clone() : cc.v2(-107, 425),
          t2: this.talk2 ? this.talk2.position.clone() : cc.v2(-280, -84)
        };
      }
      // 旁白，以及胡人士兵/传令兵这类不需要立绘的说话人：
      // 只显示上方的对话框，隐藏左右立绘和头像。
      var noPortrait = type === 2 || (type === 1 && !!NO_PORTRAIT_NPC[who]);
      if (noPortrait) {
        this.currentDialogType = 2;
        if (this.spr1) this.spr1.active = false;
        if (this.spr2) this.spr2.active = false;
        if (this.talk1) {
          var w1 = this.talk1.getComponent && this.talk1.getComponent(cc.Widget);
          if (w1) w1.enabled = false;
          this.talk1.active = true;
          // 保留原版对话框的“上方”高度，只把横向位置居中。
          this.talk1.setPosition(0, this.__zsTalkPos.t1.y);
        }
        if (this.talk2) this.talk2.active = false;
        if (this.mark1) this.mark1.active = false;
        if (this.mark2) this.mark2.active = false;
        return;
      }
      if (this.talk1) {
        var w2 = this.talk1.getComponent && this.talk1.getComponent(cc.Widget);
        if (w2 && !w2.enabled) { w2.enabled = true; w2.updateAlignment(); }
        this.talk1.setPosition(this.__zsTalkPos.t1);
      }
      if (this.talk2) this.talk2.setPosition(this.__zsTalkPos.t2);
      return orig.call(this);
    };
    Z.narratorPatched = true;
    console.log("[zhanshen] narrator dialog patched");
    return true;
  }

  // -------------------------------------------------------------------------
  // 主循环
  // -------------------------------------------------------------------------
  function tick() {
    if (typeof cc === "undefined" || !cc.director || !cc.director.getScene()) return;
    try {
      var G = requireFn("GSceneMgr");
      if (G && G.GSceneMgr && G.GSceneMgr.loading) return;
    } catch (e) {}
    fetchData();
    fetchState();
    if (!Z.state || !mergeConfig()) return;
    patchPortrait();
    patchNameReplace();
    patchNarrator();
    patchStoryNpcBattle();
    patchStoryNpcModel();
    runPending();

    var curMap = mapId();
    if (curMap !== Z.map) {
      Z.map = curMap;
      hideAllActors();
      clearGates();
      Z.stageRunning = 0;
      Z.zeroRunning = false;
      Z.busy = false;
      Z.pending = null;
    }

    // 玩家自己走到传送点后再切地图，不自动传送。
    if (checkGates()) return;

    // 任务行必须在每个阶段都刷新，旧存档里的 taskObj 也要换成新的支线任务行。
    ensureTask();
    var stage = Number(Z.state.stage) || 0;
    setTaskGuide(stage);
    // 幻境军营从 stage 1 持续到 stage 8（stage 9 回到现世才结束）。
    // 离开地图后 Z.props 会被清掉，所以每次进入大漠山谷都重新补帐篷。
    if (stage >= 1 && stage <= 10 && curMap === MAP_VALLEY) spawnTents();
    if (stage === 0) {
      if (curMap === MAP_VALLEY) {
        addActor("lifeng", "lifeng", LIFENG_POS.x, LIFENG_POS.y, "李烽");
        runTrigger();
      } else if (curMap === 2298) {
        // 2288 是官方大漠边缘，已经有通往大漠山谷/荒野/绿洲的真实传送点；
        // 2298 是只有回失落的世界入口的旧剧情图，才需要补一个路标。
        spawnGate("enterValley", 1400, 900, "进入大漠山谷", MAP_VALLEY, 600, 900);
      }
      return;
    }
    if (stage >= 11) return;

    var wantMap = stage === 3 || stage === 5 || stage === 8 ? MAP_CANYON : MAP_VALLEY;
    if (curMap !== wantMap) {
      // 玩家自己走开了，不强行拉回来；等再次进入对应地图。
      return;
    }
    // 卯/巳/未/酉/亥/子等时辰不再由剧情强制跳转；到点后才会触发下一段。
    var needHour = STAGE_HOUR[stage];
    if (needHour && !(api() && api().isHour(needHour))) {
      return;
    }
    if (stage === 1) stage1Illusion();
    else if (stage === 2) stage2Dawn();
    else if (stage === 3) stage3Patrol();
    else if (stage === 4) stage4Noon();
    else if (stage === 5) stage5Afternoon();
    else if (stage === 6) stage6Dinner();
    else if (stage === 7) stage7Night();
    else if (stage === 8) stage8Attack();
    else if (stage === 9) stage9General();
    else if (stage === 10) stage10Finale();
  }

  window.__harnessZhanshenTick = tick;
  window.__zhanshenDebug = Z;
  window.__zhanshenTrigger = runTrigger;

  window.__harnessZhanshenStart = function () {
    try {
      fetch("/api/zhanshen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" })
      }).then(function (r) { return r.json(); }).then(function (json) {
        Z.state = json.state || { stage: 0, done: 0 };
        Z.stageRunning = 0;
        Z.zeroRunning = false;
        Z.busy = false;
        Z.pending = null;
        Z.taskEnsured = false;
        var a = api();
        if (a && a.clearDialogLock) a.clearDialogLock();
        removeSkull();
        hideAllActors();
        clearGates();
        try { if (a) a.hideNpc(10906); } catch (e) {}
        try { requireFn("PopUpMgr").PopUpMgr.cleanupAll(true); } catch (e) {}
        try {
          var ST = requireFn("SkillTable");
          if (ST && ST.SkillTable) ST.SkillTable.setSkill(3, 400);
        } catch (e) {}
        if (a) {
          a.setHour(10);
          if (mapId() === MAP_VALLEY) movePlayerTo(600, 900);
          else if (mapId() === 2298) {
            spawnGate("enterValley", 1400, 900, "进入大漠山谷", MAP_VALLEY, 600, 900);
          }
        }
        ensureTask();
      });
      return true;
    } catch (e) {
      console.error("[zhanshen] start failed", e);
      return false;
    }
  };

  window.__harnessZhanshenReset = function () {
    try {
      fetch("/api/zhanshen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" })
      });
    } catch (e) {}
    Z.state = { stage: 0, done: 0 };
    Z.stageRunning = 0;
    Z.zeroRunning = false;
    Z.busy = false;
    Z.pending = null;
    Z.taskEnsured = false;
    removeSkull();
    hideAllActors();
    clearGates();
    try { var a = api(); if (a) { if (a.clearDialogLock) a.clearDialogLock(); a.hideNpc(10906); } } catch (e) {}
    try { requireFn("PopUpMgr").PopUpMgr.cleanupAll(true); } catch (e) {}
    return true;
  };

  console.log("[zhanshen] module loaded");
})();
