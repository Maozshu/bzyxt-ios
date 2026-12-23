ArenaTeamModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "efa9cJpTMxHBYSJ08995b5P", "ArenaTeamModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ArenaTeamModel = void 0;
var i = t("../../scripts/models/SkillTable"), s = t("../../scripts/gameconfigs/CFMgr"), n = t("../../scripts/gameconfigs/LangMgr"), r = t("../../scripts/core/events/MessageCenter"), a = t("../../scripts/net/HttpConst"), c = t("../../scripts/mgrs/BundleMgr"), p = t("../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../scripts/mgrs/LayerMgr"), h = t("../../scripts/net/Net"), u = t("../../scripts/models/vos/RoleBaseInfo"), d = t("../../scripts/models/UserModel"), g = t("../mgrs3/WuLinAssemblyMgr"), m = t("../../scripts/utils/EvName"), f = t("../../scripts/battlesystem/SkillTypes"), y = t("../../scripts/gui/uicomponents/Alert"), v = t("../ui3/arenaTeam/TeamConfirmTip"), _ = t("../../scripts/models/MultiPlayerModel"), M = t("../../scripts/utils/MadUtilsTS"), C = t("../../scripts/models/RoleOtherInfo"), I = t("../../scripts/net/NetMgr"), b = t("../../scripts/models/MarryModel"), N = t("../../scripts/models/JinmaiModel"), T = t("../../scripts/mgrs/UIMgr"), R = function() {
function t() {
this.teamInfo = null;
this.otherTeamInfo = null;
this.redArr = [ !1, !1 ];
this.teamTip = null;
this.matching = !1;
this.oppName = null;
this.matchStep = 0;
this.enterSuccess = !1;
this.searchResolve = null;
this.canclePop = !1;
this.curT = 0;
}
Object.defineProperty(t.prototype, "applied", {
get: function() {
return !(!this.teamInfo || !this.teamInfo.TeamSignUp);
},
enumerable: !1,
configurable: !0
});
t.prototype.isCanMatch = function() {
return this.applied && this.matchStep < 2;
};
t.prototype.isCanApply = function() {
return !this.applied && g.WuLinAssemblyMgr.checkCurState(1);
};
t.prototype.checkRedTip = function(t) {
return t < this.redArr.length && t >= 0 && this.redArr[t];
};
t.prototype.setRedChecked = function() {
for (var t = 0; t < this.redArr.length; t++) this.redArr[t] = !1;
};
t.prototype.init = function() {
r.MessageCenter.on(a.HttpConst.STC_WULIN_TEAM_ENTER_SYSTEM_NOTIFY, this.onEnterSystemNotify, this);
r.MessageCenter.on(a.HttpConst.STC_WULIN_TEAM_INFO_NOTIFY, this.onGetTeamInfo, this);
r.MessageCenter.on(a.HttpConst.STC_WULIN_TEAM_INVITE_ANSWER_NOTIFY, this.onReceiveInviteSuccess, this);
r.MessageCenter.on(a.HttpConst.STC_WULIN_TEAM_APPLY_ANSWER_NOTIFY, this.onReceiveApplySuccess, this);
r.MessageCenter.on(a.HttpConst.STC_WULIN_TEAM_INVITE_NOTIFY, this.onReceiveInvite, this);
r.MessageCenter.on(a.HttpConst.STC_WULIN_TEAM_APPLY_NOTIFY, this.onReceiveApply, this);
r.MessageCenter.on(a.HttpConst.STC_WULIN_TEAM_LEAVE_NOTIFY, this.onLeaveTeamNotify, this);
r.MessageCenter.on(a.HttpConst.STC_WULIN_TEAM_RING_UPDATE_NOTIFY, this.onRespondNotify, this);
r.MessageCenter.on(a.HttpConst.STC_WULIN_ROLE_INFO_UPLOAD_RES, this.onUploadSuccess, this);
r.MessageCenter.on(a.HttpConst.STC_WULIN_TEAM_CREATE_RES, this.onCreate, this);
r.MessageCenter.on(a.HttpConst.STC_WULIN_TEAM_LEAVE_RES, this.onLeave, this);
r.MessageCenter.on(a.HttpConst.STC_WULIN_TEAM_QUERY_TEAM_RES, this.onGetQueryTeam, this);
r.MessageCenter.on(a.HttpConst.STC_WULIN_TEAM_QUERY_ROLE_RES, this.onGetQueryRole, this);
r.MessageCenter.on(a.HttpConst.STC_WULIN_TEAM_INVITE_RES, this.onInviteRes, this);
r.MessageCenter.on(a.HttpConst.STC_WULIN_TEAM_SHOW_INVITE_LIST_RES, this.onGetInviteList, this);
r.MessageCenter.on(a.HttpConst.STC_WULIN_TEAM_SHOW_APPLY_LIST_RES, this.onGetApplyList, this);
r.MessageCenter.on(a.HttpConst.STC_WULIN_TEAM_INVITE_ANSWER_RES, this.onAnswerInviteCallback, this);
r.MessageCenter.on(a.HttpConst.STC_WULIN_TEAM_APPLY_ANSWER_RES, this.onAnswerApplyCallback, this);
r.MessageCenter.on(a.HttpConst.STC_WULIN_TEAM_APPLY_RES, this.onJoinRes, this);
r.MessageCenter.on(a.HttpConst.STC_WULIN_TEAM_KICKOUT_RES, this.onKickMemberRes, this);
r.MessageCenter.on(a.HttpConst.STC_WULIN_TEAM_INFO_RES, this.onTeamInfoRes, this);
r.MessageCenter.on(a.HttpConst.STC_WULIN_TEAM_DEL_APPLY_RES, this.onDeleteApplyRes, this);
r.MessageCenter.on(a.HttpConst.STC_WULIN_TEAM_DEL_INVITE_RES, this.onDeleteInviteRes, this);
r.MessageCenter.on(a.HttpConst.STC_WULIN_TEAM_SIGN_UP_RES, this.onSignUpRes, this);
r.MessageCenter.on(a.HttpConst.STC_WULIN_TEAM_RING_ACK_RES, this.onRespondRes, this);
r.MessageCenter.on(a.HttpConst.STC_WULIN_TEAM_MATCH_RES, this.onStartMatchRes, this);
r.MessageCenter.on(a.HttpConst.STC_WULIN_TEAM_MATCH_CANCLE_RES, this.onCancleMatchRes, this);
r.MessageCenter.on(a.HttpConst.STC_WULIN_TEAM_ROOM_USE_ITEM_RES, this.onUseWatchingItemRes, this);
r.MessageCenter.on(a.HttpConst.STC_WULIN_TEAM_ROOM_SEND_MSG_RES, this.onSendWatchingMsgRes, this);
r.MessageCenter.on(a.HttpConst.REQ_WULIN_TEAM_ELIMINATE, this.onGetEliminateData, this);
r.MessageCenter.on(a.HttpConst.REQ_WULIN_TEAM_SCORE_RANK, this.onGetScroeRank, this);
r.MessageCenter.on(a.HttpConst.REQ_WULIN_TEAM_ASSEMBLY_INFO, this.onGetAssemblyInfo, this);
};
t.prototype.reqTeamInfo = function(t) {
h.Net.sendMsg(a.HttpConst.CTS_WULIN_TEAM_INFO_REQ, {
TeamId: t
});
};
t.prototype.canclePopTeamInfo = function() {
T.uiMgr.hideNetworkUI();
this.canclePop = !0;
this.searchResolve = null;
};
t.prototype.reqTeamInfoWithPop = function(t, e) {
T.uiMgr.showNetworkUI();
this.searchResolve = e;
this.canclePop = !1;
this.reqTeamInfo(t);
};
t.prototype.onTeamInfoRes = function(t, e) {
if (e.hasOwnProperty("error")) this.checkErrors(parseInt(e.error)); else if (this.canclePop) this.canclePop = !1; else if (this.searchResolve) {
T.uiMgr.hideNetworkUI();
this.searchResolve(e.WuLinTeamInfo);
this.searchResolve = null;
} else {
this.otherTeamInfo = e.WuLinTeamInfo;
r.MessageCenter.dispatch(m.EvName.ARENA_T_SHOW_PAGE, "ArenaTeamInfoUI");
}
};
t.prototype.getTeamInfoSpecial = function() {
var t = this.teamInfo;
if (this.otherTeamInfo) {
t = this.otherTeamInfo;
this.otherTeamInfo = null;
}
return t;
};
t.prototype.getTeamInfo = function() {
return this.teamInfo;
};
t.prototype.setFightingPair = function(t, e) {
var o = u.RoleBaseInfo.roleID, i = 0;
if (t.length <= 0) return null;
for (;i < t.length && !(t[i].MemberIds.indexOf(o) >= 0); i++) ;
this.oppName = e[Math.abs(i - 1)];
return t[i].MemberIds;
};
t.prototype.getOppName = function() {
var t = "";
this.oppName ? t = this.oppName : cc.log("没有对手的队伍名记录");
return t;
};
t.prototype.reqInviteList = function() {
h.Net.sendMsg(a.HttpConst.CTS_WULIN_TEAM_SHOW_INVITE_LIST_REQ, {});
};
t.prototype.onGetInviteList = function(t, e) {
var o = null;
e.hasOwnProperty("error") || (o = e);
r.MessageCenter.dispatch(m.EvName.ARENA_T_GET_INVITE_LIST, o);
};
t.prototype.reqAnswerInvite = function(t) {
h.Net.sendMsg(a.HttpConst.CTS_WULIN_TEAM_INVITE_ANSWER_REQ, {
Agree: 1,
ToTeamId: t
});
};
t.prototype.onAnswerInviteCallback = function(t, e) {
if (e.hasOwnProperty("error")) 10463 == e.error && y.default.show(n.getText(6000232)); else {
cc.log("接受邀请成功！-Akasaka");
r.MessageCenter.dispatch(m.EvName.ARENA_T_SHOW_PAGE, "ArenaTSignUpUI");
}
};
t.prototype.reqDeleteInvite = function(t) {
h.Net.sendMsg(a.HttpConst.CTS_WULIN_TEAM_DEL_INVITE_REQ, {
TeamId: t
});
};
t.prototype.onDeleteInviteRes = function(t, e) {
e.hasOwnProperty("error") ? this.checkErrors(parseInt(e.error)) : r.MessageCenter.dispatch(m.EvName.ARENA_T_DELETE_INVITE, e.TeamId);
};
t.prototype.onReceiveInvite = function() {
this.redArr[0] = !0;
r.MessageCenter.dispatch(m.EvName.ARENA_T_SHOW_RED_POINT);
};
t.prototype.reqTeamList = function(t, e) {
h.Net.sendMsg(a.HttpConst.CTS_WULIN_TEAM_QUERY_TEAM_REQ, {
Page: t,
MatchReg: e
});
};
t.prototype.onGetQueryTeam = function(t, e) {
e.hasOwnProperty("error");
r.MessageCenter.dispatch(m.EvName.ARENA_T_GET_TEAM_LIST, e);
};
t.prototype.reqJoinTeam = function(t) {
var e = Date.now();
if (!(e - this.curT < 1e3)) {
this.curT = e;
h.Net.sendMsg(a.HttpConst.CTS_WULIN_TEAM_APPLY_REQ, {
ToTeamId: t
});
}
};
t.prototype.onJoinRes = function(t, e) {
if (e.hasOwnProperty("error")) 10463 == e.error ? y.default.show(n.getText(6000232)) : y.default.show(n.getText(6000243)); else {
y.default.show(n.getText(6000242));
r.MessageCenter.dispatch(m.EvName.ARENA_T_APPLY_SUCCESS, e.ToTeamId);
}
};
t.prototype.onReceiveInviteSuccess = function(t, e) {
e.Agree && r.MessageCenter.dispatch(m.EvName.ARENA_T_RECEIVE_INVITE_ANSWER, e.RoleName);
};
t.prototype.reqInvite = function(t) {
h.Net.sendMsg(a.HttpConst.CTS_WULIN_TEAM_INVITE_REQ, {
ToRoleId: t
});
};
t.prototype.onInviteRes = function(t, e) {
if (e.hasOwnProperty("error")) 10463 == e.error ? y.default.show(n.getText(6000232)) : 10454 == e.error ? y.default.show(n.getText(6000235)) : y.default.show(n.getText(6000245)); else {
y.default.show(n.getText(6000244));
r.MessageCenter.dispatch(m.EvName.ARENA_T_INVITE_SUCCESS, e.ToRoleId);
}
};
t.prototype.reqQueryRole = function(t, e) {
h.Net.sendMsg(a.HttpConst.CTS_WULIN_TEAM_QUERY_ROLE_REQ, {
Page: t,
MatchReg: e
});
};
t.prototype.onGetQueryRole = function(t, e) {
var o = null;
e.error || (o = e);
r.MessageCenter.dispatch(m.EvName.ARENA_T_GET_ROLE_LIST, o);
};
t.prototype.reqApplyList = function() {
h.Net.sendMsg(a.HttpConst.CTS_WULIN_TEAM_SHOW_APPLY_LIST_REQ, {});
};
t.prototype.onGetApplyList = function(t, e) {
var o = null;
e.hasOwnProperty("error") || (o = e);
r.MessageCenter.dispatch(m.EvName.ARENA_T_GET_APPLY_LIST, o);
};
t.prototype.reqAnswerApply = function(t) {
h.Net.sendMsg(a.HttpConst.CTS_WULIN_TEAM_APPLY_ANSWER_REQ, {
Agree: !0,
ToRoleId: t
});
};
t.prototype.onAnswerApplyCallback = function(t, e) {
if (e.hasOwnProperty("error")) 10463 == e.error ? y.default.show(n.getText(6000232)) : 10454 == e.error && y.default.show(n.getText(6000235)); else {
e.hasOwnProperty("RoleId") || cc.log("后端加一下字段！回应请求和删除都应该有的");
r.MessageCenter.dispatch(m.EvName.ARENA_T_DELETE_APPLY, e.ToRoleId);
}
};
t.prototype.reqDeleteApply = function(t) {
h.Net.sendMsg(a.HttpConst.CTS_WULIN_TEAM_DEL_APPLY_REQ, {
RoleId: t
});
};
t.prototype.onDeleteApplyRes = function(t, e) {
e.hasOwnProperty("error") ? this.checkErrors(parseInt(e.error)) : r.MessageCenter.dispatch(m.EvName.ARENA_T_DELETE_APPLY, e.RoleId);
};
t.prototype.onReceiveApply = function() {
this.redArr[1] = !0;
r.MessageCenter.dispatch(m.EvName.ARENA_T_SHOW_RED_POINT);
};
t.prototype.onReceiveApplySuccess = function(t, e) {
e.Agree && r.MessageCenter.dispatch(m.EvName.ARENA_T_RECEIVE_APPLY_ANSWER, e.RoleName);
};
t.prototype.reqLeave = function() {
h.Net.sendMsg(a.HttpConst.CTS_WULIN_TEAM_LEAVE_REQ, {});
};
t.prototype.onLeave = function(t, e) {
if (!e.error) {
this.teamInfo = null;
r.MessageCenter.dispatch(m.EvName.ARENA_T_SHOW_PAGE, "ArenaTSignUpUI");
}
};
t.prototype.onLeaveTeamNotify = function(t, e) {
if (this.teamInfo && !cc.js.isEmptyObject(this.teamInfo)) {
var o = e.UniqueId;
if (o == g.WuLinAssemblyMgr.roleUniqueId) {
this.teamInfo = null;
r.MessageCenter.dispatch(m.EvName.ARENA_T_SHOW_PAGE, "ArenaTSignUpUI");
} else for (var i = this.teamInfo.TeamMembers, s = 0; s < i.length; s++) i[s].UniqueId == o && (i[s] = {});
}
};
t.prototype.reqCreate = function(t, e) {
h.Net.sendMsg(a.HttpConst.CTS_WULIN_TEAM_CREATE_REQ, {
TeamName: t,
TeamDeclaration: e
});
};
t.prototype.onCreate = function(t, e) {
if (!e.error) {
y.default.show(n.getText(6000247));
this.teamInfo = e.WuLinTeamInfo;
r.MessageCenter.dispatch(m.EvName.ARENA_T_SHOW_PAGE, "ArenaTSignUpUI");
}
};
t.prototype.reqKickMember = function(t) {
h.Net.sendMsg(a.HttpConst.CTS_WULIN_TEAM_KICKOUT_REQ, {
RoleId: t
});
};
t.prototype.onKickMemberRes = function(t, e) {
if (e.hasOwnProperty("error")) 10060 == e.error ? y.default.show(n.getText(6000236)) : this.checkErrors(parseInt(e.error)); else {
y.default.show(n.getText(6000248));
r.MessageCenter.dispatch(m.EvName.ARENA_T_REFRESH_TEAM_INFO);
}
};
t.prototype.reqUploadRoleInfo = function(t) {
void 0 === t && (t = !0);
var e = g.WuLinAssemblyMgr.getSignData();
if (e && e.lookFace) {
this.enterSuccess = !1;
var o = {
RoleId: e.roleId,
UniqueId: g.WuLinAssemblyMgr.roleUniqueId,
FullName: e.roleName,
LookFace: e.lookFace,
Adjust: e.adjust,
WuGongLevel: e.roleLevel,
Sign: e.sign,
Account: g.WuLinAssemblyMgr.newAccount,
AfterLogin: t
};
cc.log("0." + o.Sign + "--Akasaka");
this.reqUpload(o);
}
};
t.prototype.reqUpdateRoleInfo = function() {
var t = g.WuLinAssemblyMgr.getSignData();
if (t && t.lookFace) {
var e = {
RoleId: t.roleId,
UniqueId: g.WuLinAssemblyMgr.roleUniqueId,
FullName: t.roleName,
LookFace: g.WuLinAssemblyMgr.getLookFaceStr(!1),
Adjust: g.WuLinAssemblyMgr.getAdjustStr(),
WuGongLevel: t.roleLevel,
Account: g.WuLinAssemblyMgr.newAccount,
AfterLogin: !1
};
this.reqUpload(e);
} else cc.log("没有数据，无法更新");
};
t.prototype.reqUpload = function(t) {
h.Net.sendMsg(a.HttpConst.CTS_WULIN_ROLE_INFO_UPLOAD_REQ, t);
};
t.prototype.onUploadSuccess = function(t, e) {
if (e.hasOwnProperty("error")) {
this.checkErrors(parseInt(e.error));
if (0 == g.WuLinAssemblyMgr.getConnectType()) {
g.WuLinAssemblyMgr.reqCloseAssembly();
cc.log("上传错误");
} else y.default.popLayer("上传错误，要回本服去", function() {
_.MultiPlayerModel.reqLeaveMultipleScene();
});
}
};
t.prototype.onEnterSystemNotify = function(t, e) {
this.enterSuccess = !0;
if (e) {
g.WuLinAssemblyMgr.setSTimestamp(e.SystemSecond);
var o = !!e.ShowRedPoint && e.ShowRedPoint;
this.teamInfo = e.WuLinTeamInfo;
this.redArr[this.teamInfo ? 1 : 0] = o;
0 == g.WuLinAssemblyMgr.getConnectType() && g.WuLinAssemblyMgr.openWulinUI();
}
};
t.prototype.reqStartSignUp = function() {
h.Net.sendMsg(a.HttpConst.CTS_WULIN_TEAM_SIGN_UP_REQ, {});
};
t.prototype.onSignUpRes = function(t, e) {
if (e.hasOwnProperty("error")) {
10470 == e.error ? y.default.show(n.getText(6000227)) : this.checkErrors(parseInt(e.error));
cc.log("报名发起失败！");
}
};
t.prototype.reqRespond = function(t) {
h.Net.sendMsg(a.HttpConst.CTS_WULIN_TEAM_RING_ACK_REQ, {
Agree: t
});
};
t.prototype.onRespondRes = function(t, e) {
e.hasOwnProperty("error") && this.checkErrors(parseInt(e.error));
};
t.prototype.onRespondNotify = function(t, e) {
if (this.teamTip && cc.isValid(this.teamTip, !0)) {
var o = e.WuLinTeamRingInfo;
2 == e.UpdateType && (4 == e.Reason ? 1 == o.RingType ? this.teamInfo.TeamSignUp = !0 : 2 == o.RingType && (this.matching = !0) : (2 == o.RingType || this.matching) && (this.matching = !1));
r.MessageCenter.dispatch(m.EvName.ARENA_T_TIP_UPDATE, e);
} else this.showTeamConfirmTipUI(e.WuLinTeamRingInfo);
};
t.prototype.showTeamConfirmTipUI = function(t) {
var e = this;
r.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
this.teamTip && cc.isValid(this.teamTip, !0) ? this.teamTip.refresh(t) : c.default.wulinBundle.load("arenaTeam/TeamConfirmTip", cc.Prefab, function(o, i) {
var s = cc.instantiate(i);
e.teamTip = s.addComponent(v.default);
p.PopUpMgr.addPopUp(s, l.LayerMgr.popUpLayer);
e.teamTip.setData(t);
});
};
t.prototype.readyToMatch = function() {
c.default.wulinBundle.load("arenaTeam/ArenaTScoreUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("ArenaTScoreUI");
p.PopUpMgr.addPopUp(o, l.LayerMgr.popUpLayer);
});
};
t.prototype.reqStartMatch = function() {
this.matching = !0;
h.Net.sendMsg(a.HttpConst.CTS_WULIN_TEAM_MATCH_REQ, {});
};
t.prototype.onStartMatchRes = function(t, e) {
if (e.hasOwnProperty("error")) {
this.matching = !1;
this.checkErrors(parseInt(e.error));
r.MessageCenter.dispatch(m.EvName.ARENA_MATCH_CANCLED);
} else {
if (e.hasOwnProperty("target") && e.target.WuLinTeamMemberList.length > 0) {
this.oppName = e.target.TeamName;
if (this.matching) r.MessageCenter.dispatch(m.EvName.ARENA_MATCH_ENDED, e); else {
r.MessageCenter.dispatch(m.EvName.ARENA_T_SHOW_PAGE, "close");
c.default.wulinBundle.load("arenaTeam/ArenaTMatchUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o), s = i.addComponent("ArenaTMatchUI");
p.PopUpMgr.addPopUp(i, l.LayerMgr.popUpLayer);
s.setData(e);
});
}
} else if (this.matching) {
var o = e.Score - (e.OldScore ? e.OldScore : 0);
y.default.show(n.getText(9127).replace(/\[1\]/, o));
r.MessageCenter.dispatch(m.EvName.ARENA_MATCH_ENDED);
} else y.default.show(n.getText(9134));
this.matching = !1;
}
};
t.prototype.reqCancleMatch = function() {
h.Net.sendMsg(a.HttpConst.CTS_WULIN_TEAM_MATCH_CANCLE_REQ, {});
};
t.prototype.onCancleMatchRes = function(t, e) {
e.hasOwnProperty("error") && this.checkErrors(parseInt(e.error));
r.MessageCenter.dispatch(m.EvName.ARENA_MATCH_CANCLED);
};
t.prototype.reqSendWatchMsg = function(t, e) {
h.Net.sendMsg(a.HttpConst.CTS_WULIN_TEAM_ROOM_SEND_MSG_REQ, {
Content: t,
RoomId: e
});
};
t.prototype.onSendWatchingMsgRes = function(t, e) {
g.WuLinAssemblyMgr.showWatchMsg(!e.hasOwnProperty("error"), e.Content);
};
t.prototype.reqUseWatchingItem = function(t, e, o) {
h.Net.sendMsg(a.HttpConst.CTS_WULIN_TEAM_ROOM_USE_ITEM_REQ, {
TargetId: e,
UsedItemId: t,
RoomId: o
});
};
t.prototype.onUseWatchingItemRes = function(t, e) {
g.WuLinAssemblyMgr.showSelfUseItem(!e.hasOwnProperty("error"));
};
t.prototype.onGetTeamInfo = function(t, e) {
var o = !this.teamInfo || cc.js.isEmptyObject(this.teamInfo);
this.teamInfo = e.WuLinTeamInfo;
o && r.MessageCenter.dispatch(m.EvName.ARENA_T_SHOW_PAGE, "ArenaTSignUpUI");
};
t.prototype.reqScoreList = function(t) {
var e = this.teamInfo ? this.teamInfo.TeamId : 0, o = I.NetMgr.wulinHttp;
if (o && o.checkConnected()) {
o.sendRequest(a.HttpConst.REQ_WULIN_TEAM_SCORE_RANK, {
TeamId: e,
Page: t
}, null, !0, !0);
return !0;
}
return !1;
};
t.prototype.onGetScroeRank = function(t, e) {
e.roleID > 0 && r.MessageCenter.dispatch(m.EvName.GET_RANK_LIST_EVENT, e);
};
t.prototype.reqEliminate = function(t) {
var e = I.NetMgr.wulinHttp;
if (e && e.checkConnected()) {
e.sendRequest(a.HttpConst.REQ_WULIN_TEAM_ELIMINATE, t, null, !0, !0);
return !0;
}
return !1;
};
t.prototype.onGetEliminateData = function(t, e) {
r.MessageCenter.dispatch(m.EvName.GET_ELIMINATION_INFO_EVENT, e.queue);
};
t.prototype.reqGetAssemblyInfo = function() {
var t = I.NetMgr.wulinHttp;
if (t && t.checkConnected() && g.WuLinAssemblyMgr.checkConnected()) {
var e = -1;
this.teamInfo && this.teamInfo.hasOwnProperty("TeamId") && (e = this.teamInfo.TeamId);
t.sendRequest(a.HttpConst.REQ_WULIN_TEAM_ASSEMBLY_INFO, e, null, !0, !0);
return !0;
}
return !1;
};
t.prototype.onGetAssemblyInfo = function(t, e) {
e.hasOwnProperty("match_step") && (this.matchStep = e.match_step);
r.MessageCenter.dispatch(m.EvName.GET_ASSEMBLY_INFO_EVENT, e);
};
t.prototype.requireWash = function(t, e, o) {
for (var i = [], s = [], n = 1; n < e.length; n++) i.push(e[n]);
for (var r = 1; r < o.length; r++) s.push(o[r]);
var c = {
roleID: u.RoleBaseInfo.roleID,
armStrong: t[1] - 10,
shenFa: t[2] - 10,
bone: t[3] - 10,
understanding: t[4] - 10,
addArr: i,
fosterArr: s
};
I.NetMgr.http.sendRequest(a.HttpConst.WASH_MEDICINE, c);
};
t.prototype.onWashRes = function(t, e) {
if (1 == e.eRet) {
u.RoleBaseInfo.baseArmStrong = e.armStrong;
u.RoleBaseInfo.baseShenFa = e.shenFa;
u.RoleBaseInfo.baseBone = e.bone;
u.RoleBaseInfo.baseUnderstanding = e.understanding;
u.RoleBaseInfo.armStrong = e.armStrong;
u.RoleBaseInfo.shenFa = e.shenFa;
u.RoleBaseInfo.bone = e.bone;
u.RoleBaseInfo.understanding = e.understanding;
e.hasOwnProperty("bloodArr") && (b.MarryModel.cycleData[8] = e.bloodArr);
e.hasOwnProperty("fosterArr") && (b.MarryModel.cycleData[7] = e.fosterArr);
e.hasOwnProperty("maxWuxin") && (b.MarryModel.maxWuxin = e.maxWuxin);
var o = b.MarryModel.cycleData;
for (var i in d.UserModel.entity.equipments) d.UserModel.entity.equipments[i] && (u.RoleBaseInfo.equipments[i] = d.UserModel.entity.equipments[i].id);
C.RoleOtherInfo.setAllHpAndMp2();
d.UserModel.setupEntity();
if (o.length >= 5) {
d.UserModel.entity.strength.baseValue = e.armStrong + o[7][0] + o[8][0];
d.UserModel.entity.shenfa.baseValue = e.shenFa + o[7][1] + o[8][1];
d.UserModel.entity.gengu.baseValue = e.bone + o[7][2] + o[8][2];
d.UserModel.entity.perception.baseValue = e.understanding + o[7][3] + o[8][3];
}
N.JinmaiModel.parseMeridianInfo(N.JinmaiModel.acupoint2Lv);
d.UserModel.entity.hp.init();
d.UserModel.entity.mp.init();
d.UserModel.entity.hp.limit = u.RoleBaseInfo.hpLimit;
d.UserModel.entity.hp.remaining = u.RoleBaseInfo.hpRemaining;
d.UserModel.entity.mp.remaining = u.RoleBaseInfo.mpRemaining;
u.RoleBaseInfo.gold = e.curGold;
u.RoleBaseInfo.washTime = e.washTimes;
this.showUpgradeCartoon(0);
} else y.default.show(n.getText("910"));
};
t.prototype.showUpgradeCartoon = function(t) {
c.default.prefabs.load("uispineAct/UpgradeActionUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.getComponent("UpgradeActionUI").setData(t);
p.PopUpMgr.addPopUp(i, l.LayerMgr.popUpLayer);
});
};
t.prototype.getMySkillsStr = function() {
var t, e = d.UserModel.entity;
t = e.skillTypeEquipped != f.FIST ? [ f.FIST, e.skillTypeEquipped, f.QINGONG, f.NEIGONG ] : [ f.FIST, f.QINGONG, f.NEIGONG ];
for (var o = [], i = 0; i < t.length; i++) o.push(e.getEquippedSkill(t[i]));
return JSON.stringify(o);
};
t.prototype.getMyName = function() {
return "[" + n.getSchool(d.UserModel.entity.school) + "]" + u.RoleBaseInfo.userName;
};
t.prototype.getMyWuGongLevel = function() {
return i.SkillTable.getMyRoleArtLv();
};
t.prototype.isInTeam = function() {
return !!this.teamInfo;
};
t.prototype.getPlaceTextByPos = function(t) {
var e = [ 9243, 9244, 9245 ];
return e[t] ? n.getText(e[t]) : "";
};
t.prototype.getPosByLv = function(t) {
void 0 === t && (t = 0);
0 == t && (t = i.SkillTable.getMaxBaseLv());
var e = [ 403, 404, 405, 406, 407, 408 ];
e.forEach(function(t, o) {
e[o] = s.getConstByID(t);
});
var o = -1;
t >= e[0] && t <= e[1] ? o = 0 : t >= e[2] && t <= e[3] ? o = 1 : t >= e[4] && t <= e[5] && (o = 2);
return o;
};
t.prototype.getMyPosInTeam = function() {
var t = -1;
if (this.teamInfo && this.teamInfo.TeamMembers) for (var e = this.teamInfo.TeamMembers, o = 0; o < e.length; o++) if (e[o].UniqueId == g.WuLinAssemblyMgr.roleUniqueId) {
t = o;
break;
}
return t;
};
t.prototype.getMyPlaceText = function() {
var t = i.SkillTable.getMaxBaseLv(), e = this.getPosByLv(t);
return this.getPlaceTextByPos(e);
};
t.prototype.getMemberCoatBaseData = function(t) {
if (!this.teamInfo || cc.js.isEmptyObject(this.teamInfo)) return null;
var e = this.teamInfo.TeamMembers[t];
if (!e || cc.js.isEmptyObject(e) || e.UniqueId == g.WuLinAssemblyMgr.roleUniqueId || e.LookFace.length <= 0) return C.RoleOtherInfo.getRoleCoatBaseData();
var o = JSON.parse(e.LookFace), i = 0, n = o.roleEquipId;
n && (i = s.getItem(n, "item").equip);
var r = {};
r.sex = o.sex;
r.age = o.age;
r.face = o.fValue;
r.fashi = o.roleWig;
r.equip = o.roleEquipId;
r.weapnDisplayID = i;
r.coat = o.roleFashion;
r.userName = e.FullName;
r.titleId = 200;
r.head = o.bValue;
r.school = o.school;
r.isShowName = !1;
r.sexState = 1 == o.sex ? 1 : 0;
r.roleID = e.UniqueId;
r.faceStr = M.MadUtilsTS.getAppearanceValueImage(o.sex, o.age, o.fValue, o);
return r;
};
t.prototype.destroy = function() {
this.teamInfo = null;
this.otherTeamInfo = null;
this.redArr = [ !1, !1 ];
this.teamTip = null;
this.matching = !1;
this.oppName = null;
this.matchStep = 0;
this.enterSuccess = !1;
this.searchResolve = null;
this.canclePop = !1;
};
t.prototype.checkErrors = function() {};
t.prototype.initDebugStrs = function() {};
return t;
}();
o.ArenaTeamModel = new R();
cc._RF.pop();
}, {
"../../scripts/battlesystem/SkillTypes": void 0,
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/BundleMgr": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/mgrs/UIMgr": void 0,
"../../scripts/models/JinmaiModel": void 0,
"../../scripts/models/MarryModel": void 0,
"../../scripts/models/MultiPlayerModel": void 0,
"../../scripts/models/RoleOtherInfo": void 0,
"../../scripts/models/SkillTable": void 0,
"../../scripts/models/UserModel": void 0,
"../../scripts/models/vos/RoleBaseInfo": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/Net": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0,
"../../scripts/utils/MadUtilsTS": void 0,
"../mgrs3/WuLinAssemblyMgr": "WuLinAssemblyMgr",
"../ui3/arenaTeam/TeamConfirmTip": "TeamConfirmTip"
} ],