ElitRewards: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d5beb5+8QFFa7HVx8ur/9A0", "ElitRewards");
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
o.ElitRewards = void 0;
var a = t("../../../../core/events/MessageCenter"), s = t("../../../../utils/EvName"), l = cc._decorator.ccclass, c = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
var t = this;
a.MessageCenter.on(s.EvName.COPY_MONSTER_REWARD_EVENT, function(e, o) {
for (var i = {}, n = t.getComponent("BattleResultMediator"), r = {}, a = 0; a < o.length; a++) r[o[a].ItemID] = o[a].ItemCount;
i.rewards = r;
i.equips = {};
i.rewards || i.equips || (n.noRwdNode.active = !0);
n.setRewards(i);
}, this);
};
e.prototype.onDestroy = function() {
a.MessageCenter.removeAll(this);
};
return r([ l ], e);
}(cc.Component);
o.ElitRewards = c;
cc._RF.pop();
}, {
"../../../../core/events/MessageCenter": "MessageCenter",
"../../../../utils/EvName": "EvName"
} ],