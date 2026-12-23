ColorChanger: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c961fOBusBB7r1hC4vLYUrM", "ColorChanger");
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
o.ColorChanger = void 0;
var a = t("../BattleActor"), s = cc._decorator, l = s.ccclass, c = s.property, p = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.target = null;
e._battleActor = null;
e.t = 0;
return e;
}
e.prototype.onLoad = function() {
this._battleActor = this.getComponent(a.BattleActor);
};
e.prototype.update = function(t) {
if (this._battleActor.skeletonState.skinColor) {
var e = this._battleActor.skeletonState.skinColor;
this.t += t;
var o = Math.abs(Math.sin(this.t));
this.target.color = cc.color(255 - (255 - e.r) * o, 255 - (255 - e.g) * o, 255 - (255 - e.b) * o, 255);
}
};
r([ c(cc.Node) ], e.prototype, "target", void 0);
return r([ l ], e);
}(cc.Component);
o.ColorChanger = p;
cc._RF.pop();
}, {
"../BattleActor": "BattleActor"
} ],