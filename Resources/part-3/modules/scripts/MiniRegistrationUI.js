MiniRegistrationUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6cd28sUXuFOi5zr3gqn8Fvg", "MiniRegistrationUI");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MiniRegistrationUI = void 0;
var a = t("../../../core/events/MessageCenter"), s = t("../../../core/ui/mgrs/PopUpMgr"), l = t("../../../mgrs/BundleMgr"), c = t("../../../mgrs/LocalStorageMgr"), p = t("../../../models/SwornModel"), h = t("../../../models/vos/RoleBaseInfo"), u = t("../../../utils/EvName"), f = t("../../uicomponents/Alert"), d = t("../../../gameconfigs/LangMgr"), g = t("../../uicomponents/UIComponent"), m = t("../../../mgrs/LayerMgr"), y = cc._decorator, v = y.ccclass, _ = y.property, S = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btns = [];
e.content = null;
e.itemTemplate = null;
e.friendList = [];
e.currentSelectIndex = -1;
e.curId = -1;
e.toggleList = [];
e.buttonList = [];
return e;
}
e.prototype.addEventListeners = function() {
a.MessageCenter.on(u.EvName.GET_REQ_FRIEND_LIST, this.onShowReqList, this);
a.MessageCenter.on(u.EvName.REGISTRATION_PLAYER, this.findFriendCallBack, this);
a.MessageCenter.on(u.EvName.USER_ANSWERFRIEND, this.answerCallBack, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(u.EvName.GET_REQ_FRIEND_LIST, this.onShowReqList, this);
a.MessageCenter.off(u.EvName.REGISTRATION_PLAYER, this.findFriendCallBack, this);
a.MessageCenter.off(u.EvName.USER_ANSWERFRIEND, this.answerCallBack, this);
};
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemTemplate.removeFromParent(!1);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemTemplate.destroy();
};
e.prototype.start = function() {
for (var t = 0; t < this.btns.length; t++) this.btns[t].active = !1;
p.SwornModel.reqRegistrationList(2);
this.content.removeAllChildren();
};
e.prototype.onShowReqList = function(t, e) {
if (1 == e.eRet) {
this.friendList = [];
for (var o in e.friendList) this.friendList.push(e.friendList[o]);
this.showSwornPlayerUI();
c.LocalStorageMgr.setItem("declaration", e.hasOwnProperty("declaration") ? e.declaration : "");
} else for (var i = 0; i < this.btns.length; i++) this.btns[i].active = !1;
};
e.prototype.showSwornPlayerUI = function() {
if (this.friendList.length) {
for (var t = 0; t < this.btns.length; t++) this.btns[t].active = !0;
h.RoleBaseInfo.sortFriendList(this.friendList);
for (t = 0; t < this.friendList.length; t++) {
var e = cc.instantiate(this.itemTemplate);
this.content.addChild(e);
e.getComponent("FriendCellRender").setData(this.friendList[t]);
var o = e.getComponent(cc.Toggle);
o.checkEvents[0].customEventData = String(t);
var i = e.getChildByName("TouchNode").getComponent(cc.Button);
i.clickEvents[0].customEventData = String(t);
this.toggleList.push(o);
this.buttonList.push(i);
}
}
for (t = 0; t < this.btns.length; t++) this.btns[t].active = this.friendList.length > 0;
};
e.prototype.onSelected = function(t, e) {
this.curObj = t.target.getParent();
this.currentSelectIndex = Number(e);
this.toggleList[this.currentSelectIndex].isChecked = !0;
this.curId = this.friendList[this.currentSelectIndex].friendId;
this.curObj.getComponent("FriendCellRender").onRegistration();
};
e.prototype.onToggled = function(t, e) {
if (0 != t.isChecked) {
this.curObj = t.target;
this.currentSelectIndex = Number(e);
this.curId = this.friendList[this.currentSelectIndex].friendId;
} else {
this.curObj = null;
this.curId = -1;
this.currentSelectIndex = -1;
}
};
e.prototype.onRegisBtn = function() {
this.currentSelectIndex >= 0 ? p.SwornModel.reqAnswerFriend(this.curId, 1) : f.default.show(d.getText(7138));
};
e.prototype.onRefuseBtn = function() {
this.currentSelectIndex >= 0 ? p.SwornModel.reqAnswerFriend(this.curId, 2) : f.default.show(d.getText(7138));
};
e.prototype.findFriendCallBack = function(t, e) {
1 == e.eRet && l.default.prefabs.load("comUI/RoleInfoUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
s.PopUpMgr.addPopUp(i, m.LayerMgr.popUpLayer, 1, !0);
i.addComponent("ShowReqInfo").setBtns(e);
});
};
e.prototype.answerCallBack = function(t, e) {
if (1 == e.eRet) {
this.content.removeChild(this.curObj);
this.friendList.splice(this.currentSelectIndex, 1);
this.toggleList.splice(this.currentSelectIndex, 1);
this.buttonList.splice(this.currentSelectIndex, 1);
if (this.friendList.length < 0) for (var o = 0; o < this.btns.length; o++) this.btns[o].active = !1; else for (var i = 0; i < this.friendList.length; i++) {
this.toggleList[i].checkEvents[0].customEventData = String(i);
this.buttonList[i].clickEvents[0].customEventData = String(i);
}
this.currentSelectIndex = -1;
} else 2 != e.eRet && 3 != e.eRet || f.default.show(d.getText(2 == e.eRet ? "378" : "379"));
};
r([ _(cc.Node) ], e.prototype, "btns", void 0);
r([ _(cc.Node) ], e.prototype, "content", void 0);
r([ _(cc.Node) ], e.prototype, "itemTemplate", void 0);
return r([ v ], e);
}(g.UIComponent);
o.MiniRegistrationUI = S;
cc._RF.pop();
}, {
"../../../core/events/MessageCenter": "MessageCenter",
"../../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../mgrs/BundleMgr": "BundleMgr",
"../../../mgrs/LayerMgr": "LayerMgr",
"../../../mgrs/LocalStorageMgr": "LocalStorageMgr",
"../../../models/SwornModel": "SwornModel",
"../../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../../utils/EvName": "EvName",
"../../uicomponents/Alert": "Alert",
"../../uicomponents/UIComponent": "UIComponent"
} ],