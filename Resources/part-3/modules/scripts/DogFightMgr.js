DogFightMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "eea1epo9U1J+IbIMlz7EXF8", "DogFightMgr");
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
o.DogFightMgr = void 0;
var r = t("../../gui/mpbattle/DogMPBattleUI"), a = t("../../net/HttpConst"), s = t("../../net/NetMgr"), l = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.startBattle = function(t, e) {
s.NetMgr.http.sendRequest(a.HttpConst.ENTER_PVEDOG_FIGHT, {
dogID: t,
fid: e
});
};
e.prototype.getPanelScript = function() {
return r.DogMPBattleUI;
};
return e;
}(t("./SPMpBtMgr").SPMpBtMgr);
o.DogFightMgr = l;
cc._RF.pop();
}, {
"../../gui/mpbattle/DogMPBattleUI": "DogMPBattleUI",
"../../net/HttpConst": "HttpConst",
"../../net/NetMgr": "NetMgr",
"./SPMpBtMgr": "SPMpBtMgr"
} ],