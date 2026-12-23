B1v1Base: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1632bxOOTVFPK83qbyV3dTH", "B1v1Base");
var i = this && this.__awaiter || function(t, e, o, i) {
return new (o || (o = Promise))(function(n, r) {
function a(t) {
try {
l(i.next(t));
} catch (t) {
r(t);
}
}
function s(t) {
try {
l(i.throw(t));
} catch (t) {
r(t);
}
}
function l(t) {
t.done ? n(t.value) : (e = t.value, e instanceof o ? e : new o(function(t) {
t(e);
})).then(a, s);
var e;
}
l((i = i.apply(t, e || [])).next());
});
}, n = this && this.__generator || function(t, e) {
var o, i, n, r, a = {
label: 0,
sent: function() {
if (1 & n[0]) throw n[1];
return n[1];
},
trys: [],
ops: []
};
return r = {
next: s(0),
throw: s(1),
return: s(2)
}, "function" == typeof Symbol && (r[Symbol.iterator] = function() {
return this;
}), r;
function s(t) {
return function(e) {
return l([ t, e ]);
};
}
function l(r) {
if (o) throw new TypeError("Generator is already executing.");
for (;a; ) try {
if (o = 1, i && (n = 2 & r[0] ? i.return : r[0] ? i.throw || ((n = i.return) && n.call(i), 
0) : i.next) && !(n = n.call(i, r[1])).done) return n;
(i = 0, n) && (r = [ 2 & r[0], n.value ]);
switch (r[0]) {
case 0:
case 1:
n = r;
break;

case 4:
a.label++;
return {
value: r[1],
done: !1
};

case 5:
a.label++;
i = r[1];
r = [ 0 ];
continue;

case 7:
r = a.ops.pop();
a.trys.pop();
continue;

default:
if (!(n = a.trys, n = n.length > 0 && n[n.length - 1]) && (6 === r[0] || 2 === r[0])) {
a = 0;
continue;
}
if (3 === r[0] && (!n || r[1] > n[0] && r[1] < n[3])) {
a.label = r[1];
break;
}
if (6 === r[0] && a.label < n[1]) {
a.label = n[1];
n = r;
break;
}
if (n && a.label < n[2]) {
a.label = n[2];
a.ops.push(r);
break;
}
n[2] && a.ops.pop();
a.trys.pop();
continue;
}
r = e.call(t, a);
} catch (t) {
r = [ 6, t ];
i = 0;
} finally {
o = n = 0;
}
if (5 & r[0]) throw r[1];
return {
value: r[0] ? r[1] : void 0,
done: !0
};
}
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.B1v1Base = void 0;
var r = t("../../utils/MadUtilsTS"), a = t("../../core/ui/mgrs/PopUpMgr"), s = t("../UIMgr"), l = t("../LayerMgr"), c = t("../BundleMgr"), p = t("../../battlesystem/BattleSystem"), h = t("../../battlesystem/SkillTypes"), u = t("../../gameconfigs/CFMgr"), f = t("../../battlesystem/NpcBattleEntity"), d = t("../../core/events/MessageCenter"), g = t("../../utils/EvName"), m = t("../TimeMgr"), y = t("../../gui/battle/resultscripts/BattleResultMediator"), v = t("../GSceneMgr"), _ = t("./SBattleResLoader"), S = t("./StaticFigResLoader"), M = t("../GameSettings"), I = t("./AncBattleResLoader"), E = function() {
function e() {
this.pvpType = 0;
this.bs = null;
this.btSceneID = "";
this.btPanel = null;
this.startT = 0;
this.battleResLoader = null;
this.curIds = null;
this.fightEndCb = null;
this.valid = !0;
this.parent = null;
}
e.prototype.loadBattleRes = function(e, o, r, a) {
return i(this, void 0, void 0, function() {
var i = this;
return n(this, function(n) {
switch (n.label) {
case 0:
Promise.resolve().then(function() {
return t("../BattleMgr");
}).then(function(t) {
t.BattleMgr.inBattle = !0;
});
switch (M.default.actionMode) {
case 1:
return [ 3, 1 ];

case 2:
return [ 3, 4 ];
}
return [ 3, 7 ];

case 1:
this.battleResLoader = new I.AncBattleResLoader();
return [ 4, this.battleResLoader.checkPartnerRes(e, o, r, a) ];

case 2:
n.sent();
return [ 4, this.battleResLoader.loadBattleRes(e, o, this.getPanel(), this.getFightSceneID()).catch(function() {
i.battleResLoader = new S.StaticFigResLoader();
return i.battleResLoader.checkPartnerRes(e, o, r, a).then(function() {
return i.battleResLoader.loadBattleRes(e, o, i.getPanel());
});
}) ];

case 3:
n.sent();
return [ 3, 10 ];

case 4:
this.battleResLoader = new _.SBattleResLoader();
return [ 4, this.battleResLoader.checkPartnerRes(e, o, r, a) ];

case 5:
n.sent();
return [ 4, this.battleResLoader.loadBattleRes(e, o, this.getPanel(), this.getFightSceneID()).catch(function() {
i.battleResLoader = new S.StaticFigResLoader();
return i.battleResLoader.checkPartnerRes(e, o, r, a).then(function() {
return i.battleResLoader.loadBattleRes(e, o, i.getPanel());
});
}) ];

case 6:
n.sent();
return [ 3, 10 ];

case 7:
this.battleResLoader = new S.StaticFigResLoader();
return [ 4, this.battleResLoader.checkPartnerRes(e, o, r, a) ];

case 8:
n.sent();
return [ 4, this.battleResLoader.loadBattleRes(e, o, this.getPanel()) ];

case 9:
n.sent();
return [ 3, 10 ];

case 10:
return [ 2 ];
}
});
});
};
e.prototype.generateNpcData = function(t, e) {
var o = {};
o.NpcID = e;
var i = u.getItem(e, "npc");
o.NpcName = i.NpcName;
o.ModelID = i.ModelID;
o.bili = t[0];
o.shenfa = t[1];
o.gengu = t[2];
o.wuxing = t[3];
o.exp = t[4];
o.HP = t[5];
o.MP = t[6];
o.Attack = t[7];
o.Hit = t[8];
o.Miss = t[18];
o.Defense = t[9];
o.face = t[10];
o.sex = t[11];
o.Weapon = t[12];
o.Equip = t[13];
o.AI = t[19];
o.jineng = t[14];
o.qinggong = t[15];
o.neigong = t[16];
u.getItem(o.jineng[0], "skill").Type == h.FIST ? o.fistSkill = [ o.jineng[0], o.jineng[1] ] : o.fistSkill = [ 1, o.jineng[1] ];
cc.log("NPCLevel>>>>>>>>>>>>>>>:::::::" + o.jineng[1]);
o.AttributeType = t[17];
o.BreakDef = t[20];
o.InterDamRes = t[21];
o.Type = i.Type;
if (t[22]) {
for (var n = {}, a = 0; a < i.meridians.length; ++a) for (var s = i.meridians[a], l = u.getItem(s, "meridians"), c = 1; ;++c) {
var p = "acupoint" + c;
if (!l.hasOwnProperty(p)) break;
for (var f = t[22], d = l[p], g = 0; g < d.length; ++g) n[d[g]] = f;
}
o.acpLvDic = n;
}
o.HardModel = t[23];
o.fistCo = o.swordCo = o.bladeCo = o.stickCo = o.whipCo = o.hiddenCo = t[24];
t[25] && (o.excess = t[25]);
o.skillID2Level = r.MadUtilsTS.getNpcSkLvDic(o);
return o;
};
e.prototype.initBattleSystem = function(t, e, o) {
return i(this, void 0, void 0, function() {
var i, h, u, f, d, m, y, v;
return n(this, function(n) {
switch (n.label) {
case 0:
cc.log("seed>>>>>>>" + o);
i = new p(Number(o), t, e, this.pvpType);
h = r.MadUtilsTS.getPartner(t);
u = r.MadUtilsTS.getPartner(e);
if (h || u) {
f = [ t ];
d = [ e ];
h && f.push(h);
u && d.push(u);
i.addEntityAs(f);
i.addEntityBs(d);
t.godBonus && h.fdmgBonus.addFinalBonus(t.godBonus);
}
this.bs = i;
this.curIds = [ t.battleID, e.battleID ];
m = this;
s.uiMgr.showNetworkUI();
cc.sys.os === cc.sys.OS_IOS && cc.sys.garbageCollect();
return [ 4, this.loadBattleRes(t, e, h, u) ];

case 1:
n.sent();
y = c.default.prefabs.get(this.getPanel(), cc.Prefab);
s.uiMgr.hideNetworkUI();
v = this.battleResLoader.createFightScene();
m.btPanel = cc.instantiate(y);
m.btPanel.addComponent(this.getPanelScript()).setBattleSystem(i);
m.btPanel.on(g.EvName.BATTLE_ACTION, m.listen4Action, m);
m.btPanel.on(g.EvName.GAME_COMPLETE, m.onBattleComplete, m);
a.PopUpMgr.addPopUp(m.btPanel, l.LayerMgr.popUpLayer);
m.btPanel.getComponent("PanelMediatorBase").battleDisplay.setFightScene(v);
i.start();
return [ 2 ];
}
});
});
};
e.prototype.getPanel = function() {
return "battle/BattlePanel";
};
e.prototype.getPanelScript = function() {
return "BtScPanelBase";
};
e.prototype.getFightSceneID = function() {
var t = v.GSceneMgr.getCurSceneID();
return u.getItem(t, "map").FightScene;
};
e.prototype.onBattleComplete = function() {
this.bs.esced || this.checkComplete() ? this.doComplete() : this.donotComplete();
};
e.prototype.checkComplete = function() {
return !0;
};
e.prototype.endBattle = function() {};
e.prototype.doComplete = function() {
var t = this, e = this.bs, o = e.esced, i = e.finTarget, n = e.entityA, r = e.entityB;
e.entityAs && e.entityAs.length > 0 && (n = e.entityAs[0]);
e.entityBs && e.entityBs.length > 0 && (r = e.entityBs[0]);
var a = !o && i == n.battleID, s = a ? n.totalDmgReceived / n.initialHpLimit : r.totalDmgReceived / r.initialHpLimit;
s < 0 && (s = 0);
var l = this.bs.turn, c = [ a, (100 * s).toFixed(2), l, r.name, n.totalDmgReceived, r.totalDmgReceived, m.TimeMgr.getSTimestamp() - this.startT ], p = n.hp, h = n.mp, u = {
target: i,
esc: o,
data: c,
hp: p.remaining,
hplmt: p.limit,
mp: h.remaining,
aID: n.battleID,
bID: r.battleID,
bExp: r.exp,
entityA: n,
entityB: r,
seed: this.bs.seed
};
e.entityB instanceof f && (u.npcID = r.npcID);
this.tackleResult(u).then(function(e) {
t.endBattle(u, e);
});
this.dispose();
};
e.prototype.donotComplete = function() {};
e.prototype.removeBtPanel = function() {
if (this.btPanel) {
this.btPanel.off(g.EvName.BATTLE_ACTION, this.listen4Action, this);
this.btPanel.off(g.EvName.GAME_COMPLETE, this.onBattleComplete, this);
a.PopUpMgr.removePopUp(this.btPanel);
this.btPanel = null;
}
};
e.prototype.tackleResult = function(t) {
return this.processNormalResult(t);
};
e.prototype.processEscResult = function(t) {
var e = this.fightEndCb;
e && e({
win: !1,
esc: !0,
target: t.target
});
this.fightEndCb = null;
return Promise.resolve();
};
e.prototype.processNormalResult = function(t) {
var e = this;
return new Promise(function(o) {
t.npcID && 111 == u.getItem(t.npcID, "npc").Type ? o(null) : c.default.prefabs.load("BattleResultUI/normalBattle", cc.Prefab, function(i, n) {
var r = cc.instantiate(n);
a.PopUpMgr.addPopUp(r, l.LayerMgr.popUpLayer);
var s = r.getComponent(y.BattleResultMediator);
s.setResult(t);
s.resolve = e.fightEndCb;
e.fightEndCb = null;
o(r);
});
});
};
e.prototype.listen4Action = function() {};
e.prototype.dispose = function() {
d.MessageCenter.removeAll(this);
this.removeBtPanel();
if (this.battleResLoader) {
this.battleResLoader.dispose();
this.battleResLoader = null;
}
this.pvpType = 0;
if (this.bs) {
this.bs.end();
this.bs = null;
}
this.curIds = null;
this.btSceneID = "";
Promise.resolve().then(function() {
return t("../BattleMgr");
}).then(function(t) {
t.BattleMgr.inBattle = !1;
});
this.valid = !1;
if (this.parent) {
this.parent.mgr = null;
this.parent = null;
}
};
return e;
}();
o.B1v1Base = E;
cc._RF.pop();
}, {
"../../battlesystem/BattleSystem": "BattleSystem",
"../../battlesystem/NpcBattleEntity": "NpcBattleEntity",
"../../battlesystem/SkillTypes": "SkillTypes",
"../../core/events/MessageCenter": "MessageCenter",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gui/battle/resultscripts/BattleResultMediator": "BattleResultMediator",
"../../utils/EvName": "EvName",
"../../utils/MadUtilsTS": "MadUtilsTS",
"../BattleMgr": "BattleMgr",
"../BundleMgr": "BundleMgr",
"../GSceneMgr": "GSceneMgr",
"../GameSettings": "GameSettings",
"../LayerMgr": "LayerMgr",
"../TimeMgr": "TimeMgr",
"../UIMgr": "UIMgr",
"./AncBattleResLoader": "AncBattleResLoader",
"./SBattleResLoader": "SBattleResLoader",
"./StaticFigResLoader": "StaticFigResLoader"
} ],