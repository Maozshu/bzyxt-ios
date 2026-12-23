BoxNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2ec15nh7ktDobMOEyd/Qws7", "BoxNpc");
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
o.BoxNpc = void 0;
var r = t("../../../scripts/utils/MadConst"), a = t("../../../scripts/gamescenes/objects/TouchableObj"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/models/HalloweenModel"), h = t("../../../scripts/mgrs/LayerMgr"), u = t("../../../scripts/models/ColorVerModel"), d = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bm = null;
e.npcObj = {};
e.keyStr = "";
e.cdState = !0;
e._npcData = {};
e.spriteNode = null;
e.spriteFrame = null;
return e;
}
e.prototype.setNpcData = function(t) {
for (var e in t) this._npcData[e] = t[e];
};
e.prototype.onLoad = function() {
var t = this;
this.npcObj = l.HalloweenModel.boxMap[this._npcData.name];
var e = Math.floor(6 * Math.random() + 1), o = "treasurybox/treasury" + e;
this.keyStr = "treasury" + e;
this.spriteNode = new cc.Node();
this.spriteNode.groupIndex = this.node.groupIndex;
var i = this.spriteNode.getScale(this.out);
i.x = i.y = r.madConst.NPC_SCALE;
this.spriteNode.setScale(i);
this.spriteNode.setAnchorPoint(.5, 0);
this.node.addChild(this.spriteNode);
this.spriteNode.setSiblingIndex(0);
this.spriteNode.addComponent(cc.Sprite);
var s = 0 == u.ColorVerModel.colorState ? "active" : "active_black";
cc.assetManager.getBundle(s).load(o, cc.SpriteFrame, function(e, o) {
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
e.prototype.testMethod = function(t) {
var e = this.spriteNode.convertToNodeSpaceAR(t, this.out), o = this.spriteNode.getBoundingBox();
this.outV2.x = e.x;
this.outV2.y = e.y;
return o.contains(this.outV2);
};
e.prototype.setNpcScale = function(t) {
this.node.setScale(t);
};
e.prototype.reaction = function() {
var t = this;
if (this.cdState) {
this.cdState = !1;
var e = this, o = setTimeout(function() {
e.cdState = !0;
clearTimeout(o);
}, 1e3);
p.default.prefabs.load("activeUI/transferAction/TreasureInfoShowUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.getComponent("TreasureInfoShowUI").setData({
strKey: t.keyStr,
index: t.npcObj.idx
});
c.PopUpMgr.addPopUp(i, h.LayerMgr.popUpLayer, c.Modal.Transparent, !0, !0);
});
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this._npcData = null;
};
return n([ d ], e);
}(a.TouchableObj);
o.BoxNpc = g;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gamescenes/objects/TouchableObj": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/ColorVerModel": void 0,
"../../../scripts/models/HalloweenModel": void 0,
"../../../scripts/utils/MadConst": void 0
} ],