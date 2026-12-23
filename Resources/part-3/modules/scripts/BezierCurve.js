BezierCurve: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "498bfSqLylMBJ3jAD4haqUi", "BezierCurve");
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
o.BezierCurve = void 0;
var a = cc._decorator.ccclass, s = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.counter = 0;
e.disposed = !1;
e.pos = cc.v2();
e.p0 = null;
e.p1 = null;
e.p2 = null;
e.p3 = null;
e.duration = 0;
e.resolve = null;
return e;
}
e.prototype.quickSetCtrls = function(t, e, o) {
this.p0 = cc.v2(0, 0);
this.p3 = cc.v2(t, 0);
this.duration = o;
if (e) {
this.p1 = cc.v2(.05 * t, 0);
this.p2 = cc.v2(.65 * t, 0);
} else {
this.p1 = cc.v2(.05 * t, 0);
this.p2 = cc.v2(.65 * t, 0);
}
var i = this;
return new Promise(function(t) {
i.resolve = t;
});
};
e.prototype.setCtrls = function(t, e, o, i) {
this.p0 = cc.v2(0, 0);
this.p3 = cc.v2(t, 0);
this.duration = i;
this.p1 = e;
this.p2 = o;
var n = this;
return new Promise(function(t) {
n.resolve = t;
});
};
e.prototype.update = function(t) {
if (!this.disposed) {
this.counter += t;
var e = this.counter / this.duration;
e > 1 && (e = 1);
var o = Math.pow(1 - e, 3), i = Math.pow(1 - e, 2) * e * 3, n = 3 * (1 - e) * Math.pow(e, 2), r = Math.pow(e, 3), a = this.pos;
a.x = o * this.p0.x + i * this.p1.x + n * this.p2.x + r * this.p3.x;
a.y = o * this.p0.y + i * this.p1.y + n * this.p2.y + r * this.p3.y;
this.node.setPosition(a.x, a.y);
i = 6 * (1 - e) * e;
n = 3 * e * e;
var s = (o = 3 * Math.pow(1 - e, 2)) * (this.p1.y - this.p0.y) + i * (this.p2.y - this.p1.y) + n * (this.p3.y - this.p2.y), l = o * (this.p1.x - this.p0.x) + i * (this.p2.x - this.p1.x) + n * (this.p3.x - this.p2.x), c = Math.atan2(s, l) / Math.PI * 180;
this.node.angle = c;
if (1 == e) {
this.disposed = !0;
this.resolve();
}
}
};
return r([ a ], e);
}(cc.Component);
o.BezierCurve = s;
cc._RF.pop();
}, {} ],