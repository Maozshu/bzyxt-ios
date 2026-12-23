DeadNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3687f4UB2hNspB646veRUwT", "DeadNpc");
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
o.DeadNpc = void 0;
var a = t("./TouchableObj"), s = t("../../models/ChiefDiscipleModel"), l = t("../../models/ColorVerModel"), c = t("../../mgrs/BundleMgr"), p = t("../../core/ui/mgrs/PopUpMgr"), h = t("../../mgrs/LayerMgr"), u = t("../../utils/LayerMask"), f = t("../../utils/MadConst"), d = cc._decorator.ccclass, g = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.dead = !1;
e.npcScale = f.madConst.NPC_SCALE;
e.spriteNode = null;
e.spriteFrame = null;
e.sex = 0;
e.npcName = "";
return e;
}
e.prototype.setSex = function(t, e) {
this.sex = t;
this.npcName = e;
this.changeRprsntn(this.sex);
};
e.prototype.getImagePng = function(t) {
return "npcs/" + (t > 0 ? "2015_1" : "2015");
};
e.prototype.onLoad = function() {
var t = this;
this.spriteNode = new cc.Node();
this.spriteNode.groupIndex = u.LayerMask.map;
var e, o = this.spriteNode.getScale(this.out);
o.x = o.y = this.npcScale;
this.spriteNode.setScale(o);
this.spriteNode.setAnchorPoint(.5, 0);
this.node.addChild(this.spriteNode);
this.spriteNode.addComponent(cc.Sprite);
(e = this.getImagePng(this.sex)) && e.length && c.default.colorBd.load(e + "", cc.SpriteFrame, function(e, o) {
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
} else t.decRef();
};
e.prototype.reaction = function() {
var t = this, e = s.ChiefDiscipleModel.firstRoleData.school, o = s.ChiefDiscipleModel.allSchoolHonor[e].t;
c.default.prefabs.load("menpai/DeadChairman", cc.Prefab, function(e, i) {
var n = cc.instantiate(i);
p.PopUpMgr.addPopUp(n, h.LayerMgr.popUpLayer, 1, !0);
n.addComponent("DiscipleDeadUI").setData({
npcName: t.npcName,
time: o
});
});
};
e.prototype.testMethod = function(t) {
var e = this.spriteNode.convertToNodeSpaceAR(t, this.out), o = this.spriteNode.getBoundingBox();
this.outV2.x = e.x;
this.outV2.y = e.y;
return o.contains(this.outV2);
};
e.prototype.changeRprsntn = function(t) {
var e = this;
if (t) {
var o = this.getImagePng(t);
l.ColorVerModel.getCurrentRes().load(o + "", cc.SpriteFrame, function(t, o) {
t ? cc.log(t) : e.setImg(o);
});
}
};
return r([ d ], e);
}(a.TouchableObj);
o.DeadNpc = g;
cc._RF.pop();
}, {
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"../../models/ChiefDiscipleModel": "ChiefDiscipleModel",
"../../models/ColorVerModel": "ColorVerModel",
"../../utils/LayerMask": "LayerMask",
"../../utils/MadConst": "MadConst",
"./TouchableObj": "TouchableObj"
} ],