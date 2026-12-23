/*
 * 多人战斗（NormalMPBattleMgr / SPMPBattleUI）接入原版战斗引擎。
 *
 * 原版多人战斗由服务端下发 dArr 回合，当前 harness 的服务端是用一套简化
 * 公式模拟的，导致伤害/反击/无双等和单人战斗不一致。
 *
 * 这里在客户端保留多人战斗界面，但把每一回合的计算交给原版战斗实体
 * （PlayerBattleEntity / NpcBattleEntity / SkillFactory），再把结果翻译成
 * 多人界面认识的 dArr。这样伤害公式、招式特性、反击、连击、buff 全部走
 * 和单人战斗同一套代码。
 */
(function () {
  "use strict";

  var MC, CF, MU, PBE, NBE, SFac, Rec, Flags;
  var state = null;
  var pendingInit = null;
  var patchedMgr = false;

  function req(name) {
    try { return window.__require ? window.__require(name) : null; } catch (e) { return null; }
  }
  function log() {
    try {
      var args = Array.prototype.slice.call(arguments);
      args.unshift("[mp-engine]");
      console.log.apply(console, args);
    } catch (e) {}
  }
  function warn() {
    try {
      var args = Array.prototype.slice.call(arguments);
      args.unshift("[mp-engine]");
      console.error.apply(console, args);
    } catch (e) {}
  }

  function resolveModules() {
    if (CF && MU && NBE && SFac && MC) return true;
    try { MC = req("MessageCenter"); MC = MC && (MC.MessageCenter || MC.default || MC); } catch (e) {}
    try {
      var cfm = req("CFMgr");
      CF = cfm && (cfm.CFMgr || cfm.default || cfm);
    } catch (e) {}
    try { MU = req("MadUtils"); } catch (e) {}
    try {
      var pbe = req("PlayerBattleEntity");
      PBE = pbe && (pbe.PlayerBattleEntity || pbe.default || pbe);
    } catch (e) {}
    try {
      var nbe = req("NpcBattleEntity");
      NBE = nbe && (nbe.NpcBattleEntity || nbe.default || nbe);
    } catch (e) {}
    try {
      var sf = req("SkillFactory");
      SFac = sf && (sf.SkillFactory || sf.default || sf);
    } catch (e) {}
    try {
      var rec = req("BattleInfoRecorder");
      Rec = rec && (rec.BattleInfoRecorder || rec.default || rec);
    } catch (e) {}
    try {
      var fl = req("Flags");
      Flags = fl && (fl.Flags || fl.default || fl);
    } catch (e) {}
    return !!(MC && CF && MU && NBE && SFac);
  }

  // ---------------------------------------------------------------------
  // 战斗实体
  // ---------------------------------------------------------------------
  function actorArrayStatus(ent) {
    return [
      Math.max(0, Math.round(Number(ent.hp && ent.hp.remaining) || 0)),
      Math.max(1, Math.round(Number(ent.hp && ent.hp.limit) || 1)),
      Math.max(0, Math.round(Number(ent.mp && ent.mp.remaining) || 0)),
      Math.max(0, Math.round(Number(ent.sd && ent.sd.remaining) || 0))
    ];
  }

  function fullStatus(ent, id) {
    var s = actorArrayStatus(ent);
    s.push(String(id));
    return s;
  }

  function addRowSkills(ent, row) {
    if (!ent || !row) return;
    var setOne = function (id, lv) {
      id = Number(id) || 0;
      if (!id) return;
      var skillRow = CF.getItem(id, "skill");
      if (!skillRow) return;
      try {
        if (typeof ent.setSkill === "function" && (!ent.skills || !ent.skills[id])) {
          ent.setSkill(id, Number(lv) || 1, 0);
        }
      } catch (e) {}
      var big = Array.isArray(skillRow.BigSkill) ? skillRow.BigSkill : [];
      for (var i = 0; i < big.length; i++) setOne(big[i], lv);
    };
    var add = function (pair) {
      if (!Array.isArray(pair) || !pair.length) return;
      setOne(pair[0], pair[1]);
    };
    add(row.jineng);
    add(row.qinggong);
    add(row.neigong);
    try {
      if (row.jineng && row.jineng[0]) ent.attackSkillEquipped = Number(row.jineng[0]);
      if (row.qinggong && row.qinggong[0]) ent.qinggongSkillID = Number(row.qinggong[0]);
      if (row.neigong && row.neigong[0]) ent.neigongSkillID = Number(row.neigong[0]);
    } catch (e) {}
  }

  function makeEntity(actorId, side, npcID, arr) {
    var ent = null;
    var row = null;
    if (npcID) {
      row = CF.getItem(npcID, "npc");
      if (!row) return null;
      ent = new NBE();
      try { MU.initRivalEntity(ent, row, npcID); } catch (e) { warn("initRivalEntity", npcID, e); return null; }
      addRowSkills(ent, row);
      ent.battleID = String(actorId);
    }
    if (!ent) return null;
    if (Array.isArray(arr) && arr.length >= 5) {
      ent.hp.remaining = Number(arr[0]) || ent.hp.remaining;
      ent.hp.limit = Number(arr[1]) || ent.hp.limit;
      ent.mp.remaining = Number(arr[3]) || ent.mp.remaining;
      ent.mp.limit = Number(arr[4]) || ent.mp.limit;
    }
    ent.__mpActorID = String(actorId);
    ent.__mpSide = side;
    ent.__mpNpcID = Number(npcID) || 0;
    ent.__mpRow = row;
    return ent;
  }

  function buildBattle() {
    if (state) return true;
    if (!pendingInit || !pendingInit.mpBattleData) return false;
    if (!resolveModules()) return false;
    try { if (Flags) Flags.recordEnabled = true; } catch (e) {}
    var init = pendingInit;
    var data = init.mpBattleData;
    var player = null;
    try {
      MU.parsePlayerData(data);
      player = MU.createPlayerBattleEntity(data);
    } catch (e) {
      warn("createPlayerBattleEntity failed", e);
      return false;
    }
    if (!player) return false;
    var playerId = String(data.roleID || player.battleID || "");
    player.battleID = playerId;

    var om = init.objMap || {};
    var allyMap = (om["1"] && om["1"]["1"]) || {};
    var enemyMap = (om["1"] && om["1"]["2"]) || (om["2"] && om["2"]["2"]) || {};

    var allies = [];
    var enemies = [];
    var all = [];

    // 玩家自己的状态按多人战斗初始数组对齐
    var playerArr = allyMap[playerId] || [];
    if (playerArr.length >= 5) {
      player.hp.remaining = Number(playerArr[0]) || player.hp.remaining;
      player.hp.limit = Number(playerArr[1]) || player.hp.limit;
      player.mp.remaining = Number(playerArr[3]) || player.mp.remaining;
      player.mp.limit = Number(playerArr[4]) || player.mp.limit;
    }
    player.__mpActorID = playerId;
    player.__mpSide = "ally";
    player.__mpNpcID = 0;
    player.__mpRow = null;
    all.push(player);

    for (var aid in allyMap) {
      if (String(aid) === playerId) continue;
      var aArr = allyMap[aid] || [];
      var aNpc = Number(aArr[8]) || 0;
      var ally = makeEntity(aid, "ally", aNpc, aArr);
      if (!ally) continue;
      allies.push(ally);
      all.push(ally);
    }
    for (var eid in enemyMap) {
      var eArr = enemyMap[eid] || [];
      var eNpc = Number(eArr[8]) || 0;
      var enemy = makeEntity(eid, "enemy", eNpc, eArr);
      if (!enemy) continue;
      enemies.push(enemy);
      all.push(enemy);
    }
    if (!enemies.length) {
      warn("no enemies");
      return false;
    }

    var bs = {
      turn: 0,
      actions: [],
      entityA: all[0],
      entityB: enemies[0],
      _entityA: all[0],
      _entityB: enemies[0],
      entityAs: [player].concat(allies),
      entityBs: enemies,
      isPartner: allies.length > 0,
      outwit: false,
      stats: {},
      getRand: function () { return Math.random(); },
      dispatchRecord: function () {},
      searchOtherTarget: function (t) { return t; },
      searchSelfTarget: function (t) { return t; },
      addHeroDmg: function () {},
      addReceivedDmg: function () {},
      gameOver: function () {},
      play: function () {},
      getPlayer: function (id) {
        for (var i = 0; i < all.length; i++) if (String(all[i].battleID) === String(id)) return all[i];
        return null;
      }
    };

    for (var i = 0; i < all.length; i++) {
      var ent = all[i];
      try { ent.start(bs); } catch (e) { warn("entity start", e && e.message); }
      ent.opponent = all[i].__mpSide === "ally" ? enemies[0] : player;
    }
    // 双方各自对手指向
    for (var a = 0; a < allies.length; a++) allies[a].opponent = enemies[0];
    player.opponent = enemies[0];
    for (var e = 0; e < enemies.length; e++) enemies[e].opponent = player;

    // 和原版 BattleSystem 构造时一样：先初始化被动/开场效果，再开战。
    try { if (typeof bs.initEffects === "function") bs.initEffects(); } catch (e) {}
    try { if (enemies[0].startEffect) enemies[0].startEffect(player); } catch (e) {}
    try { if (player.startEffect) player.startEffect(enemies[0]); } catch (e) {}
    for (var ae = 0; ae < allies.length; ae++) {
      try { if (allies[ae].startEffect) allies[ae].startEffect(enemies[0]); } catch (e) {}
    }
    for (var ee = 1; ee < enemies.length; ee++) {
      try { if (enemies[ee].startEffect) enemies[ee].startEffect(player); } catch (e) {}
    }
    try { if (enemies[0].startSpell) enemies[0].startSpell(); } catch (e) {}
    try { if (player.startSpell) player.startSpell(); } catch (e) {}
    for (var as = 0; as < allies.length; as++) {
      try { if (allies[as].startSpell) allies[as].startSpell(); } catch (e) {}
    }
    for (var es = 1; es < enemies.length; es++) {
      try { if (enemies[es].startSpell) enemies[es].startSpell(); } catch (e) {}
    }

    state = {
      init: init,
      bs: bs,
      player: player,
      playerId: playerId,
      allies: allies,
      enemies: enemies,
      all: all,
      round: 0,
      gameOver: false,
      winID: 0,
      buffs: {},
      ready: true
    };
    // 不预先记录初始 buff：第一次 diff 会把全部初始增益/减益一起发给多人界面，
    // 避免开局被动 buff 在 UI 上完全不显示。
    state.buffs = {};
    log("built", "player", playerId, "allies", allies.length, "enemies", enemies.length,
      "playerHp", player.hp.remaining + "/" + player.hp.limit);
    return true;
  }

  // ---------------------------------------------------------------------
  // buff 同步
  // ---------------------------------------------------------------------
  function buffMapOf(ent) {
    var out = {};
    function add(id) {
      id = Number(id) || 0;
      if (id) out[id] = (out[id] || 0) + 1;
    }
    try {
      var it = ent.statusEffects.begin();
      while (it && it.data) {
        add(it.data.id);
        it.next();
      }
    } catch (e) {}
    // 原版新加的状态会先进入 pendingStatusEffects，回合结束才合并进
    // statusEffects；只看 statusEffects 会漏掉刚放的增益/减益。
    try {
      var pending = ent.pendingStatusEffects || [];
      for (var i = 0; i < pending.length; i++) {
        if (pending[i] && pending[i].id) add(pending[i].id);
      }
    } catch (e) {}
    return out;
  }

  function snapshotBuffs(st) {
    st.buffs = {};
    for (var i = 0; i < st.all.length; i++) {
      var ent = st.all[i];
      st.buffs[ent.__mpActorID] = buffMapOf(ent);
    }
  }

  function diffBuffs(st) {
    var effects = [];
    for (var i = 0; i < st.all.length; i++) {
      var ent = st.all[i];
      var id = ent.__mpActorID;
      var before = st.buffs[id] || {};
      var now = buffMapOf(ent);
      for (var b in now) {
        if (!before[b]) effects.push([1, Number(b), id, id]);
      }
      for (var o in before) {
        if (!now[o]) effects.push([0, Number(o), id, id]);
      }
      st.buffs[id] = now;
    }
    return effects;
  }

  // ---------------------------------------------------------------------
  // 伤害/回合
  // ---------------------------------------------------------------------
  function actorById(id) {
    if (!state) return null;
    for (var i = 0; i < state.all.length; i++) {
      if (String(state.all[i].battleID) === String(id)) return state.all[i];
    }
    return null;
  }

  function firstAliveEnemy() {
    for (var i = 0; i < state.enemies.length; i++) {
      if (state.enemies[i].hp.remaining > 0) return state.enemies[i];
    }
    return null;
  }

  function aliveAllies() {
    return state.all.filter(function (e) { return e.__mpSide === "ally" && e.hp.remaining > 0; });
  }

  function formationOf(featID) {
    var row = CF.getItem(featID, "feat") || {};
    var f = Number(row.formation) || 0;
    if (!f) {
      var tt = Number(row.MTargetType) || 0;
      if (tt === 2) f = 2;
      else if (tt === 3) f = 3;
      else if (tt >= 4) f = 5;
    }
    return f;
  }

  function hitReaction(hit) {
    var type = 2;
    if (hit && hit.parry) type = 1;
    else if (hit && hit.dodged) type = 0;
    else if (hit && hit.transfer) type = 5;
    else if (hit && hit.resolved && !hit.contested) type = 4;
    return [type, 0, 0];
  }

  function makeTargetTuple(target, performer, hit, counter) {
    var reaction = hitReaction(hit);
    reaction[1] = hit && hit.featID ? hit.featID : 0;
    var tuple = [
      String(target.battleID),
      reaction,
      0,
      0,
      fullStatus(target, target.battleID),
      actorArrayStatus(performer),
      hit && hit.extraDmg ? Math.round(hit.extraDmg) : 0
    ];
    if (counter) tuple[3] = counter;
    return tuple;
  }

  function pickDamagingFeat(ent, sid) {
    var d = ent && ent.getSkill ? ent.getSkill(sid) : null;
    if (!d || !d.featMap) return 0;
    var best = 0;
    var bestVal = -1;
    d.featMap.forEach(function (feat, fid) {
      var row = CF.getItem(fid, "feat") || {};
      var pct = Number(row.DamegePercent) || 0;
      if (Number(row.NoHurt) === 1 || pct <= 0) return;
      var val = pct * 100 + (Number(row.Damege) || 0);
      if (val > bestVal) {
        bestVal = val;
        best = Number(fid) || 0;
      }
    });
    return best;
  }

  function resolveAction(attacker, target, skillID, isAi) {
    if (!attacker || !target) return null;
    if (attacker.hp.remaining <= 0) return null;
    if (target.hp.remaining <= 0) return null;
    var ai = !!isAi || attacker !== (state && state.player);
    var sid = Number(skillID) || Number(attacker.attackSkillEquipped) || 1;
    var mainSkill = Number(attacker.attackSkillEquipped) || 1;
    if (!attacker.skills || !attacker.skills[sid]) {
      if (sid !== mainSkill) sid = mainSkill;
    }
    var skill = SFac.getSkill(sid);
    if (!skill || typeof skill.runTurn !== "function") return null;
    try { if (attacker.beforeOperate) attacker.beforeOperate(target); } catch (e) {}
    var featID = 0;
    var hits = [];
    var last = {};
    var targets = [];
    var hitCount = 1;

    function runOne(who, featForce, ignoreCost) {
      who.opponent = attacker;
      attacker.opponent = who;
      state.bs.entityA = attacker;
      state.bs.entityB = who;
      var sk = SFac.getSkill(sid);
      var dsk = attacker.getSkill ? attacker.getSkill(sid) : null;
      var oldSelect = null;
      var featObj = null;
      if (featForce && dsk && dsk.featMap) {
        featObj = dsk.featMap.get(featForce);
        if (featObj) {
          oldSelect = dsk.selectFeat;
          dsk.selectFeat = function () { return featObj; };
        }
      }
      var ok = false;
      try {
        ok = sk.runTurn(attacker, who, sid, !!ignoreCost);
      } catch (e) {
        if (!ignoreCost && sid !== mainSkill && attacker.skills && attacker.skills[mainSkill]) {
          sid = mainSkill;
          sk = SFac.getSkill(sid);
          try { ok = sk.runTurn(attacker, who, sid); } catch (e2) { ok = false; }
        } else {
          warn("runTurn failed", sid, e && e.message);
          ok = false;
        }
      }
      if (featObj && oldSelect) dsk.selectFeat = oldSelect;
      if (!ok) return null;
      var bt = sk.btInfo || {};
      var h = bt.hits || [];
      var l = h.length ? h[h.length - 1] : {};
      return { skill: sk, bt: bt, hits: h, last: l, feat: Number(bt.featID) || 0 };
    }

    // 助战/敌人不能被随机选到纯 buff 招式导致 0 伤害；优先挑本武学里
    // 伤害倍率最高的招式。玩家自己的招式仍按原版概率选。
    var forcedFeat = ai ? pickDamagingFeat(attacker, sid) : 0;
    var first = runOne(target, forcedFeat, false);
    if (!first) return null;
    featID = first.feat;
    hits = first.hits;
    last = first.last;
    hitCount = Math.max(hitCount, hits.length);

    function addTarget(who, result) {
      if (!result) return;
      var counter = null;
      var l = result.last || {};
      if (l.ca) {
        var ca = l.ca;
        var counterTarget = [
          String(attacker.battleID),
          [2, Number(ca.featID) || 0, 0],
          0, 0,
          fullStatus(attacker, attacker.battleID),
          actorArrayStatus(who),
          Math.round(Number(ca.extraDmg) || 0)
        ];
        counter = [
          String(who.battleID),
          [Number(ca.skillID) || 1, Number(ca.featID) || 0, 0, 0, [counterTarget]]
        ];
      }
      targets.push(makeTargetTuple(who, attacker, {
        parry: l.parry,
        dodged: l.dodged,
        transfer: l.transfer,
        resolved: l.resolved,
        contested: l.contested,
        featID: featID,
        extraDmg: l.extraDmg
      }, counter));
    }

    addTarget(target, first);

    // 群攻：同一招式对同侧所有目标分别结算（伤害/闪避/反击都走原版）
    var formation = formationOf(featID);
    if (formation > 0) {
      var pool = attacker.__mpSide === "ally" ? state.enemies : state.all.filter(function (e) { return e.__mpSide === "ally"; });
      for (var i = 0; i < pool.length; i++) {
        var other = pool[i];
        if (!other || other === target || other.hp.remaining <= 0) continue;
        var r = runOne(other, forcedFeat || featID, true);
        if (!r) continue;
        hitCount = Math.max(hitCount, (r.hits || []).length);
        addTarget(other, r);
      }
    }

    var effects = diffBuffs(state);
    var featRow = CF.getItem(featID, "feat") || {};
    return {
      type: 1,
      round: state.round,
      item: [
        1,
        { r: state.round, scene: [], hits: hitCount },
        effects,
        String(attacker.battleID),
        [
          sid,
          featID,
          { sn: Number(featRow.sn) || 1, formation: formation },
          null,
          targets
        ]
      ],
      skill: first.skill,
      bt: first.bt,
      hits: hits,
      featID: featID
    };
  }

  function statusItem(ent, effects) {
    return [
      6,
      { r: state.round, scene: [] },
      effects || [],
      String(ent.battleID),
      actorArrayStatus(ent)
    ];
  }

  function pickAiSkill(actor) {
    var ent = actor;
    var row = ent.__mpRow || {};
    var mainID = Number(ent.attackSkillEquipped) || Number(row.jineng && row.jineng[0]) || 1;
    var skill = CF.getItem(mainID, "skill") || {};
    var big = Array.isArray(skill.BigSkill) ? skill.BigSkill : [];
    var chance = Number(ent.__mpNpcID) === 990001 ? 0.8 : 0.35;
    if (big.length && Math.random() < chance) {
      for (var attempt = 0; attempt < 3; attempt++) {
        var id = Number(big[Math.floor(Math.random() * big.length)]) || 0;
        if (!id) continue;
        if (!ent.skills || !ent.skills[id]) continue;
        var row2 = CF.getItem(id, "skill");
        if (!row2) continue;
        var cost = Math.max(0, Number(row2.Cost || row2.MpCost) || 0);
        if (ent.mp && ent.mp.remaining < cost) continue;
        return id;
      }
    }
    return mainID;
  }

  function chooseEnemyTarget() {
    var pool = aliveAllies();
    if (!pool.length) return null;
    // 和当前服务端一致：55% 打非玩家助战
    var nonPlayer = pool.filter(function (e) { return e.__mpSide === "ally" && e.__mpNpcID; });
    if (nonPlayer.length && Math.random() < 0.55) {
      return nonPlayer[Math.floor(Math.random() * nonPlayer.length)];
    }
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function tickRound() {
    if (!state) return [];
    var before = {};
    for (var i = 0; i < state.all.length; i++) {
      var e = state.all[i];
      before[e.__mpActorID] = actorArrayStatus(e).join(",");
    }
    for (var j = 0; j < state.all.length; j++) {
      var ent = state.all[j];
      try { if (ent.updateTurn) ent.updateTurn(); } catch (e) {}
      try { if (ent.statusTakeEffect) ent.statusTakeEffect(); } catch (e) {}
    }
    var effects = diffBuffs(state);
    var items = [];
    var effectsAttached = false;
    for (var k = 0; k < state.all.length; k++) {
      var en = state.all[k];
      var now = actorArrayStatus(en).join(",");
      if (before[en.__mpActorID] !== now) {
        items.push(statusItem(en, effectsAttached ? [] : effects));
        effectsAttached = true;
      }
    }
    // 即使本回合没有掉血/回血，只要有新 buff 或 buff 到期，也必须下发，
    // 否则多人界面的增益/减益图标会全部消失。
    if (!items.length && effects.length) {
      items.push(statusItem(state.player, effects));
    }
    return items;
  }

  function checkGameOver(items) {
    if (!state || state.gameOver) return false;
    var enemiesLeft = state.enemies.some(function (e) { return e.hp.remaining > 0; });
    var alliesLeft = state.all.some(function (e) { return e.__mpSide === "ally" && e.hp.remaining > 0; });
    if (!enemiesLeft) {
      state.gameOver = true;
      state.winID = 2;
    } else if (!alliesLeft) {
      state.gameOver = true;
      state.winID = 1;
    }
    return state.gameOver;
  }

  function playerSkillsPayload() {
    if (!state || !state.player) return {};
    var p = state.player;
    var rows = [];
    var seen = {};
    var slots = [p.attackSkillEquipped, p.qinggongSkillID, p.neigongSkillID];
    for (var s = 0; s < slots.length; s++) {
      var mainID = Number(slots[s]) || 0;
      var main = CF.getItem(mainID, "skill");
      if (!main || !Array.isArray(main.BigSkill)) continue;
      var list = main.BigSkill.slice();
      if (mainID === 2559) list.push(2562, 2563);
      for (var i = 0; i < list.length; i++) {
        var id = Number(list[i]) || 0;
        if (!id || seen[id] || !p.skills || !p.skills[id]) continue;
        seen[id] = 1;
        var row = CF.getItem(id, "skill") || {};
        var cost = Math.max(0, Number(row.Cost) || 0);
        var cd = 0;
        try { cd = Number(p.getSkillCDLeft(id)) || 0; } catch (e) {}
        var enough = p.mp.remaining >= cost;
        rows.push({
          id: id,
          s: cd > 0 ? 3 : (enough ? 1 : 2),
          cost: String(cost),
          enable: cd > 0 || !enough ? 0 : 1,
          copied: false,
          rl: cd
        });
      }
    }
    var out = {};
    out[state.playerId] = {
      dataArr: rows,
      mpCost: 0,
      atkSkillID: p.attackSkillEquipped
    };
    return out;
  }

  function payload(items) {
    var p = {
      eRet: 1,
      arr: { dArr: items || [] },
      gameOver: !!state.gameOver,
      winID: state.winID || 0,
      playerSkills: playerSkillsPayload()
    };
    if (state.gameOver) {
      p.endInfo = {};
      var s = actorArrayStatus(state.player);
      p.roleArr = [[state.playerId, s[0], s[2], s[1]]];
    }
    return p;
  }

  function useItem(actor, itemID) {
    var item = CF.getItem(itemID, "item") || {};
    var effect = Number(item.Effect) || 0;
    var amount = Number(item.Data1) || 0;
    var target = actor;
    if (effect === 2 || effect === 6) {
      target.hp.remaining = Math.min(target.hp.limit, target.hp.remaining + amount);
    } else if (effect === 3) {
      target.mp.remaining = Math.min(target.mp.limit, target.mp.remaining + amount);
    }
    return [
      3,
      { r: state.round, scene: [] },
      diffBuffs(state),
      String(actor.battleID),
      String(target.battleID),
      Number(itemID) || 0,
      Math.round(target.hp.remaining),
      Math.round(target.hp.limit),
      Math.round(target.mp.remaining),
      0, 0, 0
    ];
  }

  function breathe(actor) {
    var heal = Math.round(actor.hp.limit * 0.2);
    var mp = Math.round(actor.mp.limit * 0.35);
    actor.hp.remaining = Math.min(actor.hp.limit, actor.hp.remaining + heal);
    actor.mp.remaining = Math.min(actor.mp.limit, actor.mp.remaining + mp);
    return statusItem(actor, diffBuffs(state));
  }

  function handleAction(t, mgr) {
    if (!pendingInit) return false;
    if (!state) {
      if (!buildBattle()) return false;
    }
    if (!state || state.gameOver) return false;
    var action = Number(t && t.action);
    var param = t && t.param1;
    var targetId = t && t.param2;
    state.round += 1;
    var items = [];

    var player = state.player;
    if (player.hp.remaining <= 0) {
      // 玩家倒下：本回合只让助战/敌人行动
    } else if (action === 0) {
      state.gameOver = true;
      state.winID = 0;
    } else if (action === 3) {
      items.push(breathe(player));
    } else if (action === 2) {
      items.push(useItem(player, Number(param) || 0));
    } else {
      var target = actorById(targetId) || firstAliveEnemy();
      if (target && target.__mpSide !== "enemy") target = firstAliveEnemy();
      var skillID;
      if (action === 6) skillID = Number(param) || 0;
      else skillID = Number(player.attackSkillEquipped) || 1;
      var result = target ? resolveAction(player, target, skillID) : null;
      if (result) items.push(result.item);
    }

    // 助战
    if (!state.gameOver) {
      var allies = state.all.filter(function (e) { return e.__mpSide === "ally" && e !== state.player && e.hp.remaining > 0; });
      for (var i = 0; i < allies.length; i++) {
        var ally = allies[i];
        var enemy = firstAliveEnemy();
        if (!enemy) break;
        var allyResult = resolveAction(ally, enemy, pickAiSkill(ally));
        if (allyResult) items.push(allyResult.item);
        state.round = state.round; // 同一回合
      }
    }

    // 敌人
    if (!state.gameOver) {
      var enemies = state.enemies.filter(function (e) { return e.hp.remaining > 0; });
      for (var j = 0; j < enemies.length; j++) {
        var enemy = enemies[j];
        var target = chooseEnemyTarget();
        if (!target) break;
        var enemyResult = resolveAction(enemy, target, pickAiSkill(enemy));
        if (enemyResult) items.push(enemyResult.item);
      }
    }

    // 回合结束：buff 持续时间/持续伤害
    if (!checkGameOver(items)) {
      var tickItems = tickRound();
      for (var k = 0; k < tickItems.length; k++) items.push(tickItems[k]);
      checkGameOver(items);
    }

    var p = payload(items);
    try {
      if (mgr && typeof mgr.playWithData === "function") mgr.playWithData(p);
    } catch (e) {
      warn("playWithData failed", e);
      return false;
    }
    state.lastPayload = p;
    return true;
  }

  // ---------------------------------------------------------------------
  // 事件挂接
  // ---------------------------------------------------------------------
  function patchManager() {
    if (patchedMgr) return true;
    var m = req("SPMpBtMgr");
    var Cls = m && (m.SPMpBtMgr || m.default || m);
    if (!Cls || !Cls.prototype || typeof Cls.prototype.listen4Action !== "function") return false;
    var orig = Cls.prototype.listen4Action;
    Cls.prototype.listen4Action = function (evt) {
      try {
        if (handleAction(evt, this)) return;
      } catch (e) {
        warn("bridge action failed", e && e.message);
      }
      return orig.apply(this, arguments);
    };
    // 绝招栏直接用原版实体里的 MP/CD，避免服务端旧状态/冷却不一致。
    var origUlt = Cls.prototype.ultClick;
    Cls.prototype.ultClick = function (id) {
      try {
        if (state && state.ready && this.btUI) {
          var ps = playerSkillsPayload();
          var row = ps[state.playerId];
          if (row) {
            this.btUI.emit("onGetMpUltskills", row.dataArr);
            return;
          }
        }
      } catch (e) {}
      return origUlt.apply(this, arguments);
    };
    Cls.prototype.__mpEnginePatched = true;
    patchedMgr = true;
    log("SPMpBtMgr patched");
    return true;
  }

  function patchEvents() {
    if (!resolveModules()) return false;
    if (MC.__mpEngineEvents) return true;
    MC.on("User.enterMultiPVEBattle", function (name, data) {
      try {
        if (!data || !data.objMap) return;
        state = null;
        pendingInit = data;
        patchManager();
        log("init capture", data.npcID, "battleData", !!data.mpBattleData);
      } catch (e) {}
    }, null);
    MC.__mpEngineEvents = true;
    return true;
  }

  function patchResult() {
    var m = req("NormalMpRwds");
    var Cls = m && (m.NormalMpRwds || m.default || m);
    if (!Cls || !Cls.prototype || Cls.prototype.__mpEngineResult) return !!Cls;
    Cls.prototype.start = function () {
      try {
        var UM = req("UserModel");
        var entity = UM && UM.UserModel && UM.UserModel.entity;
        var o = {
          gTime: entity && entity.totalGameTime ? entity.totalGameTime.gameTime : 0,
          speed: entity && entity.hungerConsumingSpeed ? entity.hungerConsumingSpeed.finalValue : 0,
          hgtimes: entity ? entity.numStuffed : 0
        };
        if (state && state.round > 0 && state.player) {
          o.hp = Math.max(0, Math.round(state.player.hp.remaining));
          o.hplimit = Math.max(1, Math.round(state.player.hp.limit));
          o.mp = Math.max(0, Math.round(state.player.mp.remaining));
          o.win = state.winID === 2 ? 1 : 0;
          try { o.npcID = Number(state.init && state.init.npcID) || 0; } catch (e) {}
        }
        var Mono = req("MonopoModel");
        var M = Mono && (Mono.MonopoModel || Mono.default || Mono);
        if (M && M.monoFightState) {
          M.reqDiceFight();
          return;
        }
        var HCM = req("HttpConst");
        var HC = HCM && (HCM.HttpConst || HCM.default || HCM);
        var NM = req("NetMgr");
        var Net = NM && (NM.NetMgr || NM.default || NM);
        if (HC && Net && Net.http) Net.http.sendRequest(HC.REQ_MP_RESULT, o);
      } catch (e) {
        warn("result patch failed", e && e.message);
      }
    };
    Cls.prototype.__mpEngineResult = true;
    log("NormalMpRwds patched");
    return true;
  }

  function patchSkinReward() {
    if (!MC) return false;
    if (MC.__mpSkinReward) return true;
    MC.on("User.mulitiNpcBattleResult", function (name, data) {
      try {
        if (!data || !data.rewardSkillSkin) return;
        var mod = req("SkinModel");
        var SM = mod && (mod.SkinModel || mod.default || mod);
        if (!SM) return;
        SM.setSkin(data.rewardSkillSkin);
        SM.showRewardSkin(data.rewardSkillSkin);
        log("skill skin reward", Object.keys(data.rewardSkillSkin).join(","));
      } catch (e) {
        warn("skill skin reward failed", e && e.message);
      }
    }, null);
    MC.__mpSkinReward = true;
    return true;
  }

  function boot() {
    if (!resolveModules()) return false;
    patchEvents();
    patchManager();
    patchResult();
    patchSkinReward();
    return true;
  }

  window.__MP_ENGINE__ = {
    boot: boot,
    state: function () { return state; },
    build: buildBattle,
    handleAction: handleAction,
    resolveAction: resolveAction
  };

  var timer = setInterval(function () {
    try {
      if (typeof cc === "undefined") return;
      boot();
      if (patchedMgr) clearInterval(timer);
    } catch (e) {}
  }, 500);
  boot();
})();
