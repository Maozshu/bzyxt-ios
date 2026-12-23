FireModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "73579mcG+tE+53zKSHkAVKl", "FireModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.FireModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/gui/uicomponents/Alert"), n = t("../../scripts/net/HttpConst"), r = t("../../scripts/net/NetMgr"), a = t("../../scripts/gameconfigs/LangMgr"), c = t("../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../scripts/mgrs/LayerMgr"), l = t("../../scripts/utils/EvName"), h = t("../../scripts/mgrs/StoryDialogMgr"), u = function() {
function t() {
this.endTime = 0;
this.sparkNum = 0;
this.needNewChallengeData = !1;
this.maxUnlockLv = 1;
this.giftEndTime = 0;
this.isFromActive = !1;
}
t.prototype.init = function() {
i.MessageCenter.on(n.HttpConst.GET_SPRING_CELEBRATE_DATA, this.onGetCelebrateData, this);
i.MessageCenter.on(n.HttpConst.PUT_SPRING_SPARK, this.onPutSparkCall, this);
i.MessageCenter.on(n.HttpConst.LIGHT_SPRING_SPARK, this.onLightSparkCall, this);
i.MessageCenter.on(n.HttpConst.GET_SPRING_CHALLENGE_DATA, this.onGetChallengeData, this);
i.MessageCenter.on(n.HttpConst.RECEIVE_SPRING_CHALLENGE, this.onGetChallengeRewardCall, this);
i.MessageCenter.on(n.HttpConst.GET_SPRING_EXCHANGE_SHOP, this.onGetExchangeShop, this);
i.MessageCenter.on(n.HttpConst.EXCHANGE_SPRING_SHOP, this.onExchangeShop, this);
i.MessageCenter.on(n.HttpConst.GET_SPRING_GIFT_PERMANENT, this.onGetGiftData, this);
i.MessageCenter.on(n.HttpConst.BUY_SPRING_GIFT_PERMANENT, this.onbuyGift, this);
};
t.prototype.getGiftData = function() {
r.NetMgr.http.sendRequest(n.HttpConst.GET_SPRING_GIFT_PERMANENT);
};
t.prototype.onGetGiftData = function(t, e) {
if (1 == e.eRet) {
this.giftDatas = e.giftDatas;
this.giftEndTime = e.endTime;
i.MessageCenter.dispatch(l.EvName.GET_FIRE_GIFT_DATA);
} else 2 == e.eRet && s.default.show(a.getText(1093));
};
t.prototype.buyGift = function(t) {
r.NetMgr.http.sendRequest(n.HttpConst.BUY_SPRING_GIFT_PERMANENT, {
giftId: t
});
};
t.prototype.refreshGiftData = function(t) {
for (var e in t) for (var o = 0; o < this.giftDatas.length; o++) if (this.giftDatas[o][0] == parseInt(e)) {
this.giftDatas[o][7] = t[e];
return;
}
};
t.prototype.onbuyGift = function(t, e) {
if (1 == e.eRet) {
this.refreshGiftData(e.giftData);
i.MessageCenter.dispatch(l.EvName.BUY_FIRE_GIFT);
h.default.addShowRewardUI1(e.rewardArray);
} else 2 == e.eRet && s.default.show(a.getText(1093));
};
t.prototype.getExchangeShop = function() {
r.NetMgr.http.sendRequest(n.HttpConst.GET_SPRING_EXCHANGE_SHOP);
};
t.prototype.onGetExchangeShop = function(t, e) {
if (1 == e.eRet) {
this.shopData = e.shopData;
this.maxUnlockLv = e.maxUnlockType;
i.MessageCenter.dispatch(l.EvName.GET_FIRE_SHOP_DATA);
} else 2 == e.eRet && s.default.show(a.getText(1093));
};
t.prototype.exchangeShop = function(t) {
r.NetMgr.http.sendRequest(n.HttpConst.EXCHANGE_SPRING_SHOP, {
id: t
});
};
t.prototype.refreshShopData = function(t) {
for (var e in t) for (var o in this.shopData) for (var i = this.shopData[o], s = 0; s < i.length; s++) if (i[s][0] == e) {
this.shopData[o][s][4] = t[e];
return;
}
};
t.prototype.onExchangeShop = function(t, e) {
if (1 == e.eRet) {
this.refreshShopData(e.exchangeData);
this.maxUnlockLv = e.maxUnlockType;
h.default.addShowRewardUI1(e.rewardArray);
i.MessageCenter.dispatch(l.EvName.EXCHANGE_FIRE_SHOP);
} else 2 == e.eRet && s.default.show(a.getText(1093));
};
t.prototype.getChallengeData = function() {
r.NetMgr.http.sendRequest(n.HttpConst.GET_SPRING_CHALLENGE_DATA);
};
t.prototype.onGetChallengeData = function(t, e) {
if (1 == e.eRet) {
this.challengeData = e.springChallengeData;
this.needNewChallengeData = !1;
i.MessageCenter.dispatch(l.EvName.GET_FIRE_CHALLENGE_DATA);
} else 2 == e.eRet && s.default.show(a.getText(1093));
};
t.prototype.getChallengeReward = function(t) {
r.NetMgr.http.sendRequest(n.HttpConst.RECEIVE_SPRING_CHALLENGE, {
id: t
});
};
t.prototype.onGetChallengeRewardCall = function(t, e) {
if (1 == e.eRet) {
this.challengeData = e.springChallengeData;
h.default.addShowRewardUI1(e.rewardArray);
i.MessageCenter.dispatch(l.EvName.FIRE_CHALLENGE_REWARD);
} else 2 == e.eRet && s.default.show(a.getText(1093));
};
t.prototype.getCelebrateData = function(t) {
void 0 === t && (t = !1);
this.isFromActive = t;
r.NetMgr.http.sendRequest(n.HttpConst.GET_SPRING_CELEBRATE_DATA);
};
t.prototype.onGetCelebrateData = function(t, e) {
if (1 == e.eRet) {
this.sparkNum = e.sparkNum;
this.endTime = e.endTime;
this.isFromActive ? i.MessageCenter.dispatch(l.EvName.CHANGE_ACTIVE_TOGGLE, {
prefabName: "FireCelebrateUI"
}) : cc.assetManager.getBundle("prefabs").load("activeUI/fire/FireUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
c.PopUpMgr.addPopUp(o, p.LayerMgr.popUpLayer);
});
this.challengeData = null;
this.shopData = null;
this.giftDatas = null;
} else 2 == e.eRet && s.default.show(a.getText(1093));
};
t.prototype.putSpark = function() {
r.NetMgr.http.sendRequest(n.HttpConst.PUT_SPRING_SPARK);
};
t.prototype.onPutSparkCall = function(t, e) {
if (1 == e.eRet) {
this.sparkNum = e.sparkNum;
i.MessageCenter.dispatch(l.EvName.PUT_FIRE_SPARK);
} else 2 == e.eRet && s.default.show(a.getText(1093));
};
t.prototype.lightSpark = function() {
r.NetMgr.http.sendRequest(n.HttpConst.LIGHT_SPRING_SPARK);
};
t.prototype.onLightSparkCall = function(t, e) {
if (1 == e.eRet) {
this.sparkNum = e.sparkNum;
this.needNewChallengeData = !0;
h.default.addShowRewardUI1(e.rewardArray);
i.MessageCenter.dispatch(l.EvName.LIGHT_FIRE_SPARK);
} else 2 == e.eRet && s.default.show(a.getText(1093));
};
return t;
}();
o.FireModel = new u();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0
} ],