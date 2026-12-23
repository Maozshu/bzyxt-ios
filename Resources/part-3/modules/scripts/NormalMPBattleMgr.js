NormalMPBattleMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "005b3QBiJxIgol882ACPe2Q", "NormalMPBattleMgr");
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
o.NormalMPBattleMgr = void 0;
var r = t("../../gui/battle/resultscripts/rewardscripts/NormalMpRwds"), a = t("../../net/HttpConst"), s = t("../../net/NetMgr"), l = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.processEnd = function(t, e) {
null == e || e.addComponent(r.NormalMpRwds);
};
e.prototype.startBattle = function(t) {
this.flagFightSt = !0;
s.NetMgr.http.sendRequest(a.HttpConst.REQ_MPFIGHT, {
npcID: t
});
};
return e;
}(t("./SPMpBtMgr").SPMpBtMgr);
o.NormalMPBattleMgr = l;
cc._RF.pop();
}, {
"../../gui/battle/resultscripts/rewardscripts/NormalMpRwds": "NormalMpRwds",
"../../net/HttpConst": "HttpConst",
"../../net/NetMgr": "NetMgr",
"./SPMpBtMgr": "SPMpBtMgr"
} ],