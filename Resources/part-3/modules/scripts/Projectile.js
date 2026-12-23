Projectile: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6e1ccTRin9GRJwAhtnSNpSH", "Projectile");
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
o.Projectile = void 0;
var a = cc._decorator.ccclass, s = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.removeOnhit = !0;
e.vx = 0;
e.vy = 0;
e.resolve = null;
e.targetP = cc.v2();
e.pt1 = cc.v2();
e.pt2 = cc.v2();
e.pt3 = cc.v3();
e.pt4 = cc.v2();
return e;
}
e.prototype.update = function(t) {
if (cc.isValid(this.node, !0)) {
this.node.getPosition(this.pt3);
this.pt2.x = this.pt3.x;
this.pt2.y = this.pt3.y;
this.pt3.x += this.vx * t;
this.pt3.y += this.vy * t;
this.node.setPosition(this.pt3);
cc.Vec2.subtract(this.pt1, this.targetP, this.pt2);
this.pt2.x = this.pt3.x;
this.pt2.y = this.pt3.y;
cc.Vec2.subtract(this.pt4, this.targetP, this.pt2);
if (cc.Vec2.dot(this.pt1, this.pt4) <= 0) {
this.removeOnhit && this.node.removeFromParent();
this.resolve && this.resolve();
}
}
};
e.prototype.fire = function(t, e, o) {
this.targetP.x = t.x;
this.targetP.y = t.y;
this.vx = e;
this.vy = o;
var i = this;
return new Promise(function(t) {
i.resolve = t;
});
};
return r([ a ], e);
}(cc.Component);
o.Projectile = s;
cc._RF.pop();
}, {} ],