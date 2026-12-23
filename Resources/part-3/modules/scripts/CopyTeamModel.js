CopyTeamModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9d6c0lvVo1HHYFMcvouUque", "CopyTeamModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.CopyTeamModel = void 0;
var i = t("../gameconfigs/LangMgr"), n = t("../utils/MadUtils"), r = t("../gameconfigs/CFMgr"), a = t("../core/events/MessageCenter"), s = t("../net/HttpConst"), l = t("../gui/uicomponents/Alert"), c = t("../utils/EvName"), p = t("../net/Net"), h = t("./CopyFightModel"), u = t("./CopyCollectModel"), f = t("./vos/RoleBaseInfo"), d = t("../mgrs/TimeMgr"), g = t("./RoleOtherInfo"), m = t("./wSocket/WebSocketModel"), y = t("./SServerFightModel"), v = t("./MultiPlayerModel"), _ = t("../mgrs/BundleMgr"), S = t("../mgrs/LayerMgr"), M = t("../core/ui/mgrs/PopUpMgr"), I = t("../mgrs/GSceneMgr"), E = t("./ColorVerModel"), T = t("./TianJiWuXingModel"), b = t("../net/NetMgr"), C = function() {
function e() {
this.teamBrief = {};
this.myTeamAy = [];
this.teamApplyList = [];
this.teamSlotList = [];
this.teamMembersMap = {};
this.itemRender = null;
this.isTipApply = !1;
this.challengeBossID = 0;
this.challengeTime = 0;
}
e.prototype.init = function() {
var t = this;
this.teamBrief = {};
this.myTeamAy = [];
this.teamApplyList = [];
this.teamSlotList = [];
this.teamMembersMap = {};
this.itemRender = null;
this.isTipApply = !1;
this.challengeBossID = 0;
this.challengeTime = 0;
a.MessageCenter.on(s.HttpConst.STC_ROLE_TEAM_UPDATE, function(t, e) {
var o = e.RoleId, i = e.TeamId, n = v.MultiPlayerModel.mapOfRoleData;
n.hasOwnProperty(o) && (n[o].sceneRoleInfo.TeamId = i);
}, this);
a.MessageCenter.on(s.HttpConst.STC_TEAM_INFO, this.setMyteamInfoData, this);
a.MessageCenter.on(s.HttpConst.STC_JOINTEAM_RES, function(t, e) {
0 == e.Ret && l.default.show(i.getText(3338));
}, this);
a.MessageCenter.on(s.HttpConst.STC_QUIT_TEAMRES, function(t, e) {
0 == e.Ret && l.default.show(i.getText(3433));
}, this);
a.MessageCenter.on(s.HttpConst.STC_SCENE_TEAM_BRIEF_RES, function(e, o) {
if (0 == o.Ret && o.hasOwnProperty("TeamBriefList")) {
for (var i = [], n = 0; n < o.TeamBriefList.length; n++) {
var r = o.TeamBriefList[n];
(!t.teamBrief.hasOwnProperty("TeamId") || t.teamBrief.hasOwnProperty("TeamId") && r.TeamId != t.teamBrief.TeamId) && i.push(r);
}
a.MessageCenter.dispatch(c.EvName.TEAM_PLAYER_LIST_EVENT, i);
}
}, this);
a.MessageCenter.on(s.HttpConst.STC_APPLYINFO, function(e, o) {
t.teamApplyList.push(o);
t.setApplyState(!0);
}, this);
a.MessageCenter.on(s.HttpConst.STC_HANDAPPLY_JOINTEAMRES, function(e, o) {
for (var i = 0; i < t.teamApplyList.length; i++) if (o.RoleId == t.teamApplyList[i].ApplyRoleId) {
t.teamApplyList.splice(i, 1);
break;
}
t.setApplyState(t.teamApplyList.length > 0);
0 != o.Ret && p.Net.errorFunction(o.Ret);
a.MessageCenter.dispatch(c.EvName.TEAM_APPLYLIST_EVENT, t.itemRender);
}, this);
a.MessageCenter.on(s.HttpConst.STC_APPLYJOIN_TEAMANSWER, function(t, e) {
var o = g.RoleOtherInfo.changeInputWordStr(e.LeaderName);
0 == e.Operator ? l.default.show(i.getText(3415).replace(/\[1\]/, o)) : l.default.show(i.getText(3414).replace(/\[1\]/, o));
}, this);
a.MessageCenter.on(s.HttpConst.STC_KICK_OUT_TEAMRES, function(t, e) {
0 == e.Ret && l.default.show(i.getText(6000140));
}, this);
a.MessageCenter.on(s.HttpConst.STC_QUIT_TEAMNOTIFY, this.teamQuitNotifyData, this);
a.MessageCenter.on(s.HttpConst.STC_SET_TEAMDECLARATIONUPDATE, this.showTeamDeClear, this);
a.MessageCenter.on(s.HttpConst.STC_INVITEJOINTEAMNOTIFY, function(e, o) {
t.showInviteUI(o.TeamBrief);
}, this);
a.MessageCenter.on(s.HttpConst.STC_ROLE_SLOT_UPDATE, this.setNewRoleSlotData, this);
a.MessageCenter.on(s.HttpConst.STC_TEAMMEBER_CHANGE, this.setTeamMembersState, this);
a.MessageCenter.on(s.HttpConst.STC_TEAM_MEMBER_PROPERTY_NOTIFY, this.setTeamMemberWeaponChange, this);
a.MessageCenter.on(s.HttpConst.STC_ANSWERINVITEJOIN_RES, function(t, e) {
0 == e.Ret && v.MultiPlayerModel.reqFindNearPlayer();
}, this);
a.MessageCenter.on(s.HttpConst.STC_ANSWERINVITEJOINTEAMNOTIFY, function(t, e) {
1 == e.Answer && l.default.show(i.getText(3345).replace(/\[1\]/, g.RoleOtherInfo.changeInputWordStr(e.RoleName)));
}, this);
a.MessageCenter.on(s.HttpConst.CALL_DRAGON, this.onCallDragon, this);
a.MessageCenter.on(s.HttpConst.GET_DRAGON, this.onGetDragon, this);
a.MessageCenter.on(s.HttpConst.MAKE_WISH_DRAGON, this.onMakeWishDragon, this);
};
e.prototype.setMyteamInfoData = function(e, o) {
if (o.hasOwnProperty("TeamBrief")) {
this.teamBrief = o.TeamBrief;
a.MessageCenter.dispatch(c.EvName.TEAM_STATE_EVENT, {});
}
if (o.hasOwnProperty("TeamMemberList")) {
this.myTeamAy = this.sortTeamArray(o.TeamMemberList);
this.setTeamMembersMap(o.TeamMemberList);
a.MessageCenter.dispatch(c.EvName.TEAM_MEMBER_SHOW_EVENT, {});
a.MessageCenter.dispatch(c.EvName.TEAM_CHANGE_EVENT, {
UpdateType: 2
});
}
if (o.hasOwnProperty("ApplyInfoList")) {
this.teamApplyList = [];
for (var i = 0; i < o.ApplyInfoList.length; i++) {
var n = o.ApplyInfoList[i];
0 == parseInt(n.ApplyAnswer) && this.teamApplyList.push(n);
}
this.setApplyState(this.teamApplyList.length > 0);
}
o.hasOwnProperty("TeamTianJiLockData") && T.TianJiWuXingModel.initTeamTianJiLockData(o.TeamTianJiLockData);
o.hasOwnProperty("FiveLinesDiagramData") && T.TianJiWuXingModel.initFiveLinesDiagramData(o.FiveLinesDiagramData);
o.hasOwnProperty("RoleSlot") && (this.teamSlotList = o.RoleSlot);
o.hasOwnProperty("OpenedGear") && (h.CopyFightModel.levelMap = o.OpenedGear);
o.hasOwnProperty("KilledNpc") && (h.CopyFightModel.killMasterNpc = o.KilledNpc);
o.hasOwnProperty("MapGearList") && h.CopyFightModel.setGearDatas(o.MapGearList);
u.CopyCollectModel.copyCollectItem = {};
if (o.hasOwnProperty("CollectionRollItemInfoList")) for (var r = o.CollectionRollItemInfoList, s = 0; s < r.length; s++) {
var l = parseInt(r[s].CollectionId) % 8;
u.CopyCollectModel.copyCollectItem[l] = r[s];
}
o.hasOwnProperty("exploreBoxInfo") && Promise.resolve().then(function() {
return t("../../scripts3/model3/ExploreBoxModel");
}).then(function(t) {
t.ExploreBoxModel.setData(o.exploreBoxInfo);
});
h.CopyFightModel.finishCollect = [];
o.hasOwnProperty("PickedList") && (h.CopyFightModel.finishCollect = o.PickedList);
o.hasOwnProperty("statueInfo") && Promise.resolve().then(function() {
return t("../../scripts3/model3/StatueModel");
}).then(function(t) {
t.StatueModel.setData(o.statueInfo);
});
o.hasOwnProperty("eightDiagramsInfo") && Promise.resolve().then(function() {
return t("../../scripts3/model3/BaguaModel");
}).then(function(t) {
t.BaguaModel.setData(o.eightDiagramsInfo);
});
o.hasOwnProperty("exchangeInfo") && Promise.resolve().then(function() {
return t("../../scripts3/model3/CopyModelEx");
}).then(function(t) {
t.CopyModelEx.initExchangeData(o.exchangeInfo);
});
h.CopyFightModel.showNpcArr = [];
h.CopyFightModel.initNpcs();
};
e.prototype.setNewRoleSlotData = function(t, e) {
if (e.hasOwnProperty("RoleSlot")) for (var o = 0; o < e.RoleSlot.length; o++) this.addRoleSlot(e.RoleSlot[o]);
};
e.prototype.showTeamDeClear = function(t, e) {
this.teamBrief.TeamDeclaration = e.Declaration;
a.MessageCenter.dispatch(c.EvName.SET_DECLEARA_EVENT, {});
l.default.show(i.getText(4232));
};
e.prototype.teamQuitNotifyData = function(t, e) {
if (5 == e.Reason) {
var o = i.getText(3346).replace(/\[1\]/, g.RoleOtherInfo.changeInputWordStr(e.LeaderName)), n = cc.view.getVisibleSize(), r = new cc.Node();
r.addComponent(cc.Label);
r.addComponent(cc.LabelOutline);
r.setPosition(cc.v3(0, .25 * n.height));
r.color = cc.color(0, 0, 0, 255);
r.getComponent(cc.Label).fontSize = 25;
r.setAnchorPoint(.5, 0);
S.LayerMgr.bulletTitleLayer.addChild(r);
r.getComponent(cc.Label).string = o;
var s = r.getComponent(cc.LabelOutline);
s.color = cc.color(255, 255, 255, 255);
s.width = 3;
cc.tween(r).by(4, {
position: cc.v3(0, 250, 0)
}).call(function() {
S.LayerMgr.bulletTitleLayer.destroyAllChildren();
}).start();
}
if (2 == e.Reason || 5 == e.Reason || 10 == e.Reason) {
this.destroy();
a.MessageCenter.dispatch(c.EvName.TEAM_STATE_EVENT, {});
a.MessageCenter.dispatch(c.EvName.TEAM_MEMBER_SHOW_EVENT, {});
}
};
e.prototype.setTeamMemberWeaponChange = function(t, e) {
for (var o = 0; o < e.RoleProperty.length; o++) if (this.teamMembersMap.hasOwnProperty(e.RoleId) && 2 == e.RoleProperty[o].Type) {
this.teamMembersMap[e.RoleId].MemberExtendData.roleWeapon = e.RoleProperty[o].Value;
a.MessageCenter.dispatch(c.EvName.TEAM_CHANGE_EQUIP_EVENT, {
roleId: e.RoleId,
equip: e.RoleProperty[o].Value
});
break;
}
};
e.prototype.setTeamMembersState = function(t, e) {
switch (parseInt(e.UpdateType)) {
case 1:
this.setTeamListArray(e);
break;

case 2:
case 5:
case 7:
case 10:
case 11:
if (e.hasOwnProperty("TeamMember")) {
for (var o = e.TeamMember.RoleId, i = 0; i < this.myTeamAy.length; i++) if (this.myTeamAy[i].RoleId == o) {
this.myTeamAy.splice(i, 1);
break;
}
delete this.teamMembersMap[o];
this.deleteSlotRoleData(o);
this.myTeamAy = this.sortTeamArray(this.myTeamAy);
a.MessageCenter.dispatch(c.EvName.TEAM_CHANGE_EVENT, e);
}
break;

case 3:
if (e.hasOwnProperty("TeamMember")) {
var n = e.TeamMember.RoleId;
if (this.teamMembersMap.hasOwnProperty(n)) {
this.teamMembersMap[n].Online = 1;
a.MessageCenter.dispatch(c.EvName.TEAM_CHANGE_EVENT, e);
}
}
break;

case 4:
if (e.hasOwnProperty("TeamMember")) {
n = e.TeamMember.RoleId;
if (this.teamMembersMap.hasOwnProperty(n)) {
this.teamMembersMap[n].Online = 0;
a.MessageCenter.dispatch(c.EvName.TEAM_CHANGE_EVENT, e);
}
}
break;

case 6:
if (e.hasOwnProperty("TeamMember")) {
var r = e.TeamMember;
this.teamBrief.TeamLeaderId = r.RoleId;
this.teamBrief.TeamLeaderName = r.RoleName;
this.myTeamAy = this.sortTeamArray(this.myTeamAy);
a.MessageCenter.dispatch(c.EvName.TEAM_CHANGE_EVENT, e);
}
break;

case 8:
case 13:
if (e.hasOwnProperty("TeamMember")) {
n = e.TeamMember.RoleId;
if (this.teamMembersMap.hasOwnProperty(n)) {
e.TeamMember.hasOwnProperty("Ready") && 1 == e.TeamMember.Ready ? this.teamMembersMap[n].Ready = e.TeamMember.Ready : this.teamMembersMap[n].Ready = 0;
n == f.RoleBaseInfo.roleID && a.MessageCenter.dispatch(c.EvName.TEAM_READY_EVENT, {});
a.MessageCenter.dispatch(c.EvName.TEAM_CHANGE_EVENT, e);
}
}
}
};
e.prototype.setTeamListArray = function(t) {
if (t.hasOwnProperty("TeamMember")) {
var e = t.TeamMember.RoleId;
if (!this.teamMembersMap.hasOwnProperty(e)) {
this.teamMembersMap[e] = t.TeamMember;
this.myTeamAy.push(t.TeamMember);
this.myTeamAy = this.sortTeamArray(this.myTeamAy);
a.MessageCenter.dispatch(c.EvName.TEAM_CHANGE_EVENT, t);
}
}
};
e.prototype.reqNearTeams = function() {
p.Net.sendMsg(s.HttpConst.CTS_SCRENETEAMBRIEF_REQ, {});
};
e.prototype.reqHandleApply = function(t, e, o) {
this.itemRender = o;
p.Net.sendMsg(s.HttpConst.CTS_HANDAPPLYJOINTEAM_REQ, {
RoleId: t,
Operator: e
});
};
e.prototype.reqApplyJoin = function(t) {
p.Net.sendMsg(s.HttpConst.CTS_JOINTEAM_REQ, {
TeamId: t
});
};
e.prototype.reqTeamInvite = function(t) {
p.Net.sendMsg(s.HttpConst.CTS_INVITEJOINTEAM_REQ, {
TargetRoleId: t
});
};
e.prototype.reqInviteAnswer = function(t, e) {
p.Net.sendMsg(s.HttpConst.CTS_ANSWERINVITE_REQ, {
TeamId: t,
Answer: e
});
};
e.prototype.reqLeaveTeam = function() {
p.Net.sendMsg(s.HttpConst.CTS_QUITTEAM_REQ, {});
};
e.prototype.reqKickOutTeam = function(t) {
p.Net.sendMsg(s.HttpConst.CTS_KICKOUT_REQ, {
KickOutRoleId: t
});
};
e.prototype.reqReadyTem = function() {
var t = r.getCopyConstData(h.CopyFightModel.copyType), e = parseInt(t.item[0]), o = parseInt(t.item[1]), i = f.RoleBaseInfo.getItemNum(e), n = this.getRoleReadyState(), a = !n && i >= o;
p.Net.sendMsg(s.HttpConst.CTS_TEAMREADY_REQ, {
roleId: f.RoleBaseInfo.roleID,
Ready: n ? 0 : 1,
IsHaveEliteCopyItem: +a
});
};
e.prototype.reqCreateTeam = function() {
p.Net.sendMsg(s.HttpConst.CTS_CREATETEAM_REQ, {});
};
e.prototype.reqSetDeclarationTeam = function(t) {
p.Net.sendMsg(s.HttpConst.CTS_SETTEAMDECLARATION_REQ, {
Declaration: t
});
};
e.prototype.reqSetSlotTeam = function(t) {
l.default.show(i.getText(3431));
p.Net.sendMsg(s.HttpConst.CTS_SETROLESLOT_REQ, {
RoleSlot: t
});
};
e.prototype.getIsOrCaption = function() {
var t = !1;
this.teamBrief.hasOwnProperty("TeamLeaderId") && this.teamBrief.TeamLeaderId == f.RoleBaseInfo.roleID && (t = !0);
return t;
};
e.prototype.judgeChatIsLeader = function(t) {
var e = !1;
this.teamBrief.hasOwnProperty("TeamLeaderId") && this.teamBrief.TeamLeaderId == t && (e = !0);
return e;
};
e.prototype.showInviteUI = function(t) {
_.default.prefabs.load("fuben/yaoqing", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
M.PopUpMgr.addPopUp(i, S.LayerMgr.topLayer, 1, !1);
i.addComponent("TeamInviteUI").setData(t);
});
};
e.prototype.getTeamSlotList = function() {
for (var t = [], e = 0; e < this.teamSlotList.length; e++) {
var o = this.teamSlotList[e], i = {
RoleId: o.RoleId,
RoleSlot: o.RoleSlot
};
t.push(i);
}
return t;
};
e.prototype.judgeSlotPox = function(t) {
for (var e = -1, o = 0; o < this.teamSlotList.length; o++) {
var i = this.teamSlotList[o];
if (i.RoleId == t) {
e = i.RoleSlot;
break;
}
}
return e;
};
e.prototype.deleteSlotRoleData = function(t) {
for (var e = 0; e < this.teamSlotList.length; e++) if (this.teamSlotList[e].RoleId == t) {
this.teamSlotList.splice(e, 1);
break;
}
};
e.prototype.setTeamMembersMap = function(t) {
for (var e = 0; e < t.length; e++) {
var o = t[e].RoleId;
this.teamMembersMap[o] = t[e];
v.MultiPlayerModel.mapOfRoleData.hasOwnProperty(o) && (v.MultiPlayerModel.mapOfRoleData[o].BoatId = t[e].RoleBoatId);
}
};
e.prototype.getTeamMembersMapInfo = function(t) {
return this.teamMembersMap.hasOwnProperty(t) ? this.teamMembersMap[t] : null;
};
e.prototype.getMemberName = function(t) {
return this.teamMembersMap.hasOwnProperty(t) ? g.RoleOtherInfo.changeInputWordStr(this.teamMembersMap[t].RoleName) : "player" + t + Math.floor(1e3 * Math.random());
};
e.prototype.getRoleReadyState = function() {
return this.teamMembersMap.hasOwnProperty(f.RoleBaseInfo.roleID) && this.teamMembersMap[f.RoleBaseInfo.roleID].Ready > 0;
};
e.prototype.getRoleBoatID = function() {
return this.teamMembersMap[f.RoleBaseInfo.roleID] && this.teamMembersMap[f.RoleBaseInfo.roleID].hasOwnProperty("RoleBoatId") ? this.teamMembersMap[f.RoleBaseInfo.roleID].RoleBoatId : 0;
};
e.prototype.getRoleMembersData = function(t, e, o) {
var i = n.calAppearance(t.baseGengu, t.numDeaths, t.appearBase), r = {};
r.roleId = o;
r.sex = g.RoleOtherInfo.getCurRoleSexId(t.roleSex);
r.face = i;
r.fashi = t.roleHead;
r.equip = t.roleWeapon;
r.coat = t.roleBody;
r.userName = e;
r.titleId = t.roleTitle;
r.age = n.calAge(13, t.TotalGameTime) - t.YoungTimes;
r.head = n.calBody(Math.ceil(t.NumStuffed - 1e4));
r.school = t.roleSchool;
r.roleSkillLevel = t.roleSkillLevel;
r.isShowName = !0;
r.sexState = t.roleSex;
r.SeniorSchool = t.hasOwnProperty("SeniorSchool") ? t.SeniorSchool : 0;
t.hasOwnProperty("HanYuGongAge") && t.HanYuGongAge > 0 && (r.age = Math.min(r.age, t.HanYuGongAge));
r.fashionEffect = 0;
t.hasOwnProperty("FashionEffect") && (r.fashionEffect = t.FashionEffect);
r.backOrnament = 0;
t.hasOwnProperty("BackOrnament") && (r.backOrnament = t.BackOrnament);
t.hasOwnProperty("WeaponSkinId") && (r.weaponskinId = t.WeaponSkinId);
t.hasOwnProperty("MakeUpID") && t.MakeUpID > 0 && (r.titivateObj = {
5: t.MakeUpID
});
var a = 0;
t.hasOwnProperty("MakeUpID") && t.MakeUpID > 0 && (a = t.MakeUpID);
r.head = r.head.toString() + "," + a.toString();
return r;
};
e.prototype.addRoleSlot = function(t) {
for (var e = !1, o = 0; o < this.teamSlotList.length; o++) if (this.teamSlotList[o].RoleId == t.RoleId) {
this.teamSlotList[o] = t;
e = !0;
break;
}
e || this.teamSlotList.push(t);
};
e.prototype.sortTeamArray = function(t) {
for (var e = this.teamBrief.TeamLeaderId, o = 0; o < t.length; o++) if (e == t[o].RoleId) {
var i = t[o];
t.splice(o, 1);
t.splice(0, 0, i);
break;
}
return t;
};
e.prototype.judgeReadyState = function(t) {
void 0 === t && (t = !0);
var e = I.GSceneMgr.getCurSceneID();
if (2 == r.getItem(e, "map").type1) {
t && l.default.show(i.getText(3580));
return !0;
}
return !1;
};
e.prototype.setApplyState = function(t) {
this.isTipApply = t;
a.MessageCenter.dispatch(c.EvName.TEAM_APPLY_EVENT);
};
e.prototype.enterTeamCopy = function(t) {
this.openCopyEnter(t);
};
e.prototype.openCopyEnter = function(t) {
.001 * d.TimeMgr.getSTimestamp() <= g.RoleOtherInfo.serverOpenTime ? E.ColorVerModel.changeColorBeforeEnter(function() {
h.CopyFightModel.setSelectCopyModel(t);
m.WebSocketModel.openSocketNet("team");
}, 0) : E.ColorVerModel.changeColorBeforeEnter(function() {
h.CopyFightModel.setSelectCopyModel(t);
y.SServerFightModel.reqAllServerListCount(h.CopyFightModel.getCurCopySceneId());
}, 1);
};
e.prototype.reqMakeWishDragon = function(t) {
b.NetMgr.http.sendRequest(s.HttpConst.MAKE_WISH_DRAGON, {
option: t
}, null, !1);
};
e.prototype.reqCallDragon = function() {
b.NetMgr.http.sendRequest(s.HttpConst.CALL_DRAGON, {});
};
e.prototype.reqGetDragon = function() {
b.NetMgr.http.sendRequest(s.HttpConst.GET_DRAGON, {});
};
e.prototype.judgeCallDragon = function() {
for (var t = 0; t < 7; t++) if (0 == f.RoleBaseInfo.getItemNum(7922 + t)) return !1;
return !0;
};
e.prototype.onCallDragon = function(t, e) {
1 != e.eRet && 4 != e.eRet || a.MessageCenter.dispatch(c.EvName.SET_DATA_DRAGON, e);
};
e.prototype.onGetDragon = function(t, e) {
var o = {};
1 == e.eRet && 0 != e.currentDragonId && (o = e);
_.default.prefabs.load("dragonfubenUI/AltarUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
M.PopUpMgr.addPopUp(i, S.LayerMgr.popUpLayer);
i.addComponent("AltarUI").setData(o);
});
};
e.prototype.onMakeWishDragon = function(t, e) {
1 == e.eRet && (e.hasOwnProperty("rewardArray") ? a.MessageCenter.dispatch(c.EvName.RESET_DRAGON, e) : a.MessageCenter.dispatch(c.EvName.NEXT_WISH_DRAGON, {}));
};
e.prototype.destroy = function() {
this.teamBrief = {};
this.myTeamAy = [];
this.teamApplyList = [];
this.teamSlotList = [];
this.teamMembersMap = {};
this.itemRender = null;
this.isTipApply = !1;
this.challengeBossID = 0;
this.challengeTime = 0;
u.CopyCollectModel.destroy();
};
return e;
}();
o.CopyTeamModel = new C();
cc._RF.pop();
}, {
"../../scripts3/model3/BaguaModel": void 0,
"../../scripts3/model3/CopyModelEx": void 0,
"../../scripts3/model3/ExploreBoxModel": void 0,
"../../scripts3/model3/StatueModel": void 0,
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/GSceneMgr": "GSceneMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/TimeMgr": "TimeMgr",
"../net/HttpConst": "HttpConst",
"../net/Net": "Net",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"../utils/MadUtils": "MadUtils",
"./ColorVerModel": "ColorVerModel",
"./CopyCollectModel": "CopyCollectModel",
"./CopyFightModel": "CopyFightModel",
"./MultiPlayerModel": "MultiPlayerModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./SServerFightModel": "SServerFightModel",
"./TianJiWuXingModel": "TianJiWuXingModel",
"./vos/RoleBaseInfo": "RoleBaseInfo",
"./wSocket/WebSocketModel": "WebSocketModel"
} ],