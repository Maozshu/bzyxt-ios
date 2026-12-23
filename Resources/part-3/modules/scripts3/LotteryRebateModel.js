LotteryRebateModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6cd9eECAmRG1o70BA/DUmPI", "LotteryRebateModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.LotteryRebateModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/core/ui/mgrs/PopUpMgr"), n = t("../../scripts/mgrs/LayerMgr"), r = t("../../scripts/net/HttpConst"), a = t("../../scripts/net/NetMgr"), c = t("../../scripts/utils/EvName"), p = t("../../scripts/mgrs/StoryDialogMgr"), l = function() {
function t() {
this.hasCanTask = !1;
this.num = 0;
}
t.prototype.init = function() {
i.MessageCenter.on(r.HttpConst.GET_LOTTERY_ACTIVE_REWARD_DATA, this.onGetData, this);
i.MessageCenter.on(r.HttpConst.RECEIVE_LOTTERY_ACTIVE_REWARD, this.onReceiveReward, this);
};
t.prototype.receiveReward = function(t) {
a.NetMgr.http.sendRequest(r.HttpConst.RECEIVE_LOTTERY_ACTIVE_REWARD, {
id: t
});
};
t.prototype.onReceiveReward = function(t, e) {
if (1 == e.eRet) {
this.hasCanTask = e.isRewardState;
this.tasks = e.activeRewardArr;
p.default.addShowRewardUI1(e.rewardArray);
i.MessageCenter.dispatch(c.EvName.GET_LOTTERY_REBATE_REWARD);
}
};
t.prototype.getData = function() {
a.NetMgr.http.sendRequest(r.HttpConst.GET_LOTTERY_ACTIVE_REWARD_DATA);
};
t.prototype.onGetData = function(t, e) {
if (1 == e.eRet) {
this.tasks = e.activeRewardArr;
this.num = e.num;
cc.assetManager.getBundle("skillGrasp").load("prefabs/TrickLottery/LotteryRebateUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
s.PopUpMgr.addPopUp(o, n.LayerMgr.popUpLayer, s.Modal.Translucent, !0);
});
}
};
t.prototype.getTaskStatus = function(t) {
return this.num < t.times ? 0 : t.isReceive ? 2 : 1;
};
return t;
}();
o.LotteryRebateModel = new l();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0
} ],