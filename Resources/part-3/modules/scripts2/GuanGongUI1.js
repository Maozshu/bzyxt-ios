GuanGongUI1: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0aefbJrVyBELrBwbNOFbiD5", "GuanGongUI1");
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
o.GuanGongUI1 = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/models/SwornModel"), c = t("../../../scripts/net/HttpConst"), l = t("../../../scripts/utils/EvName"), p = t("../../../scripts/gui/uicomponents/Alert"), h = t("../../../scripts/gui/uicomponents/UIComponent"), d = t("../../../scripts/gameconfigs/LangMgr"), u = t("../../../scripts/mgrs/BundleMgr"), g = t("../../../scripts/core/ui/mgrs/PopUpMgr"), f = t("../../../scripts/mgrs/LayerMgr"), m = t("../../../scripts/mgrs/LocalStorageMgr"), v = t("../../../scripts/models/vos/RoleBaseInfo"), y = t("../../../scripts/models/RoleOtherInfo"), I = cc._decorator, b = I.ccclass, C = (I.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.sv = null;
e.checkInEdit = null;
e.checkInBtn = null;
e.consortBtn = null;
e.ignoreBtn = null;
e.container = null;
e.item = null;
e.selfDeclLabel = null;
e.checkInText = null;
e.btns = [];
e.toggleList = [];
e.selfDec = "";
e.deleteFriendId = null;
e.friendList = [];
e.curObj = null;
e.currentSelectIndex = -1;
e.prefabName = "sworn/GuanGongUI1";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.sv = this.getPathByNode("SkillInfoBg/scrollview-FriendList").getComponent(cc.ScrollView);
this.checkInEdit = this.getPathByNode("BaseInfoBg/editbox").getComponent(cc.EditBox);
this.selfDeclLabel = this.getPathByNode("BaseInfoBg/Label-Declaration").getComponent(cc.Label);
this.checkInBtn = this.getPathByNode("BaseInfoBg/button");
this.checkInText = this.getPathByNode("BaseInfoBg/button/Background/Label").getComponent(cc.Label);
this.consortBtn = this.getPathByNode("SkillInfoBg/button");
this.ignoreBtn = this.getPathByNode("SkillInfoBg/button1");
this.container = this.getPathByNode("SkillInfoBg/scrollview-FriendList/view/content");
this.item = this.getPathByNode("SkillInfoBg/scrollview-FriendList/view/content/Item");
this.btns = [ this.consortBtn, this.ignoreBtn ];
this.item.removeFromParent(!1);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
e.prototype.start = function() {
this.addButtonListen(this.checkInBtn, this, this.onCheckIn);
this.addButtonListen(this.consortBtn, this, this.onConsort);
this.addButtonListen(this.ignoreBtn, this, this.onIgnore);
a.SwornModel.reqFriendList(2);
this.container.removeAllChildren();
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(l.EvName.GET_CHAT_FRIEND_LIST, this.onShowFriendList, this);
r.MessageCenter.on(c.HttpConst.USER_FRIENDREGISTER, this.onSuccessCheckIn, this);
r.MessageCenter.on(l.EvName.USER_ANSWERFRIEND, this.answerSuccessCallBack, this);
r.MessageCenter.on(l.EvName.REGISTRATION_PLAYER, this.onCheckPlayerInfo, this);
r.MessageCenter.on(l.EvName.STRING_CHANGE_EVENT, this.onChangeStringEvent, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(l.EvName.GET_CHAT_FRIEND_LIST, this.onShowFriendList, this);
r.MessageCenter.off(c.HttpConst.USER_FRIENDREGISTER, this.onSuccessCheckIn, this);
r.MessageCenter.off(l.EvName.USER_ANSWERFRIEND, this.answerSuccessCallBack, this);
r.MessageCenter.off(l.EvName.REGISTRATION_PLAYER, this.onCheckPlayerInfo, this);
r.MessageCenter.off(l.EvName.STRING_CHANGE_EVENT, this.onChangeStringEvent, this);
};
e.prototype.onChangeStringEvent = function(t, e) {
this.checkInEdit.string = e;
};
e.prototype.onCheckIn = function() {
console.log("click onCheckIn");
if (this.selfDec) {
this.selfDec = "";
a.SwornModel.reqRegisterDeclaration("");
} else {
var t = this.checkInEdit.string;
if (y.RoleOtherInfo.hasAllBadWords(t)) p.default.show(d.getText(480)); else {
t = t.length ? t : " ";
this.selfDec = t.length ? t : " ";
a.SwornModel.reqRegisterDeclaration(t);
}
}
};
e.prototype.onConsort = function() {
console.log("click onConsort");
if (this.currentSelectIndex >= 0 && this.toggleList[this.currentSelectIndex].getChildByName("checkmark").active) {
var t = this.friendList[this.currentSelectIndex].friendId;
a.SwornModel.reqAnswerFriend(t, 1);
} else p.default.show(d.getText(7138));
};
e.prototype.onIgnore = function() {
console.log("click onIgnore");
if (this.currentSelectIndex >= 0 && this.toggleList[this.currentSelectIndex].getChildByName("checkmark").active) {
var t = this.friendList[this.currentSelectIndex].friendId;
a.SwornModel.reqAnswerFriend(t, 2);
} else p.default.show(d.getText(7138));
};
e.prototype.onShowFriendList = function(t, e) {
this.selfDec = e.declaration;
if (this.selfDec) {
this.selfDeclLabel.node.active = !0;
this.selfDeclLabel.string = this.selfDec;
this.checkInEdit.node.active = !1;
this.checkInEdit.string = this.selfDec;
this.checkInText.string = d.getText(495);
} else {
this.selfDeclLabel.node.active = !1;
this.checkInEdit.node.active = !0;
this.checkInEdit.string = "";
this.checkInText.string = d.getText(487);
}
this.toggleList = [];
if (1 == e.eRet) {
this.friendList = [];
for (var o in e.friendList) this.friendList.push(e.friendList[o]);
this.showSwornPlayerUI();
m.LocalStorageMgr.setItem("declaration", e.hasOwnProperty("declaration") ? e.declaration : "");
} else for (var i = 0; i < this.btns.length; i++) this.btns[i].active = !1;
};
e.prototype.showSwornPlayerUI = function() {
if (this.friendList.length) {
for (var t = 0; t < this.btns.length; t++) this.btns[t].active = !0;
v.RoleBaseInfo.sortFriendList(this.friendList);
for (t = 0; t < this.friendList.length; t++) {
var e = cc.instantiate(this.item);
this.addButtonListen(e, this, this.onToggled, t, 50);
this.addButtonListen(e.getChildByName("BtnNode"), this, this.onSelected);
this.container.addChild(e);
this.toggleList.push(e);
e.addComponent("Sworn2CellRender").setData(this.friendList[t], t);
}
} else for (t = 0; t < this.btns.length; t++) this.btns[t].active = !1;
};
e.prototype.onSuccessCheckIn = function(t, e) {
if (1 == e.eRet) if (this.selfDec.length) {
this.selfDeclLabel.node.active = !0;
this.selfDeclLabel.string = this.selfDec;
this.checkInEdit.node.active = !1;
this.checkInText.string = d.getText("495");
} else {
this.selfDeclLabel.node.active = !1;
this.checkInEdit.node.active = !0;
this.selfDec = this.selfDeclLabel.string;
" " == this.selfDec ? this.checkInEdit.string = "" : this.checkInEdit.string = this.selfDec;
this.selfDec = "";
this.checkInText.string = d.getText("487");
} else 99 == e.eRet && p.default.show(d.getText("480"));
};
e.prototype.answerSuccessCallBack = function(t, e) {
if (1 == e.eRet) {
this.container.removeChild(this.toggleList[this.currentSelectIndex]);
if (this.container.children.length <= 0) for (var o = 0; o < this.btns.length; o++) this.btns[o].active = !1;
this.currentSelectIndex = -1;
} else 2 != e.eRet && 3 != e.eRet || p.default.show(d.getText(2 == e.eRet ? "378" : "379"));
};
e.prototype.onCheckPlayerInfo = function(t, e) {
1 == e.eRet && u.default.prefabs.load("comUI/RoleInfoUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
g.PopUpMgr.addPopUp(i, f.LayerMgr.popUpLayer, 1, !0);
i.addComponent("ShowReqInfo").setBtns(e);
});
};
e.prototype.onSelected = function(t) {
this.curObj && (this.curObj.getChildByName("checkmark").active = !1);
this.curObj = t.node.getParent();
this.currentSelectIndex = this.curObj.getComponent("Sworn2CellRender").curIndex;
this.curObj.getComponent("Sworn2CellRender").onRegistration();
this.toggleList[this.currentSelectIndex].getChildByName("checkmark").active = !0;
};
e.prototype.onToggled = function(t) {
var e = t.node.tag1, o = this.toggleList[e];
if (o) {
this.curObj && this.curObj != o && (this.curObj.getChildByName("checkmark").active = !1);
o.getChildByName("checkmark").active = !o.getChildByName("checkmark").active;
if (0 == o.getChildByName("checkmark").active) {
this.curObj = null;
this.currentSelectIndex = -1;
return;
}
this.curObj = o;
this.currentSelectIndex = this.curObj.getComponent("Sworn2CellRender").curIndex;
}
};
return n([ b ], e);
}(h.UIComponent));
o.GuanGongUI1 = C;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/LocalStorageMgr": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SwornModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/net/HttpConst": void 0,
"../../../scripts/utils/EvName": void 0
} ],