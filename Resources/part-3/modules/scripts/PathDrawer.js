PathDrawer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c578feh2zxFO5TjidlTmrBF", "PathDrawer");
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
o.PathDrawer = void 0;
var a = t("../../../core/resmgr/ResMgr"), s = t("../../../utils/LayerMask"), l = cc._decorator, c = l.ccclass, p = l.property, h = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.pathLayer = null;
e.runnerNode = null;
e._path = null;
e._markerArr = [];
e._markPool = [];
e._destImg = new cc.Node();
e._lastRunnerX = 0;
e._lastRunnerY = 0;
return e;
}
e.prototype.drawPath = function(t, e, o) {
void 0 === o && (o = s.LayerMask.map);
this.stop();
this._path = t;
this.runnerNode = e;
for (var i = this._lastRunnerX = e.position.x, n = this._lastRunnerY = e.position.y, r = 0; r < t.length; ++r) {
var a = t[r], l = Math.sqrt(Math.pow(a.x - i, 2) + Math.pow(a.y - n, 2));
if (!(l <= 30)) {
for (var c = Math.floor(l / 40), p = Math.atan2(a.y - n, a.x - i), h = p / Math.PI * 180, u = 40 * Math.sin(p), f = 40 * Math.cos(p), d = 0 == r ? 1 : 0; d < c; ++d) {
var g = this.getMark();
g.groupIndex = o;
g.angle = h;
g.setPosition(i + f * d, n + u * d);
g.active = !0;
this._markerArr.push(g);
}
i = a.x;
n = a.y;
}
}
var m = this._path[this._path.length - 1];
this._destImg.groupIndex = o;
this._destImg.setPosition(m.x, m.y);
this._destImg.active = !0;
this._markerArr.push(this._destImg);
};
e.prototype.getMark = function() {
if (this._markPool.length > 0) return this._markPool.pop();
var t = new cc.Node();
t.addComponent(cc.Sprite).spriteFrame = a.ResMgr.commonAtlas.getSpriteFrame("point");
this.pathLayer.addChild(t);
return t;
};
e.prototype.recycleNode = function(t) {
t.active = !1;
this._markPool.push(t);
};
e.prototype.stop = function() {
for (var t = 0; t < this._markerArr.length - 1; ++t) this.recycleNode(this._markerArr[t]);
this._destImg.active = !1;
this._markerArr.length = 0;
this._path = null;
};
e.prototype.update = function() {
if (this._markerArr.length > 0) {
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
this._destImg.addComponent(cc.Sprite).spriteFrame = a.ResMgr.commonAtlas.getSpriteFrame("spot");
this._destImg.active = !1;
this.pathLayer.addChild(this._destImg);
for (var t = 0; t < 10; ++t) {
var e = new cc.Node();
e.addComponent(cc.Sprite).spriteFrame = a.ResMgr.commonAtlas.getSpriteFrame("point");
this.pathLayer.addChild(e);
e.active = !1;
this._markPool.push(e);
}
};
e.prototype.onDestroy = function() {
this._markerArr = [];
this._path = [];
};
r([ p(cc.Node) ], e.prototype, "pathLayer", void 0);
return r([ c ], e);
}(cc.Component);
o.PathDrawer = h;
cc._RF.pop();
}, {
"../../../core/resmgr/ResMgr": "ResMgr",
"../../../utils/LayerMask": "LayerMask"
} ],