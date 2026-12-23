GuanGongUI2: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7018ffVWSpGSZ6C8ClTnGf7", "GuanGongUI2");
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
o.GuanGongUI2 = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/models/SwornModel"), c = t("../../../scripts/utils/EvName"), l = t("../../../scripts/gui/uicomponents/Alert"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/gameconfigs/LangMgr"), d = t("../../../scripts/mgrs/BundleMgr"), u = t("../../../scripts/core/ui/mgrs/PopUpMgr"), g = t("../../../scripts/mgrs/LayerMgr"), f = t("../../../scripts/gui/uicomponents/UISuperLayout"), m = cc._decorator, v = m.ccclass, y = (m.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.sv = null;
e.container = null;
e.item = null;
e.searchEdit = null;
e.searchBtn = null;
e.renewalBtn = null;
e.friendList = [];
e.ScrollViewJS = null;
e.prefabName = "sworn/GuanGongUI2";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.sv = this.getPathByNode("SkillInfoBg/scrollview-FriendList").getComponent(cc.ScrollView);
this.container = this.getPathByNode("SkillInfoBg/scrollview-FriendList/view/content");
this.item = this.getPathByNode("SkillInfoBg/scrollview-FriendList/view/content/Item");
this.searchEdit = this.getPathByNode("SkillInfoBg/EditBox").getComponent(cc.EditBox);
this.searchBtn = this.getPathByNode("SkillInfoBg/button2");
this.renewalBtn = this.getPathByNode("SkillInfoBg/button1");
this.item.removeFromParent(!1);
a.SwornModel.reqFriendList(3);
var e = this.container.getComponent(f.default), o = new cc.Component.EventHandler();
o.target = this.node;
o.component = "GuanGongUI2";
o.handler = "onRefreshEvent";
e.refreshItemEvents.push(o);
};
e.prototype.start = function() {};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
e.prototype.onEnable = function() {
this.addButtonListen(this.searchBtn, this, this.onClickSearchSworn);
this.addButtonListen(this.renewalBtn, this, this.onClickRenewal);
};
e.prototype.onDisable = function() {
this.removeButtonListen(this.searchBtn, this, this.onClickSearchSworn);
this.removeButtonListen(this.renewalBtn, this, this.onClickRenewal);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(c.EvName.GET_CHAT_FRIEND_LIST, this.onShowFriendList, this);
r.MessageCenter.off(c.EvName.USER_FIND_FRIEND, this.onSuccessFriendFind, this);
r.MessageCenter.off(c.EvName.FINS_FRIENDID, this.onClickSearchCallback, this);
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(c.EvName.GET_CHAT_FRIEND_LIST, this.onShowFriendList, this);
r.MessageCenter.on(c.EvName.USER_FIND_FRIEND, this.onSuccessFriendFind, this);
r.MessageCenter.on(c.EvName.FINS_FRIENDID, this.onClickSearchCallback, this);
};
e.prototype.onShowFriendList = function(t, e) {
if (1 == e.eRet) {
this.friendList = [];
for (var o in e.friendList) this.friendList.push(e.friendList[o]);
this.friendList.length ? this.showSwornPlayerUI() : this.container.removeAllChildren();
} else this.container.removeAllChildren();
this.friendList.length;
};
e.prototype.showSwornPlayerUI = function() {
null != this.friendList && this.container.getComponent(f.default).total(this.friendList.length);
};
e.prototype.onClickRenewal = function() {
this.clearContainer();
a.SwornModel.reqFriendList(3);
};
e.prototype.onSuccessFriendFind = function(t, e) {
d.default.prefabs.load("comUI/RoleInfoUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
u.PopUpMgr.addPopUp(i, g.LayerMgr.popUpLayer, 1, !0);
i.addComponent("ShowSearchInfo").setBtns(e);
});
};
e.prototype.onClickSearchCallback = function(t, e) {
1 == e.eRet && d.default.prefabs.load("comUI/RoleInfoUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
u.PopUpMgr.addPopUp(i, g.LayerMgr.popUpLayer, 1, !0);
i.addComponent("ShowSearchInfo").setBtns(e);
});
};
e.prototype.onRefreshEvent = function(t, e) {
var o = this.friendList[e];
if (o) {
var i = t.getComponent("SwornCellRender");
i || (i = t.addComponent("SwornCellRender"));
i.setData(o);
}
};
e.prototype.onClickSearchSworn = function() {
var t = this.searchEdit.string;
"" == t ? l.default.show(h.getText(426)) : a.SwornModel.reqFriendFind(t);
};
e.prototype.clearContainer = function() {
this.container.removeAllChildren();
};
return n([ v ], e);
}(p.UIComponent));
o.GuanGongUI2 = y;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/SwornModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],