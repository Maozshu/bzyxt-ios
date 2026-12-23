TreasureTipNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b512c2T3R5CNagqleSQvMpG", "TreasureTipNpc");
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
o.TreasureTipNpc = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/utils/MadConst"), p = t("../../../scripts/gamescenes/objects/TouchableObj"), l = t("../../../scripts/models/HalloweenModel"), h = t("../../../scripts/gui/uicomponents/Alert"), u = t("../../../scripts/models/ColorVerModel"), d = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.spriteNode = null;
return e;
}
e.prototype.onLoad = function() {
var t = this;
this.spriteNode = new cc.Node();
this.spriteNode.groupIndex = this.node.groupIndex;
var e = this.spriteNode.getScale(this.out);
e.x = e.y = c.madConst.NPC_SCALE;
this.spriteNode.setScale(e);
this.spriteNode.setAnchorPoint(.5, 0);
this.node.addChild(this.spriteNode);
this.spriteNode.setSiblingIndex(0);
this.spriteNode.addComponent(cc.Sprite);
var o = 0 == u.ColorVerModel.colorState ? "active" : "active_black";
cc.assetManager.getBundle(o).load("treasurybox/showreward", cc.SpriteFrame, function(e, o) {
if (e) cc.log(e); else {
var i = t.spriteNode.getComponent(cc.Sprite);
i.trim = !1;
i.type = cc.Sprite.Type.SIMPLE;
i.sizeMode = cc.Sprite.SizeMode.RAW;
i.spriteFrame = o;
t.node.width = t.spriteNode.width;
t.node.height = t.spriteNode.height;
}
});
};
e.prototype.testMethod = function(t) {
var e = this.spriteNode.convertToNodeSpaceAR(t, this.out), o = this.spriteNode.getBoundingBox();
this.outV2.x = e.x;
this.outV2.y = e.y;
return o.contains(this.outV2);
};
e.prototype.reaction = function() {
var t = l.HalloweenModel.curFloorNum, e = r.getCfItem(1, "treasury_show").layer;
t > e && (t = e);
for (var o = r.getCfItem(t, "treasury_show").award_rare.split("|"), i = a.getText(3828), s = 0; s < o.length; s++) {
var n = o[s].split(","), c = r.getItem(n[0], "item");
i = i + "\n" + a.getText(c.Name) + " x" + n[1];
}
h.default.show(i);
};
return n([ d ], e);
}(p.TouchableObj);
o.TreasureTipNpc = g;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gamescenes/objects/TouchableObj": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/models/ColorVerModel": void 0,
"../../../scripts/models/HalloweenModel": void 0,
"../../../scripts/utils/MadConst": void 0
} ],