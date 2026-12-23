LiangongUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1922fkLN29LSoE1qkTQNvf6", "LiangongUI");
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
o.LiangongUI = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gameconfigs/GlobalData"), c = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/core/events/MessageCenter"), p = t("../../../../scripts/mgrs/TimeMgr"), h = t("../../../../scripts/models/FishingModel"), d = t("../../../../scripts/models/NonBattleBuffModel"), u = t("../../../../scripts/models/RoleOtherInfo"), g = t("../../../../scripts/models/SkillTable"), f = t("../../../../scripts/models/SkillUpgradeModel"), m = t("../../../../scripts/models/timebasedbuffs/TimeBasedBuffFactory"), v = t("../../../../scripts/models/WorldChatModel"), y = t("../../../../scripts/utils/EvName"), I = t("../../../../scripts/models/UserModel"), b = t("../../../../scripts/mgrs/BundleMgr"), C = t("../../../../scripts/models/SchoolSquareModel"), _ = t("../../../../scripts/models/IceBedModel"), M = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), B = t("../../../../scripts/gui/uicomponents/UIComponent"), N = t("../../../../scripts/models/vos/RoleBaseInfo"), S = t("../../../../scripts/models/InnManageModel"), T = t("../../../../scripts/utils/MadUtilsTS"), L = cc._decorator.ccclass, P = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.prefabName = "comUI/LiangongUI";
t.backBtn = null;
t.labelTitle = null;
t.sitSp = null;
t.spineNode = null;
t.spineNode1 = null;
t.labelSingleDes = null;
t.labelDes = null;
t.labelInfo = null;
t.labelSuss = null;
t.labelLevel = null;
t.labelSkillName = null;
t.labelTime = null;
t.progressBar = null;
t.progress = null;
t.quitBtn = null;
t.tipsBtn = null;
t.btns = [];
t.redPacket = null;
t.LOCATION = null;
t.upButton = null;
t.waterfall = null;
t.label1 = null;
t.label2 = null;
t.label3 = null;
t.label4 = null;
t.label5 = null;
t.innBtn = null;
t._isUpgradingLv = !1;
t._time = 0;
t.hyTime2Use = 0;
t._hungerConsumeTime = 0;
t._isTrainingMp = !1;
t.n = 0;
t.curLv = 0;
t.curPrg = 0;
t.chatRed = null;
return t;
}
o.prototype.onLoad = function() {
var o = this;
e.prototype.onLoad.call(this);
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
this.labelSuss = this.getPathByNode("DownNode/Label-success");
this.labelSuss.getComponent(cc.Label).string = "";
this.labelSuss.active = !1;
this.labelLevel = this.getPathByNode("DownNode/Label-level");
this.labelLevel.getComponent(cc.Label).string = "";
this.labelLevel.active = !1;
this.labelSkillName = this.getPathByNode("DownNode/Label-SkillName");
this.labelSkillName.getComponent(cc.Label).string = "";
this.labelTime = this.getPathByNode("DownNode/Label-time");
this.labelTime.getComponent(cc.Label).string = "";
this.progressBar = this.getPathByNode("DownNode/progressBar");
this.progress = this.getPathByNode("DownNode/progressBar/bar");
this.quitBtn = this.getPathByNode("DownNode/QuitButton");
this.quitBtn.active = !1;
this.addButtonListen(this.quitBtn, this, this.onClickQuit);
this.tipsBtn = this.getPathByNode("TipsButton");
this.tipsBtn.active = !1;
this.addButtonListen(this.tipsBtn, this, this.onClickTisp);
for (var i = 1; i < 6; i++) {
var s = this.getPathByNode("ButtonNode/Button" + i);
this.addButtonListen(s, this, this.onClick, i, 500);
s.active = !1;
this.btns.push(s);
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
T.MadUtilsTS.isShowRogue() && (this.btns[1].active = !0);
this.labelSkillName.setPosition(cc.v3(this.labelSkillName.position.x, this.labelSkillName.position.y - 70));
this.labelDes.setPosition(cc.v3(this.labelDes.position.x, this.labelDes.position.y + 5));
this.btns[0].getComponentInChildren(cc.Label).string = c.getText(3944);
this.btns[1].getComponentInChildren(cc.Label).string = c.getText(6001909);
this.btns[2].getComponentInChildren(cc.Label).string = c.getText(33);
this.redPacket = this.btns[2].getChildByName("Background").getChildByName("redPacket");
Promise.resolve().then(function() {
return t("../../../../scripts3/model3/RedPacketModel");
}).then(function(t) {
t.RedPacketModel.setRedPacket(o.redPacket);
});
f.SkillUpgradeModel.isSchoolLiang = 1;
var n = this, r = cc.assetManager.getBundle("popLimitGift");
b.default.loadFrom(r, "prefabs/popIngUI", cc.Prefab).then(function(t) {
var e = cc.instantiate(t);
n.node.addChild(e);
n.node.addComponent("popIngUI");
l.MessageCenter.dispatch(y.EvName.GET_GIFT_ING_STATE);
});
this.innBtn = this.getPathByNode("Bg/midleNode/SimBtn");
this.addButtonListen(this.innBtn, this, this.onShowInn);
this.innBtn.active = S.InnManageModel.checkInnOpen();
this.chatRed = this.btns[2].getChildByName("Background").getChildByName("taskCareful");
this.chatRed.active = u.RoleOtherInfo.isFriendChatRed;
};
o.prototype.addEventListeners = function() {
l.MessageCenter.on(y.EvName.START_SKILL_TRAINING, this.startLianGong, this);
l.MessageCenter.on(y.EvName.END_SKILL_TRAINING, this.endSkillLianGong, this);
l.MessageCenter.on(y.EvName.END_SKILL_TRAINING_CLOSR, this.endLianGongClose, this);
l.MessageCenter.on(y.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
l.MessageCenter.on(y.EvName.CLOSE_LIAN_GONG_UI, this.onCloseLianGongUI, this);
l.MessageCenter.on(y.EvName.ON_HOOK_BG_BACK_BUTTON, this.setBackButtonState, this);
l.MessageCenter.on(y.EvName.ON_HOOK_BG_CLOSE, this.onClose, this);
l.MessageCenter.on(y.EvName.SHOW_SWORN_UI, this.showSwornUI, this);
l.MessageCenter.on(y.EvName.SET_RED_PACKET, this.onSetRedPacket, this);
l.MessageCenter.on(y.EvName.SET_FRIEND_CHAT_RED, this.onSetFriendChatRed, this);
};
o.prototype.removeEventListeners = function() {
l.MessageCenter.off(y.EvName.START_SKILL_TRAINING, this.startLianGong, this);
l.MessageCenter.off(y.EvName.END_SKILL_TRAINING, this.endSkillLianGong, this);
l.MessageCenter.off(y.EvName.END_SKILL_TRAINING_CLOSR, this.endLianGongClose, this);
l.MessageCenter.off(y.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
l.MessageCenter.off(y.EvName.CLOSE_LIAN_GONG_UI, this.onCloseLianGongUI, this);
l.MessageCenter.off(y.EvName.ON_HOOK_BG_BACK_BUTTON, this.setBackButtonState, this);
l.MessageCenter.off(y.EvName.ON_HOOK_BG_CLOSE, this.onClose, this);
l.MessageCenter.off(y.EvName.SHOW_SWORN_UI, this.showSwornUI, this);
l.MessageCenter.off(y.EvName.SET_RED_PACKET, this.onSetRedPacket, this);
l.MessageCenter.off(y.EvName.SET_FRIEND_CHAT_RED, this.onSetFriendChatRed, this);
};
o.prototype.onSetFriendChatRed = function() {
this.chatRed.active = u.RoleOtherInfo.isFriendChatRed;
};
o.prototype.onSetRedPacket = function() {
var e = this;
Promise.resolve().then(function() {
return t("../../../../scripts3/model3/RedPacketModel");
}).then(function(t) {
t.RedPacketModel.setRedPacket(e.redPacket);
});
};
o.prototype.setData = function(t) {
this.data = t.data;
t.hasOwnProperty("_isTrainingMp") && (this._isTrainingMp = t._isTrainingMp);
};
o.prototype.start = function() {
this._isTrainingMp ? this.startLianGong() : f.SkillUpgradeModel.start(this.data.id);
this.hyTime2Use = f.SkillUpgradeModel.hyTime;
var t;
t = 1 == I.UserModel.entity.sex ? "dazuo_girl" : "dazuo_boy";
this.setSkeletonData(this.spineNode1, "ui/uiSpine/xiulian/" + t, "yunqi");
this.waterfall.active = !0;
};
o.prototype.onClick = function(e) {
switch (e.node.tag1) {
case 1:
f.SkillUpgradeModel.showOnhookQueueUI();
break;

case 2:
Promise.resolve().then(function() {
return t("../../../../scripts3/model3/RogueModel");
}).then(function(t) {
return t.RogueModel.getRogueData(!0);
});
break;

case 3:
v.WorldChatModel.openChatUI();
}
};
o.prototype.startLianGong = function(t, e) {
void 0 === t && (t = null);
void 0 === e && (e = null);
this.hyTime2Use = f.SkillUpgradeModel.hyTime;
var o = r.getItem(f.SkillUpgradeModel.skill2Upgrade, "skill"), i = c.getText(o.Name) + " " + c.getText(250) + "...";
this.labelSkillName.getComponent(cc.Label).string = i;
this._time = f.SkillUpgradeModel.startTimestamp ? f.SkillUpgradeModel.startTimestamp : 0;
this._isUpgradingLv = !0;
var s = g.SkillTable.getSkillItem(f.SkillUpgradeModel.skill2Upgrade);
this.curLv = s.lv;
this.curPrg = s.pgr;
};
o.prototype.endSkillLianGong = function() {
this.onClose(null, null);
cc.log("=========endSkillLianGong===========");
h.FishingModel.getAutoHungData();
};
o.prototype.onCloseLianGongUI = function() {
this.onClose(null, null);
};
o.prototype.endLiangong = function(t) {
f.SkillUpgradeModel.skill2Upgrade = t;
this.updateSkillUpgradeView();
var e = r.getItem(f.SkillUpgradeModel.skill2Upgrade, "skill"), o = c.getText(e.Name) + " " + c.getText(250) + "...";
this.labelSkillName.getComponent(cc.Label).string = o;
};
o.prototype.endLianGongClose = function(t, e) {
var o = this;
this.endLiangong(e);
var i = g.SkillTable.getSkillItem(e), s = r.getItem(e, "skill"), n = "";
if (this.curLv >= a.maxSkillLevel) n = c.getText(590); else if (1 == r.getItem(this.curLv, "level").NeedBreak && i.brlv < this.curLv) n = c.getText(423).replace(/\[68\]/, c.getText(s.Name)); else if (this.curLv >= f.SkillUpgradeModel.getSkillTopLevel(e)) {
var l = g.SkillTable.getBaseSkillID(e), p = r.getItem(l, "skill");
n = c.getText(265).replace(/\[\]/, c.getText(p.Name));
}
b.default.prefabs.load("Alert", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
o.node.addChild(i);
var s = i.addComponent("AlertScript");
s.setTitle("");
s.setContent(n);
});
this.backBtn.getComponent(cc.Button).interactable = !1;
this.node.on(cc.Node.EventType.TOUCH_END, function(t) {
t.stopPropagation();
C.SchoolSquareModel.isCollective = 0;
o.onClose(null, null);
h.FishingModel.getAutoHungData();
if (C.SchoolSquareModel.sitDown) {
C.SchoolSquareModel.reqRoleSeatOp(!1, C.SchoolSquareModel.standNpcId);
C.SchoolSquareModel.sitDown = !1;
}
}, this);
};
o.prototype.onHookBgUICallBack = function() {
f.SkillUpgradeModel.handEndTrain("");
this._isUpgradingLv = !1;
};
o.prototype.updateSkillUpgradeView = function() {
var t = r.getItem(this.curLv, "level"), e = r.getItem(f.SkillUpgradeModel.skill2Upgrade, "skill"), o = Math.floor(this.curPrg), i = g.SkillTable.getQualitySkillCoefficient(e, f.SkillUpgradeModel.skill2Upgrade), s = Math.floor(t.SkillPotential * i);
if (cc.isValid(this.labelTime, !0)) {
var n = g.SkillTable.getSkillLevel(f.SkillUpgradeModel.skill2Upgrade);
n = this.curLv;
this.labelTime.getComponent(cc.Label).string = c.getText(471) + n + "  [" + o + "/" + s + "]";
}
if (cc.isValid(this.progressBar, !0)) {
var a = this.progressBar.width;
this.progress.width = o / s * a;
this.setBufferState();
}
};
o.prototype.onBack = function() {
l.MessageCenter.dispatch(y.EvName.ON_HOOK_BG_UI_CALL_BACK, 1);
};
o.prototype.onClose = function() {
M.PopUpMgr.removePopUp(this.node);
};
o.prototype.setHideBackBtn = function(t) {
this.backBtn.active = t;
};
o.prototype.setBackButtonState = function(t, e) {
this.backBtn.getComponent(cc.Button).interactable = e.interactable;
this.backBtn.active = e.active;
};
o.prototype.setLabelTitle = function(t) {
if (t && this.labelTitle) {
this.labelTitle.active = !0;
this.labelTitle.getComponent(cc.Label).string = t;
}
};
o.prototype.showSwornUI = function() {};
o.prototype.onChangeSitSp = function(t) {
this.setSpriteFrame(this.sitSp, t);
};
o.prototype.onChangeSpineNode = function(t, e, o, i, s, n) {
void 0 === e && (e = 1);
void 0 === i && (i = !0);
void 0 === s && (s = null);
void 0 === n && (n = !0);
this.sitSp.active = !0;
this.setSkeletonData(this.spineNode, t, o, e, 0, s, i, n);
};
o.prototype.onClickQuit = function() {};
o.prototype.onUpLv = function() {};
o.prototype.onClickTisp = function() {};
o.prototype.setBufferState = function() {
var t = "";
for (var e in d.NonBattleBuffModel.tbbByID) {
var o = d.NonBattleBuffModel.tbbByID[e];
23 == (i = r.getItem(o.id, "buff")).Effect && d.NonBattleBuffModel.getBonus(o.id) > 0 && ("" == t ? t = "[" + c.getText(i.Name) + "]" : t += ",[" + c.getText(i.Name) + "]");
}
if (g.SkillTable.getSkillLevel(1113) > 0) {
var i = r.getItem(1062, "buff");
"" == t ? t = "[" + c.getText(i.Name) + "]" : t += ",[" + c.getText(i.Name) + "]";
}
if (_.IceBedModel.getIceBed()) {
var s = _.IceBedModel.getIceBedObj();
"" == t ? t = "[" + c.getText(s.name) + "]" : t += ",[" + c.getText(s.name) + "]";
}
u.RoleOtherInfo.gengudanTime > 0 && ("" == t ? t = "[" + c.getText("2101476") + "]" : t += ",[" + c.getText("2101476") + "]");
N.RoleBaseInfo.isvip && ("" == t ? t = "[" + c.getText("4563") + "]" : t += ",[" + c.getText("4563") + "]");
if ("" != t) {
t = c.getText(62031).replace(/\[\]/, t);
this.labelDes.getComponent(cc.Label).string = t;
}
};
o.prototype.update = function() {
if (this._isUpgradingLv) {
var t = r.getItem(f.SkillUpgradeModel.skill2Upgrade, "skill"), e = g.SkillTable.getQualitySkillCoefficient(t, f.SkillUpgradeModel.skill2Upgrade), o = p.TimeMgr.getSTimestamp(), i = .001 * (o - this._time);
i < 0 && (i = 0);
if (u.RoleOtherInfo.gengudanTime > 0) {
u.RoleOtherInfo.gengudanTime -= i;
u.RoleOtherInfo.gengudanTime < 0 && (u.RoleOtherInfo.gengudanTime = 0);
}
this._time = o;
var s = g.SkillTable.getSkillItem(f.SkillUpgradeModel.skill2Upgrade), n = f.SkillUpgradeModel.getUpgrdSpeed(), l = 1e3 * i;
if (this.hyTime2Use > 0 && l > this.hyTime2Use) {
var h = 0, v = 0;
if (y = d.NonBattleBuffModel.getStatus(1043)) {
v = f.SkillUpgradeModel.getUpgrdSpeed();
d.NonBattleBuffModel.removeStatus(y);
h = f.SkillUpgradeModel.getUpgrdSpeed();
} else {
h = f.SkillUpgradeModel.getUpgrdSpeed();
var y;
(y = m.default.getTimeBasedBuff(1043)).startTimestamp = 0;
y.duration = 0;
v = f.SkillUpgradeModel.getUpgrdSpeed();
}
this.n += v * this.hyTime2Use * .001;
this.n += h * (l - this.hyTime2Use) * .001;
this.hyTime2Use = 0;
} else {
this.n += n * i;
this.hyTime2Use > 0 && (this.hyTime2Use -= 1e3 * i);
}
var I = this.n;
if (I > 1) {
I = Math.floor(I);
this.n -= I;
for (;I >= 1; ) {
var b = r.getItem(this.curLv, "level"), C = Math.floor(b.SkillPotential * e) - this.curPrg;
if (!(I >= C)) {
this.curPrg += I;
break;
}
this.curLv += 1;
this.curPrg = 0;
I -= C;
var _ = "";
if (this.curLv >= a.maxSkillLevel) {
this._isUpgradingLv = !1;
_ = c.getText(590);
} else if (1 == r.getItem(this.curLv, "level").NeedBreak && s.brlv < this.curLv) {
this._isUpgradingLv = !1;
_ = c.getText(423).replace(/\[68\]/, c.getText(t.Name));
} else if (this.curLv >= f.SkillUpgradeModel.getSkillTopLevel(f.SkillUpgradeModel.skill2Upgrade)) {
this._isUpgradingLv = !1;
var M = g.SkillTable.getBaseSkillID(f.SkillUpgradeModel.skill2Upgrade), B = r.getItem(M, "skill");
_ = c.getText(265).replace(/\[\]/, c.getText(B.Name));
}
if (!this._isUpgradingLv) {
cc.log("============停止修炼===============");
f.SkillUpgradeModel.autoEndTrain(_);
break;
}
}
f.SkillUpgradeModel.setCurSkill(this.curLv, this.curPrg);
this.updateSkillUpgradeView();
}
}
};
o.prototype.onDestroy = function() {
this._isUpgradingLv = !1;
e.prototype.onDestroy.call(this);
l.MessageCenter.dispatch(y.EvName.SCHOOL_LIAN_GONGN_EVENT, !0);
f.SkillUpgradeModel.isSchoolLiang = 0;
cc.log("==========LiangongUI===========");
};
o.prototype.onShowInn = function() {
S.InnManageModel.openInn(!0);
};
return n([ L ], o);
}(B.UIComponent);
o.LiangongUI = P;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/GlobalData": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/FishingModel": void 0,
"../../../../scripts/models/IceBedModel": void 0,
"../../../../scripts/models/InnManageModel": void 0,
"../../../../scripts/models/NonBattleBuffModel": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/SchoolSquareModel": void 0,
"../../../../scripts/models/SkillTable": void 0,
"../../../../scripts/models/SkillUpgradeModel": void 0,
"../../../../scripts/models/UserModel": void 0,
"../../../../scripts/models/WorldChatModel": void 0,
"../../../../scripts/models/timebasedbuffs/TimeBasedBuffFactory": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../../scripts/utils/MadUtilsTS": void 0,
"../../../../scripts3/model3/RedPacketModel": void 0,
"../../../../scripts3/model3/RogueModel": void 0
} ],