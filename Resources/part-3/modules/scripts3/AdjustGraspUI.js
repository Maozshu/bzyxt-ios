AdjustGraspUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "df59cxzDA9LB77RUPp7kGAf", "AdjustGraspUI");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/SkillTable"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../mgrs3/WuLinAssemblyMgr"), h = t("../../model3/SkillKnackModel"), u = t("../../../scripts/core/events/MessageCenter"), d = t("../../../scripts/utils/EvName"), g = t("../../../scripts/core/ui/mgrs/PopUpMgr"), m = t("../../../scripts/mgrs/LayerMgr"), f = t("../../../scripts/gui/uicomponents/Alert"), y = cc._decorator.ccclass, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.picNode = null;
e.nameicon = null;
e.bg = null;
e.itemTemplate1 = null;
e.content1 = null;
e.closeBtn = null;
e.schoolIcon = null;
e.prefabMap = {
bd: "skillGrasp",
prefab: "skillGrasp/SkillGraspUI"
};
e.nameTxt = null;
e.playing = !1;
e.skillData = null;
e.quality = 0;
e.knackList = [];
e.list = [];
e.j = 0;
e.nameStr = "";
e.skilGrasp = null;
e.bundle = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.bundle = cc.assetManager.getBundle("skillGrasp");
this.picNode = this.getPathByNode("Bg/skilGrasp/SkillImg");
this.nameicon = this.getPathByNode("Bg/skillname/icon").getComponent(cc.Sprite);
this.bg = this.getPathByNode("Bg/background").getComponent(cc.Sprite);
this.itemTemplate1 = this.getPathByNode("Bg/skilGrasp/ScrollView/view/buttonskill/knackItem");
this.content1 = this.getPathByNode("Bg/skilGrasp/ScrollView/view/buttonskill");
this.closeBtn = this.getPathByNode("UINode/closebutton");
this.schoolIcon = this.getPathByNode("Bg/skillname/icon");
this.nameTxt = this.getPathByNode("Bg/skillname/label").getComponent(cc.Label);
var e = this.getPathByNode("Bg/skilGrasp/tipBtn");
this.addButtonListen(e, this, this.onTipBtn);
this.addButtonListen(this.closeBtn, this, this.onCloseCallBack);
this.addButtonListen(this.content1, this, this.onKnackSelectCallBack);
this.skilGrasp = this.getPathByNode("Bg/skilGrasp");
var o = this.getPathByNode("Bg/GraspUpgradeUI"), i = this.getPathByNode("Bg/skilGrasp/graspbutton"), s = this.getPathByNode("Bg/backbutton"), n = this.getPathByNode("mask");
o.active = !1;
o.opacity = 0;
i.active = !1;
s.active = !1;
n.active = !1;
};
e.prototype.setData = function(t) {
var e = this;
this.skillData = t;
this.nameTxt.string = c.getText(a.SkillTable.getSkillName(t.skillid, 1));
this.setSpriteFrame(this.schoolIcon, "ui/menpai/sect_" + this.skillData.Sect);
this.quality = l.WuLinAssemblyMgr.getSkillQuality(this.skillData.skillid);
var o = "page" + String(this.skillData.rare), i = {
2: "qinggong",
3: "neigong",
4: "quanjiao",
5: "dao",
6: "gun",
7: "jian",
8: "bian",
9: "anqi"
}[this.skillData.type] + "/" + this.skillData.picture, s = cc.assetManager.getBundle("illustrate").get(o + "", cc.SpriteFrame);
if (s) {
this.bg.spriteFrame = s;
this.node.active = !0;
} else this.setSpriteFrame(this.bg.node, o, !0, function() {
e.node.active = !0;
}, cc.assetManager.getBundle("illustrate"));
this.setSpriteFrame(this.picNode, i, !0, void 0, cc.assetManager.getBundle("illustrate"));
this.content1.removeAllChildren();
var n = p.getItem(t.skillid, "skill");
cc.log("加载数量" + n.ed_quality);
for (var r = 0; r < n.ed_quality; r++) {
var h = cc.instantiate(this.itemTemplate1);
h.active = !0;
this.knackList.push(h);
this.content1.addChild(h);
this.list.push(!1);
}
this.updateKnacks();
};
e.prototype.updateKnacks = function() {
for (var t = l.WuLinAssemblyMgr.getSkillKnack(this.skillData.skillid), e = 0; e < this.knackList.length; e++) {
var o = this.knackList[e];
if (o) {
var i = o.getChildByName("icon");
if (t && e < t.length) {
var s = p.getItem(t[e], "skill_Trick"), n = p.getItem(s.Trick_des_group, "trick_group").icon;
this.setSpriteFrame(i, "resources/" + n + "_0" + s.Trick_quality, !0, void 0, cc.assetManager.getBundle("skillGrasp"));
o.getChildByName("richtext").getComponent(cc.RichText).string = c.getText(s.Trick_skill_des);
this.list[e] = !0;
} else {
this.setSpriteFrame(i, "resources/hole_lock", !0, void 0, this.bundle);
o.getChildByName("richtext").getComponent(cc.RichText).string = "<color=808080>" + c.getText(6000274) + "<color=" + h.SkillKnackModel.getQualityColor(e + 1) + ">" + c.getText(h.SkillKnackModel.getQualityName(e + 1)) + "</c>" + c.getText(6000275) + "</color>";
}
}
}
};
e.prototype.addEventListeners = function() {
u.MessageCenter.on(d.EvName.UPDATE_SKILL_GRASP, this.updateSkillGrasp, this);
};
e.prototype.removeEventListeners = function() {
u.MessageCenter.off(d.EvName.UPDATE_SKILL_GRASP, this.updateSkillGrasp, this);
};
e.prototype.onKnackSelectCallBack = function() {
var t = this;
cc.assetManager.getBundle("skillGrasp").load("prefabs/KnackSelectUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o), s = i.getComponent("KnackSelectUI");
s && i.removeComponent(s);
s = i.addComponent("AdjustKnacksUI");
g.PopUpMgr.addPopUp(i, m.LayerMgr.popUpLayer, 1, !0);
s.setData(t.skillData.skillid);
});
};
e.prototype.onCloseCallBack = function() {
this.playing || g.PopUpMgr.removePopUp(this.node);
};
e.prototype.updateSkillGrasp = function() {
this.quality = l.WuLinAssemblyMgr.getSkillQuality(this.skillData.skillid);
this.updateKnacks();
};
e.prototype.onTipBtn = function() {
f.default.show(c.getText(6000299));
};
return n([ y ], e);
}(r.UIComponent);
o.default = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../../scripts/utils/EvName": void 0,
"../../mgrs3/WuLinAssemblyMgr": "WuLinAssemblyMgr",
"../../model3/SkillKnackModel": "SkillKnackModel"
} ],