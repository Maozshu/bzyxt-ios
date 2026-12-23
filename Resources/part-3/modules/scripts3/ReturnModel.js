ReturnModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d81281rca5KA7DA9moFzSxH", "ReturnModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ReturnModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/net/HttpConst"), n = t("../../scripts/net/NetMgr"), r = t("../../scripts/utils/EvName"), a = function() {
function t() {
this.sevenDayData = null;
this.taskData = null;
this.chargeData = null;
this.triggerTime = 0;
}
t.prototype.init = function() {
var t = this;
i.MessageCenter.on(s.HttpConst.GET_RETURN_GIFT, function(e, o) {
if (1 == o.eRet) {
t.chargeData = o.giftDatas;
t.chargeData.forEach(function(e, o) {
1 == e.isAward && t.reqReceiveReturnGiftAward(o + 1);
});
i.MessageCenter.dispatch(r.EvName.GET_RETURN_GIFT_EVENT);
}
}, this);
i.MessageCenter.on(s.HttpConst.RECEIVE_RETURN_GIFT_AWARD, function(t, e) {
1 == e.eRet && i.MessageCenter.dispatch(r.EvName.RECEIVE_RETURN_GIFT_AWARD, [ e.rewardArray, e.giftData ]);
}.bind(this), this);
i.MessageCenter.on(s.HttpConst.REFRESH_RETURN_GIFT_AWARD, function(e, o) {
1 == o.eRet && o.giftAwards.forEach(function(e) {
1 == e[1] && t.reqReceiveReturnGiftAward(parseInt(e[0]));
});
}, this);
i.MessageCenter.on(s.HttpConst.GET_RETURN_SEVEN_DAY_DATA, function(e, o) {
if (1 == o.eRet) {
t.sevenDayData = o.sevenDaysArr;
t.triggerTime = o.triggerTime;
t.taskData = null;
t.chargeData = null;
i.MessageCenter.dispatch(r.EvName.GET_RETURN_SEVEN_DAY_DATA_EVENT, o);
}
}, this);
i.MessageCenter.on(s.HttpConst.GET_RETURN_TASK_DATA, function(e, o) {
if (1 == o.eRet) {
t.taskData = o.oldReturnData;
t.triggerTime = o.triggerTime;
i.MessageCenter.dispatch(r.EvName.GET_RETURN_TASK_DATA_EVENT);
}
}, this);
i.MessageCenter.on(s.HttpConst.RETURN_SEVEN_DAYS_AWARDS, function(e, o) {
if (1 == o.eRet) {
t.sevenDayData = o.sevenDaysArr;
i.MessageCenter.dispatch(r.EvName.RETURN_SEVEN_DAYS_AWARDS, o.rewardArray);
}
}, this);
i.MessageCenter.on(s.HttpConst.RECEIVE_RETURN_DAILY_TASK, function(e, o) {
if (1 == o.eRet) {
t.taskData = o.oldReturnData;
i.MessageCenter.dispatch(r.EvName.RECEIVE_RETURN_DAILY_TASK, o.rewardArray);
}
}, this);
i.MessageCenter.on(s.HttpConst.RECEIVE_LIVENESS_AWARD, function(e, o) {
if (1 == o.eRet) {
t.taskData = o.oldReturnData;
i.MessageCenter.dispatch(r.EvName.RECEIVE_LIVENESS_AWARD, o.rewardArray);
}
}, this);
};
t.prototype.reqGetReturnGift = function() {
n.NetMgr.http.sendRequest(s.HttpConst.GET_RETURN_GIFT, {}, null);
};
t.prototype.reqReceiveReturnGiftAward = function(t) {
n.NetMgr.http.sendRequest(s.HttpConst.RECEIVE_RETURN_GIFT_AWARD, {
giftId: t
}, null);
};
t.prototype.reqRefreshReturnGiftAward = function() {
n.NetMgr.http.sendRequest(s.HttpConst.REFRESH_RETURN_GIFT_AWARD, {}, null);
};
t.prototype.reqGetReturnSevenDayData = function() {
n.NetMgr.http.sendRequest(s.HttpConst.GET_RETURN_SEVEN_DAY_DATA, {}, null);
};
t.prototype.reqGetReturnTaskData = function() {
n.NetMgr.http.sendRequest(s.HttpConst.GET_RETURN_TASK_DATA, {}, null);
};
t.prototype.reqReturnSevenDaysAwards = function() {
n.NetMgr.http.sendRequest(s.HttpConst.RETURN_SEVEN_DAYS_AWARDS, {}, null);
};
t.prototype.reqReceiveReturnDailyTask = function(t) {
n.NetMgr.http.sendRequest(s.HttpConst.RECEIVE_RETURN_DAILY_TASK, {
id: t
}, null);
};
t.prototype.reqReceiveLivenessAward = function(t) {
n.NetMgr.http.sendRequest(s.HttpConst.RECEIVE_LIVENESS_AWARD, {
id: t
}, null);
};
return t;
}();
o.ReturnModel = new a();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0
} ],