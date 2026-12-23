ScrollingBg: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "98555RPTmdAmLwZR7wiptGj", "ScrollingBg");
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
o.ScrollingBg = void 0;
var a = cc._decorator, s = a.ccclass, l = a.property, c = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.moveScale = 1;
e.scrollWidth = 0;
e.scrollable = !1;
e.nodeArr = [];
e.p = cc.v3();
return e;
}
e.prototype.onLoad = function() {
if (this.scrollable) {
var t = this.node.children.concat([]);
this.node.removeAllChildren(!1);
var e = new cc.Node();
this.node.addChild(e);
for (var o = 0; o < t.length; ++o) e.addChild(t[o]);
this.nodeArr.push(e);
for (o = 0; o < 2; ++o) {
var i = cc.instantiate(e);
this.node.addChild(i);
this.nodeArr.push(i);
}
this.arrangeLayers(0);
}
};
e.prototype.updatePosX = function(t) {
var e = this.node.getScale(this.p).x;
this.node.getPosition(this.p);
var o = Math.floor(t * this.moveScale * e);
if (this.p.x !== -o) {
this.p.x = -o;
this.node.setPosition(this.p);
this.scrollable && this.scrollWidth && this.arrangeLayers(o);
}
};
e.prototype.updatePosY = function(t) {
var e = this.node.getScale(this.p).x;
this.node.getPosition(this.p);
var o = Math.floor(t * this.moveScale * e);
if (this.p.y !== -o) {
this.p.y = -o;
this.node.setPosition(this.p);
}
};
e.prototype.arrangeLayers = function(t) {
var e, o = Math.floor(t / (.5 * this.scrollWidth));
e = o % 2 == 0 ? o * this.scrollWidth * .5 : (o + (t > 0 ? 1 : -1)) * this.scrollWidth * .5;
e = Math.floor(e);
this.nodeArr[0].getPosition(this.p);
this.p.x = e;
this.nodeArr[0].setPosition(this.p);
this.nodeArr[1].getPosition(this.p);
this.p.x = e + this.scrollWidth;
this.nodeArr[1].setPosition(this.p);
this.nodeArr[2].getPosition(this.p);
this.p.x = e - this.scrollWidth;
this.nodeArr[2].setPosition(this.p);
};
e.prototype.setScale = function(t) {
t = 1 - (1 - t) * this.moveScale;
var e = this.node.getScale(this.p).x;
this.node.setScale(t, t);
this.node.getPosition(this.p);
var o = t / e;
this.p.x *= o;
this.p.y *= o;
this.node.setPosition(this.p);
};
r([ l({
type: cc.Float,
tooltip: "相对与前景层的移动速度，1则跟前景层速度一样"
}) ], e.prototype, "moveScale", void 0);
r([ l({
type: cc.Integer,
tooltip: "循环的宽度"
}) ], e.prototype, "scrollWidth", void 0);
r([ l({
tooltip: "是否循环"
}) ], e.prototype, "scrollable", void 0);
return r([ s ], e);
}(cc.Component);
o.ScrollingBg = c;
cc._RF.pop();
}, {} ],