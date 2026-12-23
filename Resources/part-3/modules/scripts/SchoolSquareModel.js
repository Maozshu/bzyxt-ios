SchoolSquareModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bd5f0q/92NGNLnl1IhsTHu7", "SchoolSquareModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SchoolSquareModel = o.GiftBallEvent = void 0;
var i = t("../gameconfigs/LangMgr"), n = t("../gameconfigs/CFMgr"), r = t("../core/events/MessageCenter"), a = t("../mgrs/GSceneMgr"), s = t("../net/HttpConst"), l = t("../net/NetMgr"), c = t("../net/Net"), p = t("../gui/uicomponents/Alert"), h = t("./RoleOtherInfo"), u = t("./wSocket/WebSocketModel"), f = t("./MultiPlayerModel"), d = t("./wSocket/WebSocketFactory"), g = t("../mgrs/StoryDialogMgr"), m = t("./SkillUpgradeModel"), y = t("../utils/EvName"), v = t("./vos/RoleBaseInfo"), _ = t("../battlesystem/pcg-random");
(function(t) {
t[t.GiftBallEventInit = 0] = "GiftBallEventInit";
t[t.GiftBallEventStartBall = 1] = "GiftBallEventStartBall";
t[t.GiftBallEventCaptured = 2] = "GiftBallEventCaptured";
t[t.GiftBallEventRoleOutThrow = 3] = "GiftBallEventRoleOutThrow";
t[t.GiftBallEventSystemOutThrow = 4] = "GiftBallEventSystemOutThrow";
t[t.GiftBallEventBoundCarom = 5] = "GiftBallEventBoundCarom";
t[t.GiftBallEventBallTurn = 6] = "GiftBallEventBallTurn";
})(o.GiftBallEvent || (o.GiftBallEvent = {}));
var S = function() {
function t() {
this.curMapId = 0;
this.isSchoolAward = 0;
this.intoSchool = 0;
this.surplusTime = 0;
this.schoolSquareMapID = [ 1179, 1180, 1181, 1182, 1183, 1184, 1185, 1186 ];
this.isCollective = 0;
this.schoolNpcsPos = {};
this.roleOfficeSchool = 0;
this.roleSchoolLevel = 0;
this.isOpenLGBtn = !1;
this.isLGIng = !1;
this.studyRoleID = 0;
this.sitDown = !1;
this.standPos = {};
this.standNpcId = 0;
this.playerCount = 0;
this.roleMapStatus = null;
this.sitDownCount = 0;
this.nextSceneId = 0;
this.isOpenPk = 0;
this.lianGongType = 0;
this.mapOfPlayers = {};
this.multiPlayerMap = {};
this.copyMultiPlayerMap = {};
this.giftBallInfo = null;
this.maskerRoleID = 0;
this.ballGetterID = 0;
this.magicNumber = 0;
this.msgQueue = [];
this.isLockMsg = !0;
this.affirm = !1;
this.LeftTime = 0;
this.playerPox = null;
this.isMasker = !1;
this.isGetter = !1;
this.pcgRandom = null;
}
t.prototype.init = function() {
r.MessageCenter.on(s.HttpConst.INTO_SCHOOL_SQUARE, this.onInfoSchoolSquare, this);
r.MessageCenter.on(s.HttpConst.QUIT_SCHOOL_SQUARE, this.onQuitSchoolSquare, this);
r.MessageCenter.on(s.HttpConst.INFO_COLLECTIVE_CULTIVATION, this.onIntoCollectiveCultivation, this);
r.MessageCenter.on(s.HttpConst.STC_UPDATE_MAP_ROLE_STATUS_NOTIFY, this.onUpdateMapRoleStatusNotify, this);
r.MessageCenter.on(s.HttpConst.STC_CLOSE_LIAN_GONG_NOTIFY, this.onCloseLianGongNotify, this);
r.MessageCenter.on(s.HttpConst.STC_OPEN_LIAN_GONG_NOTIFY, this.onOpenLianGongNotify, this);
r.MessageCenter.on(s.HttpConst.STC_SCHOOL_GIFT_BALL_START_NOTIFY, this.onSchoolGiftBallStartNotify, this);
r.MessageCenter.on(s.HttpConst.STC_SCHOOL_GIFT_BALL_END_NOTIFY, this.onSchoolGiftBallEndNotify, this);
r.MessageCenter.on(s.HttpConst.STC_GIFT_BALL_INFOO_NOTIFY, this.onGiftBallInfoNotify, this);
r.MessageCenter.on(s.HttpConst.STC_GIFT_BALL_OP_RESPONSE, this.onGiftBallOPResponse, this);
r.MessageCenter.on(s.HttpConst.STC_CAND_IDATE_SYN, this.onCandidateSyn, this);
};
t.prototype.reqEnterMapByMapID = function() {
this.reqEnterMap();
};
t.prototype.reqEnterMap = function() {
this.curMapId = this.schoolSquareMapID[this.intoSchool - 1];
var t = n.getItem(this.curMapId, "map").random_locate, e = {
mapId: this.curMapId,
mapPosX: t[0],
mapPosY: t[1]
};
c.Net.sendMsg(s.HttpConst.CTS_ENTER_MAP_BY_MAPID_REQ, e);
};
t.prototype.reqRoleSeatOp = function(t, e) {
c.Net.sendMsg(s.HttpConst.CTS_ROLE_SEAT_OP_REQ, {
SeatDown: t,
SeatID: e
});
};
t.prototype.reqIntoSchoolSquare = function(t) {
l.NetMgr.http.sendRequest(s.HttpConst.INTO_SCHOOL_SQUARE, {
schoolId: t
}, null, !0);
};
t.prototype.reqQuitSchoolSquare = function() {
var t = this;
if (!this.isGetter) {
var e = i.getText(7596);
p.default.show(e, [ {
flag: 0,
name: i.getText("579")
}, {
flag: 1,
name: i.getText("580")
} ], function(e) {
0 == e && t.quitSchoolSquare();
});
}
};
t.prototype.quitSchoolSquare = function(t) {
void 0 === t && (t = 0);
if (!this.isGetter) {
this.nextSceneId = t;
l.NetMgr.http.sendRequest(s.HttpConst.QUIT_SCHOOL_SQUARE, {}, null, !0);
}
};
t.prototype.reqIntoCollectiveCultivation = function() {
this.isGetter || l.NetMgr.http.sendRequest(s.HttpConst.INFO_COLLECTIVE_CULTIVATION, {}, null, !0);
};
t.prototype.reqGiftBallEventUpload = function(t) {
c.Net.sendMsg(s.HttpConst.CTS_GIFT_BALL_EVENT_UPlOAD, {
GiftBallInfo: t
});
};
t.prototype.reqRoleOutThrow = function(t) {
c.Net.sendMsg(s.HttpConst.CTS_ROLE_OUT_THROW, {
GiftBallInfo: t
});
};
t.prototype.reqCandidateAck = function() {
this.isMasker = !0;
c.Net.sendMsg(s.HttpConst.CTS_CAND_IDATE_ACK, {});
};
t.prototype.reqMasterHeartBeat = function() {
this.isMasker && this.LeftTime > 0 && c.Net.sendMsg(s.HttpConst.CTS_MASTER_HEAR_BEAT, {});
};
t.prototype.reqEnterMapScene = function() {
this.curMapId = this.schoolSquareMapID[this.intoSchool - 1];
var t = n.getItem(this.curMapId, "map").random_locate;
a.GSceneMgr.go2Scene(this.curMapId, cc.v3(t[0], t[1], 0));
};
t.prototype.onInfoSchoolSquare = function(t, e) {
switch (e.eRet) {
case 1:
this.intoSchool = e.intoSchool;
this.isSchoolAward = e.isSchoolAward;
e.hasOwnProperty("schoolTitle") && (h.RoleOtherInfo.hastitleLevel = e.schoolTitle);
u.WebSocketModel.openSocketNet("schoolSquare");
}
};
t.prototype.onQuitSchoolSquare = function(t, e) {
if (1 == e.eRet) {
d.WebSocketFactory.closeSocket();
this.destroy();
f.MultiPlayerModel.destroy();
var o = n.getItem(a.GSceneMgr.getCurSceneID(), "map");
o && o.hasOwnProperty("area_exit") ? a.GSceneMgr.go2Scene(o.area_exit) : a.GSceneMgr.go2Scene(1004);
}
};
t.prototype.onIntoCollectiveCultivation = function(t, e) {
e.hasOwnProperty("surplusTime") && (this.surplusTime = e.surplusTime);
e.hasOwnProperty("isLevelAddtion") && (this.sitDownCount = 1);
this.isSchoolAward && (e.hasOwnProperty("rewardArray") ? g.default.addShowRewardUI1(e.rewardArray, 0, {}) : p.default.show(i.getText(7650)));
switch (e.eRet) {
case 1:
0 == this.isSchoolAward && m.SkillUpgradeModel.popUpSkillList(0, 2);
break;

case 2:
break;

case 3:
0 == this.isSchoolAward && p.default.show(i.getText(7404));
break;

case 4:
0 == this.isSchoolAward && p.default.show(i.getText(7405));
break;

case 5:
0 == this.isSchoolAward && p.default.show(i.getText(7406));
}
this.isSchoolAward = 0;
};
t.prototype.onUpdateMapRoleStatusNotify = function(t, e) {
this.roleMapStatus = e;
r.MessageCenter.dispatch(y.EvName.STC_UPDATE_MAP_ROLE_STATUS_NOTIFY, this.roleMapStatus);
};
t.prototype.onCloseLianGongNotify = function() {
this.isSchoolAward = 1;
this.isOpenLGBtn = !1;
r.MessageCenter.dispatch(y.EvName.CLOSE_LIAN_GONG_NOTIFY);
};
t.prototype.onOpenLianGongNotify = function() {
this.isOpenLGBtn = !0;
r.MessageCenter.dispatch(y.EvName.OPEN_LIAN_GONG_NOTIFY);
};
t.prototype.onSchoolGiftBallStartNotify = function() {
this.affirm = !0;
r.MessageCenter.dispatch(y.EvName.STC_SCHOOL_GIFT_BALL_START_NOTIFY);
};
t.prototype.onSchoolGiftBallEndNotify = function() {
this.affirm = !1;
r.MessageCenter.dispatch(y.EvName.STC_SCHOOL_GIFT_BALL_END_NOTIFY);
};
t.prototype.onGiftBallInfoNotify = function(t, e) {
if (e && e.hasOwnProperty("GiftBallInfo")) {
e.GiftBallInfo.hasOwnProperty("BallEvent") || (e.GiftBallInfo.BallEvent = 0);
this.giftBallInfo = e.GiftBallInfo;
if (e.GiftBallInfo.hasOwnProperty("MagicNumber")) {
this.magicNumber = e.GiftBallInfo.MagicNumber;
this.pcgRandom || (this.pcgRandom = new _(this.magicNumber));
}
e.GiftBallInfo.hasOwnProperty("LeftTime") && (this.LeftTime = e.GiftBallInfo.LeftTime);
if (this.giftBallInfo.hasOwnProperty("MasterID")) {
this.maskerRoleID = this.giftBallInfo.MasterID;
v.RoleBaseInfo.roleID != this.maskerRoleID && (this.isMasker = !1);
}
this.giftBallInfo.hasOwnProperty("BallGetter") && (this.ballGetterID = this.giftBallInfo.BallGetter);
r.MessageCenter.dispatch(y.EvName.STC_GIFT_BALL_INFOO_NOTIFY, e.GiftBallInfo);
}
};
t.prototype.lockMsg = function() {
this.isLockMsg = !0;
};
t.prototype.unLockMsg = function() {
if (this.giftBallInfo && this.isLockMsg) {
this.isLockMsg = !1;
this.noticeMsg();
}
};
t.prototype.noticeMsg = function() {
for (;this.msgQueue.length > 0 && !this.isLockMsg; ) {
var t = this.msgQueue.shift();
this.isLockMsg = !0;
r.MessageCenter.dispatch(y.EvName.STC_GIFT_BALL_INFOO_NOTIFY, t);
}
};
t.prototype.onGiftBallOPResponse = function(t, e) {
e && e.hasOwnProperty("Error") && r.MessageCenter.dispatch(y.EvName.STC_GIFT_BALL_OP_RESPONSE, e.Error);
};
t.prototype.onCandidateSyn = function() {
cc.log("======reqCandidateAck==========");
this.reqCandidateAck();
};
t.prototype.destroy = function() {
this.curMapId = 0;
this.isSchoolAward = 0;
this.intoSchool = 0;
this.surplusTime = 0;
this.isCollective = 0;
this.schoolNpcsPos = {};
this.studyRoleID = 0;
this.schoolNpcsPos = {};
this.roleOfficeSchool = 0;
this.roleSchoolLevel = 0;
this.isOpenLGBtn = !1;
this.sitDown = !1;
this.standPos = {};
this.standNpcId = 0;
this.playerCount = 0;
this.roleMapStatus = null;
this.isLGIng = !1;
this.sitDownCount = 0;
this.nextSceneId = 0;
this.isOpenPk = 0;
this.mapOfPlayers = {};
this.multiPlayerMap = {};
this.copyMultiPlayerMap = {};
this.giftBallInfo = null;
this.maskerRoleID = 0;
this.ballGetterID = 0;
this.magicNumber = 0;
this.msgQueue = [];
this.isLockMsg = !1;
this.affirm = !1;
this.LeftTime = 0;
this.playerPox = null;
this.isMasker = !1;
this.isGetter = !1;
this.pcgRandom = null;
a.GSceneMgr.mode = 0;
};
return t;
}();
o.SchoolSquareModel = new S();
cc._RF.pop();
}, {
"../battlesystem/pcg-random": "pcg-random",
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/GSceneMgr": "GSceneMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../net/HttpConst": "HttpConst",
"../net/Net": "Net",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./MultiPlayerModel": "MultiPlayerModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./SkillUpgradeModel": "SkillUpgradeModel",
"./vos/RoleBaseInfo": "RoleBaseInfo",
"./wSocket/WebSocketFactory": "WebSocketFactory",
"./wSocket/WebSocketModel": "WebSocketModel"
} ],