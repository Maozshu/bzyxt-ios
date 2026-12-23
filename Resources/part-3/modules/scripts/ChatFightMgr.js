ChatFightMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5e8a24VDOxCCqf/8T+rVlz1", "ChatFightMgr");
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
o.ChatFightMgr = void 0;
var r = t("../../net/Net"), a = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.sendAction = function(t, e, o) {
e || (e = 0);
r.Net.sendMsg("ActionReq", {
Action: t,
param: e,
param1: o,
param2: this.bs.entityA.battleID
});
};
e.prototype.endBattle = function(t, e) {
var o = e.getComponent("BattleResultMediator");
o.winNodeBtn.active = !1;
o.winNodeBtn3.active = !1;
o.failNodeBtn1.active = !1;
o.failNodeBtn2.active = !1;
};
return e;
}(t("./RealTimeMgr").RealTimeMgr);
o.ChatFightMgr = a;
cc._RF.pop();
}, {
"../../net/Net": "Net",
"./RealTimeMgr": "RealTimeMgr"
} ],