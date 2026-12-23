ChatConentBtn: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a21e1JPzIRFzISXKg2EZ0U9", "ChatConentBtn");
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
o.ChatConentBtn = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/libs/GIFSprite"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/gameconfigs/LangMgr"), h = t("../../../scripts/gui/uicomponents/Alert"), d = t("../../../scripts/gui/uicomponents/UIComponent"), u = t("../../../scripts/mgrs/BundleMgr"), g = t("../../../scripts/mgrs/LayerMgr"), f = t("../../../scripts/mgrs/TimeMgr"), m = t("../../../scripts/models/RoleOtherInfo"), v = t("../../../scripts/models/SkillTable"), y = t("../../../scripts/models/WorldChatModel"), I = t("../../../scripts/utils/EvName"), b = t("../../../scripts/gameconfigs/AppData"), C = t("../../../scripts/models/SwornModel"), _ = t("../../../scripts/models/wSocket/WebSocketFactory"), M = cc._decorator, B = M.ccclass, N = M.property, S = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "chats/ChatConentBtn";
e.bt2 = null;
e.edt = null;
e.bt1 = null;
e.bt3 = null;
e.itemTemplate = null;
e.container = null;
e.content = null;
e.chatTableType = 0;
e.maxLength = 30;
e.curChatFriendData = {};
e.memeAsset = null;
e.mask = null;
e.cover = null;
e.gContainer = null;
e.layout = null;
e.expressBg = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.bt1 = this.getPathByNode("bt1");
this.bt2 = this.getPathByNode("bt2");
this.edt = this.getPathByNode("edt");
this.bt3 = this.getPathByNode("edt/button");
this.itemTemplate = this.getPathByNode("bg/ScrollView/view/content/button");
this.itemTemplate.removeFromParent(!1);
this.container = this.getPathByNode("bg/ScrollView");
this.content = this.container.getComponent(cc.ScrollView).content;
this.mask = this.getPathByNode("mask");
this.expressBg = this.getPathByNode("bg");
this.gContainer = this.getPathByNode("bg/container");
this.layout = this.getPathByNode("bg/layout");
this.cover = this.getPathByNode("cover");
this.expressBg.active = !1;
this.mask.active = !1;
this.addButtonListen(this.mask, this, this.onClickEmpty);
this.addButtonListen(this.cover, this, this.onCLickCover);
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(I.EvName.STRING_CHANGE_EVENT, this.onChangeStringEvent, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(I.EvName.STRING_CHANGE_EVENT, this.onChangeStringEvent, this);
};
e.prototype.onChangeStringEvent = function(t, e) {
this.edt.getComponent(cc.EditBox).string = e;
};
e.prototype.start = function() {
var t = this;
this.addButtonListen(this.bt1, this, this.onSetPowerClickEvent);
this.addButtonListen(this.bt2, this, this.onSendClickEvent);
this.addButtonListen(this.bt3, this, this.onExpressBtn);
var e = this, o = [ "831", "830", "829", "828", "827", "826", "825", "824", "823", "834" ];
u.default.common.load("ui/chat/meme", cc.SpriteAtlas, function(i, s) {
if (e.content) {
var n = s.getSpriteFrames();
e.content.removeAllChildren();
e.memeAsset = s;
s.addRef();
for (var r = 0; r < n.length; r++) {
var a = cc.instantiate(e.itemTemplate), c = a.getChildByName("icon").getComponent(cc.Sprite);
c && (c.spriteFrame = n[r]);
e.addButtonListen(a, t, t.onClickExpression, "/" + p.getText(o[r]));
e.content.addChild(a);
}
}
});
this.initPngs();
this.cover.active = 3 == y.WorldChatModel.curChatType;
};
e.prototype.initGIFs = function() {
for (var t = "tw" == b.lang ? "_tw" : "en" == b.lang ? "_en" : "", e = u.default.common.getDirWithPath("ui/chat/gifs" + t).length, o = 0; o < Math.ceil(e / 5); o++) {
var i = cc.instantiate(this.gContainer);
this.layout.addChild(i);
i.active = !0;
for (var s = i.children, n = 0; n < s.length; n++) {
var r = s[n], c = 5 * o + n;
if (c < e) {
var l = r.getComponent(a.default);
l || (l = r.addComponent(a.default));
this.addButtonListen(r, this, this.onClickGIF, c);
l.setPath("ui/chat/gifs/g_" + c);
} else r.active = !1;
}
}
};
e.prototype.initPngs = function() {
for (var t = "tw" == b.lang ? "_tw" : "en" == b.lang ? "_en" : "", e = u.default.common.getDirWithPath("ui/chat/gifs" + t).length, o = "ui/chat/gif_png" + t + "/g_p_", i = 0; i < Math.ceil(e / 5); i++) {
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
e.prototype.setType = function(t) {
this.chatTableType = t;
};
e.prototype.onSetPowerClickEvent = function() {
u.default.prefabs.load("chats/ChatBattle1", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("ChatBattle1");
c.PopUpMgr.addPopUp(o, g.LayerMgr.topLayer, 2, !0, 2);
});
};
e.prototype.onSendClickEvent = function() {
if (3 != y.WorldChatModel.curChatType) {
var t = this.edt.getComponent(cc.EditBox).string, e = this.edt.getComponent(cc.EditBox).string, o = Math.floor(f.TimeMgr.getSTimestamp()) - Math.floor(m.RoleOtherInfo.curGameT), i = l.getConstByID(311);
if (v.SkillTable.getMaxSkillLv() < Math.floor(i)) h.default.show(p.getText(1090).replace(/\[1\]/, i)); else {
var s = 5e3;
_.WebSocketFactory.isCrossChat() && (s = 1e4);
if (o < s) h.default.show(p.getText("924")); else if (0 != (e = y.WorldChatModel.removeBlockStringFunc(e)).length) if (e.length > this.maxLength) h.default.show(p.getText("4235")); else {
m.RoleOtherInfo.curGameT = f.TimeMgr.getSTimestamp();
var n = l.filterWords(e);
n = m.RoleOtherInfo.changeInputWordStr(n);
if (0 == this.chatTableType) y.WorldChatModel.reqChannelChatMsg(0, "s/" + n, t); else {
y.WorldChatModel.reqChannelChatMsg(y.WorldChatModel.curFriendId, "s/" + n, t);
C.SwornModel.setChatRedData(y.WorldChatModel.curFriendId, 2);
}
this.edt.getComponent(cc.EditBox).string = "";
} else h.default.show(p.getText(879));
}
} else h.default.show(p.getText(6015412));
};
e.prototype.onClickExpression = function(t) {
this.edt.getComponent(cc.EditBox).string += t.node.tag1;
this.expressBg.active = !1;
this.mask.active = !1;
};
e.prototype.onExpressBtn = function() {
var t = !this.expressBg.active;
this.expressBg.active = t;
this.mask.active = t;
};
e.prototype.onCLickCover = function() {
var t = 0;
3 == y.WorldChatModel.curChatType && (t = 6015412);
t > 0 && h.default.show(p.getText(t));
};
e.prototype.onClickEmpty = function() {
this.mask.active = !1;
this.expressBg.active = !1;
};
e.prototype.onClickGIF = function(t) {
if (3 != y.WorldChatModel.curChatType) {
var e = Math.floor(f.TimeMgr.getSTimestamp()) - Math.floor(m.RoleOtherInfo.curGameT), o = l.getConstByID(311);
if (v.SkillTable.getMaxSkillLv() < Math.floor(o)) h.default.show(p.getText(1090).replace(/\[1\]/, o)); else if (e < 5e3) h.default.show(p.getText("924")); else {
m.RoleOtherInfo.curGameT = f.TimeMgr.getSTimestamp();
this.expressBg.active = !1;
this.mask.active = !1;
var i = "g/#" + t.node.tag1;
0 == this.chatTableType ? y.WorldChatModel.reqChannelChatMsg(0, i) : y.WorldChatModel.reqChannelChatMsg(y.WorldChatModel.curFriendId, i);
}
} else h.default.show(p.getText(6015412));
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.memeAsset && this.memeAsset.decRef();
this.itemTemplate.destroy();
t.prototype.destroy.call(this);
};
n([ N ], e.prototype, "prefabName", void 0);
return n([ B ], e);
}(d.UIComponent);
o.ChatConentBtn = S;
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
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../../scripts/models/SwornModel": void 0,
"../../../scripts/models/WorldChatModel": void 0,
"../../../scripts/models/wSocket/WebSocketFactory": void 0,
"../../../scripts/utils/EvName": void 0
} ],