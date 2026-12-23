PartnerDetailUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "674f2YiwAxIcaA7iWcJoYX5", "PartnerDetailUI");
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
o.PartnerDetailUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/models/MarryModel"), l = t("../../../scripts/gui/uicomponents/Alert"), h = t("../../../scripts/mgrs/BundleMgr"), u = t("../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../scripts/mgrs/LayerMgr"), g = t("../../../scripts/core/events/MessageCenter"), m = t("../../utils3/EvName3"), f = t("../../../scripts/models/PartnerModel"), y = t("../../model3/PartnerNewModel"), v = t("./PartnerUtils"), _ = t("../../../scripts/utils/MadUtilsTS"), M = t("../../../scripts/utils/LayerMask"), C = cc._decorator, I = C.ccclass, b = (C.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "partnerUI/PartnerDetailUI";
e.backBtn = null;
e.tipBtn = null;
e.changeBtn = null;
e.partnerImg = null;
e.partnerName = null;
e.partnerHappiness = null;
e.skillName = null;
e.desLabel = null;
e.skillTrigger = null;
e.partnerData = null;
e.partnerCfg = null;
e.partnerId = 0;
e.partnerList = [];
e.partnerContent = null;
e.itemNode = null;
e.fightBtn = null;
e.flowBtn = null;
e.partnerNode1 = null;
e.partnerNodeList = {};
e.flowLabel = null;
e.fightLabel = null;
e.partnerNode2 = null;
e.levelLabel = null;
e.curIndex = 0;
e.attrubNodeAy = [];
e.roleInfoLable = null;
e.partnerInfoLableAy = [];
e.attributeNodeAy = [];
e.upgradeBtn = null;
e.pointNodeAy = [];
e.pointGraphicNode = null;
e.toggleBtnAy = [];
e.cover = null;
e.desPop = null;
e.wifeNode = null;
e.wifeRole = null;
e.wifeControl = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.backBtn = this.getPathByNode("Bg/CButton");
this.tipBtn = this.getPathByNode("Bg/TipButton");
this.changeBtn = this.getPathByNode("Bg/detail/partner1/changeButton");
this.partnerImg = this.getPathByNode("Bg/detail/partnerImg");
this.partnerName = this.getPathByNode("Bg/detail/name/Label");
this.partnerHappiness = this.getPathByNode("Bg/detail/partner1/heart/Label");
var e = this.getPathByNode("Bg/detail/partner1/heart");
this.addButtonListen(e, this, this.onHeartBtn);
this.skillName = this.getPathByNode("Bg/detail/partner1/skillName/Label");
this.skillTrigger = this.getPathByNode("Bg/detail/partner1/triggerChance/Label");
this.desLabel = this.getPathByNode("Bg/detail/partner1/TopBg/ScrollView/view/content/item");
this.partnerNode1 = this.getPathByNode("Bg/detail/partner1");
this.partnerNode2 = this.getPathByNode("Bg/detail/partner2");
this.addButtonListen(this.backBtn, this, this.onBackBtn);
this.addButtonListen(this.tipBtn, this, this.onTipBtn);
this.addButtonListen(this.changeBtn, this, this.onChangeBtn);
this.partnerContent = this.getPathByNode("Bg/frame2/ScrollView/view/content");
this.itemNode = this.getPathByNode("Bg/frame2/item");
this.itemNode.active = !1;
this.fightBtn = this.getPathByNode("Bg/fightBtn");
this.flowBtn = this.getPathByNode("Bg/flowButton");
this.flowLabel = this.getPathByNode("Bg/flowButton/Background/Label").getComponent(cc.Label);
this.fightLabel = this.getPathByNode("Bg/fightBtn/Background/Label").getComponent(cc.Label);
this.addButtonListen(this.fightBtn, this, this.onFightBtn);
this.addButtonListen(this.flowBtn, this, this.onFlowBtn);
this.levelLabel = this.getPathByNode("Bg/detail/partner2/levelLabel").getComponent(cc.Label);
for (var o = 0; o < 3; o++) {
var i = this.getPathByNode("Bg/detail/partner2/attribute" + (o + 1));
this.attrubNodeAy.push(i);
var s = this.getPathByNode("Bg/detail/partner2/ToggleContainer/toggle" + (o + 1));
this.addButtonListen(s, this, this.onToggleBtn, o);
this.toggleBtnAy.push(s);
}
this.roleInfoLable = this.getPathByNode("Bg/detail/partner2/attribute3/ScrollView/view/content/item").getComponent(cc.RichText);
for (var n = 0; n < 3; n++) {
var r = this.getPathByNode("Bg/detail/partner2/attribute1/Label" + (n + 1)).getComponent(cc.Label);
this.partnerInfoLableAy.push(r);
}
for (var a = 0; a < 8; a++) {
var c = this.getPathByNode("Bg/detail/partner2/attribute2/label" + (a + 1)).getComponent(cc.Label);
this.attributeNodeAy.push(c);
}
this.upgradeBtn = this.getPathByNode("Bg/detail/partner2/attribute1/tButton");
this.addButtonListen(this.upgradeBtn, this, this.onUpgradeBtn);
for (var p = 0; p < 6; p++) {
var l = this.getPathByNode("Bg/detail/partner2/attribute2/NewSpr/pointNode" + p.toString()), h = {
x: l.x,
y: l.y
};
this.pointNodeAy.push(h);
}
this.pointGraphicNode = this.getPathByNode("Bg/detail/partner2/attribute2/NewSpr");
var u = this.getPathByNode("Bg/detail/partner2/attribute2/Button");
this.addButtonListen(u, this, this.onInfoBtn);
this.cover = this.getPathByNode("clickCover");
this.cover.active = !1;
this.addButtonListen(this.cover, this, this.onClickCover);
this.desPop = this.getPathByNode("Bg/detail/partner1/heartDes");
this.desPop.active = !1;
this.wifeNode = this.getPathByNode("Bg/detail/wifeNode");
this.wifeRole = this.getPathByNode("Bg/detail/wifeNode/wife");
var d = this.getPathByNode("Bg/detail/wifeNode/chButton");
this.addButtonListen(d, this, this.onOpenWifeFashion);
};
e.prototype.onOpenWifeFashion = function() {
var t = [];
if (p.MarryModel.wifeUpdateData.hasOwnProperty("fasion")) {
var e = p.MarryModel.wifeUpdateData.fasion;
for (var o in e) {
var i = [ parseInt(o) ];
t.push(i);
}
}
h.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
u.PopUpMgr.addPopUp(i, d.LayerMgr.popUpLayer);
i.addComponent("ShowWifeBgUI").showWifeCoatWb(t);
});
};
e.prototype.onInfoBtn = function() {
var t = y.PartnerNewModel.getPartnerData(this.partnerData.id), e = a.getItem(this.partnerData.id, "Friend"), o = a.getItem(e.content, "Friend_attribute"), i = 0;
i = 0 == o.Weapon ? 6 : a.getItem(o.Weapon, "item").WeaponType;
var s = {
6: [ 4, c.getText("1073") ],
2: [ 5, c.getText("1075") ],
3: [ 6, c.getText("1076") ],
1: [ 7, c.getText("1074") ],
4: [ 8, c.getText("1077") ],
5: [ 9, c.getText("1078") ]
}, n = c.getText("2") + ":" + t.hp.remaining + "\n";
n += c.getText("3") + ":" + t.mp.remaining + "\n";
n += c.getText("48") + ":" + t.attack.finalValue + "\n";
n += c.getText("49") + ":" + t.defense.finalValue + "\n";
n += c.getText("46") + ":" + t.hitChance.finalValue + "\n";
n += c.getText("47") + ":" + t.dodge.finalValue + "\n";
n += c.getText("1079") + ":" + t.penetration.finalValue + "\n";
n += c.getText("3103") + ":" + t.finalDmgRd.finalValue + "\n";
n += s[i][1] + ":" + t.getWpCoBySkillType(s[i][0]).finalValue + "\n";
n += c.getText("41") + t.strength.finalValue + ":\n";
n += c.getText("42") + t.shenfa.finalValue + ":\n";
n += c.getText("44") + t.gengu.finalValue + ":\n";
n += c.getText("43") + t.perception.finalValue + ":\n";
l.default.show(n);
};
e.prototype.onUpgradeBtn = function() {
for (var t = a.getItem(this.partnerData.id, "Friend"), e = a.getItem(t.content, "Friend_attribute"), o = c.getText(this.partnerCfg.name), i = e.break.split("|"), s = e.levellimit.split("|"), n = [], r = 0; r < s.length; r++) n.push(parseInt(s[r]));
var p = i[n.indexOf(this.partnerData.lv)];
if ("0" == p) y.PartnerNewModel.reqPartnerBreak(this.partnerData.id, this.partnerData.lv); else {
var h = p.split(",");
if (1 == parseInt(h[0])) y.PartnerNewModel.reqPartnerBreak(this.partnerData.id, this.partnerData.lv); else if (2 == parseInt(h[0])) {
var u = a.getItem(h[1], "item"), d = c.getText("6016940").replace(/\[1\]/, h[2]);
d = (d = d.replace(/\[2\]/, c.getText(u.Name))).replace(/\[3\]/, o);
var g = this;
l.default.show(d, [ {
flag: 0,
name: c.getText("579")
}, {
flag: 1,
name: c.getText("580")
} ], function(t) {
0 == t && y.PartnerNewModel.reqPartnerBreak(g.partnerData.id, g.partnerData.lv);
});
}
}
};
e.prototype.onToggleBtn = function(t) {
var e = t.node.tag1;
cc.log("slect toggle = " + e);
if (this.curIndex != e) {
this.curIndex = e;
this.changeAttributeData(e);
}
};
e.prototype.changeAttributeData = function(t) {
for (var e = 0; e < this.attrubNodeAy.length; e++) this.attrubNodeAy[e].active = t == e;
this.showPartner2Info();
};
e.prototype.showPartner2Info = function() {
var t = a.getItem(this.partnerData.id, "Friend");
switch (this.curIndex) {
case 0:
var e = a.getItem(t.content, "Friend_attribute"), o = a.getItem(e.jineng[0], "skill"), i = a.getItem(e.neigong[0], "skill"), s = a.getItem(e.qinggong[0], "skill"), n = c.getText("6001911") + c.getText(o.Name) + "\n";
n = (n = n + c.getText("6001912") + c.getText(i.Name) + "\n") + c.getText("6001913") + c.getText(s.Name) + "\n";
this.partnerInfoLableAy[2].string = n;
break;

case 1:
var r = y.PartnerNewModel.getPartnerData(this.partnerData.id);
this.attributeNodeAy[0].string = r.hp.remaining;
this.attributeNodeAy[1].string = r.mp.remaining;
this.attributeNodeAy[2].string = c.getText(48) + "\n" + r.attack.finalValue;
this.attributeNodeAy[3].string = c.getText(49) + "\n" + r.defense.finalValue;
this.attributeNodeAy[4].string = c.getText(46) + "\n" + r.hitChance.finalValue;
this.attributeNodeAy[5].string = c.getText(47) + "\n" + r.dodge.finalValue;
this.attributeNodeAy[6].string = c.getText(1079) + "\n" + r.penetration.finalValue;
this.attributeNodeAy[7].string = c.getText(3103) + "\n" + r.finalDmgRd.finalValue;
this.checkAttibuteFunc(r);
break;

case 2:
this.roleInfoLable.string = "<color=#000000>" + c.getText(t.description) + "</color>";
}
};
e.prototype.checkAttibuteFunc = function(t) {
var e = a.getConstByID("582"), o = a.getConstByID("583"), i = a.getConstByID("584"), s = a.getConstByID("585"), n = a.getConstByID("586"), r = a.getConstByID("587"), c = t.attack.finalValue / e, p = t.defense.finalValue / o, l = t.hitChance.finalValue / r, h = t.dodge.finalValue / i, u = t.penetration.finalValue / n, d = t.finalDmgRd.finalValue / s;
c > 1 && (c = 1);
p > 1 && (p = 1);
l > 1 && (l = 1);
h > 1 && (h = 1);
u > 1 && (u = 1);
d > 1 && (d = 1);
for (var g = [ c, p, h, d, l, u ], m = [], f = 0; f < 6; f++) {
var y = v.PartnerUtil.getPointOnLine({
x: 0,
y: 0
}, this.pointNodeAy[f], g[f]);
m.push(y);
}
this.pointGraphicNode.getComponent("IrregularShape").addPointArray(m);
};
e.prototype.start = function() {
y.PartnerNewModel.checkTaskState();
this.partnerList = [];
var t = f.PartnerModel.partnetDatas;
for (var e in t) {
var o = a.getItem(e, "Friend"), i = t[e];
i.id = parseInt(e);
i.type = o.type;
this.partnerList.push(i);
}
this.partnerList.sort(function(t, e) {
return t.type > e.type ? 1 : t.type == e.type ? t.fs > e.fs ? -1 : t.fs == e.fs ? t.s > e.s ? -1 : 1 : 0 : void 0;
});
for (var s = 0; s < this.partnerList.length; s++) {
var n = cc.instantiate(this.itemNode);
n.active = !0;
n.addComponent("PartnerRoleCell").setData(this.partnerList[s], s);
this.partnerContent.addChild(n);
this.partnerNodeList[this.partnerList[s].id] = n;
}
this.partnerList.length > 0 && this.loadPartnerData(this.partnerList[0].id);
this.refreshUI();
};
e.prototype.onFightBtn = function() {
y.PartnerNewModel.reqPartnerGoFight(this.partnerId);
};
e.prototype.onFlowBtn = function() {
y.PartnerNewModel.reqUpFriendPartnerFollow(this.partnerId);
};
e.prototype.addEventListeners = function() {
g.MessageCenter.on(m.EvName3.UPDATE_PARTNER_SKILL, this.loadPartnerSkillData, this);
g.MessageCenter.on(m.EvName3.UPDATE_PARTNER_FOLLOW, this.loadPartnerFollowData, this);
g.MessageCenter.on(m.EvName3.PARTNET_CHANGE_PARTNERS, this.changeParternEvent, this);
g.MessageCenter.on(m.EvName3.PARTNET_BREAK_SUCCESS, this.updatePartnerBreak, this);
g.MessageCenter.on(m.EvName3.UPDATE_WIFE_ROLE_EVENT, this.updateWifeRoleEvent, this);
};
e.prototype.removeEventListeners = function() {
g.MessageCenter.off(m.EvName3.UPDATE_PARTNER_SKILL, this.loadPartnerSkillData, this);
g.MessageCenter.off(m.EvName3.UPDATE_PARTNER_FOLLOW, this.loadPartnerFollowData, this);
g.MessageCenter.off(m.EvName3.PARTNET_CHANGE_PARTNERS, this.changeParternEvent, this);
g.MessageCenter.off(m.EvName3.PARTNET_BREAK_SUCCESS, this.updatePartnerBreak, this);
g.MessageCenter.off(m.EvName3.UPDATE_WIFE_ROLE_EVENT, this.updateWifeRoleEvent, this);
};
e.prototype.updateWifeRoleEvent = function(t, e) {
this.wifeControl.getComponent("WifeRoleUI").showWifeCoat(e);
};
e.prototype.updateCurrentPartner = function() {
var t = a.getItem(this.partnerData.lv, "level"), e = c.getText(t.SkillEvaluate);
this.partnerData.lv == this.partnerData.currentLvLimit && (e += c.getText("6016931"));
this.levelLabel.string = e;
this.upgradeBtn.active = 1 == this.partnerData.isBreak;
};
e.prototype.updatePartnerBreak = function() {
this.partnerData = f.PartnerModel.partnetDatas[this.partnerId];
this.partnerNodeList[this.partnerId].getComponent("PartnerRoleCell").refreshBreakState(this.partnerId);
this.updateCurrentPartner();
};
e.prototype.changeParternEvent = function(t, e) {
this.loadPartnerData(e.id);
this.refreshUI();
};
e.prototype.loadPartnerData = function(t) {
this.partnerId = t;
this.partnerData = f.PartnerModel.partnetDatas[t];
this.partnerCfg = a.getItem(t, "Friend");
};
e.prototype.loadPartnerSkillData = function(t, e) {
this.loadPartnerData(e);
this.partnerData && this.updateSkillInfo();
};
e.prototype.loadPartnerFollowData = function() {
for (var t in this.partnerNodeList) this.partnerNodeList[t].getComponent("PartnerRoleCell").setFollowState(t);
this.updateFollowBtn();
};
e.prototype.refreshUI = function() {
this.updatePartnerInfo();
this.updateSkillInfo();
this.updateFollowBtn();
};
e.prototype.updatePartnerInfo = function() {
var t = a.getItem(this.partnerData.id, "Friend");
a.getItem(t.content, "npc");
this.partnerName.getComponent(cc.Label).string = c.getText(this.partnerCfg.name);
switch (t.type) {
case 1:
this.partnerHappiness.getComponent(cc.Label).string = p.MarryModel.happinessNum.toString();
var e = this;
this.partnerImg.active = !1;
this.wifeNode.active = !0;
this.wifeRole.removeAllChildren();
var o = p.MarryModel.wifeUpdateData, i = 0;
o.hasOwnProperty("eid") && (i = o.eid);
h.default.prefabs.load("home/WifeRoleUI", cc.Prefab, function(t, o) {
var s = cc.instantiate(o);
_.MadUtilsTS.changeLayerFor(s, M.LayerMask.default);
s.addComponent("WifeRoleUI").setFashionData(i, p.MarryModel.getMarryNpcId());
e.wifeRole.addChild(s);
e.wifeControl = s;
});
break;

case 2:
this.wifeNode.active = !1;
this.setSpriteFrame(this.partnerImg, "ui/FriendNpc/" + this.partnerCfg.content.toString(), !0);
this.updateCurrentPartner();
}
};
e.prototype.updateSkillInfo = function(t) {
var e = a.getItem(this.partnerData.id, "Friend");
this.partnerNode1.active = 1 == e.type;
this.partnerNode2.active = 2 == e.type;
if (1 == e.type) {
var o = a.getItem(t || this.partnerData.ws[0], "Friend_skill");
if (o) {
var i = o.probability + e.ratio * p.MarryModel.happinessNum;
i >= 100 && (i = 100);
var s = a.getItem(t || o.skill, "skill");
this.skillName.getComponent(cc.Label).string = c.getText(s.Name);
this.skillTrigger.getComponent(cc.Label).string = c.getText(6016358) + i + "%";
this.desLabel.getComponent(cc.RichText).string = "<color=#000000>" + c.getText(o.description) + "</color>";
this.skillName.color = cc.color().fromHEX(y.PartnerNewModel.getSkillQuality(o.quality));
}
} else if (2 == e.type) {
this.curIndex = 0;
this.toggleBtnAy[0].getComponent(cc.Toggle).isChecked = !0;
this.changeAttributeData(this.curIndex);
}
};
e.prototype.onTipBtn = function() {
l.default.show(c.getText(6016356));
};
e.prototype.onFollowBtn = function() {
this.partnerData && y.PartnerNewModel.reqUpFriendPartnerFollow(this.partnerId);
};
e.prototype.updateFollowBtn = function() {
this.flowLabel.string = c.getText(0 == this.partnerData.s ? "6016361" : "6016804");
this.fightLabel.string = c.getText(0 == this.partnerData.fs ? "6016635" : "6016803");
};
e.prototype.onChangeBtn = function() {
var t, e = null === (t = this.partnerData) || void 0 === t ? void 0 : t.ws[0], o = this.partnerId;
h.default.prefabs.load("partnerUI/PartnerSkillChooseUI", cc.Prefab, function(t, i) {
var s = cc.instantiate(i);
u.PopUpMgr.addPopUp(s, d.LayerMgr.popUpLayer1, u.Modal.Translucent, !0);
s.getComponent("PartnerSkillChooseUI").setData({
curSkillId: e,
friendId: o
});
});
};
e.prototype.onHeartBtn = function() {
this.cover.active = !0;
this.desPop.active = !0;
};
e.prototype.onClickCover = function() {
this.cover.active = !1;
this.desPop.active = !1;
};
e.prototype.onBackBtn = function() {
u.PopUpMgr.removePopUp(this.node);
};
return n([ I ], e);
}(r.UIComponent));
o.PartnerDetailUI = b;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/PartnerModel": void 0,
"../../../scripts/utils/LayerMask": void 0,
"../../../scripts/utils/MadUtilsTS": void 0,
"../../model3/PartnerNewModel": "PartnerNewModel",
"../../utils3/EvName3": "EvName3",
"./PartnerUtils": "PartnerUtils"
} ],