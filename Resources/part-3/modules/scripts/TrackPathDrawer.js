TrackPathDrawer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4d200dvhXVHuoW8OE5J7aU5", "TrackPathDrawer");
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
o.TrackPathDrawer = void 0;
var a = t("../../../utils/LayerMask"), s = cc._decorator, l = s.ccclass, c = s.property, p = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.pathLayer = null;
e.pointSpriteFrame = null;
e.spotSkeletonData = null;
e.runnerNode = null;
e._path = null;
e._markerArr = [];
e._markPool = [];
e._destImg = new cc.Node();
e._lastRunnerX = 0;
e._lastRunnerY = 0;
e.pointOpacity = 255;
e.addop = 125;
return e;
}
e.prototype.drawPath = function(t, e, o) {
void 0 === o && (o = a.LayerMask.map);
this.stop(!1);
this._path = t;
this.runnerNode = e;
for (var i = this._lastRunnerX = e.position.x, n = this._lastRunnerY = e.position.y, r = 0; r < t.length; ++r) {
var s = t[r], l = Math.sqrt(Math.pow(s.x - i, 2) + Math.pow(s.y - n, 2));
if (!(l <= 30)) {
for (var c = Math.floor(l / 40), p = Math.atan2(s.y - n, s.x - i), h = p / Math.PI * 180, u = 40 * Math.sin(p), f = 40 * Math.cos(p), d = 0 == r ? 1 : 0; d < c; ++d) {
var g = this.getMark();
g.groupIndex = o;
g.angle = h;
g.opacity = this.pointOpacity;
g.setPosition(i + f * d, n + u * d);
g.active = !0;
this._markerArr.push(g);
}
i = s.x;
n = s.y;
}
}
var m = this._path[this._path.length - 1];
this._destImg.groupIndex = o;
this._destImg.setPosition(m.x, m.y);
var y = this._destImg.getComponent(sp.Skeleton);
"tusk_track" != y.animation && y.setAnimation(0, "tusk_track", !0);
this._markerArr.push(this._destImg);
};
e.prototype.getMark = function() {
if (this._markPool.length > 0) return this._markPool.pop();
var t = new cc.Node();
t.addComponent(cc.Sprite).spriteFrame = this.pointSpriteFrame;
this.pathLayer.addChild(t);
return t;
};
e.prototype.recycleNode = function(t) {
t.active = !1;
this._markPool.push(t);
};
e.prototype.stop = function(t) {
void 0 === t && (t = !0);
for (var e = 0; e < this._markerArr.length - 1; ++e) this.recycleNode(this._markerArr[e]);
this._destImg.active = !t;
this._markerArr.length = 0;
this._path = null;
};
e.prototype.update = function(t) {
if (this._markerArr.length > 0) {
this.pointOpacity += t * this.addop;
if (this.pointOpacity < 125 || this.pointOpacity > 255) {
this.pointOpacity -= t * this.addop;
this.addop = -this.addop;
}
for (var e = 0; e < this._markerArr.length - 1; e++) this._markerArr[e].opacity = this.pointOpacity;
for (;this._markerArr.length > 0 && this.runnerNode && cc.isValid(this.runnerNode, !0) && (this._lastRunnerX - this._markerArr[0].position.x) * (this.runnerNode.position.x - this._markerArr[0].position.x) + (this._lastRunnerY - this._markerArr[0].position.y) * (this.runnerNode.position.y - this._markerArr[0].position.y) <= 0 && (this._destImg && cc.isValid(this._destImg, !0)); ) {
this._markerArr[0] !== this._destImg ? this.recycleNode(this._markerArr[0]) : this._destImg.active = !1;
this._markerArr.shift();
}
if (this.runnerNode && cc.isValid(this.runnerNode, !0)) {
this._lastRunnerX = this.runnerNode.position.x;
this._lastRunnerY = this.runnerNode.position.y;
}
}
};
e.prototype.onLoad = function() {
var t = this._destImg.addComponent(sp.Skeleton);
t.skeletonData = this.spotSkeletonData;
t.premultipliedAlpha = !1;
this._destImg.active = !1;
this.pathLayer.addChild(this._destImg);
for (var e = 0; e < 10; ++e) {
var o = new cc.Node();
o.addComponent(cc.Sprite).spriteFrame = this.pointSpriteFrame;
this.pathLayer.addChild(o);
o.active = !1;
this._markPool.push(o);
}
};
e.prototype.onDestroy = function() {
this._markerArr = [];
this._path = [];
};
r([ c(cc.Node) ], e.prototype, "pathLayer", void 0);
r([ c(cc.SpriteFrame) ], e.prototype, "pointSpriteFrame", void 0);
r([ c(sp.SkeletonData) ], e.prototype, "spotSkeletonData", void 0);
return r([ l ], e);
}(cc.Component);
o.TrackPathDrawer = p;
cc._RF.pop();
}, {
"../../../utils/LayerMask": "LayerMask"
} ],