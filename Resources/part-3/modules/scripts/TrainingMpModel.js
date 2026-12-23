TrainingMpModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c037a9SF59Ib51DT+sF/gNv", "TrainingMpModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.TrainingMpModel = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../gameconfigs/LangMgr"), r = t("../core/events/MessageCenter"), a = t("../gui/uicomponents/Alert"), s = t("../net/HttpConst"), l = t("../utils/EvName"), c = t("./FishingModel"), p = t("./NonBattleBuffModel"), h = t("./RoleOtherInfo"), u = t("../net/NetMgr"), f = t("./IceBedModel"), d = t("./vos/RoleBaseInfo"), g = t("./SkillUpgradeModel"), m = t("./vos/PlayerInfo"), y = t("../utils/SkillUtils"), v = function() {
function t() {
this.startTimestamp = 0;
this.recoverStartTS = 0;
this.hyTime = 0;
this.isTraining = !1;
this.svmd = "";
this.startTimestamp = 0;
this.recoverStartTS = 0;
this.hyTime = 0;
}
t.prototype.init = function() {
var t = this;
r.MessageCenter.on(s.HttpConst.START_DAZUO, function(e, o) {
if (1 == o.eRet || 2 == o.eRet) {
t.startTimestamp = o.beginTime;
t.hyTime = 1e3 * o.hyTime;
p.NonBattleBuffModel.setBufferCostStartTime(o.hyTime, o.beginTime);
r.MessageCenter.dispatch(l.EvName.START_NG_TRAINING);
}
}, this);
r.MessageCenter.on(s.HttpConst.END_DAZUO, function(e, o) {
t.startTimestamp = 0;
h.RoleOtherInfo.gengudanTime = o.genguTime;
p.NonBattleBuffModel.setBufferTotalTime(o.hanyusuiTime);
o.note.hasOwnProperty("attrch") && o.note.attrch.hasOwnProperty("mpTrained") && (d.RoleBaseInfo.mpTrained = o.note.attrch.mpTrained);
c.FishingModel.setAutoStartHung(o);
r.MessageCenter.dispatch(l.EvName.END_NG_TRAINING);
}, this);
r.MessageCenter.on(s.HttpConst.BEGIN_RECOVER_MP, function(e, o) {
if (1 == o.eRet) {
t.recoverStartTS = o.serverTime;
p.NonBattleBuffModel.tbbByID.hasOwnProperty(1043) && (t.hyTime = p.NonBattleBuffModel.tbbByID[1043].duration);
r.MessageCenter.dispatch(l.EvName.ON_MP_RECOVER_STARTED, 0);
}
}, this);
r.MessageCenter.on(s.HttpConst.END_RECOVER_MP, function(t, e) {
h.RoleOtherInfo.gengudanTime = e.genguTime;
p.NonBattleBuffModel.setBufferTotalTime(e.hanyusuiTime);
r.MessageCenter.dispatch(l.EvName.CHANGE_ROLE_INFO);
r.MessageCenter.dispatch(l.EvName.CLOSE_ROLE_HANG_EVENT);
}, this);
r.MessageCenter.on(s.HttpConst.GET_VIGOR, function(t, e) {
r.MessageCenter.dispatch(l.EvName.REFRESH_VIGORS, e.vigor);
}, this);
r.MessageCenter.on(s.HttpConst.VIGOR_DAZUO, function(t, e) {
r.MessageCenter.dispatch(l.EvName.REFRESH_VIGORS, e.vigor);
a.default.show(n.getText(3259).replace(/\[1\]/, m.playerInfo.entity.mp.limit));
}, this);
};
t.prototype.startRecoverMp = function() {
u.NetMgr.http.sendRequest(s.HttpConst.BEGIN_RECOVER_MP, {});
};
t.prototype.endRecoverMp = function() {
var t = m.playerInfo.entity, e = {
curMp: t.mp.remaining,
mplmt: t.mp.limit,
bTime: this.recoverStartTS,
flag: f.IceBedModel.getIceBed()
};
u.NetMgr.http.sendRequest(s.HttpConst.END_RECOVER_MP, e);
};
t.prototype.start = function() {
var t = m.playerInfo.entity, e = {
curMp: t.mp.remaining,
maxMp: t.mp.limit - t.addEqMp,
hg: t.hunger.remaining,
gTime: t.totalGameTime.gameTime,
hgtimes: t.numStuffed,
flag: f.IceBedModel.getIceBed()
};
u.NetMgr.http.sendRequest(s.HttpConst.START_DAZUO, e);
};
t.prototype.reqGetVigors = function() {
u.NetMgr.http.sendRequest(s.HttpConst.GET_VIGOR, {});
};
t.prototype.reqConvVigor2Mp = function() {
var t = {};
y.SkillUtils.getMaxNGBonus(t);
var e = m.playerInfo.entity, o = {
skillID: t.skillID,
maxMp: e.mp.limit,
speed: e.hungerConsumingSpeed.finalValue,
flag: f.IceBedModel.getIceBed()
};
u.NetMgr.http.sendRequest(s.HttpConst.VIGOR_DAZUO, o);
};
t.prototype.end = function() {
var t = {};
y.SkillUtils.getMaxNGBonus(t);
var e = m.playerInfo.entity, o = {
skillID: t.skillID,
hglmt: e.hunger.limit,
speed: e.hungerConsumingSpeed.finalValue
};
u.NetMgr.http.sendRequest(s.HttpConst.END_DAZUO, o);
};
t.prototype.getTrainingSpeed = function() {
var t = 0;
d.RoleBaseInfo.isvip && (t = i.getConstByID("200"));
var e = 1 + .01 * (p.NonBattleBuffModel.speedBonus + f.IceBedModel.getIceBedSp() + t), o = g.SkillUpgradeModel.getGengu();
return i.getConstByID("31") * (1 + o / i.getConstByID("13")) * e;
};
t.prototype.destroy = function() {
this.isTraining = !1;
this.startTimestamp = 0;
this.svmd = "";
};
return t;
}();
o.TrainingMpModel = new v();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"../utils/SkillUtils": "SkillUtils",
"./FishingModel": "FishingModel",
"./IceBedModel": "IceBedModel",
"./NonBattleBuffModel": "NonBattleBuffModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./SkillUpgradeModel": "SkillUpgradeModel",
"./vos/PlayerInfo": "PlayerInfo",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],