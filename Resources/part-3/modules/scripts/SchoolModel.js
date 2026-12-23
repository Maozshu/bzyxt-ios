SchoolModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a5507mvl2BMeKQqvbEqGwDy", "SchoolModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SchoolModel = void 0;
var i = t("../gameconfigs/LangMgr"), n = t("../gameconfigs/CFMgr"), r = t("../core/events/MessageCenter"), a = t("../net/HttpConst"), s = t("../net/NetMgr"), l = t("../utils/EvName"), c = t("../gui/uicomponents/Alert"), p = t("../mgrs/StoryDialogMgr"), h = t("./vos/RoleBaseInfo"), u = t("./RoleOtherInfo"), f = t("./wSocket/WebSocketFactory"), d = t("./ChiefDiscipleModel"), g = t("./SwornModel"), m = t("./SkillTable"), y = t("./SkillModel"), v = t("./SelectSkillHelper"), _ = t("../core/ui/mgrs/PopUpMgr"), S = t("../mgrs/LayerMgr"), M = t("../mgrs/TimeMgr"), I = t("../mgrs/BundleMgr"), E = t("../net/Net"), T = t("./RTBattleModel"), b = function() {
function t() {
this.newPostPage = 0;
this.theresmore = !1;
this.lastContent = null;
this.schoolTaskData = null;
this.othenSchool = 0;
this.dateFinishTimes = 0;
this.taskTag = 0;
this.isReceiveWages = !0;
this.roleSchoolLevel = 0;
this.beforeSchool = 0;
this.weekQuickCompleteTaskTimes = 0;
this.affiliationSchool = 0;
this.isOpenSchoolActivity = 0;
this.isOpenSchoolArena = 0;
this.npcData = null;
this.firstTryIndex = 0;
this.firstTryLevel = 0;
this.queueCount = -1;
this.signData = null;
this.doorMianData = null;
this.chidfDiscipleSchoolId = 0;
this.firstAppointData = null;
this.goupaiAppointData = null;
this.weirenAppointData = null;
this.arenaRoleId = 0;
this.schoolArenaMainUI = null;
this.schoolStatusNotifyData = null;
this.timeNum = 0;
this.isCampaign = !1;
this.isSchoolNotice = 0;
this.idType = 0;
this.idRwType = 0;
this.otherRoleData = null;
this.menpaiSchool = 0;
this.pageType = 0;
this.removeRoleId = 0;
this.chuanGong = !1;
this.removeNotice = 0;
this.isPupil = 0;
}
t.prototype.init = function() {
this.newPostPage = 0;
this.theresmore = !1;
this.lastContent = {};
this.npcData = [];
this.firstAppointData = [];
this.goupaiAppointData = [];
this.weirenAppointData = [];
r.MessageCenter.on(a.HttpConst.GET_SCHOOL_RANK, this.onGetSchoolRank, this);
r.MessageCenter.on(a.HttpConst.GET_SCHOOL_POSTS, this.onGetSchoolPost, this);
r.MessageCenter.on(a.HttpConst.CREATE_POST, this.onCreatePost, this);
r.MessageCenter.on(a.HttpConst.GET_SCHOOL_TASK, this.onGetSchoolTask, this);
r.MessageCenter.on(a.HttpConst.GET_SCHOOL_SHOP, this.onGetSchoolShop, this);
r.MessageCenter.on(a.HttpConst.ACCEPT_SCHOOL_TASK, this.onAcceptSchoolTask, this);
r.MessageCenter.on(a.HttpConst.SCHOOL_TASK_COMPLETE, this.onSchoolTaskComplete, this);
r.MessageCenter.on(a.HttpConst.SCHOOL_TASK_AWARD, this.onSchoolTaskAward, this);
r.MessageCenter.on(a.HttpConst.SCHOOL_RECEIVE_WAGES, this.onSchoolReceiveWages, this);
r.MessageCenter.on(a.HttpConst.BUY_SCHOOL_SHOP, this.onBuySchoolShop, this);
r.MessageCenter.on(a.HttpConst.REFRESH_SCHOOL_TASK, this.onRefreshSchoolTask, this);
r.MessageCenter.on(a.HttpConst.ONE_KEY_COMPLETE_SCHOOL_TASK, this.onOnekeyCompleteSchoolTask, this);
r.MessageCenter.on(a.HttpConst.AFFILIATION_SCHOOL, this.onAffiliationSchool, this);
r.MessageCenter.on(a.HttpConst.QUIT_SCHOOL, this.onQuitSchool, this);
r.MessageCenter.on(a.HttpConst.GET_SCHOOL_FIRSTTRY, this.onGetSchoolFirstTry, this);
r.MessageCenter.on(a.HttpConst.INTO_SCHOOL_ARENA, this.onInfoSchoolArena, this);
r.MessageCenter.on(a.HttpConst.SCHOOL_SECTLEADER, this.onSchoolSectLeader, this);
r.MessageCenter.on(a.HttpConst.GET_SCHOOL_APPOINT, this.onGetSchoolAppoint, this);
r.MessageCenter.on(a.HttpConst.SCHOOL_TAKE_OFFICE_APPLY, this.onSchoolTakeOfficeApply, this);
r.MessageCenter.on(a.HttpConst.SCHOOL_APPOINT, this.onSchoolAppoint, this);
r.MessageCenter.on(a.HttpConst.STC_OPEN_SCHOOL_MAINPAGE_RES, this.onOpenSchoolMainPageRes, this);
r.MessageCenter.on(a.HttpConst.STC_SCHOOL_STATUS_NOTIFY, this.onSchoolStatusNotify, this);
r.MessageCenter.on(a.HttpConst.GET_SCHOOL_MASTER, this.onLookRoleInfo, this);
r.MessageCenter.on(a.HttpConst.GET_SCHOOL_PUPIL, this.onLookRoleInfo, this);
r.MessageCenter.on(a.HttpConst.GET_APPLY_INFO, this.onLookRoleInfo, this);
r.MessageCenter.on(a.HttpConst.GET_SCHOOL_ROLE_INFO, this.onLookRoleInfo, this);
};
t.prototype.onCreatePost = function(t, e) {
1 == e.eRet ? r.MessageCenter.dispatch(l.EvName.CREATE_POST_SUCCEED, e.id) : 2 == e.eRet ? c.default.show(i.getText(858)) : 99 == e.eRet && c.default.show(i.getText("480"));
};
t.prototype.onGetSchoolRank = function(t, e) {
1 == e.eRet && r.MessageCenter.dispatch(l.EvName.GOT_RANK_LIST, e);
};
t.prototype.onGetSchoolPost = function(t, e) {
if (1 == e.eRet) if (1 == e.type) r.MessageCenter.dispatch(l.EvName.ON_GET_MOSTLIKED, e.reviewList); else {
++this.newPostPage;
this.theresmore = this.newPostPage < e.maxPage;
r.MessageCenter.dispatch(l.EvName.ON_GET_PAGE, e.reviewList);
}
};
t.prototype.onGetSchoolTask = function(t, e) {
this.schoolTaskData = e;
e.hasOwnProperty("schoolTask") && e.schoolTask.hasOwnProperty(this.othenSchool) && e.schoolTask[this.othenSchool].hasOwnProperty("dateFinishTimes") && (this.dateFinishTimes = e.schoolTask[this.othenSchool].dateFinishTimes);
this.weekQuickCompleteTaskTimes = e.weekQuickCompleteTaskTimes;
this.affiliationSchool = e.affiliationSchool;
this.beforeSchool = parseInt(e.xyTodaySchoolId);
M.TimeMgr.sserverT = e.currentServerTime;
M.TimeMgr.startTime = Date.now();
r.MessageCenter.dispatch(l.EvName.SHOW_CONVSTN_BOARD_HONOR, e);
};
t.prototype.onGetSchoolShop = function(t, e) {
1 == e.eRet && I.default.prefabs.load("menpai/MenpaiShopUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
_.PopUpMgr.addPopUp(i, S.LayerMgr.popUpLayer, 0, !0);
i.addComponent("SchoolShopUI").setData(e);
});
};
t.prototype.onAcceptSchoolTask = function(t, e) {
if (1 == e.eRet) {
this.dateFinishTimes = e.dateFinishTimes;
this.schoolTaskData.schoolTask[this.othenSchool].dateFinishTimes = e.dateFinishTimes;
for (var o in e.acceptSchoolTask) if (o == this.othenSchool + "_" + this.taskTag) {
var i = e.acceptSchoolTask[o];
this.schoolTaskData.schoolTask[this.othenSchool].taskList[this.taskTag] = i;
r.MessageCenter.dispatch(l.EvName.REFRESH_SCHOOL_TASK_ITEM_DATA, i);
}
r.MessageCenter.dispatch(l.EvName.REFRESH_SCHOOL_TASK_DATA, {});
}
};
t.prototype.onSchoolTaskComplete = function(t, e) {
if (1 == e.eRet) {
this.schoolTaskData.schoolTask = e.schoolTask;
p.default.addShowRewardUI1(e.rewardArray, 0, e.equipObj);
this.schoolTaskData.schoolContribution[this.othenSchool][0] = e.schoolTask[this.othenSchool].contribution;
this.schoolTaskData.schoolContribution[this.othenSchool][1] = e.schoolTask[this.othenSchool].popularity;
this.schoolTaskData.schoolContribution[this.othenSchool][2] = e.schoolTask[this.othenSchool].roleSchoolLevel;
var o = this.schoolTaskData.schoolTask[this.othenSchool].taskList, n = this.getTaskByIndexData(this.taskTag);
null != n ? r.MessageCenter.dispatch(l.EvName.REFRESH_SCHOOL_TASK_ITEM_DATA, n) : null != o && r.MessageCenter.dispatch(l.EvName.REFRESH_SCHOOL_TASK_ITEM_DATA, o[this.taskTag]);
r.MessageCenter.dispatch(l.EvName.REFRESH_SCHOOL_TASK_DATA, {});
} else 15 == e.eRet ? cc.log("服务器获取锁定装备数据出错") : 16 == e.eRet && c.default.show(i.getText(8156));
};
t.prototype.onSchoolTaskAward = function(t, e) {
cc.log("onSchoolTaskAward", e);
};
t.prototype.onSchoolReceiveWages = function(t, e) {
if (1 == e.eRet) {
var o = 0, n = this.schoolTaskData.schoolTask[this.othenSchool].roleSchoolLevel;
this.isReceiveWages = 0 == e.isReceiveWages;
if (e.upSchoolTaskCP && e.upSchoolTaskCP.hasOwnProperty(this.othenSchool)) {
o = Math.abs(e.upSchoolTaskCP[this.othenSchool] - this.schoolTaskData.schoolTask[this.othenSchool].contribution);
this.schoolTaskData.schoolTask[this.othenSchool].contribution = e.upSchoolTaskCP[this.othenSchool];
this.schoolTaskData.schoolContribution[this.othenSchool][0] = e.upSchoolTaskCP[this.othenSchool];
}
var r = {};
9 != h.RoleBaseInfo.school && 6 == n && (r = {
5942: o
});
p.default.addShowRewardUI1(e.rewardArray, 0, e.equipObj, r);
} else 4 == e.eRet ? c.default.show(i.getText(1145)) : 5 == e.eRet ? c.default.show(i.getText(6065)) : 7 == e.eRet && c.default.show(i.getText(6080));
};
t.prototype.onBuySchoolShop = function(t, e) {
if (1 == e.eRet) {
var o = e.updateSchoolContribution[this.othenSchool];
this.schoolTaskData.schoolTask[this.othenSchool] && this.schoolTaskData.schoolTask[this.othenSchool].contribution && (this.schoolTaskData.schoolTask[this.othenSchool].contribution = o);
this.schoolTaskData.schoolContribution[this.othenSchool][0] = o;
p.default.addShowRewardUI1(e.rewardArray, 0, e.equipObj);
r.MessageCenter.dispatch(l.EvName.REFRESH_SCHOOL_CONTRIBUTION, {});
}
};
t.prototype.onRefreshSchoolTask = function(t, e) {
cc.log("onRefreshSchoolTask", e);
};
t.prototype.onOnekeyCompleteSchoolTask = function(t, e) {
if (1 == e.eRet) {
this.schoolTaskData.schoolTask = e.schoolTask;
this.weekQuickCompleteTaskTimes = e.weekQuickCompleteTaskTimes;
this.schoolTaskData.schoolContribution[this.othenSchool][0] = e.schoolTask[this.othenSchool].contribution;
this.schoolTaskData.schoolContribution[this.othenSchool][1] = e.schoolTask[this.othenSchool].popularity;
this.schoolTaskData.schoolContribution[this.othenSchool][2] = e.schoolTask[this.othenSchool].roleSchoolLevel;
p.default.addShowRewardUI1(e.rewardArray, 0, e.equipObj);
var o = this.schoolTaskData.schoolTask[this.othenSchool].taskList, i = this.getTaskByIndexData(this.taskTag);
null != i ? r.MessageCenter.dispatch(l.EvName.REFRESH_SCHOOL_TASK_ITEM_DATA, i) : null != o && r.MessageCenter.dispatch(l.EvName.REFRESH_SCHOOL_TASK_ITEM_DATA, o[this.taskTag]);
r.MessageCenter.dispatch(l.EvName.REFRESH_SCHOOL_TASK_DATA, {});
}
};
t.prototype.onAffiliationSchool = function(t, e) {
if (1 == e.eRet) {
this.schoolTaskData.affiliationSchool = e.affiliationSchool;
var o = this.schoolTaskData.schoolTask[e.affiliationSchool];
o.roleSchoolLevel = e.upRoleSchoolLevel[e.affiliationSchool];
this.schoolTaskData.schoolContribution[e.affiliationSchool][2] = e.upRoleSchoolLevel[e.affiliationSchool];
var r = n.getSectLevelData(h.RoleBaseInfo.school, o.roleSchoolLevel), a = i.getText(6078);
a = (a = a.replace(/\[1\]/, i.getSchool(parseInt(e.affiliationSchool)))).replace(/\[2\]/, i.getText(r.name));
c.default.show(a);
} else if (4 == e.eRet) {
var s = i.getText(6118), l = u.RoleOtherInfo.getSexNameStrFunc(h.RoleBaseInfo.sexState);
s = (s = s.replace(/\[1\]/, l)).replace(/\[2\]/, i.getSchool(this.othenSchool));
c.default.show(s);
} else 5 == e.eRet ? c.default.show(i.getText(6125)) : 6 == e.eRet ? c.default.show(i.getText(6122)) : 7 == e.eRet && c.default.show(i.getText(6372));
};
t.prototype.onQuitSchool = function() {};
t.prototype.onGetSchoolFirstTry = function(t, e) {
var o = this;
if (1 == e.eRet) {
var r = this.schoolTaskData.isDeputyMaster;
u.RoleOtherInfo.isUntie = !0;
if (e.npcList.length >= 5) {
var a = null;
(a = 1 == r ? i.getText(7110) : i.getText(6137)) && c.default.show(a);
} else 0 == e.npcList.length ? c.default.show(i.getText(6253), [ {
name: i.getText("332"),
flag: 0
}, {
name: i.getText("333"),
flag: 1
} ], function(t) {
0 == t && o.openSchoolFirstTryBgUI(e);
}) : this.openSchoolFirstTryBgUI(e);
} else if (2 == e.eRet) c.default.show(i.getText(7033)); else if (3 == e.eRet || 4 == e.eRet || 5 == e.eRet) {
var s;
s = 9 == h.RoleBaseInfo.school ? 3 : 6;
var l = n.getSectLevelData(h.RoleBaseInfo.school, s);
a = (a = i.getText(9 == h.RoleBaseInfo.school ? 6134 : 6133)).replace(/\[1\]/, l.need_pre);
c.default.show(a);
}
};
t.prototype.openSchoolFirstTryBgUI = function(t) {
I.default.prefabs.load("menpai/chushi", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
_.PopUpMgr.addPopUp(i, S.LayerMgr.popUpLayer);
i.addComponent("SchoolFirstTryUI").setData(t);
});
};
t.prototype.onInfoSchoolArena = function(t, e) {
if (1 == e.eRet) {
var o = {
roleId: e.signData.roleId,
queueId: e.signData.queueId,
schoolId: e.signData.school,
roleName: e.signData.roleName,
roleLevel: e.signData.roleLevel,
extraData: e.signData.extraData,
schoolEndUrl: e.signData.schoolEndUrl,
sign: e.signData.sign
};
this.othenSchool = e.signData.school;
this.signData = o;
this.reqOpenSchoolMainPageReq(o);
} else if (3 == e.eRet) {
f.WebSocketFactory.closeSocket();
c.default.show(i.getText(7035));
} else if (4 == e.eRet || 5 == e.eRet || 6 == e.eRet) {
f.WebSocketFactory.closeSocket();
var r;
r = 9 == h.RoleBaseInfo.school ? 3 : 6;
var a = n.getSectLevelData(h.RoleBaseInfo.school, r), s = i.getText(9 == h.RoleBaseInfo.school ? 6134 : 6133);
s = s.replace(/\[1\]/, a.need_pre);
c.default.show(s);
}
};
t.prototype.onSchoolSectLeader = function(t, e) {
if (1 == e.eRet) {
this.doorMianData = null;
if (e.hasOwnProperty("id")) {
this.doorMianData = e;
var o = {
school: e.school,
id: e.id
};
if (e.id != h.RoleBaseInfo.roleID) {
if (e.hasOwnProperty("school") && e.school == this.chidfDiscipleSchoolId) {
d.ChiefDiscipleModel.firstRoleData = o;
d.ChiefDiscipleModel.saveChiefDiscipleData(this.chidfDiscipleSchoolId, e.id);
g.SwornModel.reqSchoolFirstRole(e.id);
}
} else e.hasOwnProperty("id") && g.SwornModel.reqSchoolFirstRole(e.id);
} else s.NetMgr.http.sendRequest(a.HttpConst.SCHOOL_FIRST_HONOR, {
school: this.chidfDiscipleSchoolId
}, null, !1);
} else s.NetMgr.http.sendRequest(a.HttpConst.SCHOOL_FIRST_HONOR, {
school: this.chidfDiscipleSchoolId
}, null, !1);
};
t.prototype.onGetSchoolAppoint = function(t, e) {
if (1 == e.eRet) {
if (1 == e.type) {
this.weirenAppointData = [];
for (var o = 0; o < e.appointList.length; o++) {
(a = {
role_id: 272121,
userName: "喵呜呜",
artLevel: 512,
popularity: 9999999,
appointLevel: 5
}).role_id = e.appointList[o][0];
a.userName = e.appointList[o][1];
a.artLevel = e.appointList[o][2];
a.popularity = e.appointList[o][3];
a.appointLevel = e.appointList[o][4];
this.weirenAppointData.push(a);
}
e.appointList = this.weirenAppointData;
} else if (2 == e.type) {
var n = [];
for (o = 0; o < e.appointList.length; o++) {
(a = {
role_id: 272121,
userName: "喵呜呜",
artLevel: 512,
popularity: 9999999,
appointLevel: 5
}).role_id = e.appointList[o][0];
a.userName = e.appointList[o][1];
a.artLevel = e.appointList[o][2];
a.popularity = e.appointList[o][3];
a.appointLevel = e.appointList[o][4];
n.push(a);
}
e.appointList = n;
r.MessageCenter.dispatch(l.EvName.REFRESH_SCHOOL_APPOINT_DATA, e);
} else if (3 == e.type) {
for (n = [], o = 0; o < e.appointList.length; o++) {
var a;
(a = {
role_id: 272121,
userName: "喵呜呜",
artLevel: 512,
popularity: 9999999,
appointLevel: 5
}).role_id = e.appointList[o][0];
a.userName = e.appointList[o][1];
a.artLevel = e.appointList[o][2];
a.popularity = e.appointList[o][3];
a.appointLevel = e.appointList[o][4];
n.push(a);
}
e.appointList = n;
r.MessageCenter.dispatch(l.EvName.REFRESH_SCHOOL_APPOINT_DATA, e);
}
} else 2 == e.eRet || 3 == e.eRet && c.default.show(i.getText(7005));
};
t.prototype.onSchoolTakeOfficeApply = function(t, e) {
if (1 == e.eRet) c.default.show(i.getText(6182)); else if (2 == e.eRet) c.default.show(i.getText(7034)); else if (3 == e.eRet) c.default.show(i.getText(7005)); else if (4 == e.eRet || 5 == e.eRet || 6 == e.eRet) {
var o = this.schoolTaskData.schoolTask[this.othenSchool].popularity, r = n.getSectLevelData(this.othenSchool, 4), a = n.getSectLevelData(this.othenSchool, 5), s = [ 54103, 54101, 54108, 54106, 54107, 54104, 54102, 54105 ][this.othenSchool - 1], l = i.getText(6183);
o < a.need_pre ? l = (l = l.replace(/\[1\]/, r.need_pre)).replace(/\[2\]/, i.getText(s)) : o >= a.need_pre && (l = (l = l.replace(/\[1\]/, a.need_pre)).replace(/\[2\]/, i.getText(a.name)));
c.default.show(l);
} else 7 == e.eRet ? c.default.show(i.getText(6245)) : 8 == e.eRet && c.default.show(i.getText(7004));
};
t.prototype.onSchoolAppoint = function(t, e) {
if (1 == e.eRet) {
for (var o = 0; o < e.appointDatas.length; o++) {
for (var n = e.appointDatas[o], a = !0, s = 0; s < this.weirenAppointData.length; s++) if (n.appointRoleId == this.weirenAppointData[s].role_id) {
this.weirenAppointData.splice(s, 1);
0 == n.appointLevel && (a = !1);
}
var p = null;
for (s = 0; s < this.firstAppointData.length; s++) if (n.appointRoleId == this.firstAppointData[s].role_id && n.appointLevel > 0) {
(p = {
role_id: 272121,
userName: "喵呜呜",
artLevel: 512,
popularity: 9999999,
appointLevel: 5
}).role_id = this.firstAppointData[s].role_id;
p.userName = this.firstAppointData[s].userName;
p.artLevel = this.firstAppointData[s].artLevel;
p.popularity = this.firstAppointData[s].popularity;
p.appointLevel = n.appointLevel;
}
if (null == p) for (s = 0; s < this.goupaiAppointData.length; s++) if (n.appointRoleId == this.goupaiAppointData[s].role_id && n.appointLevel > 0) {
(p = {
role_id: 272121,
userName: "喵呜呜",
artLevel: 512,
popularity: 9999999,
appointLevel: 5
}).role_id = this.goupaiAppointData[s].role_id;
p.userName = this.goupaiAppointData[s].userName;
p.artLevel = this.goupaiAppointData[s].artLevel;
p.popularity = this.goupaiAppointData[s].popularity;
p.appointLevel = n.appointLevel;
}
a && this.weirenAppointData.push(p);
}
var h = {
type: 1,
data: this.weirenAppointData
};
r.MessageCenter.dispatch(l.EvName.REFRESH_SCHOOL_APPOINT_DATA, h);
} else 2 == e.eRet || (3 == e.eRet ? c.default.show(i.getText(7044)) : 4 == e.eRet || 5 == e.eRet || 6 == e.eRet || 7 == e.eRet || e.eRet);
};
t.prototype.onOpenSchoolMainPageRes = function(t, e) {
var o = this;
u.RoleOtherInfo.isStayState = !1;
if (0 == e.error) {
this.arenaRoleId = e.schoolWinner.RoleId;
null == this.schoolArenaMainUI ? I.default.prefabs.load("menpai/leitai", cc.Prefab, function(t, i) {
var n = cc.instantiate(i);
_.PopUpMgr.addPopUp(n, S.LayerMgr.popDownLayer);
n.addComponent("SchoolArenaMainUI").setData(e);
o.schoolArenaMainUI = n;
}) : g.SwornModel.reqFindArenaRole(this.arenaRoleId);
} else if (10334 == e.error) {
c.default.show(i.getText(7043));
f.WebSocketFactory.closeSocket();
} else if (10336 == e.error) {
c.default.show(i.getText(7043));
f.WebSocketFactory.closeSocket();
} else if (10333 == e.error) {
c.default.show(i.getText(7041));
f.WebSocketFactory.closeSocket();
} else f.WebSocketFactory.closeSocket();
};
t.prototype.removeSchoolMainPag = function() {
this.schoolArenaMainUI && _.PopUpMgr.removePopUp(this.schoolArenaMainUI);
this.schoolArenaMainUI = null;
};
t.prototype.onSchoolStatusNotify = function(t, e) {
if (5 != T.rtBattleModel.battleType) {
this.schoolStatusNotifyData = e;
r.MessageCenter.dispatch(l.EvName.SIMULATE_SCHOOL_STATUS_NOTIFY, e);
}
};
t.prototype.onLookRoleInfo = function(t, e) {
var n = this;
1 == e.eRet ? I.default.prefabs.load("comUI/RoleInfoUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
_.PopUpMgr.addPopUp(i, S.LayerMgr.popUpLayer, 1, !0);
var n = i.addComponent("ShowRoleInfoUI");
e.hasOwnProperty("masterInfo") ? n.setBtns(e.masterInfo, 0) : e.hasOwnProperty("pupilInfo") ? n.setBtns(e.pupilInfo, 1) : e.hasOwnProperty("roleInfo") && (e.hasOwnProperty("ownIsMaster") ? n.setBtns(e.roleInfo, 3) : n.setBtns(e.roleInfo, 2));
}) : 5 == e.eRet && (4 != this.pageType ? c.default.show(i.getText("3252")) : 1 == o.SchoolModel.idType && 0 == o.SchoolModel.isPupil ? c.default.show(i.getText("3252")) : c.default.show(i.getText(8939), [ {
name: i.getText(6314),
flag: 0
} ], function() {
n.reqApplyRemove({
otherPlayerId: n.removeRoleId
});
}));
1 == this.pageType ? o.SchoolModel.reqGetSchoolMasterList(this.menpaiSchool) : 2 == this.pageType ? o.SchoolModel.reqGetSchoolPupilList(this.menpaiSchool) : 3 == this.pageType && o.SchoolModel.reqGetApplyList();
};
t.prototype.reqPostPage = function(t, e, o) {
var i = {
school: t,
type: e,
page: o
};
s.NetMgr.http.sendRequest(a.HttpConst.GET_SCHOOL_POSTS, i);
};
t.prototype.reqCreatPost = function(t, e, o) {
var i = {
school: t,
userName: e,
userContent: o
};
this.lastContent = o;
s.NetMgr.http.sendRequest(a.HttpConst.CREATE_POST, i);
};
t.prototype.reqLike = function(t) {
var e = {
id: t
};
s.NetMgr.http.sendRequest(a.HttpConst.LIKE, e, function() {}, !1, !1);
};
t.prototype.reqSchoolRank = function(t) {
var e = {
school: t
};
s.NetMgr.http.sendRequest(a.HttpConst.GET_SCHOOL_RANK, e);
};
t.prototype.reqSchoolTask = function() {
var t = {
schoolId: this.othenSchool
};
s.NetMgr.http.sendRequest(a.HttpConst.GET_SCHOOL_TASK, t);
};
t.prototype.reqSchoolShop = function() {
var t = {
schoolId: this.othenSchool
};
s.NetMgr.http.sendRequest(a.HttpConst.GET_SCHOOL_SHOP, t);
};
t.prototype.reqAcceptSchoolTask = function(t) {
this.taskTag = t;
var e = {
schoolId: this.othenSchool,
index: t
};
s.NetMgr.http.sendRequest(a.HttpConst.ACCEPT_SCHOOL_TASK, e);
};
t.prototype.reqSchoolTaskComplete = function(t, e) {
this.taskTag = t;
var o = {
schoolId: this.othenSchool,
index: t,
itemId: e
};
s.NetMgr.http.sendRequest(a.HttpConst.SCHOOL_TASK_COMPLETE, o);
};
t.prototype.reqSchoolTaskAward = function(t) {
this.taskTag = t;
var e = {
schoolId: this.othenSchool,
index: t
};
s.NetMgr.http.sendRequest(a.HttpConst.SCHOOL_TASK_AWARD, e);
};
t.prototype.reqSchoolReceiveWages = function() {
s.NetMgr.http.sendRequest(a.HttpConst.SCHOOL_RECEIVE_WAGES, {});
};
t.prototype.reqBuySchoolShop = function(t, e) {
var o = {
schoolId: this.othenSchool,
goodsId: t,
count: e
};
s.NetMgr.http.sendRequest(a.HttpConst.BUY_SCHOOL_SHOP, o);
};
t.prototype.reqRefreshSchoolTask = function() {
var t = {
schoolId: this.othenSchool
};
s.NetMgr.http.sendRequest(a.HttpConst.REFRESH_SCHOOL_TASK, t);
};
t.prototype.reqOnekeyCompleteSchoolTask = function(t) {
this.taskTag = t;
var e = {
schoolId: this.othenSchool,
index: t
};
s.NetMgr.http.sendRequest(a.HttpConst.ONE_KEY_COMPLETE_SCHOOL_TASK, e);
};
t.prototype.reqAffiliationSchool = function() {
var t = {
schoolId: this.othenSchool
};
s.NetMgr.http.sendRequest(a.HttpConst.AFFILIATION_SCHOOL, t);
};
t.prototype.reqQuitSchool = function() {
s.NetMgr.http.sendRequest(a.HttpConst.QUIT_SCHOOL, {});
};
t.prototype.reqSchoolFirstTry = function() {
s.NetMgr.http.sendRequest(a.HttpConst.GET_SCHOOL_FIRSTTRY, {});
};
t.prototype.reqInfoSchoolArena = function() {
s.NetMgr.http.sendRequest(a.HttpConst.INTO_SCHOOL_ARENA, {}, null, !0);
};
t.prototype.reqSchoolSectLeader = function(t) {
this.chidfDiscipleSchoolId = t;
s.NetMgr.http.sendRequest(a.HttpConst.SCHOOL_SECTLEADER, {
school: t
});
};
t.prototype.reqGetSchoolAppoint = function(t) {
s.NetMgr.http.sendRequest(a.HttpConst.GET_SCHOOL_APPOINT, {
type: t
});
};
t.prototype.reqSchoolTakeOfficeApply = function() {
s.NetMgr.http.sendRequest(a.HttpConst.SCHOOL_TAKE_OFFICE_APPLY, {}, null, !1);
};
t.prototype.reqSchoolAppoint = function(t) {
s.NetMgr.http.sendRequest(a.HttpConst.SCHOOL_APPOINT, {
appointArrays: t
});
};
t.prototype.reqOpenSchoolMainPageReq = function(t) {
E.Net.sendMsg(a.HttpConst.CTS_OPEN_SCHOOL_MAINPAGE_REQ, t);
};
t.prototype.reqSchoolCampaign = function(t) {
E.Net.sendMsg(a.HttpConst.CTS_SCHOOL_CAMPAIGN_REQ, t);
};
t.prototype.reqSchoolCampaignConfirm = function() {
E.Net.sendMsg(a.HttpConst.CTS_SCHOOL_CAMPAIGN_CONFIRM_REQ, {});
};
t.prototype.reqSchoolRankReq = function(t) {
E.Net.sendMsg(a.HttpConst.CTS_SCHOOL_RANK_REQ, t);
};
t.prototype.reqChoiceSkillReq = function(t) {
E.Net.sendMsg(a.HttpConst.CTS_CHOICE_SKILL_REQ, t);
};
t.prototype.reqQueueStatusReq = function() {
E.Net.sendMsg(a.HttpConst.CTS_QUEUE_STATUS_REQ, {});
};
t.prototype.reqQuitSchoolCampaignReq = function() {
E.Net.sendMsg(a.HttpConst.CTS_QUIT_SCHOOL_CAMPAIGN_REQ, this.signData);
};
t.prototype.reqGetSchoolMasterList = function(t) {
s.NetMgr.http.sendRequest(a.HttpConst.GET_SCHOOL_MASTER_LIST, {
schoolId: t
});
};
t.prototype.reqGetSchoolPupilList = function(t) {
s.NetMgr.http.sendRequest(a.HttpConst.GET_SCHOOL_PUPIL_LIST, {
schoolId: t
});
};
t.prototype.reqGetApplyList = function() {
s.NetMgr.http.sendRequest(a.HttpConst.GET_APPLY_LIST, {});
};
t.prototype.reqRegisterPupil = function(t) {
s.NetMgr.http.sendRequest(a.HttpConst.REGISTER_PUPIL, t);
};
t.prototype.reqRegisterMaster = function(t) {
s.NetMgr.http.sendRequest(a.HttpConst.REGISTER_MASTER, t);
};
t.prototype.reqGetSchoolMaster = function(t) {
s.NetMgr.http.sendRequest(a.HttpConst.GET_SCHOOL_MASTER, t);
};
t.prototype.reqGetSchoolPupil = function(t) {
s.NetMgr.http.sendRequest(a.HttpConst.GET_SCHOOL_PUPIL, t);
};
t.prototype.reqApplyMaster = function(t) {
s.NetMgr.http.sendRequest(a.HttpConst.APPLY_MASTER, t);
};
t.prototype.reqApplyPupil = function(t) {
s.NetMgr.http.sendRequest(a.HttpConst.APPLY_PUPIL, t);
};
t.prototype.reqGetApplyInfo = function(t) {
s.NetMgr.http.sendRequest(a.HttpConst.GET_APPLY_INFO, t);
};
t.prototype.reqCancelApply = function(t) {
s.NetMgr.http.sendRequest(a.HttpConst.CANCEL_APPLY, t);
};
t.prototype.reqConfirmApply = function(t) {
s.NetMgr.http.sendRequest(a.HttpConst.CONFIRM_APPLY, t);
};
t.prototype.reqGetMasterPupilList = function(t) {
void 0 === t && (t = 2);
s.NetMgr.http.sendRequest(a.HttpConst.GET_MASTER_PUPIL_LIST, {
typeId: t
});
};
t.prototype.reqGetSchoolRoleInfo = function(t) {
s.NetMgr.http.sendRequest(a.HttpConst.GET_SCHOOL_ROLE_INFO, t);
};
t.prototype.reqApplyRemove = function(t) {
s.NetMgr.http.sendRequest(a.HttpConst.APPLY_REMOVE, t);
};
t.prototype.reqIgnoreRemove = function(t) {
s.NetMgr.http.sendRequest(a.HttpConst.IGNORE_REMOVE, t);
};
t.prototype.reqConfirmRemove = function(t) {
s.NetMgr.http.sendRequest(a.HttpConst.CONFIRM_REMOVE, t);
};
t.prototype.reqGetPupilRewardList = function() {
s.NetMgr.http.sendRequest(a.HttpConst.GET_PUPIL_REWARD_LIST, {});
};
t.prototype.reqPupilReward = function(t) {
s.NetMgr.http.sendRequest(a.HttpConst.PUPIL_REWARD, t);
};
t.prototype.reqGetMasterRewardList = function() {
s.NetMgr.http.sendRequest(a.HttpConst.GET_MASTER_REWARD_LIST, {});
};
t.prototype.reqMasterReward = function(t) {
s.NetMgr.http.sendRequest(a.HttpConst.MASTER_REWARD, t);
};
t.prototype.reqMasterOutSchoolReward = function(t) {
s.NetMgr.http.sendRequest(a.HttpConst.MASTER_OUT_SCHOOL_REWARD, t);
};
t.prototype.reqMasterPassMerit = function(t) {
s.NetMgr.http.sendRequest(a.HttpConst.MASTER_PASS_MERIT, t);
};
t.prototype.reqPupilPassMeritReward = function() {
s.NetMgr.http.sendRequest(a.HttpConst.PUPIL_PASS_MASTER_MERIT_REWARD, {});
};
t.prototype.reqGetRemoveRedDot = function() {
s.NetMgr.http.sendRequest(a.HttpConst.GET_REMOVE_RED_DOT, {}, function() {}, !1);
};
t.prototype.getTaskListData = function() {
for (var t = [], e = this.schoolTaskData.schoolTask[this.othenSchool].taskList, o = 0; o < e.length; o++) {
var i = e[o];
-1 != i.u && i.isEgg ? t[i.u] = i : t.push(i);
}
return t;
};
t.prototype.getTaskByIndexData = function(t) {
for (var e = this.schoolTaskData.schoolTask[this.othenSchool].taskList, o = 0; o < e.length; o++) {
var i = e[o];
if (-1 != i.u && i.isEgg && i.u == t) return i;
}
return null;
};
t.prototype.getSelecSkillData = function(t) {
var e = [], o = new v.SelectSkillHelper();
o.parseData(m.SkillTable.dic);
if (0 == t) for (var i = [ 4, 5, 7, 6, 8, 9 ], r = 0; r < i.length; r++) for (var a = (l = o.getDataByType(i[r])).length - 1; a >= 0; --a) {
var s = n.getItem(l[a].id, "skill");
y.SkillModel.isSkillReplaced(l[a].id) ? l.splice(a, 1) : parseInt(l[a].id) > 0 && parseInt(l[a].id) < 7 ? e.push(l[a]) : 9 != h.RoleBaseInfo.school ? this.isMySchool(s.menpai, this.othenSchool) && e.push(l[a]) : e.push(l[a]);
} else if (1 == t) for (a = (l = o.getDataByType(3)).length - 1; a >= 0; --a) {
s = n.getItem(l[a].id, "skill");
y.SkillModel.isSkillReplaced(l[a].id) ? l.splice(a, 1) : 8 == parseInt(l[a].id) ? e.push(l[a]) : 9 != h.RoleBaseInfo.school ? this.isMySchool(s.menpai, this.othenSchool) && e.push(l[a]) : e.push(l[a]);
} else if (2 == t) {
var l;
for (a = (l = o.getDataByType(2)).length - 1; a >= 0; --a) {
s = n.getItem(l[a].id, "skill");
y.SkillModel.isSkillReplaced(l[a].id) ? l.splice(a, 1) : 7 == parseInt(l[a].id) ? e.push(l[a]) : 9 != h.RoleBaseInfo.school ? this.isMySchool(s.menpai, this.othenSchool) && e.push(l[a]) : e.push(l[a]);
}
}
return e;
};
t.prototype.isMySchool = function(t, e) {
if (1 == t.length) for (var o = 0; o < t.length; o++) if (e === t[o]) return !0;
return !1;
};
t.prototype.getSelecOtherSchoolSkillData = function(t) {
var e = [], o = new v.SelectSkillHelper();
o.parseData(m.SkillTable.dic);
if (0 == t) for (var i = [ 4, 5, 7, 6, 8, 9 ], r = 0; r < i.length; r++) for (var a = (l = o.getDataByType(i[r])).length - 1; a >= 0; --a) {
var s = n.getItem(l[a].id, "skill");
y.SkillModel.isSkillReplaced(l[a].id) ? l.splice(a, 1) : parseInt(l[a].id) > 0 && parseInt(l[a].id) < 7 ? e.push(l[a]) : 9 != h.RoleBaseInfo.school ? this.isInArray(s.menpai, this.othenSchool) && e.push(l[a]) : e.push(l[a]);
} else if (1 == t) for (a = (l = o.getDataByType(3)).length - 1; a >= 0; --a) {
s = n.getItem(l[a].id, "skill");
y.SkillModel.isSkillReplaced(l[a].id) ? l.splice(a, 1) : 8 == parseInt(l[a].id) ? e.push(l[a]) : 9 != h.RoleBaseInfo.school ? this.isInArray(s.menpai, this.othenSchool) && e.push(l[a]) : e.push(l[a]);
} else if (2 == t) {
var l;
for (a = (l = o.getDataByType(2)).length - 1; a >= 0; --a) {
s = n.getItem(l[a].id, "skill");
y.SkillModel.isSkillReplaced(l[a].id) ? l.splice(a, 1) : 7 == parseInt(l[a].id) ? e.push(l[a]) : 9 != h.RoleBaseInfo.school ? this.isInArray(s.menpai, this.othenSchool) && e.push(l[a]) : e.push(l[a]);
}
}
return e;
};
t.prototype.isInArray = function(t, e) {
if (!(t.length > 0)) return !0;
for (var o = 0; o < t.length; o++) return e == t[o] || t.indexOf(9) >= 0;
return !1;
};
t.prototype.clear = function() {
this.isSchoolNotice = 0;
this.idType = 0;
this.menpaiSchool = 0;
this.pageType = 0;
this.removeRoleId = 0;
this.chuanGong = !1;
this.removeNotice = 0;
this.idRwType = 0;
this.isPupil = 0;
};
t.prototype.destroy = function() {
this.npcData = [];
this.signData = null;
this.newPostPage = 0;
this.theresmore = !1;
this.lastContent = null;
this.schoolTaskData = null;
this.othenSchool = 0;
this.dateFinishTimes = 0;
this.taskTag = 0;
this.isReceiveWages = !0;
this.roleSchoolLevel = 0;
this.beforeSchool = 0;
this.weekQuickCompleteTaskTimes = 0;
this.affiliationSchool = 0;
this.isOpenSchoolActivity = 0;
this.isOpenSchoolArena = 0;
this.npcData = null;
this.firstTryIndex = 0;
this.firstTryLevel = 0;
this.queueCount = -1;
this.doorMianData = null;
this.chidfDiscipleSchoolId = 0;
this.firstAppointData = [];
this.goupaiAppointData = [];
this.weirenAppointData = [];
this.schoolStatusNotifyData = null;
this.isCampaign = !1;
this.otherRoleData = null;
this.removeSchoolMainPag();
};
return t;
}();
o.SchoolModel = new b();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../mgrs/TimeMgr": "TimeMgr",
"../net/HttpConst": "HttpConst",
"../net/Net": "Net",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./ChiefDiscipleModel": "ChiefDiscipleModel",
"./RTBattleModel": "RTBattleModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./SelectSkillHelper": "SelectSkillHelper",
"./SkillModel": "SkillModel",
"./SkillTable": "SkillTable",
"./SwornModel": "SwornModel",
"./vos/RoleBaseInfo": "RoleBaseInfo",
"./wSocket/WebSocketFactory": "WebSocketFactory"
} ],