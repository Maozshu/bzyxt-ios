WulinAssemblyFightMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "76f2d0VY8JMvZUGWK68kMfs", "WulinAssemblyFightMgr");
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
});
Object.defineProperty(o, "__esModule", {
value: !0
});
o.WulinAssemblyFightMgr = void 0;
var r = t("../../core/ui/mgrs/PopUpMgr"), a = t("../../gui/battle/resultscripts/KuafuResultMediator"), s = t("../../net/HttpConst"), l = t("../../net/Net"), c = t("../BundleMgr"), p = t("../LayerMgr"), h = t("../TimeMgr"), u = t("./RealTimeMgr"), f = t("../../models/vos/RoleBaseInfo"), d = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.doComplete = function() {
var t = this, e = this.bs, o = e.esced, i = e.finTarget, n = e.entityA, r = e.entityB;
e.entityAs && e.entityAs.length > 0 && (n = e.entityAs[0]);
e.entityBs && e.entityBs.length > 0 && (r = e.entityBs[0]);
var a = i == n.battleID, s = a ? n.totalDmgReceived / n.initialHpLimit : r.totalDmgReceived / r.initialHpLimit;
s < 0 && (s = 0);
var l = this.bs.turn, c = [ a, (100 * s).toFixed(2), l, r.name, n.totalDmgReceived, r.totalDmgReceived, h.TimeMgr.getSTimestamp() - this.startT ], p = n.hp, u = n.mp, d = {
target: i,
esc: o,
data: c,
hp: p.remaining,
hplmt: p.limit,
mp: u.remaining,
aID: n.battleID,
bID: r.battleID,
bExp: r.exp,
entityA: e.entityA,
entityB: e.entityB,
seed: this.bs.seed
};
if (f.RoleBaseInfo.watching) this.endBattle(d); else {
this.tackleResult(d).then(function(e) {
t.endBattle(d, e);
});
this.dispose();
}
};
e.prototype.getFightSceneID = function() {
return "huashan";
};
e.prototype.getPanel = function() {
return f.RoleBaseInfo.watching ? "battle/BattleWatch" : "battle/BattlePanel";
};
e.prototype.getPanelScript = function() {
return "WulinBattlePanel";
};
e.prototype.sendAction = function(t, e, o) {
e || (e = 0);
l.Net.sendMsg(s.HttpConst.CTS_WULIN_ASSEMBLY_PKACTION_REQ, {
Action: t,
param: e,
param1: o,
param2: this.bs.entityA.battleID
});
};
e.prototype.processNormalResult = function(t) {
var e = this;
return new Promise(function(o) {
c.default.prefabs.load("BattleResultUI/kuafuBattle", cc.Prefab, function(i, n) {
var s = cc.instantiate(n);
r.PopUpMgr.addPopUp(s, p.LayerMgr.popUpLayer);
var l = s.getComponent(a.KuafuResultMediator);
l.setResult(t);
l.resolve = e.fightEndCb;
e.fightEndCb = null;
o(s);
});
});
};
return e;
}(u.RealTimeMgr);
o.WulinAssemblyFightMgr = d;
cc._RF.pop();
}, {
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gui/battle/resultscripts/KuafuResultMediator": "KuafuResultMediator",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../net/HttpConst": "HttpConst",
"../../net/Net": "Net",
"../BundleMgr": "BundleMgr",
"../LayerMgr": "LayerMgr",
"../TimeMgr": "TimeMgr",
"./RealTimeMgr": "RealTimeMgr"
} ],