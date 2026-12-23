InnGuestNPC: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9c8d70a4GdPsq2+ZjB6xTPS", "InnGuestNPC");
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
o.InnGuestNpc = void 0;
var a = t("../../utils/MadConst"), s = t("./TouchableObj"), l = t("../../gameconfigs/CFMgr"), c = t("../../models/ColorVerModel"), p = t("../../models/InnManageModel"), h = cc._decorator, u = h.ccclass, f = (h.property, 
function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.orderId = 0;
e.npcScale = a.madConst.NPC_SCALE;
e.spriteFrame = null;
e.spriteNode = null;
e.modelID = 0;
e._npcID = 0;
return e;
}
e.prototype.testMethod = function(t) {
var e = this.spriteNode.parent.convertToNodeSpaceAR(t, this.out), o = this.spriteNode.getBoundingBox();
this.outV2.x = e.x;
this.outV2.y = e.y;
if (this.spriteFrame && this.spriteFrame.getRect().width > 10 && this.spriteFrame.getRect().height > 10) {
var i = this.spriteFrame.getOffset(), n = this.spriteFrame.getRect(), r = this.spriteFrame.getOriginalSize(), a = .5 * (r.width - n.width) + i.x, s = .5 * (r.height - n.height) + i.y;
o.x += a * this.npcScale;
o.y += s * this.npcScale;
o.width = n.width * this.npcScale;
o.height = n.height * this.npcScale;
}
o.contains(this.outV2) && p.InnManageModel.showOrderUI(this.orderId);
return !1;
};
e.prototype.setOrderID = function(t) {
this.orderId = t;
var e = l.getItem(t, "orderconfig");
this._npcID = e.npcid;
};
e.prototype.onLoad = function() {
var t = this;
this.spriteNode = new cc.Node();
this.spriteNode.groupIndex = this.node.groupIndex;
var e = this.spriteNode.getScale(this.out);
e.x = e.y = this.npcScale;
this.spriteNode.setScale(e);
this.spriteNode.setAnchorPoint(.5, 0);
this.node.addChild(this.spriteNode);
this.spriteNode.setSiblingIndex(0);
this.spriteNode.addComponent(cc.Sprite);
l.getItem(this._npcID, "npc");
var o = this.getImagePng(this._npcID);
o && o.length && c.ColorVerModel.getCurrentRes().load(o, cc.SpriteFrame, function(e, o) {
e ? cc.log(e) : t.setImg(o);
});
};
e.prototype.setImg = function(t) {
t.addRef();
if (cc.isValid(this.spriteNode, !0)) {
var e = this.spriteNode.getComponent(cc.Sprite);
e.trim = !1;
e.type = cc.Sprite.Type.SIMPLE;
e.sizeMode = cc.Sprite.SizeMode.RAW;
e.spriteFrame = t;
this.spriteFrame && this.spriteFrame.decRef();
this.spriteFrame = t;
this.node.width = this.spriteNode.width;
this.node.height = this.spriteNode.height;
} else t.decRef();
};
e.prototype.getImagePng = function(t) {
void 0 === t && (t = 0);
return t ? "npcs/" + t : "npcs/" + l.getItem(this._npcID, "npc").ModelID;
};
return r([ u ], e);
}(s.TouchableObj));
o.InnGuestNpc = f;
cc._RF.pop();
}, {
"../../gameconfigs/CFMgr": "CFMgr",
"../../models/ColorVerModel": "ColorVerModel",
"../../models/InnManageModel": "InnManageModel",
"../../utils/MadConst": "MadConst",
"./TouchableObj": "TouchableObj"
} ],