HomeActiveModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8f722sWQ55ICLLgQnCbYLUc", "HomeActiveModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.HomeActiveModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../core/ui/mgrs/PopUpMgr"), r = t("../gui/uicomponents/Alert"), a = t("../mgrs/BundleMgr"), s = t("../mgrs/LayerMgr"), l = t("../net/HttpConst"), c = t("../net/NetMgr"), p = t("../utils/EvName"), h = t("../gameconfigs/LangMgr"), u = t("./RoleOtherInfo"), f = t("./StoreModel"), d = t("../mgrs/StoryDialogMgr"), g = t("./PackageModel"), m = t("./SchoolModel"), y = function() {
function t() {
this.taskId = 0;
this.target = null;
this.objData = null;
this.showId = 0;
this.activeShowList = [ 1, 1 ];
}
t.prototype.init = function() {
this.taskId = 0;
this.target = null;
this.objData = null;
i.MessageCenter.on(l.HttpConst.REQ_SEVENTASK_EVENT, this.sevenTaskCallback.bind(this), this);
i.MessageCenter.on(l.HttpConst.REQ_SEVENREWARD_EVENT, this.sevenRewardCallback.bind(this), this);
i.MessageCenter.on(l.HttpConst.REQ_FIRST_PAY_EVENT, this.fristPayCallback.bind(this), this);
i.MessageCenter.on(l.HttpConst.GET_EVERYDAY_ACTIVE, this.everydayActiveCallback.bind(this), this);
i.MessageCenter.on(l.HttpConst.GET_ALL_ACTIVITY, this.onGetAllActivity, this);
i.MessageCenter.on(l.HttpConst.REQ_AWARD_RECHARDED, this.onGetAwardRechard, this);
};
t.prototype.sevenTaskCallback = function(t, e) {
if (e.hasOwnProperty("taskObj")) {
if (this.checkNull(e.taskObj)) {
this.reqEveryDayActive();
u.RoleOtherInfo.activeObj[0] = 0;
return;
}
this.objData ? i.MessageCenter.dispatch(p.EvName.STORE_SHOW_UI, {
type: this.objData.type,
back: this.objData.back,
data: e
}) : a.default.prefabs.load("comUI/ComBgUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
i.addComponent("HomeActiveUI").setData(e);
n.PopUpMgr.addPopUp(i, s.LayerMgr.popUpLayer);
});
}
this.objData = null;
};
t.prototype.checkNull = function(t) {
for (var e in t) return !1;
return !0;
};
t.prototype.sevenRewardCallback = function(t, e) {
if (1 == e.eRet) {
e.hasOwnProperty("rewardArray") && d.default.addShowRewardUI1(e.rewardArray, 0);
i.MessageCenter.dispatch(p.EvName.SEVEN_REWARD_EVENT, this.taskId);
this.target.updateBtnEvent();
} else r.default.show(h.getText(1025));
};
t.prototype.fristPayCallback = function(t, e) {
if (1 == e.eRet) {
e.hasOwnProperty("rewardArray") && d.default.addShowRewardUI1(e.rewardArray, 0);
i.MessageCenter.dispatch(p.EvName.FIRST_RECHARGE_REWRAD, 0);
f.StoreModel.updateMonthCard(e);
u.RoleOtherInfo.activeObj[1] = 0;
}
};
t.prototype.onGetAwardRechard = function(t, e) {
if (1 == e.eRet) {
e.hasOwnProperty("rewardArray") && d.default.addShowRewardUI1(e.rewardArray, 0);
i.MessageCenter.dispatch(p.EvName.GET_RECHARGED_REWARD, e);
}
};
t.prototype.everydayActiveCallback = function(t, e) {
if (1 == e.eRet) {
e.hasOwnProperty("SevenDaysArr") && (u.RoleOtherInfo.SevenDaysArr = e.SevenDaysArr);
this.objData ? i.MessageCenter.dispatch(p.EvName.STORE_SHOW_UI, {
type: this.objData.type,
back: this.objData.back,
data: e.dataArr
}) : a.default.prefabs.load("comUI/ComBgUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
n.PopUpMgr.addPopUp(i, s.LayerMgr.popUpLayer);
i.addComponent("HomeActiveUI").setData(e);
});
}
this.objData = null;
};
t.prototype.onGetAllActivity = function(t, e) {
e.hasOwnProperty("geSchoolTaskRed") && (u.RoleOtherInfo.warmUpRed = e.geSchoolTaskRed);
e.hasOwnProperty("geNianshouTaskRed") && u.RoleOtherInfo.setActivityData(78, e.geNianshouTaskRed);
e.hasOwnProperty("jigsawRed") && (u.RoleOtherInfo.jigsawRed = e.jigsawRed);
e.hasOwnProperty("activityList") && (u.RoleOtherInfo.activityList = e.activityList);
e.hasOwnProperty("idType") && (m.SchoolModel.idRwType = e.idType);
e.hasOwnProperty("scratchLottoFree") && u.RoleOtherInfo.setActivityData(66, !0);
e.hasOwnProperty("supportCamp") && u.RoleOtherInfo.setActivityData(68, e.supportCamp);
e.hasOwnProperty("digcellTaskRed") && u.RoleOtherInfo.setActivityData(79, e.digcellTaskRed);
e.hasOwnProperty("activityShows") && (this.activeShowList = e.activityShows);
u.RoleOtherInfo.setActivityData(80, e.transGiftShow);
u.RoleOtherInfo.activeObj[0] ? this.reqSevenDayActive() : this.reqEveryDayActive();
};
t.prototype.reqSevenDayActive = function(t) {
void 0 === t && (t = null);
this.objData = t;
c.NetMgr.http.sendReqWithMask(l.HttpConst.REQ_SEVENTASK_EVENT, {});
};
t.prototype.reqSevenDayReward = function(t, e) {
var o = {
taskID: t
};
this.taskId = t;
this.target = e;
c.NetMgr.http.sendReqWithMask(l.HttpConst.REQ_SEVENREWARD_EVENT, o);
};
t.prototype.reqFirstPayReward = function() {
g.PackageModel.judgePackageLimit() || c.NetMgr.http.sendReqWithMask(l.HttpConst.REQ_FIRST_PAY_EVENT, {});
};
t.prototype.reqEveryDayActive = function(t) {
void 0 === t && (t = null);
this.objData = t;
c.NetMgr.http.sendReqWithMask(l.HttpConst.GET_EVERYDAY_ACTIVE, {});
};
t.prototype.reqGetAllActivity = function(t) {
void 0 === t && (t = 0);
this.showId = t;
c.NetMgr.http.sendReqWithMask(l.HttpConst.GET_ALL_ACTIVITY, {});
};
t.prototype.setAdventEventData = function(t) {
for (var e = [], o = 1; o < arguments.length; o++) e[o - 1] = arguments[o];
};
t.prototype.destroy = function() {
this.taskId = 0;
this.target = null;
this.objData = null;
this.activeShowList = [ 1, 1 ];
};
return t;
}();
o.HomeActiveModel = new y();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./PackageModel": "PackageModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./SchoolModel": "SchoolModel",
"./StoreModel": "StoreModel"
} ],