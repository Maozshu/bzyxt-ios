SwornUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "937acOi5+pBoa6GyFKGoScD", "SwornUI");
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
o.SwornUI = void 0;
var a = t("../../../gameconfigs/LangMgr"), s = t("../../../core/events/MessageCenter"), l = t("../../../models/SwornModel"), c = t("../../../models/vos/RoleBaseInfo"), p = t("../../../models/WorldChatModel"), h = t("../../../utils/EvName"), u = t("../../uicomponents/UIComponent"), f = t("../../uicomponents/Alert"), d = t("../../../mgrs/BundleMgr"), g = t("../../../core/ui/mgrs/PopUpMgr"), m = t("../../../mgrs/LayerMgr"), y = t("../../../models/SchoolModel"), v = t("../../../net/HttpConst"), _ = t("../../uicomponents/UISuperLayout"), S = cc._decorator, M = S.ccclass, I = S.property, E = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.content = null;
e.content1 = null;
e.tipTxt = null;
e.itemTemplate = null;
e.itemTemplate1 = null;
e.nameInput = null;
e.numTxt = null;
e.spFlag = null;
e.editBox = null;
e.checkBtn = null;
e.reqListBtn = null;
e.limit = null;
e.pageTitileBtn = null;
e.qiuxueBtn = null;
e.reqTip = null;
e.friendList = [];
e.curObj = null;
e.currentSelectIndex = -1;
e.scriptArr = [];
e.pageType = 0;
e.removeCount = 0;
e.removeTotal = 0;
e.removeApplyList = null;
e.maskButton = null;
e.MasterScrollow = null;
e.curIndex = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.editBox = this.getPathByNode("PageBg/EditBox");
this.checkBtn = this.getPathByNode("PageBg/CheckBtn");
this.reqListBtn = this.getPathByNode("PageBg/ReqListBtn");
this.limit = this.getPathByNode("PageBg/limit");
this.pageTitileBtn = this.getPathByNode("PageBg/TitleBg/PageTitile");
this.addButtonListen(this.pageTitileBtn, this, this.onQiuxueClick, 0);
this.qiuxueBtn = this.getPathByNode("PageBg/TitleBg/qiuxueTitle");
this.addButtonListen(this.qiuxueBtn, this, this.onQiuxueClick, 1);
this.numTxt.node.active = !1;
this.tipTxt.node.active = !1;
this.itemTemplate.removeFromParent(!1);
this.itemTemplate1.removeFromParent(!1);
1 == y.SchoolModel.removeNotice && (this.spFlag.active = !0);
this.MasterScrollow = this.getPathByNode("PageBg/scrollow");
this.maskButton = this.getPathByNode("PageBg/maskButton");
this.addButtonListen(this.maskButton, this, this.onFriendClick);
this.addButtonListen(this.getPathByNode("PageBg/CheckBtn"), this, this.onSearchBtn);
this.addButtonListen(this.getPathByNode("PageBg/ReqListBtn"), this, this.onMiniRegBtn);
this.maskButton.active = !1;
this.reqTip = this.getPathByNode("PageBg/ReqListBtn/tip");
this.reqTip.active = !1;
};
e.prototype.addEventListeners = function() {
s.MessageCenter.on(h.EvName.GET_CHAT_FRIEND_LIST, this.friendListCallBack, this);
s.MessageCenter.on(h.EvName.USER_FRIEND_DELETE, this.deleteFriendCallBack, this);
s.MessageCenter.on(h.EvName.FINS_FRIENDID, this.findFriendCallBack, this);
s.MessageCenter.on(h.EvName.USER_FIND_FRIEND, this.findPlayerCallBack, this);
s.MessageCenter.on(h.EvName.USER_ANSWERFRIEND, this.answerCallBack, this);
s.MessageCenter.on(v.HttpConst.GET_MASTER_PUPIL_LIST, this.onGetMasterPupilList, this);
s.MessageCenter.on(v.HttpConst.IGNORE_REMOVE, this.onIgnoreRemove, this);
s.MessageCenter.on(v.HttpConst.CONFIRM_REMOVE, this.onConfirmRemove, this);
s.MessageCenter.on(v.HttpConst.APPLY_REMOVE, this.onApplyRemove, this);
s.MessageCenter.on(h.EvName.STRING_CHANGE_EVENT, this.onChangeStringEvent, this);
s.MessageCenter.on(h.EvName.SWORN_IS_APPLY, this.swornIsApply, this);
};
e.prototype.removeEventListeners = function() {
s.MessageCenter.off(h.EvName.GET_CHAT_FRIEND_LIST, this.friendListCallBack, this);
s.MessageCenter.off(h.EvName.USER_FRIEND_DELETE, this.deleteFriendCallBack, this);
s.MessageCenter.off(h.EvName.FINS_FRIENDID, this.findFriendCallBack, this);
s.MessageCenter.off(h.EvName.USER_FIND_FRIEND, this.findPlayerCallBack, this);
s.MessageCenter.off(h.EvName.USER_ANSWERFRIEND, this.answerCallBack, this);
s.MessageCenter.off(v.HttpConst.GET_MASTER_PUPIL_LIST, this.onGetMasterPupilList, this);
s.MessageCenter.off(v.HttpConst.IGNORE_REMOVE, this.onIgnoreRemove, this);
s.MessageCenter.off(v.HttpConst.CONFIRM_REMOVE, this.onConfirmRemove, this);
s.MessageCenter.off(v.HttpConst.APPLY_REMOVE, this.onApplyRemove, this);
s.MessageCenter.off(h.EvName.STRING_CHANGE_EVENT, this.onChangeStringEvent, this);
s.MessageCenter.off(h.EvName.SWORN_IS_APPLY, this.swornIsApply, this);
};
e.prototype.swornIsApply = function() {
this.reqTip.active = !0;
};
e.prototype.onChangeStringEvent = function(t, e) {
this.nameInput.string = e;
};
e.prototype.start = function() {
this.pageType = 0;
this.curIndex = 0;
l.SwornModel.reqFriendList(1);
};
e.prototype.friendListCallBack = function(t, e) {
if (1 == e.eRet) {
this.friendList = [];
for (var o in e.friendList) this.friendList.push(e.friendList[o]);
if (this.friendList.length) {
this.tipTxt.node.active = !1;
c.RoleBaseInfo.sortFriendList(this.friendList);
this.showSwornFriendUI();
} else this.tipTxt.node.active = !0;
} else this.InitSwornFriendUI();
var i = this.friendList.length;
this.numTxt.string = "[" + i + "/35]";
this.numTxt.node.active = !0;
};
e.prototype.deleteFriendCallBack = function(t, e) {
if (1 == e.eRet) {
var o = this.curObj.friendId;
o = this.friendList[this.currentSelectIndex].friendId;
p.WorldChatModel.deleteFriendChat(o);
this.friendList.splice(this.currentSelectIndex, 1);
if (this.friendList.length <= 0) {
this.tipTxt.node.active = !0;
this.tipTxt.string = a.getText("4845");
}
this.showDeleteFriendUI();
this.numTxt.string = "[" + this.friendList.length + "/35]";
this.numTxt.node.active = !0;
}
};
e.prototype.onFriendClick = function() {};
e.prototype.InitSwornFriendUI = function() {
this.content.getComponent(_.default).total(0);
};
e.prototype.showSwornFriendUI = function() {
var t = this;
this.maskButton.active = !0;
this.MasterScrollow.active = !1;
this.content.getComponent(_.default).total(this.friendList.length).then(function() {
t.maskButton.active = !1;
});
};
e.prototype.showDeleteFriendUI = function() {
var t = this;
this.MasterScrollow.active = !1;
this.maskButton.active = !0;
this.content.getComponent(_.default).changetotal(this.friendList.length).then(function() {
t.maskButton.active = !1;
});
};
e.prototype.onRefreshEvent = function(t, e) {
if (this.friendList[e]) {
t.active = !0;
t.getComponent("FriendCellRender").setData(this.friendList[e], e);
}
};
e.prototype.onSearchBtn = function() {
var t = this.nameInput.string;
0 == t.length ? f.default.show(a.getText(426)) : l.SwornModel.reqFriendFind(t);
};
e.prototype.onQiuxueClick = function(t) {
var e = t.node.tag1;
if (this.curIndex != e) {
this.curIndex = e;
if (0 == e) {
this.pageType = 0;
this.editBox.active = !0;
this.checkBtn.active = !0;
this.reqListBtn.active = !0;
this.limit.active = !0;
this.pageTitileBtn.getChildByName("checkmark").active = !0;
this.qiuxueBtn.getChildByName("checkmark").active = !1;
if (0 == this.friendList.length) {
this.tipTxt.node.active = !0;
this.tipTxt.string = a.getText("4845");
} else this.tipTxt.node.active = !1;
this.content1.destroyAllChildren();
this.showSwornFriendUI();
} else {
this.MasterScrollow.active = !0;
this.spFlag.active = !1;
this.pageType = 1;
this.editBox.active = !1;
this.checkBtn.active = !1;
this.reqListBtn.active = !1;
this.limit.active = !1;
this.tipTxt.node.active = !1;
y.SchoolModel.removeNotice = 0;
this.pageTitileBtn.getChildByName("checkmark").active = !1;
this.qiuxueBtn.getChildByName("checkmark").active = !0;
y.SchoolModel.reqGetMasterPupilList(1);
}
}
};
e.prototype.onGetMasterPupilList = function(t, e) {
switch (e.eRet) {
case 1:
this.InitSwornFriendUI();
var o = [], i = {};
y.SchoolModel.idType = e.isMaster ? 2 : 1;
this.removeCount = 0;
this.removeTotal = e.removeApplyList.length;
this.removeApplyList = e.removeApplyList;
var n = 0;
e.hasOwnProperty("passMeritRewardState") && (n = e.passMeritRewardState);
var r = null;
for (var s in e.roleList) {
var l = e.roleList[s];
l && (l.isMaster ? r = l : o.push(l));
}
0 == e.isMaster && r && (i[0] = [ r, 8815 ]);
o.sort(function(t, e) {
return t.createTime > e.createTime ? 1 : -1;
});
for (var p = 0, h = 0, u = 0; u < o.length; u++) {
var d = o[u];
if (parseInt(d.roleId) == c.RoleBaseInfo.roleID) {
p = u;
break;
}
if (1 == e.isMaster) {
i[h + 1] = [ d, 0 ];
h++;
}
}
if (0 == e.isMaster) {
var g = 0;
for (u = 0; u < o.length; u++) {
var m = o[u];
if (parseInt(m.roleId) != c.RoleBaseInfo.roleID) {
0 == p ? 0 == g ? 0 == m.sex ? i[g + 1] = [ m, 7062 ] : i[g + 1] = [ m, 7063 ] : 1 == g && (0 == m.sex ? i[g + 1] = [ m, 7064 ] : i[g + 1] = [ m, 7065 ]) : 1 == p ? 0 == g ? 0 == m.sex ? i[g + 1] = [ m, 7066 ] : i[g + 1] = [ m, 7067 ] : 1 == g && (0 == m.sex ? i[g + 1] = [ m, 7064 ] : i[g + 1] = [ m, 7065 ]) : 2 == p && (0 == g ? 0 == m.sex ? i[g + 1] = [ m, 7066 ] : i[g + 1] = [ m, 7067 ] : 1 == g && (0 == m.sex ? i[g + 1] = [ m, 7072 ] : i[g + 1] = [ m, 7073 ]));
g++;
}
}
}
var v = 0;
for (var s in i) {
var _ = i[s];
if (_ && _[0]) {
var S = cc.instantiate(this.itemTemplate1);
this.content1.addChild(S);
S.getComponent("FriendCellRender").setData(_, v, this.pageType, n);
v++;
}
}
if (0 == v) {
this.tipTxt.node.active = !0;
this.tipTxt.string = a.getText("6315");
}
var M = function(t, o, i) {
if (o > 0 && i < o) {
var n = t[i], r = a.getText(6331).replace(/\[1\]/g, n.ohterNickName);
1 == e.isMaster && (r = a.getText(6330).replace(/\[1\]/g, n.ohterNickName));
f.default.show(r, [ {
name: a.getText(1615),
flag: 0
}, {
name: a.getText(6327),
flag: 1
} ], function(e) {
if (0 == e) {
y.SchoolModel.reqIgnoreRemove({
otherPlayerId: n.otherPlayerId
});
M(t, o, ++i);
} else y.SchoolModel.reqConfirmRemove({
otherPlayerId: n.otherPlayerId
});
});
}
};
M(this.removeApplyList, this.removeTotal, this.removeCount);
break;

default:
this.tipTxt.node.active = !0;
this.tipTxt.string = a.getText("6315");
}
};
e.prototype.onIgnoreRemove = function(t, e) {
e.eRet;
};
e.prototype.onConfirmRemove = function(t, e) {
if (1 == e.eRet) {
f.default.show(a.getText(6332));
y.SchoolModel.reqGetMasterPupilList(1);
} else 4 == e.eRet ? f.default.show(a.getText(6306)) : 5 == e.eRet ? f.default.show(a.getText(6306)) : 6 == e.eRet && f.default.show(a.getText(6306));
};
e.prototype.onApplyRemove = function(t, e) {
1 == e.eRet ? f.default.show(a.getText(7085)) : 4 == e.eRet ? f.default.show(a.getText(6306)) : 5 == e.eRet ? f.default.show(a.getText(6306)) : 6 == e.eRet && f.default.show(a.getText(7085));
};
e.prototype.findPlayerCallBack = function(t, e) {
d.default.prefabs.load("comUI/RoleInfoUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
g.PopUpMgr.addPopUp(i, m.LayerMgr.popUpLayer, 1, !0);
i.addComponent("ShowSearchInfo").setBtns(e);
});
};
e.prototype.findFriendCallBack = function(t, e) {
1 == e.eRet && d.default.prefabs.load("comUI/RoleInfoUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
g.PopUpMgr.addPopUp(i, m.LayerMgr.popUpLayer, 1, !0);
i.addComponent("ShowFriendInfo").setBtns(e);
});
};
e.prototype.onMiniRegBtn = function() {
this.reqTip.active = !1;
d.default.prefabs.load("network/MiniRegistrationUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
g.PopUpMgr.addPopUp(o, m.LayerMgr.popUpLayer, 1, !0);
});
};
e.prototype.answerCallBack = function() {
l.SwornModel.reqFriendList(1);
};
e.prototype.onTipBtn = function() {
f.default.show(a.getText("484"));
};
e.prototype.onSelected = function(t) {
this.curObj = t.target;
this.currentSelectIndex = this.curObj.getComponent("FriendCellRender").curIndex;
this.curObj.getComponent("FriendCellRender").onSelected();
};
e.prototype.onFrirendSelected = function(t) {
this.curObj = t.target;
this.currentSelectIndex = this.curObj.getComponent("FriendCellRender").curIndex;
this.curObj.getComponent("FriendCellRender").onSelected();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemTemplate.destroy();
this.itemTemplate1.destroy();
};
r([ I(cc.Node) ], e.prototype, "content", void 0);
r([ I(cc.Node) ], e.prototype, "content1", void 0);
r([ I(cc.Label) ], e.prototype, "tipTxt", void 0);
r([ I(cc.Node) ], e.prototype, "itemTemplate", void 0);
r([ I(cc.Node) ], e.prototype, "itemTemplate1", void 0);
r([ I(cc.EditBox) ], e.prototype, "nameInput", void 0);
r([ I(cc.Label) ], e.prototype, "numTxt", void 0);
r([ I(cc.Node) ], e.prototype, "spFlag", void 0);
return r([ M ], e);
}(u.UIComponent);
o.SwornUI = E;
cc._RF.pop();
}, {
"../../../core/events/MessageCenter": "MessageCenter",
"../../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../mgrs/BundleMgr": "BundleMgr",
"../../../mgrs/LayerMgr": "LayerMgr",
"../../../models/SchoolModel": "SchoolModel",
"../../../models/SwornModel": "SwornModel",
"../../../models/WorldChatModel": "WorldChatModel",
"../../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../../net/HttpConst": "HttpConst",
"../../../utils/EvName": "EvName",
"../../uicomponents/Alert": "Alert",
"../../uicomponents/UIComponent": "UIComponent",
"../../uicomponents/UISuperLayout": "UISuperLayout"
} ],