MuzhuangIngUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "75fff8rKEJLvp5Ncmh+UPyI", "MuzhuangIngUI");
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
o.MuzhuangIngUI = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/core/events/MessageCenter"), l = t("../../../../scripts/models/MuzhuangModel"), p = t("../../../../scripts/models/SkillTable"), h = t("../../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../../scripts/models/WorldChatModel"), u = t("../../../../scripts/utils/EvName"), g = t("../../../../scripts/gui/uicomponents/Alert"), f = t("../../../../scripts/mgrs/TimeMgr"), m = t("../../../../scripts/mgrs/SoundMgr"), v = t("../../../../scripts/gui/uicomponents/UIComponent"), y = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), I = t("../../../../scripts/mgrs/LoginMgr"), b = t("../../../../scripts/models/InnManageModel"), C = t("../../../../scripts/utils/MadUtilsTS"), _ = t("../../../../scripts/models/RoleOtherInfo"), M = cc._decorator.ccclass, B = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.prefabName = "comUI/MZONHookUI";
t.backBtn = null;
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
t.labelTitle = null;
t.label1 = null;
t.label2 = null;
t.label3 = null;
t.label4 = null;
t.label5 = null;
t.innBtn = null;
t._timeInterval = 0;
t._time = 0;
t.isCD = !1;
t.alternator = 0;
t.totalTime = 0;
t.timestamp = 0;
t.woodData = null;
t.chatRed = null;
return t;
}
o.prototype.onLoad = function() {
var o = this;
e.prototype.onLoad.call(this);
m.SoundMgr.playMusic("battle1");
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
for (var i = 1; i < 6; i++) {
var s = this.getPathByNode("ButtonNode/Button" + i);
this.addButtonListen(s, this, this.onClick, i);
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
this.tipsBtn.active = !0;
this.btns[2].active = !0;
C.MadUtilsTS.isShowRogue() && (this.btns[0].active = !0);
this.labelSkillName.active = !0;
this.labelTime.active = !0;
this.labelSuss.active = !0;
this.label1.active = !0;
this.label2.active = !0;
this.label3.active = !0;
this.label4.active = !0;
this.label5.active = !0;
this.progressBar.active = !0;
this.btns[0].getComponentInChildren(cc.Label).string = a.getText(6001909);
this.btns[2].getComponentInChildren(cc.Label).string = a.getText(33);
this.redPacket = this.btns[2].getChildByName("Background").getChildByName("redPacket");
Promise.resolve().then(function() {
return t("../../../../scripts3/model3/RedPacketModel");
}).then(function(t) {
t.RedPacketModel.setRedPacket(o.redPacket);
});
this.innBtn = this.getPathByNode("Bg/midleNode/SimBtn");
this.addButtonListen(this.innBtn, this, this.onShowInn);
this.innBtn.active = b.InnManageModel.checkInnOpen();
h.RoleBaseInfo.isvip ? this.onChangeSpineNode("ui/uiSpine/YCQmuzhuang/YCQmuzhuang", 1, "muzhuang01", !0, function() {
o.playAnim();
}) : this.onChangeSpineNode("ui/uiSpine/YCQmuzhuang/YCQmuzhuang", 1, "muzhuang02", !0, function() {
o.playAnim();
});
this.chatRed = this.btns[2].getChildByName("Background").getChildByName("taskCareful");
this.chatRed.active = _.RoleOtherInfo.isFriendChatRed;
};
o.prototype.addEventListeners = function() {
c.MessageCenter.on(u.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
c.MessageCenter.on(u.EvName.ON_HOOK_BG_BACK_BUTTON, this.setBackButtonState, this);
c.MessageCenter.on(u.EvName.ON_HOOK_BG_CLOSE, this.onClose, this);
c.MessageCenter.on(u.EvName.SHOW_SWORN_UI, this.showSwornUI, this);
c.MessageCenter.on(u.EvName.SET_RED_PACKET, this.onSetRedPacket, this);
c.MessageCenter.on(u.EvName.SET_FRIEND_CHAT_RED, this.onSetFriendChatRed, this);
};
o.prototype.removeEventListeners = function() {
c.MessageCenter.off(u.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
c.MessageCenter.off(u.EvName.ON_HOOK_BG_BACK_BUTTON, this.setBackButtonState, this);
c.MessageCenter.off(u.EvName.ON_HOOK_BG_CLOSE, this.onClose, this);
c.MessageCenter.off(u.EvName.SHOW_SWORN_UI, this.showSwornUI, this);
c.MessageCenter.off(u.EvName.SET_RED_PACKET, this.onSetRedPacket, this);
c.MessageCenter.off(u.EvName.SET_FRIEND_CHAT_RED, this.onSetFriendChatRed, this);
};
o.prototype.onSetFriendChatRed = function() {
this.chatRed.active = _.RoleOtherInfo.isFriendChatRed;
};
o.prototype.onSetRedPacket = function() {
var e = this;
Promise.resolve().then(function() {
return t("../../../../scripts3/model3/RedPacketModel");
}).then(function(t) {
t.RedPacketModel.setRedPacket(e.redPacket);
});
};
o.prototype.onBack = function() {
l.MuzhuangModel.removeEndWoodBox();
c.MessageCenter.dispatch(u.EvName.ON_HOOK_BG_UI_CALL_BACK, 1);
};
o.prototype.onClose = function() {
c.MessageCenter.dispatch(u.EvName.CHANGE_BGM);
y.PopUpMgr.removePopUp(this.node);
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
o.prototype.start = function() {
this.isCD = !0;
this.timestamp = f.TimeMgr.getSTimestamp();
this.woodData = r.getItem(h.RoleBaseInfo.isvip ? 2 : 1, "wood");
this.labelSkillName.getComponent(cc.Label).string = a.getText(609) + a.getText(this.woodData.Name);
this.LOCATION.getComponent(cc.Label).string = a.getText(607);
this.updatePotExp();
this.spineNode.setPosition(cc.v3(-360, -250, 0));
this.updateLoadingBar();
};
o.prototype.playAnim = function() {
var t = "muzhuang0" + (h.RoleBaseInfo.isvip ? 1 : 2) + "_" + Math.floor(6 * Math.random() + 1);
this.playerSpineAction(t);
this.spineNode.getComponent(sp.Skeleton).setEventListener(function(t, e) {
var o = e.data.name;
if ("hit1" == o) {
var i = Math.floor(4 * Math.random() + 1);
m.SoundMgr.playEffect("hit" + i);
} else "hit2" == o && m.SoundMgr.playEffect("hit0");
});
};
o.prototype.setCompleteListener = function() {
this.playAnim();
};
o.prototype.onClick = function(e) {
var o = e.node.tag1;
1 == o ? Promise.resolve().then(function() {
return t("../../../../scripts3/model3/RogueModel");
}).then(function(t) {
return t.RogueModel.getRogueData(!0);
}) : 3 == o && d.WorldChatModel.openChatUI();
};
o.prototype.onUpLv = function() {};
o.prototype.onClickQuit = function() {};
o.prototype.onClickTisp = function() {
h.RoleBaseInfo.isvip ? g.default.show(a.getText(629)) : I.LoginMgr.isMiniIos(1) ? g.default.show("打木桩每5秒获得一次收益,木桩耐久度为0时,打木桩结束.\r\n自动挂机存在误差，建议各位少侠挂机后再离线.") : g.default.show(a.getText(629), [ {
flag: 0,
name: a.getText("930")
} ], function() {
g.default.show(a.getText(1609));
});
};
o.prototype.onHookBgUICallBack = function() {
l.MuzhuangModel.openEndWoodBox();
};
o.prototype.requestEnd = function() {
l.MuzhuangModel.removeEndWoodBox();
l.MuzhuangModel.reqEndWoodTr();
};
o.prototype.updateClock = function() {
var t = l.MuzhuangModel.maxTime, e = .001 * (l.MuzhuangModel.serverTime - l.MuzhuangModel.beginTime) + this.totalTime;
e = Math.min(t, e);
var o = Math.floor(e / 3600), i = Math.floor((e - 3600 * o) / 60), s = Math.floor(e % 60), n = i >= 10 ? i.toString() : "0" + i, r = s >= 10 ? s.toString() : "0" + s, c = o >= 10 ? o.toString() : "0" + o;
cc.isValid(this.labelSuss, !0) && (this.labelSuss.getComponent(cc.Label).string = a.getText(860) + c + ":" + n + ":" + r);
};
o.prototype.updatePotExp = function() {
var t = p.SkillTable.getMyRoleArtLv(), e = r.getItem(t, "level").Potential, o = .001 * (l.MuzhuangModel.serverTime - l.MuzhuangModel.beginTime) + this.totalTime, i = l.MuzhuangModel.maxTime;
o = Math.min(i, o);
var s = Math.floor(o / 5);
this.label4.getComponent(cc.Label).string = Math.floor(s * this.woodData.Potential * e) + "";
this.label5.getComponent(cc.Label).string = Math.floor(s * this.woodData.exp * e) + "";
};
o.prototype.updateLoadingBar = function() {
cc.isValid(this.labelTime, !0) && (this.labelTime.getComponent(cc.Label).string = a.getText(615) + ":" + l.MuzhuangModel.remainingFatigue + "/" + this.woodData.Hp);
if (cc.isValid(this.progressBar, !0)) {
var t = l.MuzhuangModel.remainingFatigue / this.woodData.Hp, e = this.progressBar.width;
this.progress.width = t * e;
}
};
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
o.prototype.playerSpineAction = function(t) {
this.spineNode.getComponent(sp.Skeleton).setAnimation(0, t, !0);
};
o.prototype.addSpNode = function(t, e) {
var o = new cc.Node();
o.setAnchorPoint(cc.v2(.5, .5));
o.addComponent(cc.Sprite);
o.setPosition(e);
this.node.addChild(o);
this.setSpriteFrame(o, t);
};
o.prototype.update = function() {
var t = this;
if (this.isCD) {
var e = f.TimeMgr.getSTimestamp(), o = .001 * (e - this.timestamp);
this.timestamp = e;
this.totalTime += o;
this._time += o;
if (this._time >= 5) {
var i = this, s = 0 == this.alternator ? 36 : 37, n = new cc.Node("Labeltext"), r = n.addComponent(cc.Label);
n.opacity = 10;
n.color = cc.color(0, 0, 0, 255);
r.fontSize = 25;
r.lineHeight = 30;
r.string = a.getText(s) + "+";
n.setAnchorPoint(.5, .5);
n.setPosition(cc.v3(0, -20, 1));
this.node.addChild(n);
cc.tween(n).to(2.5, {
position: cc.v3(0, 400)
}).call(function() {
i.node.removeChild(n);
}).start();
cc.tween(n).to(2.5, {
opacity: 255
}, {
easing: "fade"
}).start();
this.alternator = ~this.alternator;
this.updatePotExp();
this._time = 0;
}
this._timeInterval += o;
if (this._timeInterval > 2) {
var c = Math.floor(this._timeInterval / 2);
l.MuzhuangModel.remainingFatigue -= c;
this._timeInterval -= 2 * c;
l.MuzhuangModel.remainingFatigue <= 0 && (l.MuzhuangModel.remainingFatigue = 0);
this.updateLoadingBar();
}
if (0 == l.MuzhuangModel.remainingFatigue) {
this.isCD = !1;
var p = l.MuzhuangModel.maxTime;
.001 * (l.MuzhuangModel.serverTime - l.MuzhuangModel.beginTime) + this.totalTime - p > 2 ? this.requestEnd() : this.scheduleOnce(function() {
t.requestEnd();
}, 2);
}
this.updateClock();
}
};
o.prototype.onDestroy = function() {
this.isCD = !1;
e.prototype.onDestroy.call(this);
l.MuzhuangModel.removeEndWoodBox();
};
o.prototype.onShowInn = function() {
b.InnManageModel.openInn(!0);
};
return n([ M ], o);
}(v.UIComponent);
o.MuzhuangIngUI = B;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/LoginMgr": void 0,
"../../../../scripts/mgrs/SoundMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/InnManageModel": void 0,
"../../../../scripts/models/MuzhuangModel": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/SkillTable": void 0,
"../../../../scripts/models/WorldChatModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../../scripts/utils/MadUtilsTS": void 0,
"../../../../scripts3/model3/RedPacketModel": void 0,
"../../../../scripts3/model3/RogueModel": void 0
} ],