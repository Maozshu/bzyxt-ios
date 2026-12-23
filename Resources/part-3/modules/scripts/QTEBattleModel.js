QTEBattleModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "37d11JCaH9Hho9+iH850HMx", "QTEBattleModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.QTEBattleModel = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../core/events/MessageCenter"), r = t("../net/HttpConst"), a = t("../utils/EvName"), s = function() {
function t() {
this.fightOldMP = [ 0, 0 ];
this.fightNewMP = [ 0, 0 ];
this.fightOldScore = 0;
this.fightNewScore = 0;
this.round = 0;
this.winResult = 0;
}
t.prototype.init = function() {
n.MessageCenter.on(r.HttpConst.STC_QTE_ACTIVE_NOTIFY, this.onQTEActiveNotify, this);
n.MessageCenter.on(r.HttpConst.STC_INNER_FORCE_VALUE_CHANGE_NOTIFY, this.onInnerForceValueChangeNotify, this);
n.MessageCenter.on(r.HttpConst.STC_QTE_RESULT_NOTIFY, this.onQTEResultNotify, this);
n.MessageCenter.on(r.HttpConst.STC_QTE_OVER_NOTIFY, this.onQTEOverNotify, this);
n.MessageCenter.on(r.HttpConst.STC_QTE_WAIT_READY_NOTIFY, this.onQTEWaitReaduNptofy, this);
};
t.prototype.reInit = function(t) {
this.winResult = 0;
if (t) {
this.fightOldScore = 0;
if (t.hasOwnProperty("CompetitionScore")) {
this.fightNewScore = t.CompetitionScore;
this.fightOldScore = 0;
var e = i.getItem(335, "constant").Date / 2;
this.fightNewScore > e ? this.fightNewScore = e : this.fightNewScore < -e && (this.fightNewScore = -e);
}
this.fightNewMP[0] = t.InnerForceValuePair[0];
this.fightNewMP[1] = t.InnerForceValuePair[1];
}
};
t.prototype.onInnerForceValueChangeNotify = function(t, e) {
if (e.hasOwnProperty("InnerForceValueChangeList")) {
for (var o = 0; o < e.InnerForceValueChangeList.length; o++) {
this.fightOldMP[o] = e.InnerForceValueChangeList[o].OldInnerForceValue;
this.fightNewMP[o] = e.InnerForceValueChangeList[o].NewInnerForceValue;
}
n.MessageCenter.dispatch(a.EvName.INNER_VALUE_CHANGE);
}
};
t.prototype.onQTEWaitReaduNptofy = function() {
this.winResult = 0;
};
t.prototype.onQTEOverNotify = function(t, e) {
if (e.hasOwnProperty("InnerCompetitionData")) {
this.fightNewMP[0] = e.InnerCompetitionData.InnerForceValuePair[0];
this.fightNewMP[1] = e.InnerCompetitionData.InnerForceValuePair[1];
}
this.winResult = e.Result;
n.MessageCenter.dispatch(a.EvName.QTE_OVER);
};
t.prototype.onQTEResultNotify = function(t, e) {
e.hasOwnProperty("Turn") && (this.round = e.Turn);
if (e.hasOwnProperty("InnerForceValueChangeList")) {
for (var o = 0; o < e.InnerForceValueChangeList.length; o++) {
this.fightOldMP[o] = e.InnerForceValueChangeList[o].OldInnerForceValue;
this.fightNewMP[o] = e.InnerForceValueChangeList[o].NewInnerForceValue;
}
n.MessageCenter.dispatch(a.EvName.INNER_VALUE_CHANGE);
}
if (e.hasOwnProperty("ThresholdValueChange")) {
e.ThresholdValueChange.hasOwnProperty("OldThresholdValue") && (this.fightOldScore = e.ThresholdValueChange.OldThresholdValue);
e.ThresholdValueChange.hasOwnProperty("NewThresholdValue") && (this.fightNewScore = e.ThresholdValueChange.NewThresholdValue);
var r = i.getItem(335, "constant").Date / 2;
this.fightNewScore > r ? this.fightNewScore = r : this.fightNewScore < -r && (this.fightNewScore = -r);
} else {
this.fightOldScore = 0;
this.fightNewScore = 0;
}
e.hasOwnProperty("RoleQTEResultList") && n.MessageCenter.dispatch(a.EvName.QTE_RESULT, e.RoleQTEResultList);
};
t.prototype.onQTEActiveNotify = function(t, e) {
e.hasOwnProperty("Turn") && (this.round = e.Turn);
n.MessageCenter.dispatch(a.EvName.QTE_ACTIVE);
};
t.prototype.cleanup = function() {
this.fightOldMP = [ 0, 0 ];
this.fightNewMP = [ 0, 0 ];
this.fightOldScore = 0;
this.fightNewScore = 0;
};
t.prototype.destroy = function() {
this.cleanup();
};
return t;
}();
o.QTEBattleModel = new s();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../net/HttpConst": "HttpConst",
"../utils/EvName": "EvName"
} ],