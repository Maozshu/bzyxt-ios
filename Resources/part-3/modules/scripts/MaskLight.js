MaskLight: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b847dqhzh1D4ZOZ3mGVk/Jx", "MaskLight");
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
var a = cc._decorator, s = a.ccclass, l = a.property, c = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.maskSprite = null;
e.radius = 0;
e.pointLightMap = {};
e.mat = null;
e.widthHalf = cc.winSize.width / 2;
e.heightHalf = cc.winSize.height / 2;
return e;
}
e.prototype.onLoad = function() {
this.mat = this.maskSprite.getMaterial(0);
this.mat.setProperty("wh_ratio", this.widthHalf / this.heightHalf);
};
e.prototype.setPointLight = function(t) {
this.node.active && this.imAddPointLight(t.x, t.y, this.radius);
};
e.prototype.imAddPointLight = function(t, e, o, i) {
void 0 === o && (o = 375);
void 0 === i && (i = 1);
this.pointLightMap = new cc.Vec4(t, e, 0, i);
this.pointLightMap.x = t / this.widthHalf;
this.pointLightMap.y = e / this.heightHalf;
this.pointLightMap.z = o / cc.winSize.height;
this.pointLightMap.w = i;
this.mat.setProperty("center", this.pointLightMap);
};
e.prototype.imClosePointLight = function() {
if (this.pointLightMap && this.pointLightMap.w > 0) {
this.pointLightMap.w = -.1;
this.mat.setProperty("center", this.pointLightMap);
}
};
r([ l(cc.Sprite) ], e.prototype, "maskSprite", void 0);
r([ l({
type: cc.Integer,
tooltip: "视野范围"
}) ], e.prototype, "radius", void 0);
return r([ s ], e);
}(cc.Component);
o.default = c;
cc._RF.pop();
}, {} ],