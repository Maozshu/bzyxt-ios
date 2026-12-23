ChatSenderUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3fa28VeRWpFDJSRUIXrM603", "ChatSenderUI");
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
o.ChatSenderUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/AppData"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/models/WorldChatModel"), p = t("../../../scripts/models/GameSaveModel"), h = t("../../../scripts/gui/uicomponents/Alert"), d = t("../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../scripts/models/RoleOtherInfo"), g = t("../../../scripts/mgrs/BundleMgr"), f = t("../../../scripts/core/ui/mgrs/PopUpMgr"), m = t("../../../scripts/mgrs/LayerMgr"), v = t("../../../scripts/core/events/MessageCenter"), y = t("../../../scripts/utils/EvName"), I = t("../../../scripts/models/ChatVSFightModel"), b = t("../../../scripts/models/SwornModel"), C = t("../../../scripts/mgrs/LoginMgr"), _ = t("../../../scripts/models/WeiXinQQModel"), M = t("../../../scripts/mgrs/TimeMgr"), B = t("../../../scripts/models/CrossServiceModel"), N = t("../../../scripts/models/AdModel"), S = t("../../../scripts/models/wSocket/WebSocketModel"), T = t("../../../scripts/models/wSocket/WebSocketFactory"), L = t("../../../scripts/models/HangUpModel"), P = cc._decorator, U = P.ccclass, k = (P.property, 
function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.prefabName = "chats/ChatSenderUI";
t.time = null;
t.btnFB = null;
t.btnDiscord = null;
t.chatOtherNode = null;
t.chatOneselfNode = null;
t.ChatOtherPacket = null;
t.ChatMyPacket = null;
t.dSelfRender = null;
t.dOtherRender = null;
t.friendChatCellNode = null;
t.chatScrowView = null;
t.scrollView = null;
t.btlist = null;
t.listData = [];
t.selectIdx = 0;
t.fightResultState = !1;
t.titleBtn = null;
t.btlist_bt1 = null;
t.btlist_bt2 = null;
t.videoBtn = null;
t.pkBtn = null;
t.friendBtn = null;
t.titleBtn_Background_Label = null;
t.btlist_bt1_Background_Label = null;
t.btlist_bt2_Background_Label = null;
t.curChatFriendData = {};
t.friendBtnTip = null;
t.friendNotify = {};
t.friendChatMap = {};
t.tipLabel = null;
t.tipLabelNode = null;
t.originX = 0;
t.maxWidth = 0;
t.gmBtn = null;
t.list = [];
t.idx = 0;
t.doLoad = !1;
t.tapTapBtn = null;
t.RoleInfoButton = null;
t.roleDressUI = null;
t.taskCareful1 = null;
t.taskCareful2 = null;
t.btnLocal = null;
t.btnCross = null;
t.doubleBtn = null;
t.chatChannel = null;
t.doubleChannel = null;
t.newMsgTip = null;
t.newMsgNum = 0;
t.isEn = !1;
t.isTw = !1;
t.startIndex = 0;
t.endIndex = 0;
t.isScrollLoad = !1;
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
this.isEn = "meple1402" == a.platfStr || "meple1401" == a.platfStr;
this.isTw = "tw" == a.lang;
var t = this.isEn || this.isTw;
this.time = this.getPathByNode("time").getComponent(cc.Label);
this.time.node.active = t;
this.btnFB = this.getPathByNode("btnFB");
this.btnFB.active = t;
this.btnDiscord = this.getPathByNode("btnDiscord");
this.btnDiscord.active = t;
this.chatScrowView = this.getPathByNode("chatScrowView/view/content");
this.scrollView = this.getPathByNode("chatScrowView").getComponent(cc.ScrollView);
var o = new cc.Component.EventHandler();
o.target = this.node;
o.component = "ChatSenderUI";
o.handler = "scrollEventListener";
this.scrollView.scrollEvents.push(o);
this.btlist = this.getPathByNode("btlist");
this.titleBtn = this.getPathByNode("titleBtn");
this.btlist_bt1 = this.getPathByNode("btlist/bt1");
this.btlist_bt2 = this.getPathByNode("btlist/bt2");
this.videoBtn = this.getPathByNode("videoBtn");
this.pkBtn = this.getPathByNode("pkBtn");
this.friendBtn = this.getPathByNode("friendBtn");
this.friendBtnTip = this.getPathByNode("friendBtn/Background/tip");
this.titleBtn_Background_Label = this.getPathByNode("titleBtn/Background/Label");
this.btlist_bt1_Background_Label = this.getPathByNode("btlist/bt1/Background/Label");
this.btlist_bt2_Background_Label = this.getPathByNode("btlist/bt2/Background/Label");
this.gmBtn = this.getPathByNode("GMBtn");
this.gmBtn.active = "tw" != a.lang && cc.sys.platform != cc.sys.BYTEDANCE_GAME && cc.sys.platform != cc.sys.VIVO_GAME;
this.btlist.active = !1;
this.friendBtnTip.active = !1;
this.chatOtherNode = this.getPathByNode("ChatRenderUI");
this.chatOneselfNode = this.getPathByNode("ChatOneSelfRender");
this.friendChatCellNode = this.getPathByNode("FriendCellNode");
this.ChatOtherPacket = this.getPathByNode("ChatOtherPacket");
this.ChatMyPacket = this.getPathByNode("ChatMyPacket");
this.tipLabel = this.getPathByNode("topBg/Label").getComponent(cc.Label);
this.tipLabelNode = this.getPathByNode("topBg/Label");
this.tipLabel.string = "";
this.tapTapBtn = this.getPathByNode("tapTapBtn");
8 == a.platformID ? N.AdModel.isHigherVersion("3.1.1") ? this.tapTapBtn.active = N.AdModel.openTapTap : this.tapTapBtn.active = !1 : this.tapTapBtn.active = N.AdModel.openTapTap;
this.RoleInfoButton = this.getPathByNode("RoleInfoButton");
this.roleDressUI = this.getPathByNode("RoleInfoButton/mask/RoleDressUI");
this.roleDressUI.getComponent("RoleDressUI").setDressData({}, 0, 0);
l.WorldChatModel.reqOpenChatChannel(3 == l.WorldChatModel.curChatType ? "DoubleMajorChannel" : "WorldChannel");
this.testCloseBtnState();
this.taskCareful1 = this.getPathByNode("titleBtn/Background/taskCareful1");
this.taskCareful2 = this.getPathByNode("btlist/bt2/Background/taskCareful2");
this.setFriedChatRed();
this.btnLocal = this.getPathByNode("btnLocal");
this.btnCross = this.getPathByNode("btnCross");
this.doubleBtn = this.getPathByNode("doubleBtn");
this.dSelfRender = this.getPathByNode("DSelfRender");
this.dOtherRender = this.getPathByNode("DOtherRender");
this.chatChannel = this.getPathByNode("chatChannel");
this.doubleChannel = this.getPathByNode("doubleChannel");
this.chatChannel.active = !1;
this.doubleChannel.active = !1;
this.doubleBtn.active = !1;
this.doubleBtn.getChildByName("tip").active = !1;
this.titleBtn.active = !0;
this.newMsgTip = this.getPathByNode("numTip");
};
o.prototype.setFriedChatRed = function() {
if (0 == this.selectIdx) {
this.taskCareful1.active = u.RoleOtherInfo.isFriendChatRed;
this.taskCareful2.active = u.RoleOtherInfo.isFriendChatRed;
} else if (1 == this.selectIdx) {
this.taskCareful1.active = !1;
this.taskCareful2.active = u.RoleOtherInfo.isFriendChatRed;
} else if (2 == this.selectIdx) {
this.taskCareful1.active = u.RoleOtherInfo.isFriendChatRed;
this.taskCareful2.active = !1;
} else if (3 == this.selectIdx) {
this.taskCareful1.active = !1;
this.taskCareful2.active = !1;
}
};
o.prototype.testCloseBtnState = function() {};
o.prototype.scrollEventListener = function(t, e) {
if (e == cc.ScrollView.EventType.SCROLL_TO_TOP) {
if (!this.doLoad && this.startIndex > 0) {
this.endIndex = Math.max(0, this.startIndex - 1);
this.startIndex = Math.max(0, this.startIndex - 20);
this.idx = this.startIndex;
this.isScrollLoad = !0;
this.doLoad = !0;
}
} else e == cc.ScrollView.EventType.SCROLL_TO_BOTTOM && this.ctrlMsgTip(0);
};
o.prototype.ctrlMsgTip = function(t) {
var e;
if (t > 0) {
this.newMsgNum += t;
this.newMsgTip.active = !0;
} else {
this.newMsgNum = 0;
this.newMsgTip.active = !1;
}
var o = null === (e = this.newMsgTip.getChildByName("num")) || void 0 === e ? void 0 : e.getComponent(cc.Label);
o && (o.string = this.newMsgNum.toString());
};
o.prototype.start = function() {
this.listData = [];
this.selectIdx = 0;
T.WebSocketFactory.isCrossChat() && (this.selectIdx = 3 == l.WorldChatModel.curChatType ? 5 : 4);
this.onSingleChange();
this.fightResultState = !1;
this.addButtonListen(this.btnFB, this, this.onClickBtnFB);
this.addButtonListen(this.btnDiscord, this, this.onClickBtnDiscord);
this.addButtonListen(this.titleBtn, this, this.onChangeTitleEvent);
this.addButtonListen(this.btlist_bt1, this, this.onSelectBtn1Event);
this.addButtonListen(this.btlist_bt2, this, this.onSelectBtn2Event);
this.addButtonListen(this.videoBtn, this, this.onVideoEvent);
this.addButtonListen(this.pkBtn, this, this.onOpenPkEvent);
this.addButtonListen(this.friendBtn, this, this.onOpenFriednListEvent);
this.addButtonListen(this.gmBtn, this, this.onOpenGMEvent);
this.addButtonListen(this.tapTapBtn, this, this.onOpenTapEvent);
this.addButtonListen(this.RoleInfoButton, this, this.onOpenRoleInfoEvent, 0, 500);
this.addButtonListen(this.btnLocal, this, this.onClickLocal);
this.addButtonListen(this.btnCross, this, this.onClickCross);
this.addButtonListen(this.doubleBtn, this, this.onClickDouble);
this.addButtonListen(this.chatChannel, this, this.onChangeChannel, 0);
this.addButtonListen(this.doubleChannel, this, this.onChangeChannel, 1);
this.addButtonListen(this.newMsgTip, this, this.onClickNewMsgTip);
p.GameSaveModel.reqScrollChat();
this.ctrlMsgTip(0);
};
o.prototype.onClickCross = function() {
T.WebSocketFactory.isCrossChat() || B.CrossServiceModel.reqChangeWorldServer();
};
o.prototype.onClickLocal = function() {
if (T.WebSocketFactory.isCrossChat()) {
B.CrossServiceModel.restoreLocalServer();
T.WebSocketFactory.closeSocket();
S.WebSocketModel.openSocketNet("chat");
}
};
o.prototype.onClickBtnFB = function() {
this.isEn ? cc.sys.openURL("https://www.facebook.com/MemeHeroesEN") : this.isTw && cc.sys.openURL("https://www.facebook.com/fablesofjianghu");
};
o.prototype.onClickBtnDiscord = function() {
this.isEn ? cc.sys.openURL("https://discord.gg/r7mVySaE3H") : this.isTw && cc.sys.openURL("https://discord.gg/StQRGursCH");
};
o.prototype.onOpenTapEvent = function() {
C.LoginMgr.openTapEnter();
};
o.prototype.onOpenRoleInfoEvent = function() {
B.CrossServiceModel.needLocalUrlAndPort(function() {
b.SwornModel.reqFriendIdFind(d.RoleBaseInfo.roleID);
});
};
o.prototype.onOpenGMEvent = function() {
cc.sys.platform == cc.sys.WECHAT_GAME ? _.WeiXinQQModel.createContact() : Promise.resolve().then(function() {
return t("../../../scripts/mgrs/BattleMgr");
}).then(function(t) {
t.BattleMgr.inBattle ? h.default.show(r.getText(3143)) : B.CrossServiceModel.needLocalUrlAndPort(function() {
C.LoginMgr.openCustomerSystem(!0);
});
});
};
o.prototype.onOpenFriednListEvent = function() {
this.clickChangeChannel(2);
};
o.prototype.onVideoEvent = function() {
Promise.resolve().then(function() {
return t("../../../scripts/mgrs/BattleMgr");
}).then(function(t) {
t.BattleMgr.inBattle ? h.default.show(r.getText(3143)) : v.MessageCenter.dispatch(y.EvName.CHAT_CHECK_VIDEO);
});
};
o.prototype.onOpenPkEvent = function() {
Promise.resolve().then(function() {
return t("../../../scripts/models/CrossServiceModel");
}).then(function(t) {
t.CrossServiceModel.isEnterCrossServer() || I.ChatVSFightModel.reqChatPkSrver();
});
};
o.prototype.onChangeTitleEvent = function() {
if (this.btlist.active) this.btlist.active = !1; else {
this.btlist.active = !0;
this.changeBtTitleName();
}
};
o.prototype.onSelectBtn1Event = function() {
var t = 0 == this.selectIdx ? 1 : 0;
this.clickChangeChannel(t);
};
o.prototype.onSelectBtn2Event = function() {
var t = 2 == this.selectIdx || 3 == this.selectIdx ? 1 : 2;
this.clickChangeChannel(t);
};
o.prototype.hideBtns = function() {
this.videoBtn.active = 2 != this.selectIdx;
this.pkBtn.active = 2 != this.selectIdx && 4 != this.selectIdx && 5 != this.selectIdx;
this.friendBtn.active = 3 == this.selectIdx;
this.testCloseBtnState();
};
o.prototype.switchChannel = function() {
if (2 == this.selectIdx) {
b.SwornModel.reqFriendList(1);
l.WorldChatModel.reqOpenChatChannel("PrivateChannel");
} else if (4 == this.selectIdx) l.WorldChatModel.reqOpenChatChannel("WorldChannel"); else if (5 == this.selectIdx) l.WorldChatModel.reqOpenChatChannel("DoubleMajorChannel"); else {
this.fightResultState = 1 == this.selectIdx;
l.WorldChatModel.reqOpenChatChannel("WorldChannel");
}
v.MessageCenter.dispatch(y.EvName.CHANGE_CHAT_TYPE, this.selectIdx);
};
o.prototype.clickChangeChannel = function(t) {
this.selectIdx = t;
3 == this.selectIdx && b.SwornModel.setChatRedData(l.WorldChatModel.curFriendId, 1);
this.selectIdx < 3 && (this.titleBtn_Background_Label.getComponent(cc.Label).string = r.getText({
0: 1482,
1: 3217,
2: 4758
}[this.selectIdx]));
if (this.selectIdx > 3) {
this.chatChannel.getChildByName("checkMark").active = 4 == this.selectIdx;
this.doubleChannel.getChildByName("checkMark").active = 5 == this.selectIdx;
this.doubleBtn.active = 5 == this.selectIdx;
}
this.btlist.active = !1;
this.setFriedChatRed();
this.hideBtns();
this.ctrlMsgTip(0);
this.listData = [];
this.chatScrowView.removeAllChildren(!1);
this.switchChannel();
};
o.prototype.onSingleChange = function() {
var t = 4 == this.selectIdx || 5 == this.selectIdx;
this.btnCross.getChildByName("checkMark").active = t;
this.btnLocal.getChildByName("checkMark").active = !t;
this.chatChannel.active = t;
this.doubleChannel.active = t;
this.chatChannel.getChildByName("checkMark").active = 4 == this.selectIdx;
this.doubleChannel.getChildByName("checkMark").active = 5 == this.selectIdx;
this.titleBtn.active = !t;
this.btlist.active = !1;
this.doubleBtn.active = 5 == this.selectIdx;
this.fightResultState = !1;
this.hideBtns();
this.ctrlMsgTip(0);
this.listData.length = 0;
this.chatScrowView.removeAllChildren(!1);
v.MessageCenter.dispatch(y.EvName.CHANGE_CHAT_TYPE, this.selectIdx);
};
o.prototype.changeBtTitleName = function() {
var t = 1482, e = 3217;
if (0 == this.selectIdx) {
t = 3217;
e = 4758;
} else if (1 == this.selectIdx) {
t = 1482;
e = 4758;
}
this.btlist_bt1_Background_Label.getComponent(cc.Label).string = r.getText(t);
this.btlist_bt2_Background_Label.getComponent(cc.Label).string = r.getText(e);
};
o.prototype.onChatMsgEvent = function(t, e) {
var o = e;
if (2 != this.selectIdx && (!d.RoleBaseInfo.forbbidentMap.hasOwnProperty(o.SenderName) || this.judgeRedPacketReg(o.SendContext))) {
5 == this.selectIdx && this.beforeShowNewItem(e);
this.insertPushItem(e);
this.scrollView.getScrollOffset().y;
o.SenderId != d.RoleBaseInfo.roleID && this.scrollView.getMaxScrollOffset().y - this.scrollView.getScrollOffset().y > 50 && this.ctrlMsgTip(1);
}
};
o.prototype.onForbidEvent = function(t, e) {
var o = d.RoleBaseInfo.forbbidentMap;
o.hasOwnProperty(e) || (o[e] = 1);
};
o.prototype.onChatTipOffEvent = function(t, e) {
this.friendNotify[e] = !0;
this.friendBtnTip.active = !0;
l.WorldChatModel.tipOff(e);
};
o.prototype.onChatTipOnEvent = function() {};
o.prototype.onScrollScreenEvent = function(t, e) {
this.tipLabel.string = e;
this.tipLabel._forceUpdateRenderData();
this.tipLabelNode = this.getPathByNode("topBg/Label");
this.originX = this.tipLabelNode.position.x;
this.maxWidth = this.tipLabel.node.width;
};
o.prototype.update = function(t) {
var e = M.TimeMgr.getSTByDate(), o = new Date(e), i = o.getHours(), s = o.getMinutes(), n = (i < 10 ? "0" : "") + i + ":" + (s < 10 ? "0" : "") + s;
this.isEn ? this.time.string = "Server Time: " + n : this.isTw && (this.time.string = "伺服器時間 " + n);
if (this.tipLabel.string.length) {
var r = this.tipLabelNode.position;
if (r.x < -this.maxWidth) this.tipLabelNode.setPosition(this.originX, r.y); else {
var a = r.x - 100 * t;
this.tipLabelNode.setPosition(a, r.y);
}
}
if (this.doLoad && this.idx <= this.endIndex && this.idx < this.list.length) {
this.insertPushItem(this.list[this.idx], !1, !0);
this.idx++;
} else if (this.doLoad) {
this.doLoad = !1;
this.isScrollLoad = !1;
this.chatScrowView.anchorY = 1;
this.autoScroll();
}
};
o.prototype.onChatListEvent = function(t, e) {
this.ctrlMsgTip(0);
this.list.length = 0;
if (2 != this.selectIdx && this.chatOtherNode && this.chatOneselfNode) {
this.scrollView.stopAutoScroll();
this.chatScrowView.destroyAllChildren();
this.chatScrowView.anchorY = 0;
for (var o in e) this.list.push(e[o]);
this.doLoad = !0;
this.startIndex = Math.max(this.list.length - 25, 0);
this.idx = this.startIndex;
this.endIndex = this.list.length - 1;
}
};
o.prototype.autoScroll = function() {
this.chatScrowView.getComponent(cc.Layout).updateLayout();
this.chatScrowView.height > this.chatScrowView.parent.height ? this.scrollView.scrollToBottom() : this.scrollView.scrollToTop();
};
o.prototype.isHaveMyId = function(t) {
for (var e = JSON.parse(t.replace("[/red]", "").replace("[red]", "")).role_id_list, o = 0; o < e.length; o++) if (e[o] == d.RoleBaseInfo.roleID) return !0;
return !1;
};
o.prototype.insertPushItem = function(e, o, i) {
var s = this;
void 0 === o && (o = !0);
void 0 === i && (i = !1);
var n = null, r = !1, a = this.scrollView.getMaxScrollOffset().y - this.scrollView.getScrollOffset().y < 50;
if (e.hasOwnProperty("SendContext")) {
if (this.judgeRegState(e.SendContext)) {
var c = this.regStringToJsonFunc(e.SendContext);
if (this.fightResultState) {
n = cc.instantiate(this.chatOtherNode);
this.chatScrowView.addChild(n);
n.addComponent("CellSystemRender").setDatas(e.SenderName, c, this.fightResultState, e);
}
} else if (this.judgeRegStateOne(e.SendContext)) {
if (this.fightResultState) {
var l = this.regPowerJsonFunc(e.SendContext);
n = cc.instantiate(this.chatOtherNode);
this.chatScrowView.addChild(n);
n.addComponent("PowerSystemRender").setDatas(l);
r = !0;
}
} else if (this.judgeRedPacketReg(e.SendContext)) {
if (!(i && this.isScrollLoad && this.isHaveMyId(e.SendContext))) {
(n = e.SenderName == d.RoleBaseInfo.userName ? cc.instantiate(this.ChatMyPacket) : cc.instantiate(this.ChatOtherPacket)).addComponent("ChatPacketItem").setData(e);
this.chatScrowView.addChild(n);
}
} else if (this.judgeRegDouble(e.SendContext)) {
var p = d.RoleBaseInfo.roleID == e.SenderId;
n = cc.instantiate(p ? this.dSelfRender : this.dOtherRender);
this.chatScrowView.addChild(n);
n.addComponent(p ? "DSelfRender" : "DOtherRender").setDatas(e, this.regDoubleJsonFunc(e.SendContext));
} else if (e.SenderName == d.RoleBaseInfo.userName) {
n = cc.instantiate(this.chatOneselfNode);
this.chatScrowView.addChild(n);
n.addComponent("ChatOneSelfRender").setDatas(e);
r = !0;
} else if (!d.RoleBaseInfo.forbbidentMap.hasOwnProperty(e.SenderName)) {
n = cc.instantiate(this.chatOtherNode);
this.chatScrowView.addChild(n);
n.addComponent("ChatRenderUI").setDatas(e);
}
i && n && (n.zIndex = -1e3 + this.idx);
Promise.resolve().then(function() {
return t("../../../scripts3/model3/RedPacketModel");
}).then(function(t) {
var i = !1;
if (r && t.RedPacketModel.thankStr == e.SendContext) {
i = !1;
t.RedPacketModel.thankStr = "";
} else i = o && (r || a);
i && s.autoScroll();
});
}
};
o.prototype.judgeRedPacketReg = function(t) {
return /\[red\](.+?)\[\/red\]/g.test(t);
};
o.prototype.judgeRegState = function(t) {
return /\[bbr\](.+?)\[\/bbr\]/g.test(t);
};
o.prototype.judgeRegStateOne = function(t) {
return /\[upl\](.+?)\[\/upl\]/g.test(t);
};
o.prototype.judgeRegDouble = function(t) {
return /\[dm\](.+?)\[\/dm\]/g.test(t);
};
o.prototype.regPowerJsonFunc = function(t) {
var e = t.replace("[/upl]", "").replace("[upl]", "");
return JSON.parse(e);
};
o.prototype.regStringToJsonFunc = function(t) {
var e = t.replace("[/bbr]", "").replace("[bbr]", "");
return JSON.parse(e);
};
o.prototype.regDoubleJsonFunc = function(t) {
var e = t.replace("[/dm]", "").replace("[dm]", "");
return JSON.parse(e);
};
o.prototype.friendListCallBack = function(t, e) {
this.ctrlMsgTip(0);
var o = e, i = [];
this.list.length = 0;
this.startIndex = 0;
if (o.hasOwnProperty("friendList")) for (var s in o.friendList) {
var n = o.friendList[s];
n.on = !1;
i.push(n);
}
this.listData = i;
this.chatScrowView.removeAllChildren(!1);
this.friendChatMap = {};
if (this.friendChatCellNode) for (var r = 0; r < this.listData.length; r++) {
var a = cc.instantiate(this.friendChatCellNode);
this.chatScrowView.addChild(a);
a.addComponent("FriendCellNode").setDatas(this.listData[r], this.friendNotify[this.listData[r].friendId]);
this.friendChatMap[this.listData[r].friendId] = a;
}
};
o.prototype.friendChatCallBack = function(t, e) {
this.ctrlMsgTip(0);
this.curChatFriendData = e;
this.titleBtn_Background_Label.getComponent(cc.Label).string = u.RoleOtherInfo.changeInputWordStr(e.friendName);
l.WorldChatModel.selectPrivateChatId(e.friendId);
this.chatScrowView.removeAllChildren(!1);
var o = [];
this.list.length = 0;
this.startIndex = 0;
l.WorldChatModel.friendChatData.hasOwnProperty(e.friendId) && (o = l.WorldChatModel.friendChatData[e.friendId].chatAy);
this.selectIdx = 3;
this.listData = o;
this.friendBtn.active = !0;
for (var i = 0; i < o.length; i++) this.insertPushItem(o[i], !1);
this.autoScroll();
delete this.friendNotify[e.friendId];
for (var s in this.friendNotify) return;
this.friendBtnTip.active = !1;
};
o.prototype.chatPKCallBack = function() {
B.CrossServiceModel.isEnterCrossServer() || I.ChatVSFightModel.reqChatPkSrver();
};
o.prototype.addEventListeners = function() {
v.MessageCenter.on(y.EvName.CHATMSGEVENT, this.onChatMsgEvent, this);
v.MessageCenter.on(y.EvName.FORDDIDENT_EVENT, this.onForbidEvent, this);
v.MessageCenter.on(y.EvName.TIP_OFF_EVENT, this.onChatTipOffEvent, this);
v.MessageCenter.on(y.EvName.CHATSCROLL_EVENT, this.onScrollScreenEvent, this);
v.MessageCenter.on(y.EvName.GET_CHAT_FRIEND_LIST, this.friendListCallBack, this);
v.MessageCenter.on(y.EvName.SELECT_FRIEND_CHAT, this.friendChatCallBack, this);
v.MessageCenter.on(y.EvName.OPEN_READYUI_EVENT, this.chatPKCallBack, this);
v.MessageCenter.on(y.EvName.FINS_FRIENDID, this.findFriendCallBack, this);
v.MessageCenter.on(y.EvName.CHATMSGLISTEVENT, this.onChatListEvent, this);
v.MessageCenter.on(y.EvName.FRIEND_MESSAGE_NOTIFY, this.friendMessageNotify, this);
v.MessageCenter.on(y.EvName.SET_FRIEND_CHAT_RED, this.onSetFriendChatRed, this);
v.MessageCenter.on(y.EvName.OPEN_CROSS_CHAT, this.onOpenCrossChat, this);
v.MessageCenter.on(y.EvName.BACK_LOCAL_CHAT, this.onBackLocalChat, this);
v.MessageCenter.on(y.EvName.CHAT_DOUBLE_RED_TIP, this.onChatDoubleRed, this);
v.MessageCenter.on(y.EvName.DOUBLE_APPLY_RESULT, this.onDoubleApply, this);
};
o.prototype.removeEventListeners = function() {
v.MessageCenter.off(y.EvName.CHATMSGEVENT, this.onChatMsgEvent, this);
v.MessageCenter.off(y.EvName.FORDDIDENT_EVENT, this.onForbidEvent, this);
v.MessageCenter.off(y.EvName.TIP_OFF_EVENT, this.onChatTipOffEvent, this);
v.MessageCenter.off(y.EvName.CHATSCROLL_EVENT, this.onScrollScreenEvent, this);
v.MessageCenter.off(y.EvName.GET_CHAT_FRIEND_LIST, this.friendListCallBack, this);
v.MessageCenter.off(y.EvName.SELECT_FRIEND_CHAT, this.friendChatCallBack, this);
v.MessageCenter.off(y.EvName.OPEN_READYUI_EVENT, this.chatPKCallBack, this);
v.MessageCenter.off(y.EvName.FINS_FRIENDID, this.findFriendCallBack, this);
v.MessageCenter.off(y.EvName.CHATMSGLISTEVENT, this.onChatListEvent, this);
v.MessageCenter.off(y.EvName.FRIEND_MESSAGE_NOTIFY, this.friendMessageNotify, this);
v.MessageCenter.off(y.EvName.SET_FRIEND_CHAT_RED, this.onSetFriendChatRed, this);
v.MessageCenter.off(y.EvName.OPEN_CROSS_CHAT, this.onOpenCrossChat, this);
v.MessageCenter.off(y.EvName.BACK_LOCAL_CHAT, this.onBackLocalChat, this);
v.MessageCenter.off(y.EvName.CHAT_DOUBLE_RED_TIP, this.onChatDoubleRed, this);
v.MessageCenter.off(y.EvName.DOUBLE_APPLY_RESULT, this.onDoubleApply, this);
};
o.prototype.onDoubleApply = function(t, e) {
for (var o = this.chatScrowView.children, i = 0; i < o.length; i++) {
var s = o[i].getComponent("DOtherRender");
null == s || s.onInviteResult(e);
}
};
o.prototype.onChatDoubleRed = function() {
this.doubleBtn.getChildByName("tip").active = !0;
};
o.prototype.onBackLocalChat = function() {
this.selectIdx = 0;
this.onSingleChange();
};
o.prototype.onOpenCrossChat = function() {
this.selectIdx = 4;
this.onSingleChange();
};
o.prototype.onSetFriendChatRed = function() {
this.setFriedChatRed();
};
o.prototype.friendMessageNotify = function(t, e) {
2 == this.selectIdx && this.friendChatMap.hasOwnProperty(e) && this.friendChatMap[e].getComponent("FriendCellNode").setShowTip();
};
o.prototype.findFriendCallBack = function(t, e) {
var o = this;
1 == e.eRet && g.default.prefabs.load("comUI/RoleInfoUI", cc.Prefab, function(t, i) {
var s = cc.instantiate(i);
f.PopUpMgr.addPopUp(s, m.LayerMgr.popUpLayer1, 1, !0);
e && e.ohterInfo.id == d.RoleBaseInfo.roleID || T.WebSocketFactory.isCrossChat() && e && e.ohterInfo.id == B.CrossServiceModel.oldUID ? s.addComponent("RoleInfoUI").setData(e) : !o.btnCross.active || 4 != o.selectIdx && 5 != o.selectIdx ? s.addComponent("NearPlayerInfo").setBtns(e, 1) : s.addComponent("CrossPlayerInfo").setBtns(e, 1);
});
};
o.prototype.onClickNewMsgTip = function() {
this.scrollView.stopAutoScroll();
this.scrollView.scrollToBottom();
this.ctrlMsgTip(0);
};
o.prototype.onChangeChannel = function(t) {
switch (t.node.tag1) {
case 1:
this.clickChangeChannel(5);
break;

default:
this.clickChangeChannel(4);
}
};
o.prototype.onClickDouble = function() {
if (L.HangUpModel.isBreaking) if (L.HangUpModel.isDouble) h.default.show(r.getText(6015411)); else {
this.doubleBtn.getChildByName("tip").active = !1;
Promise.resolve().then(function() {
return t("../../../scripts3/model3/ChatModelEx");
}).then(function(t) {
t.ChatModelEx.reqGetApplyList();
});
} else h.default.show(r.getText(6015411));
};
o.prototype.beforeShowNewItem = function(t) {
for (var e = this.chatScrowView.children, o = 0; o < e.length; o++) {
var i = e[o].getComponent("DOtherRender");
null == i || i.checkNew(t.SenderId);
}
};
return n([ U ], o);
}(c.UIComponent));
o.ChatSenderUI = k;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BattleMgr": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/LoginMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/AdModel": void 0,
"../../../scripts/models/ChatVSFightModel": void 0,
"../../../scripts/models/CrossServiceModel": void 0,
"../../../scripts/models/GameSaveModel": void 0,
"../../../scripts/models/HangUpModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SwornModel": void 0,
"../../../scripts/models/WeiXinQQModel": void 0,
"../../../scripts/models/WorldChatModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/models/wSocket/WebSocketFactory": void 0,
"../../../scripts/models/wSocket/WebSocketModel": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts3/model3/ChatModelEx": void 0,
"../../../scripts3/model3/RedPacketModel": void 0
} ],