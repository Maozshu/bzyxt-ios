NormalRewards: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5096c0u+3FDaYofQmoyBbGo", "NormalRewards");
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.NormalRewards = void 0;
var a = t("../../../../core/events/MessageCenter"), s = t("../../../../net/HttpConst"), l = t("../BattleResultMediator"), c = cc._decorator.ccclass, p = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
var t = this;
a.MessageCenter.on(s.HttpConst.BATTLE_END_REWARD, function(e, o) {
var i = {}, n = t.getComponent(l.BattleResultMediator);
n.win = o.win;
o.hasOwnProperty("rewardArray") && (i.rewards = o.rewardArray);
o.hasOwnProperty("equipObj") && (i.equips = o.equipObj);
o.hasOwnProperty("gemId") && (i.materias = o.gemId);
i.rewards || i.equips || (n.noRwdNode.active = !0);
n.setRewards(i);
}, this);
};
e.prototype.onDestroy = function() {
a.MessageCenter.removeAll(this);
};
return r([ c ], e);
}(cc.Component);
o.NormalRewards = p;
cc._RF.pop();
}, {
"../../../../core/events/MessageCenter": "MessageCenter",
"../../../../net/HttpConst": "HttpConst",
"../BattleResultMediator": "BattleResultMediator"
} ],