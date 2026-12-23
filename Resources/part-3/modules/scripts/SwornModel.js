SwornModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b6863eRVPBBYqXS2TnqQaca", "SwornModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SwornModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../net/HttpConst"), r = t("./vos/RoleBaseInfo"), a = t("../net/NetMgr"), s = t("../gui/uicomponents/Alert"), l = t("../gameconfigs/LangMgr"), c = t("../utils/EvName"), p = t("./ChiefDiscipleModel"), h = t("./CrossServiceModel"), u = t("./WorldChatModel"), f = t("../mgrs/BattleMgr"), d = t("./SkillTable"), g = t("./RoleOtherInfo"), m = function() {
function t() {
this.sameScene = 0;
this.checkType = 0;
this.openScene = 0;
this.friendChatRedUIds = [];
}
t.prototype.init = function() {
i.MessageCenter.on(n.HttpConst.USER_FRIENDLIST, this.onSuccessFriendList, this);
i.MessageCenter.on(n.HttpConst.USER_FRIEND_DELETE, this.onSuccessFriendDelete, this);
i.MessageCenter.on(n.HttpConst.USER_FIND_FRIEND, this.onSuccessFriendFind, this);
i.MessageCenter.on(n.HttpConst.USER_APPLAYFRIEND, this.onSuccessApplayFriend, this);
i.MessageCenter.on(n.HttpConst.USER_FRIENDREGISTER, this.onSuccessRegistener, this);
i.MessageCenter.on(n.HttpConst.USER_ANSWERFRIEND, this.answerSuccessCallBack, this);
i.MessageCenter.on(n.HttpConst.FINS_FRIENDID, this.findFriendIdCallBack, this);
i.MessageCenter.on(n.HttpConst.SET_PLAYER_CARD_TYPE, this.setPlayerCardTypeCallBack, this);
i.MessageCenter.on(n.HttpConst.SET_PLAYER_CARD_MOUTS_SYCN, this.setMoutsSyncCallBack, this);
i.MessageCenter.on(n.HttpConst.SET_CHAT_RED_DATA, this.onSetChatRedData, this);
};
t.prototype.setChatRedData = function(t, e) {
a.NetMgr.http.sendRequest(n.HttpConst.SET_CHAT_RED_DATA, {
toId: t,
type: e
}, void 0, !1, !1, !1);
};
t.prototype.onSetChatRedData = function(t, e) {
if (1 == e.eRet) {
this.friendChatRedUIds = e.uIds;
g.RoleOtherInfo.isFriendChatRed = this.friendChatRedUIds.length > 0;
i.MessageCenter.dispatch(c.EvName.SET_FRIEND_CHAT_RED);
}
};
t.prototype.setPlayerCardType = function(t) {
a.NetMgr.http.sendRequest(n.HttpConst.SET_PLAYER_CARD_TYPE, {
type: t
});
};
t.prototype.setPlayerCardMoutsSync = function() {
a.NetMgr.http.sendRequest(n.HttpConst.SET_PLAYER_CARD_MOUTS_SYCN, {
sycn: 1
});
};
t.prototype.setMoutsSyncCallBack = function(t, e) {
if (1 == e.eRet) {
g.RoleOtherInfo.isSyncMount = 1 == e.sycn;
g.RoleOtherInfo.showMountObj.e = e.e;
i.MessageCenter.dispatch(c.EvName.SET_ROLE_INFO_MOUNT_SYNC);
}
};
t.prototype.reqFriendList = function(t) {
this.sameScene = 0;
var e = {
roleID: r.RoleBaseInfo.roleID,
friendType: t
};
a.NetMgr.http.sendRequest(n.HttpConst.USER_FRIENDLIST, e, function() {}.bind(this), !0, !1, !0);
};
t.prototype.reqRegistrationList = function(t) {
this.sameScene = 1;
var e = {
roleID: r.RoleBaseInfo.roleID,
friendType: t
};
a.NetMgr.http.sendRequest(n.HttpConst.USER_FRIENDLIST, e, function() {}.bind(this));
};
t.prototype.reqFriendDelete = function(t, e) {
var o = {
roleID: r.RoleBaseInfo.roleID,
friendID: t
};
s.default.show(l.getText("4577").replace(/\[1\]/, e), [ {
name: l.getText("332"),
flag: 0
}, {
name: l.getText("333"),
flag: 1
} ], function(t) {
0 == t && a.NetMgr.http.sendRequest(n.HttpConst.USER_FRIEND_DELETE, o, function() {});
});
};
t.prototype.reqFriendFind = function(t) {
var e = {
roleID: r.RoleBaseInfo.roleID,
roleName: t
};
a.NetMgr.http.sendRequest(n.HttpConst.USER_FIND_FRIEND, e, function() {}.bind(this), !0, !1, !0);
};
t.prototype.reqFriendIdFind = function(t) {
if (3 != this.openScene) if (f.BattleMgr.inBattle) s.default.show(l.getText(3143)); else {
var e = {
roleID: r.RoleBaseInfo.roleID,
otherID: t
};
this.checkType = 0;
a.NetMgr.http.sendRequest(n.HttpConst.FINS_FRIENDID, e, function() {}.bind(this));
}
};
t.prototype.reqSchoolFirstRole = function(t) {
var e = {
roleID: r.RoleBaseInfo.roleID,
otherID: t
};
this.checkType = 1;
a.NetMgr.http.sendRequest(n.HttpConst.FINS_FRIENDID, e, function() {}.bind(this));
};
t.prototype.reqFindChatPlayer = function(t) {
var e = {
roleID: r.RoleBaseInfo.roleID,
otherID: t
};
this.checkType = 2;
a.NetMgr.http.sendRequest(n.HttpConst.FINS_FRIENDID, e, function() {}.bind(this));
};
t.prototype.reqFindTeamPlayer = function(t, e) {
var o = {
roleID: r.RoleBaseInfo.roleID,
otherID: t
};
this.checkType = e;
a.NetMgr.http.sendRequest(n.HttpConst.FINS_FRIENDID, o, function() {}.bind(this));
};
t.prototype.reqRegistrationPlayer = function(t) {
var e = {
roleID: r.RoleBaseInfo.roleID,
otherID: t
};
this.checkType = 8;
a.NetMgr.http.sendRequest(n.HttpConst.FINS_FRIENDID, e, function() {}.bind(this));
};
t.prototype.reqFindArenaRole = function(t) {
var e = {
roleID: r.RoleBaseInfo.roleID,
otherID: t
};
this.checkType = 9;
a.NetMgr.http.sendRequest(n.HttpConst.FINS_FRIENDID, e, function() {}.bind(this), !1);
};
t.prototype.reqApplyFriend = function(t) {
if (!h.CrossServiceModel.isEnterCrossServer()) {
var e = {
roleID: r.RoleBaseInfo.roleID,
fName: t
};
a.NetMgr.http.sendRequest(n.HttpConst.USER_APPLAYFRIEND, e, function() {}.bind(this));
}
};
t.prototype.reqRegisterDeclaration = function(t) {
var e = {
roleID: r.RoleBaseInfo.roleID,
roleName: r.RoleBaseInfo.userName,
roleSchool: r.RoleBaseInfo.school,
roleArtLevel: d.SkillTable.skillEvaluation(),
declaration: t.length ? t : " ",
operateType: t.length ? 1 : 2
};
a.NetMgr.http.sendRequest(n.HttpConst.USER_FRIENDREGISTER, e, function() {}.bind(this), !0, !1, !0);
};
t.prototype.reqAnswerFriend = function(t, e) {
var o = {
roleID: r.RoleBaseInfo.roleID,
fID: t,
answer: e
};
a.NetMgr.http.sendRequest(n.HttpConst.USER_ANSWERFRIEND, o, function() {}.bind(this), !0, !1, !0);
};
t.prototype.onSuccessFriendList = function(t, e) {
if (1 == e.eRet) {
this.friendChatRedUIds = e.uIds;
var o = {};
if (e.hasOwnProperty("friendList")) for (var n in e.friendList) o[e.friendList[n].friendId] = !0;
e.hasOwnProperty("isApplyFriend") && i.MessageCenter.dispatch(c.EvName.SWORN_IS_APPLY);
u.WorldChatModel.readFriendChatData(o);
if (0 == this.sameScene) {
i.MessageCenter.dispatch(c.EvName.GET_CHAT_FRIEND_LIST, e);
i.MessageCenter.dispatch(c.EvName.MULTIP_NEAR_PLAYER_EVENT, e);
} else i.MessageCenter.dispatch(c.EvName.GET_REQ_FRIEND_LIST, e);
}
};
t.prototype.onSuccessFriendDelete = function(t, e) {
1 == e.eRet && i.MessageCenter.dispatch(c.EvName.USER_FRIEND_DELETE, e);
};
t.prototype.onSuccessFriendFind = function(t, e) {
1 == e.eRet ? i.MessageCenter.dispatch(c.EvName.USER_FIND_FRIEND, e) : s.default.show(l.getText("371"));
};
t.prototype.findFriendIdCallBack = function(t, e) {
if (1 == e.eRet) switch (this.checkType) {
case 0:
i.MessageCenter.dispatch(c.EvName.FINS_FRIENDID, e);
break;

case 1:
p.ChiefDiscipleModel.chiefDiscpleRole = e;
i.MessageCenter.dispatch(c.EvName.ADD_FIRST_SCHOOL_NPC, e);
break;

case 2:
i.MessageCenter.dispatch(c.EvName.FINDS_FRIEND_INFO, e);
break;

case 3:
i.MessageCenter.dispatch(c.EvName.FINS_FRIENDID, e);
break;

case 5:
i.MessageCenter.dispatch(c.EvName.FINDS_FRIEND_INFO, e);
break;

case 4:
case 6:
i.MessageCenter.dispatch(c.EvName.FINDS_TEAM_MEMBER_INFO, {
obj: e,
type: this.checkType
});
break;

case 8:
i.MessageCenter.dispatch(c.EvName.REGISTRATION_PLAYER, e);
break;

case 9:
i.MessageCenter.dispatch(c.EvName.ADD_SCHOOL_ARENA_NPC, e);
} else s.default.show(l.getText("371"));
};
t.prototype.setPlayerCardTypeCallBack = function(t, e) {
1 == e.eRet && i.MessageCenter.dispatch(c.EvName.SET_ROLEINFO_BODYTYPE, e);
};
t.prototype.onSuccessApplayFriend = function(t, e) {
var o = [ 4846, 378, 371, 373, 379, 372, 737, 736 ], i = Number(e.eRet) - 1;
!isNaN(i) && i >= 0 && i < o.length && s.default.show(l.getText(o[e.eRet - 1]));
};
t.prototype.onSuccessRegistener = function() {};
t.prototype.answerSuccessCallBack = function(t, e) {
i.MessageCenter.dispatch(c.EvName.USER_ANSWERFRIEND, e);
};
return t;
}();
o.SwornModel = new m();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BattleMgr": "BattleMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./ChiefDiscipleModel": "ChiefDiscipleModel",
"./CrossServiceModel": "CrossServiceModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./SkillTable": "SkillTable",
"./WorldChatModel": "WorldChatModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],