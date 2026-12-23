MapTile: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e1197uMPrZEpoN3NwtE6RRP", "MapTile");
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
o.MapTile = void 0;
var a = cc._decorator.ccclass, s = function(t) {
n(e, t);
function e() {
var e = t.call(this) || this;
e.spriteNode = new cc.Node();
e.sprite = null;
e.sprite = e.spriteNode.addComponent(cc.Sprite);
e.addChild(e.spriteNode);
return e;
}
e.prototype.setGroupIndex = function(t) {
this.spriteNode.groupIndex = this.groupIndex = t;
};
e.prototype.set = function(t, e, o) {
void 0 === o && (o = 0);
var i = cc.TiledMap.TileFlag, n = e;
if (!n) return null;
n !== this.sprite.spriteFrame && (this.sprite.spriteFrame = n);
this.spriteNode.setScale(1, 1);
if ((t & i.DIAGONAL) >>> 0) {
var r = (t & (i.HORIZONTAL | i.VERTICAL) >>> 0) >>> 0;
if (r === i.HORIZONTAL) this.spriteNode.angle = -90; else if (r === i.VERTICAL) this.spriteNode.angle = -270; else if (r === (i.VERTICAL | i.HORIZONTAL) >>> 0) {
this.spriteNode.angle = -90;
this.spriteNode.setScale(-1, 1);
} else {
this.spriteNode.angle = -270;
this.spriteNode.setScale(-1, 1);
}
} else {
this.spriteNode.angle = 0;
(t & i.HORIZONTAL) >>> 0 && this.spriteNode.setScale(-1, 1);
(t & i.VERTICAL) >>> 0 && this.spriteNode.setScale(this.spriteNode.scaleX, -1);
}
var a = n.getRect();
this.spriteNode.setPosition(.5 * a.width, (1 == o ? 1 : -1) * a.height * .5);
};
e.prototype.getSpriteFrame = function() {
return this.sprite.spriteFrame;
};
e.prototype.reset = function() {
this.spriteNode.angle = 0;
this.spriteNode.setScale(1, 1);
this.setPosition(0, 0);
this.sprite.spriteFrame = null;
};
return r([ a ], e);
}(cc.Node);
o.MapTile = s;
cc._RF.pop();
}, {} ],