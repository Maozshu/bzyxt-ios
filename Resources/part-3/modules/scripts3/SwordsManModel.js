SwordsManModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "baca58lz5JKFaOo0SD7ndl1", "SwordsManModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SwordsManModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/gui/uicomponents/Alert"), n = t("../../scripts/mgrs/StoryDialogMgr"), r = t("../../scripts/net/HttpConst"), a = t("../../scripts/net/NetMgr"), c = t("../../scripts/utils/EvName"), p = t("../../scripts/gameconfigs/LangMgr"), l = t("../../scripts/models/StoreModel"), h = function() {
function t() {}
t.prototype.init = function() {
i.MessageCenter.on(r.HttpConst.GET_COPY_BOOK_DATA, this.onGetBookData, this);
i.MessageCenter.on(r.HttpConst.BUY_COPY_BOOK_GIFT, this.onBuyGiftCallBack, this);
i.MessageCenter.on(r.HttpConst.REWARD_BOOK_GIFT, this.onRewardCallBakc, this);
};
t.prototype.reqGetBookData = function() {
a.NetMgr.http.sendRequest(r.HttpConst.GET_COPY_BOOK_DATA, {});
};
t.prototype.reqBuyGift = function(t) {
a.NetMgr.http.sendRequest(r.HttpConst.BUY_COPY_BOOK_GIFT, {
id: t
});
};
t.prototype.reqRewardGift = function(t) {
a.NetMgr.http.sendRequest(r.HttpConst.REWARD_BOOK_GIFT, {
id: t
});
};
t.prototype.onGetBookData = function(t, e) {
1 == e.eRet && e.giftDatas && i.MessageCenter.dispatch(c.EvName.SWORSMAN_SHOW_DATA, {
giftData: e.giftDatas,
time: e.buyEndTime
});
};
t.prototype.onBuyGiftCallBack = function(t, e) {
if (1 == e.eRet) {
var o = e.id, r = e.giftData[o][0], a = e.giftData[o][1];
i.MessageCenter.dispatch(c.EvName.UPDATE_SWORS_DATA_EVENT, {
id: o,
time: r,
state: a
});
e.hasOwnProperty("rewardArray") && n.default.addShowRewardUI1(e.rewardArray, 0, {});
} else 7 == e.eRet ? s.default.show(p.getText("6003087"), [ {
flag: 0,
name: p.getText("332")
} ], function(t) {
0 == t && l.StoreModel.openGoldShop();
}) : 8 == e.eRet ? s.default.show(p.getText("6003088"), [ {
flag: 0,
name: p.getText("332")
} ], function(t) {
0 == t && l.StoreModel.openYuanBaoShop();
}) : s.default.show(p.getText("6002731"));
};
t.prototype.onRewardCallBakc = function(t, e) {
if (1 == e.eRet) {
e.hasOwnProperty("rewardArray") && n.default.addShowRewardUI1(e.rewardArray, 0, {});
var o = e.id, s = e.giftData[o][0], r = e.giftData[o][1];
i.MessageCenter.dispatch(c.EvName.AWARD_SWORS_DATA_EVENT, {
id: o,
time: s,
state: r
});
}
};
return t;
}();
o.SwordsManModel = new h();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/models/StoreModel": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0
} ],