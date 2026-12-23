SkillGraspUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f9af7z1/2xKxIvhezk8TiI5", "SkillGraspUI");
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
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/AppData"), p = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../model3/SkillKnackModel"), h = t("../../../scripts/models/SkillTable"), u = t("../../../scripts/core/events/MessageCenter"), d = t("../../../scripts/utils/EvName"), g = t("../../../scripts/core/ui/mgrs/PopUpMgr"), m = t("../../../scripts/mgrs/LayerMgr"), f = t("../../../scripts/gui/uicomponents/Alert"), y = t("../../../scripts/models/CrossServiceModel"), v = t("../../../scripts/mgrs/SoundMgr"), _ = t("../../../scripts/mgrs/StoryDialogMgr"), M = t("../../../scripts/models/vos/RoleBaseInfo"), C = t("../../utils3/RogueUtils"), I = t("../../model3/vos/RogueRoleInfo"), b = cc._decorator, N = b.ccclass, T = b.property, R = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.picNode = null;
e.nameicon = null;
e.bg = null;
e.itemTemplate1 = null;
e.content1 = null;
e.graspBtn = null;
e.closeBtn = null;
e.pageUpBtn = null;
e.schoolIcon = null;
e.knackRes = [];
e.schoolIconFrames = [];
e.prefabMap = {
bd: "skillGrasp",
prefab: "prefabs/SkillGraspUI"
};
e.nameTxt = null;
e.playing = !1;
e.skillData = null;
e.quality = 0;
e.knackList = [];
e.list = [];
e.graspData = null;
e.j = 0;
e.nameStr = "";
e.skilGrasp = null;
e.graspUpgradeUI = null;
e.mask = null;
e.uiType = !1;
e.type = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameTxt = this.getPathByNode("Bg/skillname/label").getComponent(cc.Label);
var e = this.getPathByNode("Bg/skilGrasp/tipBtn");
this.addButtonListen(e, this, this.onTipBtn);
this.addButtonListen(this.closeBtn, this, this.onCloseCallBack);
this.addButtonListen(this.pageUpBtn, this, this.onPageUpCallBack);
this.addButtonListen(this.graspBtn, this, this.onGraspCallBack);
this.addButtonListen(this.content1, this, this.onKnackSelectCallBack);
this.skilGrasp = this.getPathByNode("Bg/skilGrasp");
this.graspUpgradeUI = this.getPathByNode("Bg/GraspUpgradeUI");
this.mask = this.getPathByNode("mask");
this.mask.active = !1;
this.graspUpgradeUI.active = !1;
this.graspUpgradeUI.opacity = 0;
};
e.prototype.start = function() {};
e.prototype.onResolveKnack = function() {
l.SkillKnackModel.doResolveKnack(0, 0);
};
e.prototype.onBatchResolveKnack = function() {
l.SkillKnackModel.doBatchResolveKnack({});
};
e.prototype.setData = function(t, e) {
var o = this;
void 0 === e && (e = 0);
this.type = e;
this.skillData = t;
this.pageUpBtn.active = 0 == e;
2 == e && this.hideGrasp();
this.nameTxt.string = r.getText(2 == this.type ? C.RogueUtils.getSkillFullName(t.skillid, 1) : h.SkillTable.getSkillName(t.skillid, 1));
this.schoolIcon.getComponent(cc.Sprite).spriteFrame = this.schoolIconFrames[this.skillData.Sect];
this.quality = 2 == this.type ? I.RogueRoleInfo.getSkillQuality(this.skillData.skillid) : l.SkillKnackModel.getSkillQuality(this.skillData.skillid);
var i = "page" + String(this.skillData.rare), s = {
2: "qinggong",
3: "neigong",
4: "quanjiao",
5: "dao",
6: "gun",
7: "jian",
8: "bian",
9: "anqi"
}[this.skillData.type] + "/" + this.skillData.picture, n = cc.assetManager.getBundle("illustrate").get(i + "", cc.SpriteFrame);
if (n) {
this.bg.spriteFrame = n;
this.node.active = !0;
} else this.setSpriteFrame(this.bg.node, i, !0, function() {
o.node.active = !0;
}, cc.assetManager.getBundle("illustrate"));
this.setSpriteFrame(this.picNode, s, !0, null, cc.assetManager.getBundle("illustrate"));
this.content1.removeAllChildren();
var c = a.getItem(t.skillid, "skill");
cc.log("加载数量" + c.ed_quality);
for (var p = 0; p < c.ed_quality; p++) {
var u = cc.instantiate(this.itemTemplate1);
u.active = !0;
this.knackList.push(u);
this.content1.addChild(u);
this.list.push(!1);
}
this.updateKnacks(!1);
};
e.prototype.updateKnacks = function(t) {
var e = this;
void 0 === t && (t = !0);
for (var o = 2 == this.type ? I.RogueRoleInfo.getSkillKnack(this.skillData.skillid) : l.SkillKnackModel.getSkillKnack(this.skillData.skillid), i = function(i) {
var n = s.knackList[i];
if (n) if (o && i < o.length) {
var c = a.getItem(o[i], "skill_Trick"), p = a.getItem(c.Trick_des_group, "trick_group").icon, h = n.getChildByName("icon");
t || s.setSpriteFrame(h, "resources/" + p + "_0" + c.Trick_quality, !0, null, cc.assetManager.getBundle("skillGrasp"));
t || (n.getChildByName("richtext").getComponent(cc.RichText).string = r.getText(c.Trick_skill_des));
if (t && !s.list[i]) {
s.playing = !0;
h.getComponent(cc.Sprite).spriteFrame = null;
var u = h.getChildByName("unlock");
u.active = !0;
var d = u.getComponent(sp.Skeleton);
s.setSkeletonData(u, "resources/lockclose", "atk", 1, 0, function() {
d.setCompleteListener(function() {
cc.tween(n).to(.5, {
opacity: 0
}).call(function() {
p && h && c.Trick_skill_des && e.setSpriteFrame(h, "resources/" + p + "_0" + c.Trick_quality, !0, null, cc.assetManager.getBundle("skillGrasp"));
n.getChildByName("richtext") && c.Trick_skill_des && (n.getChildByName("richtext").getComponent(cc.RichText).string = r.getText(c.Trick_skill_des));
v.SoundMgr.playEffect("formula");
}).to(1, {
opacity: 255
}).call(function() {
e.playing = !1;
if (e.graspData) {
e.graspData.hasOwnProperty("rewardArray") && _.default.addShowRewardUI1(e.graspData.rewardArray, 0, {});
e.graspData = null;
e.mask.active = !1;
f.default.show(r.getText(6000273));
}
}).start();
});
d.setEventListener(function(t, e) {
var o = e.data.name, i = o.indexOf("_");
"sfx" == o.substring(0, i) && v.SoundMgr.playEffect(o.substring(i + 1));
});
}, !0, !1, cc.assetManager.getBundle("skillGrasp"));
}
s.list[i] = !0;
} else {
n.getChildByName("icon").getComponent(cc.Sprite).spriteFrame = s.knackRes[0];
n.getChildByName("richtext").getComponent(cc.RichText).string = "<color=808080>" + r.getText(6000274) + "<color=" + l.SkillKnackModel.getQualityColor(i + 1) + ">" + r.getText(l.SkillKnackModel.getQualityName(i + 1)) + "</c>" + r.getText(6000275) + "</color>";
}
}, s = this, n = 0; n < this.knackList.length; n++) i(n);
var c = a.getItem(this.skillData.skillid, "skill");
this.quality >= c.ed_quality && this.hideGrasp();
};
e.prototype.hideGrasp = function() {
this.graspBtn.getComponent(cc.Button).interactable = !1;
this.graspBtn.getChildByName("Background").active = !1;
this.graspBtn.getChildByName("Label_0").active = !0;
this.graspBtn.getChildByName("Label").active = !1;
};
e.prototype.setCompleteAnim = function() {};
e.prototype.addEventListeners = function() {
u.MessageCenter.on(d.EvName.UPDATE_SKILL_GRASP, this.updateSkillGrasp, this);
u.MessageCenter.on(d.EvName.CHANGE_SKILL_UI, this.onGraspCallBack, this);
};
e.prototype.removeEventListeners = function() {
u.MessageCenter.off(d.EvName.UPDATE_SKILL_GRASP, this.updateSkillGrasp, this);
u.MessageCenter.off(d.EvName.CHANGE_SKILL_UI, this.onGraspCallBack, this);
};
e.prototype.onGraspCallBack = function(t, e) {
if (!y.CrossServiceModel.isEnterCrossServer()) {
this.uiType = !this.uiType;
this.skilGrasp.active = !this.uiType;
this.closeBtn.active = !this.uiType;
if (this.uiType) {
this.graspUpgradeUI.active = !0;
this.graspUpgradeUI.getComponent("GraspUpgradeUI").setData(this.skillData);
cc.tween(this.graspUpgradeUI).to(.5, {
opacity: 255
}).start();
} else {
e && this.createGraspAnim();
this.graspUpgradeUI.opacity = 0;
this.graspUpgradeUI.active = !1;
}
}
};
e.prototype.createGraspAnim = function() {
var t = this.skillData.skillid, e = l.SkillKnackModel.getSkillQuality(this.skillData.skillid);
if (l.SkillKnackModel.checkSkillGraspLevel(this.skillData.skillid, e)) {
this.mask.active = !0;
var o = new cc.Node(), i = 1 == M.RoleBaseInfo.sexId ? "girl" : "boy";
o.addComponent("Overlay");
o.name = "OverLay";
var s = o.addComponent(cc.Widget);
s.isAlignTop = !0;
s.isAlignBottom = !0;
s.isAlignLeft = !0;
s.isAlignRight = !0;
s.top = 0;
s.bottom = 0;
s.left = 0;
s.right = 0;
var n = o.addComponent(cc.Graphics);
n.lineWidth = 0;
n.fillColor = cc.color(0, 0, 0, 180);
n.rect(.5 * -m.LayerMgr.popUpLayer.width, .5 * -m.LayerMgr.popUpLayer.height, m.LayerMgr.popUpLayer.width, m.LayerMgr.popUpLayer.height);
n.fill();
var r = new cc.Node(), a = r.addComponent(sp.Skeleton);
a.premultipliedAlpha = !1;
r.setScale(1);
o.addChild(r);
g.PopUpMgr.addPopUp(o, m.LayerMgr.popUpLayer, 2, !1, 1);
cc.assetManager.getBundle("skillGrasp").load("resources/lingwu", sp.SkeletonData, function(s, n) {
s && cc.log(s);
n.addRef();
if (cc.isValid(o, !0)) {
a.skeletonData = n;
a.setAnimation(0, "lingwu_" + i, !1);
a.setEventListener(function(t, e) {
var o = e.data.name, i = o.indexOf("_");
"sfx" == o.substring(0, i) && v.SoundMgr.playEffect(o.substring(i + 1));
});
a.setCompleteListener(function() {
l.SkillKnackModel.doSkillGrasp(t, e);
g.PopUpMgr.removePopUp(o);
o.destroy();
});
} else n.decRef();
});
}
};
e.prototype.onKnackSelectCallBack = function() {
var t = this, e = this;
cc.assetManager.getBundle("skillGrasp").load("prefabs/KnackSelectUI", cc.Prefab, function(o, i) {
var s = cc.instantiate(i), n = s.getComponent("KnackSelectUI");
g.PopUpMgr.addPopUp(s, m.LayerMgr.popUpLayer, 1, !0);
n.setData(e.skillData, t.type);
});
};
e.prototype.onCloseCallBack = function() {
this.playing || g.PopUpMgr.removePopUp(this.node);
};
e.prototype.updateSkillGrasp = function(t, e) {
this.quality = 2 == this.type ? I.RogueRoleInfo.getSkillQuality(this.skillData.skillid) : l.SkillKnackModel.getSkillQuality(this.skillData.skillid);
this.graspData = e;
if (this.graspData) if ("en" == c.lang) {
this.nameTxt.string = r.getText(2 == this.type ? C.RogueUtils.getSkillFullName(this.skillData.skillid, 1) : h.SkillTable.getSkillName(this.skillData.skillid, 1));
this.updateKnacks();
} else {
this.playing = !0;
this.nameStr = r.getText(2 == this.type ? C.RogueUtils.getSkillFullName(this.skillData.skillid, 1) : h.SkillTable.getSkillName(this.skillData.skillid, 1));
this.nameTxt.string = "";
this.j = 0;
this.schedule(this.playNameTxt, .2, this.nameStr.length - 1);
} else this.updateKnacks(!1);
};
e.prototype.playNameTxt = function() {
this.nameTxt.string += this.nameStr[this.j];
this.j++;
if (this.j == this.nameStr.length) {
this.unschedule(this.playNameTxt);
this.playDesAnim();
}
};
e.prototype.playDesAnim = function() {
this.updateKnacks();
};
e.prototype.onPageUpCallBack = function() {
var t = this;
cc.assetManager.getBundle("skillGrasp").load("prefabs/ShowSkillUI1", cc.Prefab, function(e, o) {
var i = cc.instantiate(o), s = i.getComponent("ShowSkillUI1");
g.PopUpMgr.addPopUp(i, m.LayerMgr.popUpLayer);
s.setData(t.skillData);
g.PopUpMgr.removePopUp(t.node);
});
};
e.prototype.onTipBtn = function() {
f.default.show(r.getText(6000299));
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.unschedule(this.playNameTxt);
};
n([ T({
type: cc.Node,
displayName: "武学图片"
}) ], e.prototype, "picNode", void 0);
n([ T({
type: cc.Sprite,
displayName: "武学名字上Icon"
}) ], e.prototype, "nameicon", void 0);
n([ T({
type: cc.Sprite,
displayName: "武学图鉴BG"
}) ], e.prototype, "bg", void 0);
n([ T({
type: cc.Node,
displayName: "口诀Item"
}) ], e.prototype, "itemTemplate1", void 0);
n([ T({
type: cc.Node,
displayName: "口诀Item容器"
}) ], e.prototype, "content1", void 0);
n([ T({
type: cc.Node,
displayName: "领悟按钮"
}) ], e.prototype, "graspBtn", void 0);
n([ T({
type: cc.Node,
displayName: "关闭按钮"
}) ], e.prototype, "closeBtn", void 0);
n([ T({
type: cc.Node,
displayName: "上一页按钮"
}) ], e.prototype, "pageUpBtn", void 0);
n([ T(cc.Node) ], e.prototype, "schoolIcon", void 0);
n([ T({
type: cc.SpriteFrame,
displayName: "口诀资源icon,0没激活"
}) ], e.prototype, "knackRes", void 0);
n([ T({
type: cc.SpriteFrame
}) ], e.prototype, "schoolIconFrames", void 0);
return n([ N ], e);
}(p.UIComponent);
o.default = R;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/SoundMgr": void 0,
"../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../scripts/models/CrossServiceModel": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0,
"../../model3/SkillKnackModel": "SkillKnackModel",
"../../model3/vos/RogueRoleInfo": "RogueRoleInfo",
"../../utils3/RogueUtils": "RogueUtils"
} ],