ChatMainUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d179esdCtlEl5qcX8hTjwev", "ChatMainUI");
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
o.ChatMainUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/gui/uiComSCript/ComBgUI"), c = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/mgrs/GSceneMgr"), p = t("../../../scripts/models/CrossServiceModel"), h = t("../../../scripts/models/SwornModel"), d = t("../../../scripts/models/WorldChatModel"), u = t("../../../scripts/models/wSocket/WebSocketFactory"), g = t("../../../scripts/net/Net"), f = t("../../../scripts/utils/EvName"), m = cc._decorator.ccclass, v = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.chatNode = null;
t.chatDownNode = null;
t.videoNode = null;
t.videoDownNode = null;
t.maskItem = null;
return t;
}
o.prototype.onLoad = function() {
var t = this;
e.prototype.onLoad.call(this);
l.GSceneMgr.hideScene();
c.default.prefabs.load("chats/ChatSenderUI", cc.Prefab, function(e, o) {
t.chatNode = cc.instantiate(o);
t.chatNode.addComponent("ChatSenderUI");
t.midleNode && t.midleNode.addChild(t.chatNode);
t.chatNode.opacity = 0;
t.chatNode.x = cc.view.getVisibleSize().width;
});
p.CrossServiceModel.isHaveChatMain = !0;
};
o.prototype.addEventListeners = function() {
r.MessageCenter.on(f.EvName.CHANGE_CHAT_TYPE, this.changeNewDownUI, this);
r.MessageCenter.on(f.EvName.CHAT_CHECK_VIDEO, this.openVideoUI, this);
r.MessageCenter.on(f.EvName.OPEN_FORDDIDENT_EVENT, this.onForbidEvent, this);
r.MessageCenter.on(f.EvName.BACK_TO_UPLEVEL, this.onBack, this);
r.MessageCenter.on(f.EvName.CLOSE_CHAT_EVENT, this.onClose, this);
};
o.prototype.removeEventListeners = function() {
r.MessageCenter.off(f.EvName.CHANGE_CHAT_TYPE, this.changeNewDownUI, this);
r.MessageCenter.off(f.EvName.CHAT_CHECK_VIDEO, this.openVideoUI, this);
r.MessageCenter.off(f.EvName.OPEN_FORDDIDENT_EVENT, this.onForbidEvent, this);
r.MessageCenter.off(f.EvName.BACK_TO_UPLEVEL, this.onBack, this);
r.MessageCenter.off(f.EvName.CLOSE_CHAT_EVENT, this.onClose, this);
};
o.prototype.changeNewDownUI = function(t, e) {
this.downNode.removeAllChildren(!1);
this.setCurrentDownNode(e);
};
o.prototype.setCurrentDownNode = function(t) {
var e = this, o = this;
0 == t || 1 == t || 3 == t || 4 == t || 5 == t ? c.default.prefabs.load("chats/ChatConentBtn", cc.Prefab, function(i, s) {
if (o.downNode && cc.isValid(o.downNode, !0)) {
e.chatDownNode = cc.instantiate(s);
e.chatDownNode.addComponent("ChatConentBtn").setType(3 == t ? 1 : 0);
o.downNode.addChild(e.chatDownNode);
if (o.chatNode) {
o.chatNode.opacity = 255;
o.chatNode.x = 0;
}
}
}) : 2 == t && c.default.prefabs.load("chats/FriendCheckBtn", cc.Prefab, function(t, i) {
e.chatDownNode = cc.instantiate(i);
e.chatDownNode.addComponent("FriendCheckBtn");
o.downNode.addChild(e.chatDownNode);
});
};
o.prototype.onBack = function(o) {
var i, s;
if (this.videoNode) {
this.videoNode.destroy();
null === (i = this.videoDownNode) || void 0 === i || i.destroy();
this.videoNode = null;
this.videoDownNode = null;
if (this.chatNode) {
this.chatNode.opacity = 255;
this.chatNode.x = 0;
}
this.chatDownNode && (this.chatDownNode.active = !0);
} else {
var n = g.Net.getMessageEnumValue("ChatChannel");
d.WorldChatModel.curChatType == n.PrivateChannel && 3 == (null === (s = this.chatNode) || void 0 === s ? void 0 : s.getComponent("ChatSenderUI").selectIdx) && d.WorldChatModel.curFriendId > 0 && h.SwornModel.setChatRedData(d.WorldChatModel.curFriendId, 1);
u.WebSocketFactory.isCrossChat() && p.CrossServiceModel.restoreLocalServer();
d.WorldChatModel.reqCloseAllChat();
u.WebSocketFactory.closeSocket();
e.prototype.onBack.call(this, o);
Promise.resolve().then(function() {
return t("../../../scripts/models/ChatVSFightModel");
}).then(function(t) {
t.ChatVSFightModel.reqConnectServer();
});
}
};
o.prototype.onClose = function() {
var o, i = g.Net.getMessageEnumValue("ChatChannel");
d.WorldChatModel.curChatType == i.PrivateChannel && 3 == (null === (o = this.chatNode) || void 0 === o ? void 0 : o.getComponent("ChatSenderUI").selectIdx) && d.WorldChatModel.curFriendId > 0 && h.SwornModel.setChatRedData(d.WorldChatModel.curFriendId, 1);
u.WebSocketFactory.isCrossChat() && p.CrossServiceModel.restoreLocalServer();
d.WorldChatModel.reqCloseAllChat();
u.WebSocketFactory.closeSocket();
e.prototype.onBack.call(this, null);
Promise.resolve().then(function() {
return t("../../../scripts/models/ChatVSFightModel");
}).then(function(t) {
t.ChatVSFightModel.reqConnectServer();
});
};
o.prototype.openVideoUI = function() {
var t = this;
if (this.chatNode) {
this.chatNode.opacity = 0;
this.chatNode.x = cc.view.getVisibleSize().width;
}
this.chatDownNode && (this.chatDownNode.active = !1);
c.default.prefabs.load([ "chats/ChatVideo", "comUI/ChatVideoOptionsUI" ], cc.Prefab, function(e, o) {
t.videoNode = cc.instantiate(o[0]);
var i = t.videoNode.getComponent("ChatVideo");
t.midleNode.addChild(t.videoNode);
i.setData(0);
t.videoDownNode = cc.instantiate(o[1]);
t.downNode.addChild(t.videoDownNode);
});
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
o.prototype.onDestroy = function() {
e.prototype.onDestroy.call(this);
u.WebSocketFactory.cleanSocketMgr();
l.GSceneMgr.showScene();
p.CrossServiceModel.isHaveChatMain = !1;
};
return n([ m ], o);
}(a.ComBgUI);
o.ChatMainUI = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gui/uiComSCript/ComBgUI": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/models/ChatVSFightModel": void 0,
"../../../scripts/models/CrossServiceModel": void 0,
"../../../scripts/models/SwornModel": void 0,
"../../../scripts/models/WorldChatModel": void 0,
"../../../scripts/models/wSocket/WebSocketFactory": void 0,
"../../../scripts/net/Net": void 0,
"../../../scripts/utils/EvName": void 0
} ],