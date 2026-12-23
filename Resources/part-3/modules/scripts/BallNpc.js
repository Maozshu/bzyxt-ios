BallNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6bcdbtTY+ZK2JXrOlRjAj64", "BallNpc");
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
o.BallNpc = void 0;
var a = t("../../../gameconfigs/LangMgr"), s = t("../TouchableObj"), l = t("../../../core/events/MessageCenter"), c = t("../../../utils/EvName"), p = cc._decorator.ccclass, h = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.npcScale = 1;
e.spriteNode = null;
e._lock = !1;
e.nodeLine = null;
e.nodeShadow = null;
e.nodeLabel = null;
e.isShowLine = !1;
e.animation = "liqiu2";
return e;
}
e.prototype.onLoad = function() {
this.spriteNode = this.node.getChildByName("spine");
this.nodeLine = this.spriteNode.getChildByName("arrow");
this.nodeLine.active = this.isShowLine;
this.nodeShadow = this.node.getChildByName("shadow");
this.nodeLabel = this.node.getChildByName("Label");
this.nodeLabel.getComponent(cc.Label).string = a.getText(7878);
this.addEventListeners();
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(c.EvName.BALL_START, this.onBallStart, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(c.EvName.BALL_START, this.onBallStart, this);
};
e.prototype.setData = function(t) {
this.isShowLine = t;
if (this.nodeLine) {
this.nodeLine.active = t;
this.nodeLabel.active = t;
}
};
e.prototype.hideLabel = function() {
this.nodeLabel.active = !1;
};
e.prototype.start = function() {
var t = cc.tween().to(.8, {
scale: .6 * this.npcScale
}), e = cc.tween().to(.8, {
scale: this.npcScale
});
cc.tween(this.nodeShadow).sequence(t, e).repeatForever().start();
};
e.prototype.testMethod = function(t) {
var e = this.node.convertToNodeSpaceAR(t, this.out), o = this.node.getBoundingBox();
o.x = -20;
o.y = -20;
this.outV2.x = e.x;
this.outV2.y = e.y;
return !this.isLock && o.contains(this.outV2);
};
e.prototype.touchStart = function() {
return !0;
};
e.prototype.touchEnd = function() {
this.isLock = !0;
this.setData(!1);
var t = Math.abs(this.nodeLine.angle);
l.MessageCenter.dispatch(c.EvName.BALL_START_MOVE, this.getAngleByDir(t));
return !0;
};
Object.defineProperty(e.prototype, "isFloating", {
get: function() {
return !0;
},
set: function(t) {
this._isFloating = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "isLock", {
get: function() {
return this._lock;
},
set: function(t) {
this._lock = t;
},
enumerable: !1,
configurable: !0
});
e.prototype.setScale = function(t) {
this.npcScale = t;
if (this.spriteNode) {
var e = this.spriteNode.getScale(this.out);
e.x = e.y = this.npcScale;
this.spriteNode.setScale(e);
}
};
e.prototype.getAngleByDir = function(t) {
var e = 1;
t <= 22.5 && t >= 0 || t > 337.5 && t <= 360 ? e = 5 : t <= 67.5 && t > 22.5 ? e = 6 : t <= 112.5 && t > 67.5 ? e = 7 : t <= 157.5 && t > 112.5 ? e = 8 : t <= 202.5 && t > 157.5 ? e = 1 : t <= 247.5 && t > 202.5 ? e = 2 : t <= 292.5 && t > 247.5 ? e = 3 : t <= 337.5 && t > 292.5 && (e = 4);
return e;
};
e.prototype.setSpineAction = function(t) {
this.animation = t;
this.spriteNode && this.spriteNode.getComponent(sp.Skeleton).setAnimation(0, this.animation, !0);
};
e.prototype.onBallStart = function() {
this.isLock = !0;
this.setData(!1);
var t = Math.abs(this.nodeLine.angle);
l.MessageCenter.dispatch(c.EvName.BALL_START_MOVE, this.getAngleByDir(t));
};
e.prototype.update = function() {
if (!this.isLock) {
-360 == this.nodeLine.angle && (this.nodeLine.angle = 0);
this.nodeLine.angle = this.nodeLine.angle - 1;
}
};
return r([ p ], e);
}(s.TouchableObj);
o.BallNpc = h;
cc._RF.pop();
}, {
"../../../core/events/MessageCenter": "MessageCenter",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../utils/EvName": "EvName",
"../TouchableObj": "TouchableObj"
} ],