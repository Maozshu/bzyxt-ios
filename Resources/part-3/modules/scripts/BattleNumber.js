BattleNumber: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "912e1uRKLRHLpzOMpkmWAqt", "BattleNumber");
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
o.BattleNumber = void 0;
var a = cc._decorator, s = a.ccclass, l = a.property, c = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.digitFrames = [];
e.container = null;
e.nodePool = [];
e.digits = [];
return e;
}
e.prototype.setNumber = function(t) {
for (;this.digits.length > 0; ) {
var e = this.digits.pop();
this.add2Pool(e);
e.removeFromParent(!1);
}
for (var o = t.toString(), i = o.length, n = 0, r = cc.v3(), a = 0; a < i; ++a) {
var s = o.charAt(a);
(e = this.getNode()).getComponent(cc.Sprite).spriteFrame = this.digitFrames[parseInt(s)];
var l = e.getPosition(r);
l.x = n;
e.setPosition(l);
n += e.width;
this.container.addChild(e);
this.digits.push(e);
}
this.container.getPosition(r);
r.x = .5 * -n;
this.container.setPosition(r);
};
e.prototype.getNode = function() {
if (this.nodePool.length <= 0) {
var t = new cc.Node();
t.anchorX = 0;
t.addComponent(cc.Sprite);
return t;
}
return this.nodePool.pop();
};
e.prototype.add2Pool = function(t) {
this.nodePool.push(t);
};
r([ l(cc.SpriteFrame) ], e.prototype, "digitFrames", void 0);
r([ l(cc.Node) ], e.prototype, "container", void 0);
return r([ s ], e);
}(cc.Component);
o.BattleNumber = c;
cc._RF.pop();
}, {} ],