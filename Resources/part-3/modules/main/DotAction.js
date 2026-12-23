DotAction: [ function(e, t, i) {
"use strict";
cc._RF.push(t, "77f5fvgmbtCG5jvJKr3Sx6D", "DotAction");
var r, n = this && this.__extends || (r = function(e, t) {
return (r = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(e, t) {
e.__proto__ = t;
} || function(e, t) {
for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
})(e, t);
}, function(e, t) {
r(e, t);
function i() {
this.constructor = e;
}
e.prototype = null === t ? Object.create(t) : (i.prototype = t.prototype, new i());
}), a = this && this.__decorate || function(e, t, i, r) {
var n, a = arguments.length, s = a < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, i) : r;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, i, r); else for (var o = e.length - 1; o >= 0; o--) (n = e[o]) && (s = (a < 3 ? n(s) : a > 3 ? n(t, i, s) : n(t, i)) || s);
return a > 3 && s && Object.defineProperty(t, i, s), s;
};
Object.defineProperty(i, "__esModule", {
value: !0
});
i.DotAction = void 0;
var s = cc._decorator.ccclass, o = function(e) {
n(t, e);
function t() {
var t = null !== e && e.apply(this, arguments) || this;
t.timer = 0;
t.originalStr = "";
return t;
}
t.prototype.onLoad = function() {
var e = this.node.getComponent(cc.Label);
this.originalStr = e.string;
};
t.prototype.update = function(e) {
this.timer += 2 * e;
for (var t = Math.floor(this.timer) % 4, i = this.originalStr, r = 0; r < t; ++r) i += ".";
if (t < 3) for (r = t; r < 3; ++r) i += " ";
this.node.getComponent(cc.Label).string = i;
};
return a([ s ], t);
}(cc.Component);
i.DotAction = o;
cc._RF.pop();
}, {} ],