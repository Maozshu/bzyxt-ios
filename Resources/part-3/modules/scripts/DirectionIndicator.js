DirectionIndicator: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "948e0wO6ZJLSKDlUlIxo0cD", "DirectionIndicator");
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
o.DirectionIndicator = void 0;
var a = t("../../../core/events/MessageCenter"), s = t("../../../core/resmgr/ResMgr"), l = t("../../../utils/EvName"), c = cc._decorator.ccclass, p = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.icon = null;
e.container = null;
e.dstX = 0;
e.dstY = 0;
return e;
}
e.prototype.onLoad = function() {
var t = this;
this.container = new cc.Node();
this.node.addChild(this.container);
this.icon = new cc.Node();
this.icon.addComponent(cc.Sprite).spriteFrame = s.ResMgr.commonAtlas.getSpriteFrame("arrow1");
this.container.addChild(this.icon);
this.icon.setPosition(100, 0);
this.container.setPosition(0, 80);
this.container.active = !1;
var e = cc.tween;
e(this.icon).repeatForever(e().to(.5, {
scaleX: 1.5,
scaleY: 1.5
}).to(.5, {
scaleX: 1,
scaleY: 1
})).start();
a.MessageCenter.on(l.EvName.STOP_PLAYER, function() {
t.stopDirecting();
}, this);
};
e.prototype.onDestroy = function() {
a.MessageCenter.removeAll(this);
};
e.prototype.update = function() {
if (this.container && this.container.active && (this.dstX !== this.node.position.x || this.dstY != this.node.position.y)) {
var t = Math.atan2(this.dstY - this.node.position.y, this.dstX - this.node.position.x);
this.container.angle = 180 * t / Math.PI;
}
};
e.prototype.direct = function(t, e) {
this.dstX = t;
this.dstY = e;
this.container && (this.container.active = !0);
};
e.prototype.stopDirecting = function() {
this.container && (this.container.active = !1);
};
return r([ c ], e);
}(cc.Component);
o.DirectionIndicator = p;
cc._RF.pop();
}, {
"../../../core/events/MessageCenter": "MessageCenter",
"../../../core/resmgr/ResMgr": "ResMgr",
"../../../utils/EvName": "EvName"
} ],