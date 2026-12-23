Pvp3V3Mgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "de9dfLmpJhKSpPUHGwq5BT2", "Pvp3V3Mgr");
var i, n = this && this.__extends || (i = function(t, e) {
return (i = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
})(t, e);
}, function(t, e) {
i(t, e);
function o() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (o.prototype = e.prototype, new o());
}), r = this && this.__awaiter || function(t, e, o, i) {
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
}, a = this && this.__generator || function(t, e) {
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
o.Pvp3v3Mgr = void 0;
var s = t("../../../scripts/battlesystem/BattleSystem"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/gui/battle/resultscripts/KuafuResultMediator"), p = t("../../../scripts/net/HttpConst"), h = t("../../../scripts/net/Net"), u = t("../../../scripts/mgrs/BundleMgr"), f = t("../../../scripts/mgrs/LayerMgr"), d = t("../../../scripts/mgrs/TimeMgr"), g = t("../../../scripts/mgrs/battlemodes/RealTimeMgr"), m = t("../../../scripts/models/vos/RoleBaseInfo"), y = t("../../../scripts/models/RTBattleModel"), v = t("../../../scripts/gui/battle/PanelMediatorBase"), _ = t("../../../scripts/mgrs/battlemodes/StaticFigResLoader"), S = t("./SBattleRes3V3Loader"), M = t("../BattleMgr"), I = t("../../utils/EvName"), E = t("../../gui/battle/panelscripts/BtScPanelBase"), T = t("../../utils/MadUtilsTS"), b = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.pvp3v3Obj = {};
e.battleDataList = [];
return e;
}
e.prototype.loadBattleRes = function(t, e, o, i) {
return r(this, void 0, void 0, function() {
var n = this;
return a(this, function(r) {
switch (r.label) {
case 0:
M.BattleMgr.inBattle = !0;
this.battleResLoader = new S.SBattleRes3V3Loader();
return [ 4, this.battleResLoader.checkPartnerRes(t, e, o, i) ];

case 1:
r.sent();
return [ 2, this.battleResLoader.loadBattleRes(t, e, this.getPanel(), this.getFightSceneID()).catch(function() {
n.battleResLoader = new _.StaticFigResLoader();
return n.battleResLoader.checkPartnerRes(t, e, o, i).then(function() {
return n.battleResLoader.loadBattleRes(t, e, n.getPanel());
});
}) ];
}
});
});
};
e.prototype.doComplete = function() {
var t = this, e = this.bs, o = e.esced, i = e.finTarget, n = e.entityA, r = e.entityB;
e.entityAs && e.entityAs.length > 0 && (n = e.entityAs[0]);
e.entityBs && e.entityBs.length > 0 && (r = e.entityBs[0]);
var a = !o && i == n.battleID, s = a ? n.totalDmgReceived / n.initialHpLimit : r.totalDmgReceived / r.initialHpLimit;
s < 0 && (s = 0);
var l = this.bs.turn, c = [ a, (100 * s).toFixed(2), l, r.name, n.totalDmgReceived, r.totalDmgReceived, d.TimeMgr.getSTimestamp() - this.startT ], p = n.hp, h = n.mp, u = {
target: i,
esc: o,
data: c,
hp: p.remaining,
hplmt: p.limit,
mp: h.remaining,
aID: n.battleID,
bID: r.battleID,
bExp: r.exp,
entityA: e.entityA,
entityB: e.entityB,
seed: this.bs.seed
};
if (this.battleDataList.length > 0) {
this.bs.end();
var f = this.battleDataList.shift();
y.rtBattleModel.initNextFight(f);
} else if (m.RoleBaseInfo.watching) this.endBattle(u); else {
this.tackleResult(u).then(function(e) {
t.endBattle(u, e);
});
this.dispose();
}
};
e.prototype.initNextBattleSystem = function(t, e, o) {
return r(this, void 0, void 0, function() {
var i, n, r, l, c, p, h, u, f = this;
return a(this, function(a) {
switch (a.label) {
case 0:
cc.log("seed>>>>>>>" + o);
i = new s(Number(o), t, e, this.pvpType);
n = T.MadUtilsTS.getPartner(t);
r = T.MadUtilsTS.getPartner(e);
if (n || r) {
l = [ t ];
c = [ e ];
n && l.push(n);
r && c.push(r);
i.addEntityAs(l);
i.addEntityBs(c);
}
this.bs = i;
this.curIds = [ t.battleID, e.battleID ];
p = null;
h = null;
if (!this.btPanel) return [ 3, 2 ];
(p = this.btPanel.getComponent(this.getPanelScript())).resetCount();
(h = this.btPanel.getComponent(v.PanelMediatorBase)).enableBtns(!1);
return (u = h.battleDisplay.getFightScene()) ? [ 4, u.moveOffscreen() ] : [ 3, 2 ];

case 1:
a.sent();
a.label = 2;

case 2:
cc.sys.os === cc.sys.OS_IOS && cc.sys.garbageCollect();
return [ 4, this.battleResLoader.checkPartnerRes(t, e, n, r) ];

case 3:
a.sent();
return [ 4, this.battleResLoader.nextLoadBattleRes(t, e) ];

case 4:
a.sent();
if (this.btPanel) {
p.setBattleSystem(i);
h.setBattleSystem(i);
i.start();
h.battleDisplay.setNextFightScene().then(function() {
if (f.cache.length > 0) f.flushCache(); else {
h.enableBtns(f.bs.entityA.inTurn);
f.btPanel.emit(I.EvName.PLAY_BATTLE_ITEM);
}
});
}
return [ 2 ];
}
});
});
};
e.prototype.getFightSceneID = function() {
return "huashan";
};
e.prototype.getPanel = function() {
return m.RoleBaseInfo.watching ? "battle/BattleWatch" : "battle/BattlePanel";
};
e.prototype.getPanelScript = function() {
return "WulinBattlePanel";
};
e.prototype.sendAction = function(t, e, o) {
e || (e = 0);
h.Net.sendMsg(p.HttpConst.CTS_WULIN_ASSEMBLY_TEAM_PK_REQ, {
Action: t,
param: e,
param1: o,
param2: this.bs.entityA.battleID
});
};
e.prototype.preCheckProtoData = function(t) {
t.winners && (this.pvp3v3Obj.winners = t.winners);
t.rounds && (this.pvp3v3Obj.rArr = t.rounds);
};
e.prototype.flushCache = function() {
var t = this.cache;
this.cache = [];
for (var e = 0; e < t.length; e++) {
var o = t[e];
this.processData(o);
}
};
e.prototype.catchUp = function(t) {
var e = 0, o = this.curIds;
if (o) {
for (var i = [], n = 0; n < t.length; n++) if (o.indexOf(t[n].RoleID) >= 0) {
e++;
this.processData(t[n], !0);
} else e > 0 && i.push(t[n]);
this.cache = i.concat(this.cache);
this.steps += t.length;
this.bs.flush();
this.btPanel.getComponent(E.BtScPanelBase).flushRecorder();
var r = this.btPanel.getComponent(v.PanelMediatorBase);
r.battleDisplay.refreshStatus();
r.enableBtns(this.bs.entityA.inTurn);
}
};
e.prototype.processData = function(e, o) {
void 0 === o && (o = !1);
!o && !this.curIds || this.curIds.indexOf(e.RoleID) < 0 ? this.cache.push(e) : t.prototype.processData.call(this, e, o);
};
e.prototype.processNormalResult = function() {
var t = this, e = this;
return new Promise(function(o) {
u.default.prefabs.load("BattleResultUI/kuafuBattle", cc.Prefab, function(i, n) {
var r = cc.instantiate(n);
l.PopUpMgr.addPopUp(r, f.LayerMgr.popUpLayer);
var a = r.getComponent(c.KuafuResultMediator);
a.setResults(t.pvp3v3Obj);
a.resolve = e.fightEndCb;
e.fightEndCb = null;
o(r);
});
});
};
return e;
}(g.RealTimeMgr);
o.Pvp3v3Mgr = b;
cc._RF.pop();
}, {
"../../../scripts/battlesystem/BattleSystem": "BattleSystem",
"../../../scripts/core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../../scripts/gui/battle/PanelMediatorBase": "PanelMediatorBase",
"../../../scripts/gui/battle/resultscripts/KuafuResultMediator": "KuafuResultMediator",
"../../../scripts/mgrs/BundleMgr": "BundleMgr",
"../../../scripts/mgrs/LayerMgr": "LayerMgr",
"../../../scripts/mgrs/TimeMgr": "TimeMgr",
"../../../scripts/mgrs/battlemodes/RealTimeMgr": "RealTimeMgr",
"../../../scripts/mgrs/battlemodes/StaticFigResLoader": "StaticFigResLoader",
"../../../scripts/models/RTBattleModel": "RTBattleModel",
"../../../scripts/models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../../scripts/net/HttpConst": "HttpConst",
"../../../scripts/net/Net": "Net",
"../../gui/battle/panelscripts/BtScPanelBase": "BtScPanelBase",
"../../utils/EvName": "EvName",
"../../utils/MadUtilsTS": "MadUtilsTS",
"../BattleMgr": "BattleMgr",
"./SBattleRes3V3Loader": "SBattleRes3V3Loader"
} ],