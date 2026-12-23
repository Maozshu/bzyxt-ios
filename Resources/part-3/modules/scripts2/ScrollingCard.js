ScrollingCard: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4b3d7EzqeJDVLVbbK/dH5rG", "ScrollingCard");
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
o.ScrollingCard = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/mgrs/BundleMgr"), c = t("../../../scripts/models/SlotMachModel"), l = cc._decorator.ccclass, p = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.sprite = null;
e.cardNames = [];
return e;
}
e.prototype.onLoad = function() {
this.sprite = new cc.Node();
this.sprite.setAnchorPoint(cc.v2(.5, .5));
this.sprite.addComponent(cc.Sprite);
this.node.addChild(this.sprite);
var t = r.getTable("tiger");
this.cardNames = [];
for (var e in t) t[e].npc == c.SlotMachModel.currentNPC && this.cardNames.push(t[e].model);
};
e.prototype.setCardID = function(t) {
var e = r.getTable("tiger");
this.setSpriteFrame(this.sprite, "ui/tiger_mach/" + e[t].model);
};
e.prototype.setRandomCardID = function(t) {
this.setSpriteFrame(this.sprite, "ui/tiger_mach/" + this.cardNames[t]);
};
e.prototype.setSpriteFrame = function(t, e) {
t && a.default.common.load(e + "", cc.SpriteFrame, function(e, o) {
if (e) cc.log(e); else {
o.addRef();
if (cc.isValid(t, !0)) {
var i = t.getComponent(cc.Sprite);
i && (i.spriteFrame = o);
} else o.decRef();
}
});
};
return n([ l ], e);
}(cc.Component);
o.ScrollingCard = p;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/SlotMachModel": void 0
} ],