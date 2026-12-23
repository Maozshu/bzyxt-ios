TeamChatUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3e318ryZxlMnbd3OrTb+UN/", "TeamChatUI");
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
o.TeamChatUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/mgrs/BundleMgr"), p = t("../../../scripts/models/WorldChatModel"), h = t("../../../scripts/models/CopyTeamModel"), d = t("../../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../../scripts/gui/uicomponents/Alert"), g = t("../../../scripts/mgrs/TimeMgr"), f = t("../../../scripts/models/RoleOtherInfo"), m = t("../../../scripts/models/vos/RoleBaseInfo"), v = t("../../../scripts/net/Net"), y = t("../../../scripts/core/events/MessageCenter"), I = t("../../../scripts/utils/EvName"), b = t("../../../scripts/mgrs/LocalStorageMgr"), C = t("../../../scripts/mgrs/LayerMgr"), _ = t("../../../scripts/net/HttpConst"), M = t("../../../scripts/models/CopyFightModel"), B = t("../../../scripts/core/libs/GIFSprite"), N = t("../../../scripts/gameconfigs/AppData"), S = t("../../../scripts/models/MultiPlayerModel"), T = cc._decorator, L = T.ccclass, P = T.property, U = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.prefabName = "fuben/chat";
t.chatType = 0;
t.allListNode = [];
t.chatTime = 0;
t.chatOtherNode = null;
t.chatOneselfNode = null;
t.ChatMyPacket = null;
t.ChatOtherPacket = null;
t.scroll = null;
t.listView = null;
t.frame3_1_tanmu = null;
t.channel = [];
t.redPacket = null;
t.editor_0 = null;
t.messageBg = null;
t.editor_1 = null;
t.quickBtn = null;
t.container = null;
t.asset = null;
t.content = null;
t.itemTemplate = null;
t.tanmu = null;
t.teamChatting = !1;
t.openScene = 0;
t.maskItem = null;
t.maskA = null;
t.maskB = null;
t.gContainer = null;
t.layout = null;
t.inited = !1;
t.startIndex = 0;
t.endIndex = 0;
t.doLoad = !1;
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
this.tanmu = this.getPathByNode("frame3_1/tanmu");
this.content.removeAllChildren(!1);
for (var t = this.asset.getSpriteFrames(), o = [ "831", "830", "829", "828", "827", "826", "825", "824", "823", "834" ], i = 0; i < t.length; i++) {
var s = cc.instantiate(this.itemTemplate), n = s.getChildByName("icon").getComponent(cc.Sprite);
n && (n.spriteFrame = t[i]);
this.addButtonListen(s, this, this.onClickExpression, "/" + r.getText(o[i]));
this.content.addChild(s);
}
this.frame3_1_tanmu.isChecked = b.LocalStorageMgr.getItem(this.danmuKey);
this.checkTeamChatting(!1);
this.itemTemplate.removeFromParent(!1);
this.scroll.node.on("scroll-to-top", this.onScrollToTop, this);
this.maskA = this.getPathByNode("frame3_1/mask");
this.maskB = this.getPathByNode("mask");
this.gContainer = this.getPathByNode("frame3_1/bg/container");
this.layout = this.getPathByNode("frame3_1/bg/layout");
this.addButtonListen(this.maskA, this, this.onClickEmpty);
this.addButtonListen(this.maskB, this, this.onClickEmpty);
this.initPngs();
};
o.prototype.onScrollToTop = function() {
if (!this.doLoad && this.startIndex > 0) {
this.endIndex = Math.max(0, this.startIndex - 1);
this.startIndex = Math.max(0, this.startIndex - 20);
this.insertItems(this.worldList.slice(this.startIndex, this.endIndex + 1), !0);
}
};
o.prototype.addEventListeners = function() {
y.MessageCenter.on(I.EvName.STC_WORLD_HISTORY_CHAT_EVENT, this.worldHistoryChatMsg, this);
y.MessageCenter.on(I.EvName.STC_CHANNEL_CHAT_EVENT, this.showNotifyChatMsg, this);
y.MessageCenter.on(I.EvName.FINS_FRIENDID, this.findFriendCallBack, this);
y.MessageCenter.on(_.HttpConst.STC_CHAT_CHANNEL_RES, this.onEnterChannel, this);
y.MessageCenter.on(I.EvName.OPEN_FORDDIDENT_EVENT, this.onForbidEvent, this);
y.MessageCenter.on(I.EvName.FORDDIDENT_EVENT, this.onForbidEventRoleData, this);
y.MessageCenter.on(I.EvName.CLOSE_TEAM_CHAT_UI, this.onCloseUIEvent, this);
y.MessageCenter.on(I.EvName.SET_RED_PACKET, this.onSetRedPacket, this);
};
o.prototype.removeEventListeners = function() {
y.MessageCenter.off(I.EvName.STC_WORLD_HISTORY_CHAT_EVENT, this.worldHistoryChatMsg, this);
y.MessageCenter.off(I.EvName.STC_CHANNEL_CHAT_EVENT, this.showNotifyChatMsg, this);
y.MessageCenter.off(I.EvName.FINS_FRIENDID, this.findFriendCallBack, this);
y.MessageCenter.off(_.HttpConst.STC_CHAT_CHANNEL_RES, this.onEnterChannel, this);
y.MessageCenter.off(I.EvName.OPEN_FORDDIDENT_EVENT, this.onForbidEvent, this);
y.MessageCenter.off(I.EvName.FORDDIDENT_EVENT, this.onForbidEventRoleData, this);
y.MessageCenter.off(I.EvName.CLOSE_TEAM_CHAT_UI, this.onCloseUIEvent, this);
y.MessageCenter.off(I.EvName.SET_RED_PACKET, this.onSetRedPacket, this);
};
o.prototype.onSetRedPacket = function() {
var e = this;
Promise.resolve().then(function() {
return t("../../../scripts3/model3/RedPacketModel");
}).then(function(t) {
t.RedPacketModel.setRedPacket(e.redPacket);
});
};
o.prototype.setData = function(e) {
var o = this;
this.openScene = e;
this.channel[0].node.active = this.openScene > 1;
var i = h.CopyTeamModel.teamBrief.hasOwnProperty("TeamId") ? 0 : 1;
this.redPacket = this.channel[2].node.getChildByName("redPacket");
if (3 == this.openScene) {
this.tanmu.active = !1;
this.channel[0].node.active = !0;
this.channel[0].node.getComponentInChildren(cc.Label).string = r.getText(1480);
this.channel[1].node.active = !1;
this.channel[2].node.active = !1;
i = 0;
}
if (4 == this.openScene) {
this.tanmu.active = !0;
this.channel[0].node.active = !1;
this.channel[1].node.active = !1;
this.channel[2].node.active = !1;
this.channel[3].node.active = !0;
this.channel[3].node.getComponentInChildren(cc.Label).string = r.getText(6043);
this.channel[4].node.active = !0;
this.redPacket = this.channel[4].node.getChildByName("redPacket");
this.channel[4].node.getComponentInChildren(cc.Label).string = r.getText(1480);
i = 3;
}
if (2 == this.openScene && 99 == M.CopyFightModel.copyType) {
this.tanmu.active = !1;
S.MultiPlayerModel.wulinMgr.isInTeam() && (i = 0);
}
this.changeChatType(i);
for (var s in this.channel) {
var n = this.channel[s];
n.interactable = !0;
n.node.targetOff("click");
n.node.on("click", function(t) {
o.changeChatType(o.channel.indexOf(t));
});
}
Promise.resolve().then(function() {
return t("../../../scripts3/model3/RedPacketModel");
}).then(function(t) {
t.RedPacketModel.setRedPacket(o.redPacket);
});
};
o.prototype.changeChatType = function(t) {
this.teamChatting = !1;
if (1 == t) 3 == this.openScene ? p.WorldChatModel.reqOpenChatChannel("WorldChannel") : p.WorldChatModel.reqOpenChatChannel("SceneChannel"); else if (2 == t) p.WorldChatModel.reqOpenChatChannel("WorldChannel"); else if (0 == t) if (3 == this.openScene) p.WorldChatModel.reqOpenChatChannel("WorldChannel"); else if (99 == M.CopyFightModel.copyType) if (S.MultiPlayerModel.wulinMgr.isInTeam()) p.WorldChatModel.reqOpenChatChannel("WuLinTeamChannel"); else {
this.channel[0].isChecked = !0;
this.chatType = 0;
this.listView.removeAllChildren(!1);
} else {
if (h.CopyTeamModel.teamBrief.hasOwnProperty("TeamId")) p.WorldChatModel.reqOpenChatChannel("TeamChannel"); else {
this.channel[0].isChecked = !0;
this.chatType = 0;
this.listView.removeAllChildren(!1);
}
this.teamChatting = !0;
} else 3 == t ? p.WorldChatModel.reqOpenChatChannel("SceneChannel") : 4 == t && p.WorldChatModel.reqOpenChatChannel("WorldChannel");
this.checkTeamChatting(this.teamChatting);
};
o.prototype.onEnterChannel = function(t, e) {
var o = v.Net.getMessageEnumValue("ChatChannel");
switch (e.chatChannel) {
case o.WorldChannel:
4 == this.openScene ? this.channel[4].isChecked = !0 : 3 == this.openScene ? this.channel[0].isChecked = !0 : this.channel[2].isChecked = !0;
this.chatType = 2;
break;

case o.SceneChannel:
4 == this.openScene ? this.channel[3].isChecked = !0 : this.channel[1].isChecked = !0;
this.chatType = 1;
break;

case o.TeamChannel:
this.channel[0].isChecked = !0;
this.chatType = 0;
break;

case o.WuLinTeamChannel:
this.channel[0].isChecked = !0;
this.chatType = 3;
}
};
o.prototype.onQuickBtn = function() {
this.container.active = !1;
var t = !this.messageBg.active;
this.messageBg.active = t;
this.maskA.active = t;
this.maskB.active = t;
};
o.prototype.onExpressBtn = function() {
this.messageBg.active = !1;
var t = !this.container.active;
this.container.active = t;
this.maskA.active = t;
this.maskB.active = t;
};
o.prototype.onSelectWords = function(t, e) {
var o = Number(e);
this.editor_1.string = r.getText([ 4969, 4970, 4971, 4972, 4973, 4974, 4975, 4976 ][o]);
};
o.prototype.onClickExpression = function(t) {
(this.teamChatting ? this.editor_1 : this.editor_0).string += t.target.tag1;
this.container.active = !1;
};
Object.defineProperty(o.prototype, "danmuKey", {
get: function() {
return "danmu";
},
enumerable: !1,
configurable: !0
});
o.prototype.onTanCallBack = function(t) {
t.isChecked ? b.LocalStorageMgr.setItem(this.danmuKey, 1) : b.LocalStorageMgr.removeItem(this.danmuKey);
y.MessageCenter.dispatch(I.EvName.SET_DANMU_STATE_EVENT, t.isChecked);
};
o.prototype.onCloseCallBack = function() {
d.PopUpMgr.removePopUp(this.node);
p.WorldChatModel.reqCloseAllChat();
};
o.prototype.onSendChatMsg = function() {
var t = this.teamChatting ? this.editor_1 : this.editor_0;
if (0 != this.chatType || 1 == this.openScene || h.CopyTeamModel.teamBrief.hasOwnProperty("TeamId")) if (3 != this.chatType || S.MultiPlayerModel.wulinMgr.isInTeam()) {
var e = g.TimeMgr.getSTimestamp(), o = e - f.RoleOtherInfo.curGameT;
if (0 == this.chatType) {
if (o < 1e3) {
u.default.show(r.getText("924"));
return;
}
} else if (e - this.chatTime < 5e3) {
u.default.show(r.getText("924"));
return;
}
var i = t.string;
if (0 != (i = p.WorldChatModel.removeBlockStringFunc(i)).length) if (i.length > t.maxLength) u.default.show(r.getText("4235")); else {
f.RoleOtherInfo.curGameT = g.TimeMgr.getSTimestamp();
0 != this.chatType && (this.chatTime = f.RoleOtherInfo.curGameT);
var s = a.filterWords(i);
s = f.RoleOtherInfo.changeInputWordStr(s);
p.WorldChatModel.reqChannelChatMsg(0, "s/" + s);
t.string = "";
this.checkTeamChatting(this.teamChatting);
} else u.default.show(r.getText(879));
} else u.default.show(r.getText(3424)); else 3 != this.openScene && 4 != this.openScene && u.default.show(r.getText("3424"));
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
o.prototype.regPowerJsonFunc = function(t) {
var e = t.replace("[/upl]", "").replace("[upl]", "");
return JSON.parse(e);
};
o.prototype.regStringToJsonFunc = function(t) {
var e = t.replace("[/bbr]", "").replace("[bbr]", "");
return JSON.parse(e);
};
o.prototype.showNotifyChatMsg = function(t, e) {
var o = !1, i = this.scroll.getScrollOffset().y == this.scroll.getMaxScrollOffset().y;
if (!m.RoleBaseInfo.forbbidentMap.hasOwnProperty(e.SenderName) || this.judgeRedPacketReg(e.SendContext)) {
var s = null;
if (this.judgeResTeamState(e.SendContext)) {
var n = this.regTeamStringToJsonFunc(e.SendContext);
if (10 != n.TeamEventType) {
s = cc.instantiate(this.chatOtherNode);
this.listView.addChild(s);
s.addComponent("TeamChatRender").setDatas(e.SenderName, n, e);
}
} else if (this.judgeRegState(e.SendContext)) {
var r = this.regStringToJsonFunc(e.SendContext);
s = cc.instantiate(this.chatOtherNode);
this.listView.addChild(s);
s.addComponent("CellSystemRender").setDatas(e.SenderName, r, !0, e);
} else if (this.judgeRegStateOne(e.SendContext)) {
r = f.RoleOtherInfo.regPowerJsonFunc(e.SendContext);
s = cc.instantiate(this.chatOtherNode);
this.listView.addChild(s);
s.addComponent("PowerSystemRender").setDatas(r);
} else if (this.judgeRedPacketReg(e.SendContext)) {
(s = e.SenderName == m.RoleBaseInfo.userName ? cc.instantiate(this.ChatMyPacket) : cc.instantiate(this.ChatOtherPacket)).addComponent("ChatPacketItem").setData(e);
this.listView.addChild(s);
} else {
var a = m.RoleBaseInfo.userName;
if (e.SenderName == a) {
s = cc.instantiate(this.chatOneselfNode);
this.listView.addChild(s);
s.addComponent("ChatOneSelfRender").setDatas(e);
o = !0;
} else if (!m.RoleBaseInfo.forbbidentMap.hasOwnProperty(e.SenderName)) {
s = cc.instantiate(this.chatOtherNode);
this.listView.addChild(s);
s.addComponent("ChatRenderUI").setDatas(e);
}
}
(o || i) && this.autoScroll();
}
};
o.prototype.judgeResTeamState = function(t) {
return /\[ten\](.+?)\[\/ten\]/g.test(t);
};
o.prototype.regTeamStringToJsonFunc = function(t) {
var e = t.replace("[/ten]", "").replace("[ten]", "");
return JSON.parse(e);
};
o.prototype.isHaveMyId = function(t) {
for (var e = JSON.parse(t.replace("[/red]", "").replace("[red]", "")).role_id_list, o = 0; o < e.length; o++) if (e[o] == m.RoleBaseInfo.roleID) return !0;
return !1;
};
o.prototype.insertItems = function(t, e) {
void 0 === e && (e = !1);
this.doLoad = !0;
for (var o = m.RoleBaseInfo.userName, i = m.RoleBaseInfo.forbbidentMap, s = 0; s < t.length; s++) {
var n = null;
if (this.judgeResTeamState(t[s].SendContext)) {
var r = this.regTeamStringToJsonFunc(t[s].SendContext);
n = cc.instantiate(this.chatOtherNode);
this.listView.addChild(n);
n.addComponent("TeamChatRender").setDatas(t[s].SenderName, r, t[s]);
} else if (this.judgeRegState(t[s].SendContext)) {
var a = this.regStringToJsonFunc(t[s].SendContext);
n = cc.instantiate(this.chatOtherNode);
this.listView.addChild(n);
n.addComponent("CellSystemRender").setDatas(t[s].SenderName, a, !0, t[s]);
} else if (f.RoleOtherInfo.judgeRegState(t[s].SendContext)) {
var c = this.regPowerJsonFunc(t[s].SendContext);
n = cc.instantiate(this.chatOtherNode);
this.listView.addChild(n);
n.addComponent("PowerSystemRender").setDatas(c);
} else if (this.judgeRedPacketReg(t[s].SendContext)) {
if (!e || !this.isHaveMyId(t[s].SendContext)) {
(n = t[s].SenderName == m.RoleBaseInfo.userName ? cc.instantiate(this.ChatMyPacket) : cc.instantiate(this.ChatOtherPacket)).addComponent("ChatPacketItem").setData(t[s]);
this.listView.addChild(n);
}
} else if (t[s].SenderName == o) {
n = cc.instantiate(this.chatOneselfNode);
this.listView.addChild(n);
n.addComponent("ChatOneSelfRender").setDatas(t[s]);
} else if (!i.hasOwnProperty(t[s].SenderName)) {
n = cc.instantiate(this.chatOtherNode);
this.listView.addChild(n);
n.addComponent("ChatRenderUI").setDatas(t[s]);
}
2 == this.chatType && n && (n.zIndex = -1e3 + this.startIndex + s);
}
this.doLoad = !1;
};
o.prototype.worldHistoryChatMsg = function(t, e) {
var o = v.Net.getMessageEnumValue("ChatChannel");
e.type == o.TeamChannel ? this.chatType = 0 : this.chatType = e.type == o.WorldChannel ? 2 : 1;
var i = e.chatHistory;
this.listView.removeAllChildren(!1);
if (2 == this.chatType) {
this.worldList = i;
this.startIndex = Math.max(this.worldList.length - 25, 0);
this.endIndex = this.worldList.length - 1;
i = i.slice(this.startIndex);
}
this.insertItems(i);
this.autoScroll();
};
o.prototype.autoScroll = function() {
this.scroll.scrollToTop();
this.scroll.getMaxScrollOffset().y > 0 && this.scroll.scrollToBottom();
};
o.prototype.checkTeamChatting = function(t) {
this.editor_0.node.active = !t;
this.editor_1.node.active = t;
this.quickBtn.active = t;
this.messageBg.active = !1;
this.container.active = !1;
(t ? this.editor_0 : this.editor_1).string = "";
};
o.prototype.onCloseUIEvent = function() {
d.PopUpMgr.removePopUp(this.node);
p.WorldChatModel.reqCloseAllChat();
};
o.prototype.onForbidEventRoleData = function(t, e) {
var o = m.RoleBaseInfo.forbbidentMap;
o.hasOwnProperty(e) || (o[e] = 1);
};
o.prototype.onForbidEvent = function(t, e) {
if (this.maskItem) {
this.maskItem.getComponent("ChatRenderUI").setHideMask(!1);
this.maskItem = null;
} else {
this.maskItem = e;
this.maskItem.getComponent("ChatRenderUI").setHideMask(!0);
}
};
o.prototype.findFriendCallBack = function(t, e) {
if (1 == e.eRet) {
if (3 == this.openScene) return;
l.default.prefabs.load("comUI/RoleInfoUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
d.PopUpMgr.addPopUp(i, C.LayerMgr.topLayer, 1, !0);
i.addComponent("NearPlayerInfo").setBtns(e, 1);
});
}
};
o.prototype.initGIFs = function() {
for (var t = "tw" == N.lang ? "_tw" : "en" == N.lang ? "_en" : "", e = l.default.common.getDirWithPath("ui/chat/gifs" + t).length, o = 0; o < Math.ceil(e / 5); o++) {
var i = cc.instantiate(this.gContainer);
this.layout.addChild(i);
i.active = !0;
for (var s = i.children, n = 0; n < s.length; n++) {
var r = s[n], a = 5 * o + n;
if (a < e) {
var c = r.getComponent(B.default);
c || (c = r.addComponent(B.default));
this.addButtonListen(r, this, this.onClickGIF, a);
c.setPath("ui/chat/gifs/g_" + a);
} else r.active = !1;
}
}
};
o.prototype.initPngs = function() {
for (var t = "tw" == N.lang ? "_tw" : "en" == N.lang ? "_en" : "", e = l.default.common.getDirWithPath("ui/chat/gifs" + t).length, o = "ui/chat/gif_png" + t + "/g_p_", i = 0; i < Math.ceil(e / 5); i++) {
var s = cc.instantiate(this.gContainer);
this.layout.addChild(s);
s.active = !0;
for (var n = s.children, r = 0; r < n.length; r++) {
var a = n[r], c = 5 * i + r;
if (c < e) {
this.setSpriteFrame(a, o + c);
this.addButtonListen(a, this, this.onClickGIF, c);
} else a.active = !1;
}
}
};
o.prototype.onClickGIF = function(t) {
if (0 != this.chatType || 1 == this.openScene || h.CopyTeamModel.teamBrief.hasOwnProperty("TeamId")) if (Math.floor(g.TimeMgr.getSTimestamp()) - Math.floor(f.RoleOtherInfo.curGameT) < 5e3) u.default.show(r.getText("924")); else {
f.RoleOtherInfo.curGameT = g.TimeMgr.getSTimestamp();
var e = t.node.tag1;
cc.log(t.node.tag1);
this.container.active = !1;
this.maskA.active = !1;
this.maskB.active = !1;
var o = "g/#" + e;
p.WorldChatModel.reqChannelChatMsg(0, o);
} else 3 != this.openScene && 4 != this.openScene && u.default.show(r.getText("3424"));
};
o.prototype.onClickEmpty = function() {
this.maskA.active = !1;
this.maskB.active = !1;
this.messageBg.active = !1;
this.container.active = !1;
};
o.prototype.onDestroy = function() {
e.prototype.onDestroy.call(this);
this.itemTemplate.destroy();
};
n([ P(cc.Prefab) ], o.prototype, "chatOtherNode", void 0);
n([ P(cc.Prefab) ], o.prototype, "chatOneselfNode", void 0);
n([ P(cc.Prefab) ], o.prototype, "ChatMyPacket", void 0);
n([ P(cc.Prefab) ], o.prototype, "ChatOtherPacket", void 0);
n([ P(cc.ScrollView) ], o.prototype, "scroll", void 0);
n([ P(cc.Node) ], o.prototype, "listView", void 0);
n([ P(cc.Toggle) ], o.prototype, "frame3_1_tanmu", void 0);
n([ P([ cc.Toggle ]) ], o.prototype, "channel", void 0);
n([ P(cc.EditBox) ], o.prototype, "editor_0", void 0);
n([ P(cc.Node) ], o.prototype, "messageBg", void 0);
n([ P(cc.EditBox) ], o.prototype, "editor_1", void 0);
n([ P(cc.Node) ], o.prototype, "quickBtn", void 0);
n([ P(cc.Node) ], o.prototype, "container", void 0);
n([ P(cc.SpriteAtlas) ], o.prototype, "asset", void 0);
n([ P(cc.Node) ], o.prototype, "content", void 0);
n([ P(cc.Node) ], o.prototype, "itemTemplate", void 0);
return n([ L ], o);
}(c.UIComponent);
o.TeamChatUI = U;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/libs/GIFSprite": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/LocalStorageMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/CopyFightModel": void 0,
"../../../scripts/models/CopyTeamModel": void 0,
"../../../scripts/models/MultiPlayerModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/WorldChatModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/net/HttpConst": void 0,
"../../../scripts/net/Net": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts3/model3/RedPacketModel": void 0
} ],