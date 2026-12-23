CrossSvrFightMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c3634p+xApAULDnSW5PF923", "CrossSvrFightMgr");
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
o.CrossSvrFightMgr = void 0;
var r = t("../../core/ui/mgrs/PopUpMgr"), a = t("../../gui/battle/resultscripts/KuafuResultMediator"), s = t("../../net/HttpConst"), l = t("../../net/Net"), c = t("../BundleMgr"), p = t("../LayerMgr"), h = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.sendAction = function(t, e, o) {
e || (e = 0);
l.Net.sendMsg(s.HttpConst.CTS_WORLDPK_ACTION_REQ, {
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
}(t("./RealTimeMgr").RealTimeMgr);
o.CrossSvrFightMgr = h;
cc._RF.pop();
}, {
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gui/battle/resultscripts/KuafuResultMediator": "KuafuResultMediator",
"../../net/HttpConst": "HttpConst",
"../../net/Net": "Net",
"../BundleMgr": "BundleMgr",
"../LayerMgr": "LayerMgr",
"./RealTimeMgr": "RealTimeMgr"
} ],