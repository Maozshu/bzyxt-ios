NewYearTreasure: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6cd51J/r75LJaBjYyeaSOUa", "NewYearTreasure");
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
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gamescenes/objects/TouchableObj"), c = t("../../../scripts/mgrs/BundleMgr"), p = t("../../../scripts/utils/MadConst"), l = t("../../../scripts/gameconfigs/LangMgr"), h = t("../../model3/NewYearBombModel"), u = t("../../../scripts/utils/MadUtilsTS"), d = t("../../../scripts/utils/LayerMask"), g = t("../../../scripts/gameconfigs/CFMgr"), m = t("../../../scripts/mgrs/LayerMgr"), f = t("../../../scripts/gui/uicomponents/Alert"), y = cc._decorator.ccclass, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.npcScale = p.madConst.NPC_SCALE;
e.spriteNode = null;
e.indexId = 0;
e.sf = null;
return e;
}
e.prototype.onLoad = function() {
var t = this;
this.spriteNode = new cc.Node();
this.spriteNode.groupIndex = this.node.groupIndex;
var e = this.spriteNode.getScale(this.out);
e.x = e.y = this.npcScale;
this.spriteNode.setScale(e);
this.spriteNode.setAnchorPoint(.5, 0);
this.node.addChild(this.spriteNode);
u.MadUtilsTS.changeLayerFor(this.spriteNode, d.LayerMask.map);
this.spriteNode.setSiblingIndex(0);
this.spriteNode.addComponent(cc.Sprite);
this.setSpriteFrame(this.spriteNode, "npcs/1000", function() {}, c.default.colorBd);
c.default.colorBd.load("npcs/1000", cc.SpriteFrame, function(e, o) {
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
this.sf && this.sf.decRef();
this.sf = t;
this.node.width = this.spriteNode.width;
this.node.height = this.spriteNode.height;
} else t.decRef();
};
e.prototype.testMethod = function(t) {
var e = this.spriteNode.parent.convertToNodeSpaceAR(t, this.out), o = this.spriteNode.getBoundingBox();
this.outV2.x = e.x;
this.outV2.y = e.y;
var i = this.spriteNode.getComponent(cc.Sprite).spriteFrame;
if (i && i.getRect().width > 10 && i.getRect().height > 10) {
var s = i.getOffset(), n = i.getRect(), r = i.getOriginalSize(), a = .5 * (r.width - n.width) + s.x, c = .5 * (r.height - n.height) + s.y;
o.x += a * this.npcScale;
o.y += c * this.npcScale;
o.width = n.width * this.npcScale;
o.height = n.height * this.npcScale;
}
return o.contains(this.outV2);
};
e.prototype.reaction = function() {
var t = g.getItem(h.NewYearBombModel.beastId, "springfestival");
t.consolationprize && "0" != t.consolationprize ? c.default.prefabs.load("activeUI/yearBeastUI/NewYearBoxAlert", cc.Prefab, function(e, o) {
var i = cc.instantiate(o), s = i.addComponent("NewYearBoxAlert");
r.PopUpMgr.addPopUp(i, m.LayerMgr.topLayer, void 0, !0);
for (var n = t.consolationprize.split("|"), a = {}, c = 0; c < n.length; c++) {
var p = n[c].split(",");
a[p[0]] = p[1];
}
s.setTexts(l.getText(6013591), "", a);
}) : f.default.show(l.getText(6015047));
};
e.prototype.setIndexId = function(t) {
this.indexId = t;
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
if (this.sf) {
this.sf.decRef();
this.sf = null;
}
};
return n([ y ], e);
}(a.TouchableObj);
o.default = v;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gamescenes/objects/TouchableObj": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/utils/LayerMask": void 0,
"../../../scripts/utils/MadConst": void 0,
"../../../scripts/utils/MadUtilsTS": void 0,
"../../model3/NewYearBombModel": "NewYearBombModel"
} ],