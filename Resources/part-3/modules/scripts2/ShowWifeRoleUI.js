ShowWifeRoleUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "91dffBXW49BBZU2Ub6Ovj+A", "ShowWifeRoleUI");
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
o.ShowWifeRoleUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/mgrs/StoryDialogMgr"), p = t("../../../scripts/models/MarryModel"), h = t("../../../scripts/models/RoleOtherInfo"), d = t("../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../scripts/models/WifeUpdateModel"), g = t("../../../scripts/gui/uicomponents/Alert"), f = t("../../../scripts/utils/EvName"), m = t("../../../scripts/mgrs/BundleMgr"), v = t("../../../scripts/gui/uicomponents/UIComponent"), y = t("../../../scripts/core/ui/mgrs/PopUpMgr"), I = cc._decorator.ccclass, b = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "comUI/ShowWifeRoleUI";
e.backBtn = null;
e.sitSp = null;
e.spineNode = null;
e.spineNode1 = null;
e.labelSingleDes = null;
e.labelDes = null;
e.labelInfo = null;
e.labelSuss = null;
e.labelLevel = null;
e.labelSkillName = null;
e.labelTime = null;
e.progressBar = null;
e.progress = null;
e.quitBtn = null;
e.tipsBtn = null;
e.btns = [];
e.LOCATION = null;
e.upButton = null;
e.waterfall = null;
e.labelTitle = null;
e.label1 = null;
e.label2 = null;
e.label3 = null;
e.label4 = null;
e.label5 = null;
e.isUpgradeLv = !1;
e.useFlag = 0;
e.tempCounts = 0;
e.potentials = 0;
e.startPotential = 0;
e.skillItem = null;
e._lvUpJustNow = !0;
e._timeLast = 0;
e.timeIndex = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.node.flag = 1;
this.backBtn = this.getPathByNode("UINode/CButton");
this.addButtonListen(this.backBtn, this, this.onBack);
this.labelTitle = this.getPathByNode("Bg/TopBg/Label-title");
this.labelTitle.active = !1;
this.sitSp = this.getPathByNode("sit_woman");
this.sitSp.active = !1;
this.spineNode = this.getPathByNode("sit_woman/spineNode");
this.spineNode1 = this.getPathByNode("spineNode");
this.labelSingleDes = this.getPathByNode("midleNode/Label-singleDes");
this.labelSingleDes.getComponent(cc.Label).string = "";
this.labelSingleDes.active = !1;
this.LOCATION = this.getPathByNode("LOCATION");
this.labelInfo = this.getPathByNode("Label-info");
this.labelInfo.active = !1;
this.labelInfo.getComponent(cc.Label).string = "";
this.labelDes = this.getPathByNode("DownNode/Label-des");
this.labelDes.getComponent(cc.Label).string = "";
this.labelDes.active = !1;
this.labelSuss = this.getPathByNode("DownNode/Label-success");
this.labelSuss.getComponent(cc.Label).string = "";
this.labelSuss.active = !1;
this.labelLevel = this.getPathByNode("DownNode/Label-level");
this.labelLevel.getComponent(cc.Label).string = "";
this.labelLevel.active = !1;
this.labelSkillName = this.getPathByNode("DownNode/Label-SkillName");
this.labelSkillName.getComponent(cc.Label).string = "";
this.labelSkillName.active = !1;
this.labelTime = this.getPathByNode("DownNode/Label-time");
this.labelTime.getComponent(cc.Label).string = "";
this.labelTime.active = !1;
this.progressBar = this.getPathByNode("DownNode/progressBar");
this.progressBar.active = !1;
this.progress = this.getPathByNode("DownNode/progressBar/bar");
this.quitBtn = this.getPathByNode("DownNode/QuitButton");
this.quitBtn.active = !1;
this.addButtonListen(this.quitBtn, this, this.onClickQuit);
this.tipsBtn = this.getPathByNode("TipsButton");
this.tipsBtn.active = !1;
this.addButtonListen(this.tipsBtn, this, this.onClickTisp);
for (var e = 1; e < 6; e++) {
var o = this.getPathByNode("ButtonNode/Button" + e);
this.addButtonListen(o, this, this.onClick, e);
o.active = !1;
this.btns.push(o);
}
this.upButton = this.getPathByNode("DownNode/UpButton");
this.upButton.active = !1;
this.addButtonListen(this.upButton, this, this.onUpLv);
this.waterfall = this.getPathByNode("waterfall");
this.waterfall.active = !1;
this.label1 = this.getPathByNode("Label1");
this.label2 = this.getPathByNode("Label2");
this.label3 = this.getPathByNode("Label3");
this.label4 = this.getPathByNode("Label4");
this.label5 = this.getPathByNode("Label5");
this.btns[0].active = !0;
this.btns[2].active = !0;
this.tipsBtn.active = !0;
this.labelLevel.active = !0;
this.labelTime.active = !0;
this.labelSuss.active = !0;
this.progressBar.active = !0;
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(f.EvName.UPGRADE_WIFE_ITEM, this.onUseItemCallBack, this);
c.MessageCenter.on(f.EvName.UPDATE_WIFE_IMAGE_EVENT, this.onActionCallBack, this);
c.MessageCenter.on(f.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
c.MessageCenter.on(f.EvName.ON_HOOK_BG_BACK_BUTTON, this.setBackButtonState, this);
c.MessageCenter.on(f.EvName.ON_HOOK_BG_CLOSE, this.onClose, this);
c.MessageCenter.on(f.EvName.SHOW_SWORN_UI, this.showSwornUI, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(f.EvName.UPGRADE_WIFE_ITEM, this.onUseItemCallBack, this);
c.MessageCenter.off(f.EvName.UPDATE_WIFE_IMAGE_EVENT, this.onActionCallBack, this);
c.MessageCenter.off(f.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
c.MessageCenter.off(f.EvName.ON_HOOK_BG_BACK_BUTTON, this.setBackButtonState, this);
c.MessageCenter.off(f.EvName.ON_HOOK_BG_CLOSE, this.onClose, this);
c.MessageCenter.off(f.EvName.SHOW_SWORN_UI, this.showSwornUI, this);
};
e.prototype.start = function() {
this.potentials = d.RoleBaseInfo.potentials;
this.startPotential = d.RoleBaseInfo.potentials;
this.btns[0].getComponentInChildren(cc.Label).string = a.getText(3629);
this.btns[2].getComponentInChildren(cc.Label).string = a.getText(3754);
this.labelSuss.getComponent(cc.Label).string = a.getText(4149) + ":" + Math.floor(this.potentials);
var t = "partner_back00";
0 == d.RoleBaseInfo.sexId && (t = "partner_back01");
var e = d.RoleBaseInfo.sexId > 0 ? 0 : 1;
this.onChangeSitSp("ui/onhook/" + t);
this.showWifeData();
this.onChangeSpineNode("ui/uiSpine/blcg/blcg_" + e, 1, "atk", !1);
};
e.prototype.onClick = function(t) {
switch (t.node.tag1) {
case 1:
this.onMedicineEvent();
break;

case 3:
this.onPassArtEvent();
}
};
e.prototype.onClickTisp = function() {
g.default.show(a.getText(3770));
};
e.prototype.onActionCallBack = function(t, e) {
this.potentials = parseInt(e.exp);
this.setUpgradeLv(!0);
this.useFlag = 1;
this.btns[0].getComponentInChildren(cc.Label).string = " " + a.getText(3629) + " ";
c.MessageCenter.dispatch(f.EvName.ON_HOOK_BG_BACK_BUTTON, {
interactable: !1,
active: !0
});
this.spineNode.active = !0;
this.schedule(this.updateShowWordPo, 1);
};
e.prototype.onUseItemCallBack = function() {
this.showWifeData();
};
e.prototype.onHookBgUICallBack = function() {
if (0 == this.useFlag) {
c.MessageCenter.dispatch(f.EvName.ON_HOOK_BG_CLOSE);
this.unschedule(this.updateShowWordPo);
}
};
e.prototype.updateShowWordPo = function() {
if (this.useFlag > 0) {
this.tempCounts % 4 == 0 && this.showWordPo();
this.tempCounts++;
} else this.tempCounts = 0;
cc.log("===========老婆传功==========");
};
e.prototype.showWordPo = function() {
var t = this, e = p.MarryModel.getWifeNpcId(), o = r.getItem(e, "propose").chat, i = Math.floor(Math.random() * o.length), s = {
str: a.getText(o[i]),
type: 1,
time: 2
};
m.default.prefabs.load("FightDialogueUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.setPosition(cc.v3(100, 400));
t.node.addChild(i);
i.setSiblingIndex(5);
i.addComponent("FightDialogueUI").setData(s);
});
};
e.prototype.showWifeData = function() {
var t = p.MarryModel.wifeUpdateData.lv, e = p.MarryModel.wifeUpdateData.exp;
this.skillItem = {
pgr: e,
lv: t,
needExp: 0
};
var o = r.getCfItem(this.skillItem.lv, "partnerexp"), i = this.getUpdateMax(o.exp);
this.setProgress(Math.floor(this.skillItem.pgr), i);
};
e.prototype.onMedicineEvent = function() {
0 == this.useFlag && this.judgeMaxLevel(this.skillItem.lv) && u.WifeUpdateModel.showUserWifeProp();
};
e.prototype.onPassArtEvent = function() {
1 != this.useFlag && (0 == this.useFlag ? this.startUpgradeLevel() : this.cancePassArtLevel());
};
e.prototype.startUpgradeLevel = function() {
this.potentials = d.RoleBaseInfo.potentials;
if (this.checkPotentialState()) {
this.btns[0].getComponentInChildren(cc.Label).string = " " + a.getText(3629) + " ";
this.btns[2].getComponentInChildren(cc.Label).string = a.getText(333);
this.setUpgradeLv(!0);
this.useFlag = 2;
c.MessageCenter.dispatch(f.EvName.ON_HOOK_BG_BACK_BUTTON, {
interactable: !1,
active: !0
});
this.spineNode.active = !0;
this.schedule(this.updateShowWordPo, 1);
}
};
e.prototype.cancePassArtLevel = function() {
this.setUpgradeLv(!1);
1 == this.useFlag ? this.showWifeData() : 2 == this.useFlag && u.WifeUpdateModel.reqUpgradeWifeLevel(this.skillItem.lv, this.skillItem.pgr, this.skillItem.needExp);
this.useFlag = 0;
var t = p.MarryModel.getWifeNpcId(), e = r.getItem(t, "propose");
l.default.addDialogEvent(e.chuangong, 0);
c.MessageCenter.dispatch(f.EvName.ON_HOOK_BG_BACK_BUTTON, {
interactable: !0,
active: !0
});
this.spineNode.active = !1;
this.btns[2].getComponentInChildren(cc.Label).string = a.getText(3754);
this.unschedule(this.updateShowWordPo);
};
e.prototype.getUpdateMax = function(t) {
return Math.floor(t);
};
e.prototype.checkPotentialState = function() {
if (this.potentials <= 0) {
1 != this.useFlag && g.default.show(a.getText("253"));
return !1;
}
return this.judgeMaxLevel(this.skillItem.lv);
};
e.prototype.getUpgradeLv = function() {
return this.isUpgradeLv;
};
e.prototype.setUpgradeLv = function(t) {
this.isUpgradeLv = t;
};
e.prototype.judgeMaxLevel = function(t) {
var e = h.RoleOtherInfo.reBirthTime, o = r.getConstByID("146"), i = r.getConstByID("147"), s = t;
if (e > 0) {
if (s >= i) {
g.default.show(a.getText(3631));
return !1;
}
} else if (s >= o) {
g.default.show(a.getText(3630));
return !1;
}
return !0;
};
e.prototype.setProgress = function(t, e) {
t = Math.floor(t);
var o = Math.floor(e);
this.labelTime.getComponent(cc.Label).string = "Lv" + this.skillItem.lv.toString() + ": [" + t + "/" + o + "]";
var i = this.progressBar.width;
this.progress.width = t / o * i;
var s = r.getSkillLvData(parseInt(this.skillItem.lv));
this.labelLevel.getComponent(cc.Label).string = a.getText(s.SkillEvaluate);
};
e.prototype.onBack = function() {
c.MessageCenter.dispatch(f.EvName.ON_HOOK_BG_UI_CALL_BACK, 1);
};
e.prototype.onClose = function() {
y.PopUpMgr.removePopUp(this.node);
};
e.prototype.setHideBackBtn = function(t) {
this.backBtn.active = t;
};
e.prototype.setBackButtonState = function(t, e) {
this.backBtn.getComponent(cc.Button).interactable = e.interactable;
this.backBtn.active = e.active;
};
e.prototype.setLabelTitle = function(t) {
if (t && this.labelTitle) {
this.labelTitle.active = !0;
this.labelTitle.getComponent(cc.Label).string = t;
}
};
e.prototype.showSwornUI = function() {};
e.prototype.onChangeSitSp = function(t) {
this.setSpriteFrame(this.sitSp, t);
};
e.prototype.onChangeSpineNode = function(t, e, o, i, s, n) {
void 0 === e && (e = 1);
void 0 === i && (i = !0);
void 0 === s && (s = null);
void 0 === n && (n = !0);
this.sitSp.active = !0;
this.setSkeletonData(this.spineNode, t, o, e, 0, s, i, n);
};
e.prototype.onClickQuit = function() {};
e.prototype.onUpLv = function() {};
e.prototype.update = function(t) {
if (this.getUpgradeLv()) {
if (this._lvUpJustNow) {
this._timeLast += t;
if (this._timeLast < .7) return;
this._lvUpJustNow = !1;
this._timeLast = 0;
}
var e = this.skillItem, o = r.getCfItem(e.lv, "partnerexp"), i = this.getUpdateMax(o.exp);
this._timeLast += t;
var s = i, n = Math.floor(s * this._timeLast);
if (n > 1) {
this._timeLast -= n / s;
this.potentials < n && (n = this.potentials);
e.pgr + n > i && (n = i - e.pgr);
e.pgr += n;
this.potentials -= n;
e.needExp += n;
2 == this.useFlag && (this.labelSuss.getComponent(cc.Label).string = a.getText(4149) + ":" + Math.floor(this.potentials));
if (e.pgr >= i) {
e.lv += 1;
e.pgr -= i;
var c = r.getCfItem(e.lv, "partnerexp");
i = this.getUpdateMax(c.exp);
this.setUpgradeLv(this.checkPotentialState());
if (this.getUpgradeLv()) {
this._lvUpJustNow = !0;
this._timeLast = 0;
}
} else this.setUpgradeLv(this.checkPotentialState());
this.setProgress(Math.floor(e.pgr), i);
this.getUpgradeLv() || this.cancePassArtLevel();
}
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
return n([ I ], e);
}(v.UIComponent);
o.ShowWifeRoleUI = b;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/WifeUpdateModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],