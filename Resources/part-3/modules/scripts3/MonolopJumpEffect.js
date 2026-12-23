MonolopJumpEffect: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f445cjZR4RHDpxOEzDIzAgy", "MonolopJumpEffect");
var i, s = this && this.__extends || (i = function(t, e) {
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
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MonololopJumpEffect = void 0;
var r = t("../../../../scripts/mgrs/BundleMgr"), a = cc._decorator.ccclass, c = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.picSpr = null;
e.paths = [];
return e;
}
e.prototype.setData = function(t, e) {
void 0 === e && (e = null);
this.picSpr = new cc.Node();
this.picSpr.addComponent(cc.Sprite);
this.picSpr.addComponent(cc.Button);
this.picSpr.on("click", function() {
e && e();
cc.log("点击效果");
});
this.addChild(this.picSpr);
var o = cc.tween().by(.5, {
position: cc.v3(0, 10, 0)
}), i = cc.tween().by(.5, {
position: cc.v3(0, -10, 0)
});
cc.tween(this.picSpr).sequence(o, i).repeatForever().start();
this.setSpriteFrameName(this.picSpr, "dafuweng/dice_ui", t);
};
e.prototype.setSpriteFrameName = function(t, e, o, i) {
var s = this;
void 0 === i && (i = null);
t && r.default.monolopBundle.load(e, cc.SpriteAtlas, function(e, n) {
if (e) cc.log(e); else {
n.addRef();
if (cc.isValid(t, !0)) {
var r = t.getComponent(cc.Sprite);
if (r) {
s.paths[t.uuid] && s.paths[t.uuid].decRef();
s.paths[t.uuid] = n;
r.spriteFrame = n.getSpriteFrame(o);
i && i();
}
} else n.decRef();
}
});
};
return n([ a ], e);
}(cc.Node);
o.MonololopJumpEffect = c;
cc._RF.pop();
}, {
"../../../../scripts/mgrs/BundleMgr": void 0
} ],