RecruitModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c746dnHIiJGDJy8cJCG/rs9", "RecruitModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.RecruitModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../gui/uicomponents/Alert"), r = t("../net/HttpConst"), a = t("../utils/EvName"), s = t("./vos/RoleBaseInfo"), l = t("../net/NetMgr"), c = t("../mgrs/StoryDialogMgr"), p = function() {
function t() {
this.state = 0;
this.awardState = 0;
this.RecruitUI = null;
}
t.prototype.init = function() {
var t = this;
i.MessageCenter.on(r.HttpConst.RECEIVE_RECUIT_AWARD, function(e, r) {
if (1 == r.eRet) {
c.default.addShowRewardUI1(r.rewardArray, 0, {});
1 == t.awardState ? o.RecruitModel.requestGetRecuirt(1) : o.RecruitModel.requestGetRecuirt(2);
i.MessageCenter.dispatch(a.EvName.CLEAN_INVITEE_TIPS);
} else 3 == r.eRet ? n.default.show("数据为空") : 4 == r.eRet ? n.default.show("无此玩家数据") : 6 == r.eRet ? n.default.show("奖励未完成") : 7 == r.eRet ? n.default.show("未绑定邀请码") : 8 == r.eRet && n.default.show("未绑定邀请码,无法领取奖励");
}, this);
i.MessageCenter.on(r.HttpConst.RECEIVE_BIND_RECUITAWARD, function(t, e) {
if (1 == e.eRet) {
c.default.addShowRewardUI1(e.rewardArray, 0, {});
i.MessageCenter.dispatch(a.EvName.CLEAN_RECRUIT_BIND_ITEMNODE);
} else 6 == e.eRet && n.default.show("奖励已领取");
}, this);
};
t.prototype.requestGetRecuirt = function(t) {
var e = {
roleID: s.RoleBaseInfo.roleID,
type: t
};
l.NetMgr.http.sendRequest(r.HttpConst.GET_RECUIT_MESSAGE, e);
};
t.prototype.requestBoundRecruit = function() {
var t = {
roleID: s.RoleBaseInfo.roleID
};
l.NetMgr.http.sendRequest(r.HttpConst.CREATE_RECUIT_CODE, t);
};
t.prototype.requestBoundInvitee = function(t) {
var e = {
roleID: s.RoleBaseInfo.roleID,
code: t
};
l.NetMgr.http.sendRequest(r.HttpConst.BIND_RECUIT_CODE, e);
};
t.prototype.requestAward = function(t, e) {
this.awardState = e;
var o = {
roleID: s.RoleBaseInfo.roleID,
id: t
};
l.NetMgr.http.sendRequest(r.HttpConst.RECEIVE_RECUIT_AWARD, o);
};
t.prototype.requestBindingRecruitAward = function(t, e) {
var o = {
roleID: s.RoleBaseInfo.roleID,
bindingRoleId: t,
id: e
};
l.NetMgr.http.sendRequest(r.HttpConst.RECEIVE_BIND_RECUITAWARD, o);
};
return t;
}();
o.RecruitModel = new p();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],