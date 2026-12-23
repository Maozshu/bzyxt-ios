StoreModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "93f68aJ2JNG1qHWtI8wb1og", "StoreModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.StoreModel = void 0;
var i = t("../gameconfigs/LangMgr"), n = t("../gameconfigs/CFMgr"), r = t("../gameconfigs/AppData"), a = t("../core/libs/lz-string"), s = t("../utils/CryptoMgr"), l = t("../core/events/MessageCenter"), c = t("../gui/uicomponents/Alert"), p = t("../net/HttpConst"), h = t("../utils/EvName"), u = t("../mgrs/BundleMgr"), f = t("../core/ui/mgrs/PopUpMgr"), d = t("../mgrs/LayerMgr"), g = t("../net/NetMgr"), m = t("./InventoryDB"), y = t("./RoleOtherInfo"), v = t("./vos/RoleBaseInfo"), _ = t("./TalkDataModel"), S = t("./NonBattleBuffModel"), M = t("../mgrs/TimeMgr"), I = t("../mgrs/LoginMgr"), E = t("./GrowthModel"), T = t("../mgrs/UIMgr"), b = t("../mgrs/StoryDialogMgr"), C = t("./ActiveModel"), A = t("./CrossServiceModel"), k = t("./InventoryModel"), N = function() {
function e() {
this.payData = null;
this.iosLoading = null;
this.productDic = null;
this.buyItemId = 0;
this.buyItemNum = 0;
this.miguPayObj = {};
this.unresolvedOrderDic = {};
this.objData = null;
this.objData2 = null;
this.serverTime = 0;
this.nextRefreshTime = 0;
this.shopActiveData = [];
this.itemID = 0;
this.chargeShopUI = null;
this.homeUI = !1;
this.optionalState = !1;
this.buyTimes = 0;
this.shopActiveRes = {};
this.shopListEndTime = {};
this.sucessRewardOrderObj = [];
this.reqRefreshGiftState = function() {
g.NetMgr.http.sendRequest(p.HttpConst.REFRESH_GIFT_AWARD, {});
};
this.payData = null;
this.iosLoading = null;
this.productDic = null;
this.buyItemId = 0;
this.buyItemNum = 0;
this.miguPayObj = {};
this.unresolvedOrderDic = {};
this.objData = null;
this.objData2 = null;
this.serverTime = 0;
this.nextRefreshTime = 0;
this.shopActiveData = [];
this.chargeShopUI = null;
this.homeUI = !1;
this.optionalState = !1;
this.buyTimes = 0;
this.shopActiveRes = {};
this.shopListEndTime = {};
this.sucessRewardOrderObj = [];
}
e.prototype.init = function() {
var t = this;
l.MessageCenter.on(p.HttpConst.GET_PAY_SHOW_DATA, this.onOpenStoreList, this);
l.MessageCenter.on(p.HttpConst.IOS_PAY, this.onGetProduct, this);
l.MessageCenter.on(p.HttpConst.REQ_PRODUCT, this.onGetProduct, this);
l.MessageCenter.on(p.HttpConst.BUY_MARKET_ITEM, this.onPaySuccess, this);
l.MessageCenter.on(p.HttpConst.CANCEL_PAY, this.onCancelPay, this);
l.MessageCenter.on(p.HttpConst.QUICK_BUY, this.onQuickBuy, this);
l.MessageCenter.on(p.HttpConst.PREPARE_IOS_PAY, this.onPrepareIOSPay, this);
l.MessageCenter.on(p.HttpConst.REQ_MIGU_PAY, this.onGetMiguPaySign, this);
l.MessageCenter.on(p.HttpConst.GET_MYCARD_AUTH, this.onGetMyCardAuth, this);
l.MessageCenter.on(p.HttpConst.MYCARD_REQ_PRODUCT, this.onGetProduct, this);
l.MessageCenter.on(p.HttpConst.GET_NEW_GIFT_PERMANENT, this.giftPermanentCallback, this);
l.MessageCenter.on(p.HttpConst.GET_PERMANENT_REWARD, this.getPermanentRewardCallback, this);
l.MessageCenter.on(p.HttpConst.REFRESH_GIFT_AWARD, this.refreshGiftAwardCallback, this);
l.MessageCenter.on(p.HttpConst.ANN_PASS_GET_GIFT_DATA, this.onGetAnnPassGiftData, this);
l.MessageCenter.on(p.HttpConst.ANN_PASS_BUY_GIFT, this.onBuyAnnPassGift, this);
l.MessageCenter.on(h.EvName.IOS_PAY_SUCCEED, function() {}, this);
l.MessageCenter.on(p.HttpConst.H5_BUY_ITEM, function(t, e) {
if (e.hasOwnProperty("gold")) {
m.InventoryDB.addItem(1, e.gold);
var o = i.getText(10837) + "\n\n", r = n.getItem(1, "item");
o += "      " + i.getText(r.Name) + "x" + e.gold;
c.default.show(o);
}
e.hasOwnProperty("endMonthCardTime") && (v.RoleBaseInfo.endMonthCardTime = e.endMonthCardTime);
l.MessageCenter.dispatch(h.EvName.GET_PRODUCT);
l.MessageCenter.dispatch(h.EvName.BUY_MARKET_ITEM_EVENT);
}, this);
l.MessageCenter.on(h.EvName.IOS_PAY_FAILED, function() {}, this);
l.MessageCenter.on("IOS_ReceiveResponse", function() {}, this);
l.MessageCenter.on(p.HttpConst.GET_MARKETLIST, function(e, o) {
if (1 == o.eRet) {
var i = 0;
null != t.objData && t.objData.hasOwnProperty("back") && (i = t.objData.back);
t.objData = null;
l.MessageCenter.dispatch(h.EvName.STORE_SHOW_UI, {
type: 1,
market: o.market,
back: i
});
t.serverTime = o.serverTime;
t.nextRefreshTime = o.nextRefreshTime;
o.hasOwnProperty("buyTimes") ? t.buyTimes = o.buyTimes : t.buyTimes = y.RoleOtherInfo.buyTimes;
}
}, this);
l.MessageCenter.on(p.HttpConst.GET_SHOP_ALL_ACTIVE, this.onGetShopAllActive, this);
l.MessageCenter.on(p.HttpConst.GET_GIFT_DATA, function(e, o) {
if (0 == o.eRet) {
c.default.show(i.getText("1093"));
l.MessageCenter.dispatch(h.EvName.CLOSE_GIFT_PACK);
} else if (1 == o.eRet) if (1 == t.homeUI) if (0 == t.optionalState) {
t.optionalState = !0;
u.default.prefabs.load("storeUI/OptionalGiftUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
f.PopUpMgr.addPopUp(i, d.LayerMgr.popUpLayer);
var n = i.getComponent("OptionalGiftUI");
n.setData(o);
n.setBackBtn();
});
} else l.MessageCenter.dispatch(h.EvName.UPDATE_GIFT_DATA, o); else l.MessageCenter.dispatch(h.EvName.GET_GIFT_DATA, o); else if (2 == o.eRet) {
c.default.show(i.getText("1093"));
l.MessageCenter.dispatch(h.EvName.CLOSE_GIFT_PACK);
} else {
c.default.show(i.getText("1093"));
l.MessageCenter.dispatch(h.EvName.CLOSE_GIFT_PACK);
}
}, this);
l.MessageCenter.on(p.HttpConst.BUY_GIFT_PERMANENT, function(t, e) {
if (1 == e.eRet) {
b.default.addShowRewardUI1(e.rewardArray, 0, {});
l.MessageCenter.dispatch(h.EvName.REFRESH_GIFT_DATA, e);
}
}, this);
l.MessageCenter.on(p.HttpConst.NEW_OPTIONALGIFT_DATA, function(e, o) {
if (0 == o.eRet) {
c.default.show(i.getText("1093"));
l.MessageCenter.dispatch(h.EvName.CLOSE_GIFT_PACK);
} else if (1 == o.eRet) if (1 == t.homeUI) if (0 == t.optionalState) {
t.optionalState = !0;
u.default.prefabs.load("storeUI/NewOptionalGiftUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
f.PopUpMgr.addPopUp(i, d.LayerMgr.popUpLayer);
var n = i.getComponent("NewOptionalGiftUI");
n.setData(o);
n.setBackBtn();
});
} else l.MessageCenter.dispatch(h.EvName.UPDATE_GIFT_DATA, o); else {
o.type = 1;
l.MessageCenter.dispatch(h.EvName.GET_GIFT_DATA, o);
} else if (2 == o.eRet) {
c.default.show(i.getText("1093"));
l.MessageCenter.dispatch(h.EvName.CLOSE_GIFT_PACK);
} else {
c.default.show(i.getText("1093"));
l.MessageCenter.dispatch(h.EvName.CLOSE_GIFT_PACK);
}
}, this);
};
e.prototype.reqMyCardAuth = function(t, e) {
g.NetMgr.http.sendRequest(p.HttpConst.GET_MYCARD_AUTH, {
productID: t,
pName: i.getText(e)
});
};
e.prototype.onGetMyCardAuth = function(t, e) {
jsb.reflection.callStaticMethod("com/maple/madherogo/AppActivity", "platformPay", "(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V", "", e.AuthCode, "", "", "", "", "");
};
e.prototype.reqMyCardProduct = function(t) {
r.platformID;
var e = {
backJson: t
};
g.NetMgr.http.sendRequest(p.HttpConst.MYCARD_REQ_PRODUCT, e, function() {}, !1);
};
e.prototype.openChargeList = function(t) {
var e = this;
void 0 === t && (t = null);
I.LoginMgr.isMiniIos(1) ? c.default.show("金条不足") : c.default.show(i.getText("535"), [ {
flag: 0,
name: i.getText("289")
} ], function() {
e.reqStoreList({
type: 2,
back: 1
});
});
};
e.prototype.openChargeYuanbaoUI = function() {
var t = this;
c.default.show(i.getText(8845), [ {
flag: 0,
name: i.getText(332)
}, {
flag: 1,
name: i.getText(333)
} ], function(e) {
0 == e && t.openYuanBaoShop();
});
};
e.prototype.reqQuickBuy = function(t, e) {
e < 0 && (e = 0);
var o = {
itemID: t,
itemNum: e
};
g.NetMgr.http.sendRequest(p.HttpConst.QUICK_BUY, o);
};
e.prototype.onQuickBuy = function(t, e) {
var o = this;
if (1 == e.eRet) {
m.InventoryDB.setGold(e.userGold);
l.MessageCenter.dispatch(h.EvName.QUICK_BUY_COMPLETE + e.itemID, {
num: e.itemNum
});
} else 3 == e.eRet || c.default.show(i.getText(535), [ {
flag: 0,
name: i.getText(10839)
}, {
flag: 1,
name: i.getText(10840)
} ], function(t) {
0 == t && o.reqStoreList();
}, "", !1);
};
e.prototype.notifyCancelPay = function(t) {
var e = {
tradeID: t
};
g.NetMgr.http.sendRequest(p.HttpConst.CANCEL_PAY, e);
};
e.prototype.onCancelPay = function() {};
e.prototype.reqProduct = function(t) {
cc.log(t);
if (!A.CrossServiceModel.isEnterCrossServer(!1) && !o.StoreModel.sucessRewardOrderObj.includes(t)) if ("mycard" == r.platfStr) try {
this.reqMyCardProduct(t);
} catch (t) {} else {
var e = {
tradeID: t,
platId: r.platformID
};
g.NetMgr.http.sendRequest(p.HttpConst.REQ_PRODUCT, e, function() {});
}
};
e.prototype.reqMigoPay = function(t) {
var e = {
productID: t
};
g.NetMgr.http.sendRequest(p.HttpConst.REQ_MIGU_PAY, e);
};
e.prototype.onGetMiguPaySign = function(t, e) {
this.payData = e;
this.payData = {
productID: this.miguPayObj.id.toString()
};
var o = g.NetMgr.http.serverID + "M0M" + this.miguPayObj.id.toString();
cc.log(o);
try {
this.productDic[this.payData.productID];
} catch (t) {}
};
e.prototype.onGetProduct = function(t, e) {
var o = this, i = this.unresolvedOrderDic[e.orderId];
if (i) {
++i.numTried;
if (1 == e.eRet) {
this.receiveProduct(e.curGold, e);
this.receiveYuanBao(e.curYuanbao);
this.updateMonthCard(e);
this.updateFirstState();
if (cc.sys.isNative && 0 == r.platformID) {
I.LoginMgr.rewardSuccess(e.orderId);
0 == C.ActiveModel.rechargedIsEnd && l.MessageCenter.dispatch(h.EvName.UPDATE_RECHARGED_BUTTON, {});
l.MessageCenter.dispatch(h.EvName.UPDATE_DAILY_GIFT_QUAN, {});
}
} else 3 == e.eRet && cc.sys.isNative && 0 == r.platformID && I.LoginMgr.rewardSuccess(e.orderId);
4 == e.eRet && 2 != i.numTries && (i.numTries = 2);
if (2 == e.eRet && 5 != i.numTries) {
i.numTries = 3;
this.deleteOrder(e.orderId);
}
if (i.numTried >= i.numTries) this.deleteOrder(e.orderId); else {
if (3 == e.eRet) return;
var n = setTimeout(function() {
o.reqProduct(e.orderId);
clearTimeout(n);
}, 3e3);
}
e.hasOwnProperty("flag") && 1 == e.flag && (y.RoleOtherInfo.rechargeLimitArr[1] = 2);
}
};
e.prototype.reqMarketList = function(t) {
this.objData = {
back: 1
};
null != t && (this.objData = t);
g.NetMgr.http.sendRequest(p.HttpConst.GET_MARKETLIST, {}, null, !0);
};
e.prototype.reqGoodEvilList = function(t) {
this.objData = {
back: 0
};
null != t && (this.objData = t);
g.NetMgr.http.sendRequest(p.HttpConst.GET_MARKETLIST, {}, null, !0);
};
e.prototype.reqStoreList = function(t) {
var e = this;
void 0 === t && (t = null);
if (I.LoginMgr.isMiniIos(1)) c.default.show("此功能未开放"); else if (!A.CrossServiceModel.isEnterCrossServer()) {
null == t ? t = {
back: 1
} : t.hasOwnProperty("back") || (t.back = 1);
null == this.chargeShopUI ? u.default.loadFrom(u.default.prefabs, "storeUI/ChargeShopUI", cc.Prefab).then(function(o) {
var i = cc.instantiate(o);
i.getComponent("ChargeShopUI").setData(t);
f.PopUpMgr.addPopUp(i, d.LayerMgr.popUpLayer);
e.chargeShopUI = i;
}) : 1 == t.type ? this.reqMarketList({
type: 1,
back: t.back
}) : 8 == t.type ? this.reqYuanBaoList({
type: t.type,
back: t.back
}) : this.reqOnStoreList(t);
}
};
e.prototype.reqOnStoreList = function(t) {
void 0 === t && (t = null);
this.objData = {
back: 1
};
null != t && (this.objData = {
back: t.back
});
r.mode == r.M_WEB || (cc.sys.os == cc.sys.OS_IOS && 1 == r.specialEdition ? g.NetMgr.http.sendRequest(p.HttpConst.GET_IOSPAY_SHOW_DATA, {
roleID: v.RoleBaseInfo.roleID
}) : g.NetMgr.http.sendRequest(p.HttpConst.GET_PAY_SHOW_DATA, {
roleID: v.RoleBaseInfo.roleID
}));
};
e.prototype.reqYuanBaoList = function(t) {
void 0 === t && (t = null);
this.objData = {
back: 1
};
null != t && (this.objData = {
back: t.back
});
g.NetMgr.http.sendRequest(p.HttpConst.GET_PAY_SHOW_DATA, {
roleID: v.RoleBaseInfo.roleID,
type: 1
});
};
e.prototype.reqDayGiftList = function(t) {
void 0 === t && (t = null);
this.objData = {
back: 1
};
null != t && (this.objData = {
back: t.back
});
g.NetMgr.http.sendRequest(p.HttpConst.GET_NEW_GIFT_PERMANENT, {
roleID: v.RoleBaseInfo.roleID
});
};
e.prototype.reqAnnPassGiftShop = function(t) {
void 0 === t && (t = null);
this.objData = {
back: 1
};
null != t && (this.objData = {
back: t.back
});
g.NetMgr.http.sendRequest(p.HttpConst.ANN_PASS_GET_GIFT_DATA, {
roleID: v.RoleBaseInfo.roleID
});
};
e.prototype.onGetAnnPassGiftData = function(t, e) {
1 == e.eRet && l.MessageCenter.dispatch(h.EvName.STORE_SHOW_UI, {
type: 11,
back: 1,
data: e.giftDatas
});
};
e.prototype.reqBuyAnnPassGift = function(t) {
g.NetMgr.http.sendReqWithMask(p.HttpConst.ANN_PASS_BUY_GIFT, {
giftId: t
});
};
e.prototype.onBuyAnnPassGift = function(t, e) {
if (1 == e.eRet) {
b.default.addShowRewardUI1(e.rewardArray, 0, {});
l.MessageCenter.dispatch(h.EvName.REFRESH_GIFT_DATA, e);
}
};
e.prototype.openTrickLotteryShop = function() {
this.reqStoreList({
type: 9,
back: 1
});
};
e.prototype.openGoldShop = function() {
this.reqStoreList({
type: 2,
back: 1
});
};
e.prototype.openYuanBaoShop = function() {
this.reqStoreList({
type: 8,
back: 1
});
};
e.prototype.openDayGiftShop = function() {
this.reqStoreList({
type: 7,
back: 1
});
};
e.prototype.reqShopAllActive = function(t) {
void 0 === t && (t = null);
g.NetMgr.http.sendRequest(p.HttpConst.GET_SHOP_ALL_ACTIVE, {});
};
e.prototype.refreshGiftAwardCallback = function(t, e) {
1 == e.eRet && l.MessageCenter.dispatch(h.EvName.REFRESH_GIFT_STATE, e.giftAwards);
};
e.prototype.getPermanentRewardCallback = function(t, e) {
if (1 == e.eRet) {
if (e.hasOwnProperty("rewardArray")) {
b.default.addShowRewardUI1(e.rewardArray, 0, {});
l.MessageCenter.dispatch(h.EvName.BUY_MARKET_ITEM_EVENT, {});
}
} else 3 == e.eRet ? u.default.prefabs.load("storeUI/DailyGiftUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
i.addComponent("StoreDailyGiftUI").setData(e.payData);
f.PopUpMgr.addPopUp(i, d.LayerMgr.topLayer);
}) : 4 == e.eRet ? c.default.show(i.getText(998)) : c.default.show(i.getText(1e3));
};
e.prototype.giftPermanentCallback = function(t, e) {
1 == e.eRet && (this.objData ? 0 == this.objData.back ? l.MessageCenter.dispatch(h.EvName.STORE_SHOW_UI, {
type: 7,
back: 0,
data: e.giftDatas
}) : l.MessageCenter.dispatch(h.EvName.STORE_SHOW_UI, {
type: 7,
back: 1,
data: e.giftDatas
}) : c.default.show(i.getText(1e3)));
this.objData = null;
};
e.prototype.deleteOrder = function(t) {
delete this.unresolvedOrderDic[t];
};
e.prototype.receiveYuanBao = function(t) {
var e = t - v.RoleBaseInfo.yuanbao;
v.RoleBaseInfo.yuanbao = t;
if (e > 0) {
var o = i.getText(10837) + "\n\n", r = n.getItem(8888, "item");
o += i.getText(r.Name) + "   x" + e;
c.default.show(o);
}
l.MessageCenter.dispatch(h.EvName.REFRESH_YUANBAO_EVENT);
};
e.prototype.receiveProduct = function(e, o) {
var r = e - m.InventoryDB.getItemQuantity(1);
m.InventoryDB.addItem(1, r);
var a = "";
if (r > 0) {
a = i.getText(10837) + "\n\n";
var s = n.getItem(1, "item");
a += i.getText(s.Name) + "   x" + r;
l.MessageCenter.dispatch(h.EvName.SELECT_GIFT_BAG_EVENT, {});
3 == E.GrowthModel.curIndex && C.ActiveModel.reqEveryRewardState();
} else E.GrowthModel.reqGrowthPayState();
if (o.hasOwnProperty("rewardArray")) {
var p = [];
for (var u in o.rewardArray) {
var f = n.getItem(u, "item");
a += "\n" + i.getText(f.Name) + "x" + o.rewardArray[u];
v.RoleBaseInfo.getItemNum(parseInt(u)) <= 0 && o.rewardArray[u] > 0 && p.push(parseInt(u));
v.RoleBaseInfo.setItem(u, o.rewardArray[u]);
}
k.InventoryModel.signNewItems([ p ], 0);
}
a.length > 0 && c.default.show(a);
l.MessageCenter.dispatch(h.EvName.GET_PRODUCT, {
1: r
});
l.MessageCenter.dispatch(h.EvName.BUY_MARKET_ITEM_EVENT, {});
Promise.resolve().then(function() {
return t("../../scripts3/model3/ReturnModel");
}).then(function(t) {
t.ReturnModel.reqRefreshReturnGiftAward();
});
};
e.prototype.updateMonthCard = function(t) {
t.hasOwnProperty("endMonthCardTime") && t.endMonthCardTime > 0 && (v.RoleBaseInfo.endMonthCardTime = t.endMonthCardTime);
};
e.prototype.updateFirstState = function() {
if (1 == y.RoleOtherInfo.activeObj[1]) {
y.RoleOtherInfo.activeObj[1] = 2;
l.MessageCenter.dispatch(h.EvName.FIRST_RECHARGE_REWRAD, 2);
_.talkDataModel.reqTalkData(_.TalkDataEnum.First_Charge);
}
};
e.prototype.buyItem = function(t, e, o, n) {
this.itemID = t;
if ("mycard" == r.platfStr) this.reqMyCardAuth(t, e); else if (3 == parseInt(r.platformID)) {
this.miguPayObj.id = t;
this.miguPayObj.nameID = e;
this.miguPayObj.numGold = o;
this.miguPayObj.price = n;
this.reqMigoPay(t);
} else {
var a = {
account: "",
payID: "",
numGold: ""
};
a.account = v.RoleBaseInfo.userAccount;
a.payID = t.toString();
a.numGold = o;
this.reqPayPlatform(n, i.getText(e), 1, t, a);
}
};
e.prototype.onPrepareIOSPay = function() {};
e.prototype.reqBuyItem = function(t, e) {
var o = {
roleID: v.RoleBaseInfo.roleID,
ID: t,
itemNum: e
};
this.buyItemId = t;
this.buyItemNum = e;
g.NetMgr.http.sendRequest(p.HttpConst.BUY_MARKET_ITEM, o, null, !0);
};
e.prototype.onOpenStoreList = function(t, e) {
if (1 == e.eRet && e.hasOwnProperty("ShopArray")) {
var o = {}, i = [];
for (var n in e.ShopArray) {
i.push(e.ShopArray[n]);
o[e.ShopArray[n].ID] = e.ShopArray[n];
}
this.productDic = o;
if (i.length) {
var r = 0;
null != this.objData && this.objData.hasOwnProperty("back") && (r = this.objData.back);
this.objData = null;
l.MessageCenter.dispatch(h.EvName.STORE_SHOW_UI, {
type: null != e.type && 1 == e.type ? 8 : 2,
listData: i,
back: r,
openState: e.openState
});
}
}
};
e.prototype.onPaySuccess = function(t, e) {
e.hasOwnProperty("userGold") && (v.RoleBaseInfo.gold = e.userGold);
if (e.hasOwnProperty("buyTimes")) {
this.buyTimes = e.buyTimes;
y.RoleOtherInfo.buyTimes = e.buyTimes;
}
if (1 == e.eRet) {
var o = n.getItem(this.buyItemId, "mall");
if (2 == o.Type) {
S.NonBattleBuffModel.setBufferTotalTime(e.hanyusuiTime);
c.default.show(i.getText(o.Name) + "x" + this.buyItemNum, null, null, i.getText(7297));
} else if (3 == o.Type) {
v.RoleBaseInfo.teleport = 1;
c.default.show(i.getText(1087));
} else {
var r = parseInt(o.Data[1]) * this.buyItemNum;
k.InventoryModel.checkPlusItemNum(parseInt(o.Data[0]), r);
v.RoleBaseInfo.setItem(parseInt(o.Data[0]), r);
var a = n.getItem(o.Data[0], "item");
c.default.show(i.getText(a.Name) + "x" + r, null, null, i.getText(7297));
}
l.MessageCenter.dispatch(h.EvName.BUY_MARKET_ITEM_EVENT);
l.MessageCenter.dispatch(h.EvName.SHOP_BUY_ITEM);
} else 4 == e.eRet ? c.default.show(i.getText(6000575)) : this.openChargeList();
T.uiMgr.hideNetworkUI();
};
e.prototype.reqPayPlatform = function(t, e, o, r, l) {
if (null == g.NetMgr.http.serverID || g.NetMgr.http.serverID <= 0) c.default.show(i.getText(1115)); else {
var p = String(v.RoleBaseInfo.userAccount) + M.TimeMgr.getSTimestamp();
this.payData = {
productID: l.payID
};
var h = g.NetMgr.http.serverID + "," + l.account + "," + l.payID;
cc.log("extra>>>>>" + h);
var u = a.compressToBase64(h), f = s.encrypt(u, n.getKey(4, 7, 5, 2), "33daee8409834c00", 1);
I.LoginMgr.pay(p, String(t), e, String(r), f, l.numGold);
}
};
e.prototype.onGetShopAllActive = function(t, e) {
if (1 == e.eRet) {
this.shopActiveData = e.shopActiveList;
e.hasOwnProperty("shopActiveData") && (this.shopActiveRes = e.shopActiveData);
e.hasOwnProperty("activeEndTime") && (this.shopListEndTime = e.activeEndTime);
l.MessageCenter.dispatch(h.EvName.STORE_ACTIVE_LIST_UI, e.shopActiveList);
}
};
e.prototype.reqGetGiftPermanent = function() {
this.objData = {
back: 0
};
g.NetMgr.http.sendRequest(p.HttpConst.GET_NEW_GIFT_PERMANENT, {});
};
e.prototype.reqBuyGiftPermanent = function(t, e) {
void 0 === e && (e = 0);
var o = {
roleID: v.RoleBaseInfo.roleID,
giftId: t,
useItemId: e
};
g.NetMgr.http.sendRequest(p.HttpConst.BUY_GIFT_PERMANENT, o);
};
e.prototype.reqGetGiftReward = function(t) {
g.NetMgr.http.sendRequest(p.HttpConst.GET_PERMANENT_REWARD, {
giftId: t,
roleID: v.RoleBaseInfo.roleID
});
};
e.prototype.openOptionalGiftUI = function(t) {
this.homeUI = t;
y.RoleOtherInfo.activityList.indexOf(23) >= 0 ? g.NetMgr.http.sendRequest(p.HttpConst.GET_GIFT_DATA, {
roleID: v.RoleBaseInfo.roleID
}) : y.RoleOtherInfo.activityList.indexOf(64) >= 0 && g.NetMgr.http.sendRequest(p.HttpConst.NEW_OPTIONALGIFT_DATA, {
roleID: v.RoleBaseInfo.roleID
});
};
e.prototype.destroy = function() {
this.payData = null;
this.iosLoading = null;
this.productDic = null;
this.buyItemId = 0;
this.buyItemNum = 0;
this.miguPayObj = {};
this.unresolvedOrderDic = {};
this.objData = null;
this.objData2 = null;
this.serverTime = 0;
this.nextRefreshTime = 0;
this.shopActiveData = [];
this.chargeShopUI = null;
this.shopActiveRes = {};
this.sucessRewardOrderObj = [];
};
e.prototype.saveOrder2Cache = function(t) {
if (!this.unresolvedOrderDic.hasOwnProperty(t)) {
var e = {
type: 0,
data: t,
numTried: 0,
numTries: 1
};
this.unresolvedOrderDic[t] = e;
}
};
return e;
}();
o.StoreModel = new N();
cc._RF.pop();
}, {
"../../scripts3/model3/ReturnModel": void 0,
"../core/events/MessageCenter": "MessageCenter",
"../core/libs/lz-string": "lz-string",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/AppData": "AppData",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/LoginMgr": "LoginMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../mgrs/TimeMgr": "TimeMgr",
"../mgrs/UIMgr": "UIMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/CryptoMgr": "CryptoMgr",
"../utils/EvName": "EvName",
"./ActiveModel": "ActiveModel",
"./CrossServiceModel": "CrossServiceModel",
"./GrowthModel": "GrowthModel",
"./InventoryDB": "InventoryDB",
"./InventoryModel": "InventoryModel",
"./NonBattleBuffModel": "NonBattleBuffModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./TalkDataModel": "TalkDataModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],