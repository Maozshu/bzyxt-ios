InnManageModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "951aewg+YpFMLkrmfHGQIrq", "InnManageModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.InnManageModel = o.InnGuestState = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../gameconfigs/LangMgr"), r = t("../core/events/MessageCenter"), a = t("../mgrs/GSceneMgr"), s = t("../utils/EvName"), l = t("./vos/RoleBaseInfo"), c = t("../net/HttpConst"), p = t("../net/NetMgr"), h = t("../gui/uicomponents/Alert"), u = t("../mgrs/BundleMgr"), f = t("../mgrs/LayerMgr"), d = t("../core/resmgr/ResMgr"), g = t("../core/ui/mgrs/PopUpMgr"), m = t("../mgrs/LocalStorageMgr"), y = t("../mgrs/TimeMgr"), v = t("../mgrs/SoundMgr"), _ = t("./ColorVerModel"), S = t("./ActiveModel"), M = t("./LoginModel"), I = t("./SchoolSquareModel"), E = t("./UserModel"), T = t("./CrossServiceModel"), b = t("./SServerFightModel"), C = t("./RoleOtherInfo");
(function(t) {
t[t.IDLE = 0] = "IDLE";
t[t.TO_TRANS = 1] = "TO_TRANS";
t[t.TO_TABLE = 2] = "TO_TABLE";
t[t.EATING = 3] = "EATING";
t[t.TO_OUT = 4] = "TO_OUT";
})(o.InnGuestState || (o.InnGuestState = {}));
var A = function() {
function e() {
this.orderP = null;
this.startP = null;
this.transPs = {};
this.tablePs = {};
this.eatPs = {};
this.innData = {};
this._hotVal = 0;
this.bookBag = [];
this.cookData = {};
this.dishBag = {};
this.foodBag = {};
this.hotLv = 0;
this.unlockDishData = {};
this.productList = {};
this.tablesData = {};
this.saveData = {};
this.curBenchData = {
idx: 0,
max: 0
};
this.saveMapData = {};
this.imgRes = null;
this.resArr = [];
this.sss = [];
this.finishTableIdxArr = [];
this.angryGuest = 0;
this.bulletArr = [];
this.anims = [];
this.ordered = !1;
this.interval = 1;
this.popDatas = {};
this.idx = 0;
this.openTime = [ 0, 0 ];
this.showRewardPrice = 0;
this.offlineHot = 0;
this.costItems = {};
this.mainmenu = null;
this.opening = !1;
this._maxHot = 0;
this.maxLv = 1;
this.guestNum = 0;
this.olGuestNum = 0;
this.isIdle = !1;
this.lockState = !1;
this.orderP = cc.v2();
this.startP = cc.v2();
this.transPs = {};
this.tablePs = {};
this.innData = {};
}
e.prototype.init = function() {
this.resArr = [];
var t = u.default.common, e = u.default.prefabs;
this.resArr.push({
path: "ui/uiSpine/sim/eating",
bundle: t,
type: sp.SkeletonData
});
this.resArr.push({
path: "ui/uiSpine/sim/shengqi",
bundle: t,
type: sp.SkeletonData
});
this.resArr.push({
path: "ui/uiSpine/sim/yongcan",
bundle: t,
type: sp.SkeletonData
});
this.resArr.push({
path: "homeSim/InnManage/InnTable",
bundle: e,
type: cc.Prefab
});
this.resArr.push({
path: "ui/sim/sim_table_busy_1",
bundle: t,
type: cc.SpriteFrame
});
this.resArr.push({
path: "ui/sim/sim_table_busy_2",
bundle: t,
type: cc.SpriteFrame
});
this.resArr.push({
path: "ui/sim/sim_table_busy_3",
bundle: t,
type: cc.SpriteFrame
});
this.resArr.push({
path: "ui/sim/sim_table_busy_4",
bundle: t,
type: cc.SpriteFrame
});
this.resArr.push({
path: "ui/sim/sim_table_busy_5",
bundle: t,
type: cc.SpriteFrame
});
this.resArr.push({
path: "ui/sim/sim_table_idle",
bundle: t,
type: cc.SpriteFrame
});
this.resArr.push({
path: "ui/sim/sim_table_lock",
bundle: t,
type: cc.SpriteFrame
});
this.resArr.push({
path: "ui/sim/simIcon",
bundle: t,
type: cc.SpriteAtlas
});
this.resArr.push({
path: "ui/sim/sim_cook_dish",
bundle: t,
type: cc.SpriteFrame
});
this.resArr.push({
path: "ui/sim/sim_cook_empty",
bundle: t,
type: cc.SpriteFrame
});
this.resArr.push({
path: "ui/sim/sim_cook_rice",
bundle: t,
type: cc.SpriteFrame
});
this.resArr.push({
path: "ui/sim/sim_cook_soup",
bundle: t,
type: cc.SpriteFrame
});
this.resArr.push({
path: "ui/sim/dice_xxb",
bundle: t,
type: cc.SpriteFrame
});
this.resArr.push({
path: "homeSim/InnManage/InnMainMenu",
bundle: e,
type: cc.Prefab
});
r.MessageCenter.on(c.HttpConst.GET_INN, this.onGetInnData, this);
r.MessageCenter.on(c.HttpConst.END_EAT_BY_TABLE, this.onEndEatEvent, this);
r.MessageCenter.on(c.HttpConst.START_EAT_BY_TABLE, this.onStartEat, this);
r.MessageCenter.on(c.HttpConst.TABLE_RECEIVE, this.onTableReceive, this);
r.MessageCenter.on(c.HttpConst.TABLE_UNLOCK, this.onTableUnlock, this);
r.MessageCenter.on(c.HttpConst.REDEEM_TABLE, this.onRedeemTable, this);
r.MessageCenter.on(c.HttpConst.GET_INN_COOK_LIST, this.onInnCookListEvent, this);
r.MessageCenter.on(c.HttpConst.GET_INN_PRODUCT_LIST, this.onInnProductListEvent, this);
r.MessageCenter.on(c.HttpConst.PRODUCT_RECEIVE, this.onInnCookRewardEvent, this);
r.MessageCenter.on(c.HttpConst.PRODUCT_START, this.onProductCookEvent, this);
r.MessageCenter.on(c.HttpConst.PRODUCT_UNLOCK, this.onOpenCookLandEvent, this);
r.MessageCenter.on(c.HttpConst.PRODUCT_ACCELERATE, this.onAddProductEvent, this);
r.MessageCenter.on(c.HttpConst.COOK_RECEIVE, this.onInnKitchenDataChanged, this);
r.MessageCenter.on(c.HttpConst.COOK_ACCELERATE, this.onInnKitchenDataChanged, this);
r.MessageCenter.on(c.HttpConst.COOK_START, this.onInnKitchenDataChanged, this);
r.MessageCenter.on(c.HttpConst.COOK_UNLOCK, this.onInnKitchenDataChanged, this);
r.MessageCenter.on(c.HttpConst.GET_INN_COOK, this.onCookBookData, this);
r.MessageCenter.on(c.HttpConst.DISH_UNLOCK, this.onDishUnlock, this);
r.MessageCenter.on(c.HttpConst.GET_INN_BAG_DATA, this.onBagsDataEvent, this);
r.MessageCenter.on(c.HttpConst.CREATE_ORDER_BY_HOTVAL, this.onCreateOrder, this);
r.MessageCenter.on(c.HttpConst.COMPLETE_ORDER_BY_HOTVAL, this.onFinishOrder, this);
r.MessageCenter.on(c.HttpConst.GET_INN_RANK, this.onShowInnRank, this);
r.MessageCenter.on(c.HttpConst.GET_INN_SHOP, this.onShowInnShop, this);
r.MessageCenter.on(c.HttpConst.INN_BUY_SHOP, this.onShopBuyItem, this);
};
e.prototype.onDishUnlock = function(t, e) {
if (1 == e.eRet) {
for (var o = e.unlockDish, a = 0, l = 0; l < o.length; l++) this.unlockDishData.indexOf(o[l]) < 0 && (a = o[l]);
if (a > 0) {
var c = i.getItem(a, "dishconfig");
h.default.show(n.getText(7901).replace(/\[1\]/, n.getText(c.name)));
}
this.unlockDishData = e.unlockDish;
this.updateMainMenu();
r.MessageCenter.dispatch(s.EvName.INN_UPDATE_BOOK);
}
};
e.prototype.onCookBookData = function(t, e) {
if (1 == e.eRet) {
this.unlockDishData = e.unlockDish;
this.bookBag = e.cookBook;
r.MessageCenter.dispatch(s.EvName.ON_SELECT_COOK_MANAGE, {
tag1: 3,
data: e
});
}
};
e.prototype.onBagsDataEvent = function(t, e) {
1 == e.eRet && r.MessageCenter.dispatch(s.EvName.ON_SELECT_COOK_MANAGE, {
tag1: 2,
data: e
});
};
e.prototype.onInnCookRewardEvent = function(t, e) {
if (1 == e.eRet) {
var o = e.foodBag;
for (var i in o) this.foodBag[i] = o[i];
this.updateMainMenu();
r.MessageCenter.dispatch(s.EvName.COLLECT_START_EVENT, e);
}
};
e.prototype.showRewardEffect = function(t) {
cc.view.getVisibleSize();
var e = [];
for (var o in t) {
var a = i.getItem(o, "foodconfig"), l = n.getText(a.name) + "*" + t[o];
e.push(l);
}
this.popText(e);
r.MessageCenter.dispatch(s.EvName.INN_POP_LABEL, e);
};
e.prototype.popText = function(t, e) {
void 0 === e && (e = cc.v2(0, 0));
for (var o = this.idx, i = [], n = [], r = 0; r < t.length; r++) {
var a = this.getPopText(t[r], e), s = this.doPopAnim(a, r, o);
i.push(a);
n.push(s);
}
this.popDatas[o] = [ i, n ];
this.idx++;
return o;
};
e.prototype.doPopAnim = function(t, e, o) {
var i = this;
f.LayerMgr.topLayer.addChild(t);
return cc.tween(t).hide().delay(e * this.interval).show().by(2, {
position: cc.v3(0, 150, 0)
}).call(function() {
var t = i.popDatas[o];
t[0][0].removeFromParent();
t[0].splice(0, 1);
t[1].splice(0, 1);
t[0].length <= 0 && t[1].length <= 0 && delete i.popDatas[o];
}).start();
};
e.prototype.getPopText = function(t, e) {
var o = new cc.Node(), i = o.addComponent(cc.Label), n = o.addComponent(cc.LabelOutline);
o.setAnchorPoint(.5, .5);
o.setPosition(e);
o.color = cc.color(0, 0, 0, 255);
i.fontSize = 25;
i.string = t;
n.color = cc.color(255, 255, 255, 255);
n.width = 3;
return o;
};
e.prototype.showTextPop = function(t, e) {
var o = this;
void 0 === e && (e = -1);
var i = new cc.Node(), n = i.addComponent(cc.Label), r = i.addComponent(cc.LabelOutline);
i.setAnchorPoint(.5, .5);
i.setPosition(0, 0);
i.color = cc.color(0, 0, 0, 255);
n.fontSize = 25;
n.string = t;
r.color = cc.color(255, 255, 255, 255);
r.width = 3;
f.LayerMgr.popUpLayer1.addChild(i);
this.bulletArr.push(i);
var a = cc.tween(i).by(2, {
position: cc.v3(0, 150, 0)
}).call(function() {
o.bulletArr[0].removeFromParent();
o.bulletArr[0].destroy();
o.bulletArr.splice(0, 1);
o.anims.splice(0, 1);
}).start();
this.anims.push(a);
};
e.prototype.clearTextPop = function(t) {
if (t || 0 == t) {
for (var e in this.popDatas) if (parseInt(e) == t && (i = this.popDatas[e])[0].length > 0 && i[1].length > 0) for (var o = 0; o < i[1].length; o++) {
i[1][o].stop();
i[0][o].removeFromParent();
}
} else for (var e in this.popDatas) {
var i;
if ((i = this.popDatas[e])[0].length > 0 && i[1].length > 0) for (var n = 0; n < i[1].length; n++) {
i[1][n].stop();
i[0][n].removeFromParent();
}
}
};
e.prototype.onCreateOrder = function(t, e) {
if (1 == e.eRet) {
this.innData.orderId = e.orderId;
r.MessageCenter.dispatch(s.EvName.INN_ORDER_CREATE, e);
}
};
e.prototype.onFinishOrder = function(t, e) {
if (1 == e.eRet) {
this.ordered = !1;
this.hotVal = e.hotVal;
this.bookBag = e.cookBook;
this.maxHot = e.mhv;
for (var o in e.dishBag) this.dishBag[o] = e.dishBag[o];
var a = [];
if (e.showRewardCookBook > 0) {
var l = i.getItem(e.showRewardCookBook, "cookbookconfig"), c = {
des: n.getText(l.name)
};
a.push(c);
}
for (var o in e.rewardArray) {
c = {
icon: u.default.common.get("ui/sim/dice_xxb", cc.SpriteFrame),
des: "x" + e.rewardArray[o]
};
a.push(c);
}
var p = n.getText([ 202201107, 202201108, 202201108, 202201109 ][e.existNum]);
this.showAlert(p, a, [ {
name: n.getText(202201110),
flag: 0
} ]);
this.updateMainMenu();
r.MessageCenter.dispatch(s.EvName.INN_ORDER_FINISH, e);
}
};
e.prototype.onAddProductEvent = function(t, e) {
if (1 == e.eRet) {
this.updateMainMenu();
r.MessageCenter.dispatch(s.EvName.COLLECT_START_EVENT, e);
}
};
e.prototype.onOpenCookLandEvent = function(t, e) {
1 == e.eRet && r.MessageCenter.dispatch(s.EvName.COLLECT_START_EVENT, e);
};
e.prototype.onProductCookEvent = function(t, e) {
1 == e.eRet && r.MessageCenter.dispatch(s.EvName.COLLECT_START_EVENT, e);
};
e.prototype.onInnKitchenDataChanged = function(t, e) {
if (1 == e.eRet) {
var o = e.foodBag, i = [ 0, 0, 0 ];
for (var n in o) this.foodBag[n] = o[n];
for (var n in e.cookData) {
this.cookData[n] = e.cookData[n];
i[0] = parseInt(n);
}
var a = e.dishBag;
for (var n in a) {
var l = this.dishBag.hasOwnProperty(n) ? this.dishBag[n] : 0, c = e.dishBag[n];
c > l && (i[2] = c - l);
this.dishBag[n] = a[n];
i[1] = parseInt(n);
}
this.updateMainMenu();
r.MessageCenter.dispatch(s.EvName.UPDATE_BENCHES_DATA, i);
}
};
e.prototype.reqInnActive = function() {
if (l.RoleBaseInfo.finishTaskObj.hasOwnProperty("L1000")) if (0 == _.ColorVerModel.colorState) {
if (!this.opening) {
this.opening = !0;
p.NetMgr.http.sendRequest(c.HttpConst.GET_INN, {});
}
} else h.default.show(n.getText(4282)); else h.default.show(n.getText(8100));
};
e.prototype.reqEndHarvest = function(t) {
v.SoundMgr.playEffect("sim_get");
p.NetMgr.http.sendReqWithMask(c.HttpConst.PRODUCT_RECEIVE, {
productId: t
});
};
e.prototype.reqStartHarvest = function(t, e) {
v.SoundMgr.playEffect([ "sim_cultivate", "sim_shoot", "sim_fishing" ][t - 1]);
p.NetMgr.http.sendReqWithMask(c.HttpConst.PRODUCT_START, {
productId: t,
foodsNumsId: e
});
};
e.prototype.reqQuickHarvest = function(t) {
p.NetMgr.http.sendReqWithMask(c.HttpConst.PRODUCT_ACCELERATE, {
productId: t
});
};
e.prototype.reqUnlockField = function(t) {
p.NetMgr.http.sendReqWithMask(c.HttpConst.PRODUCT_UNLOCK, {
productId: t
});
};
e.prototype.reqFoodUnlock = function(t) {
v.SoundMgr.playEffect("sim_newDish");
p.NetMgr.http.sendReqWithMask(c.HttpConst.DISH_UNLOCK, {
dishId: t
});
};
e.prototype.reqCookUnlock = function(t) {
p.NetMgr.http.sendReqWithMask(c.HttpConst.COOK_UNLOCK, {
cookNum: t
});
};
e.prototype.reqCookStart = function(t, e) {
var o = i.getItem(t, "dishconfig");
v.SoundMgr.playEffect([ "sim_rice", "sim_dish", "sim_soup" ][o.type - 1]);
p.NetMgr.http.sendReqWithMask(c.HttpConst.COOK_START, {
cookNum: this.curBenchData.idx,
dishId: t,
dishNum: e
});
};
e.prototype.reqCookReceive = function(t) {
v.SoundMgr.playEffect("sim_cook");
p.NetMgr.http.sendReqWithMask(c.HttpConst.COOK_RECEIVE, {
cookNum: t
});
};
e.prototype.reqCookAccelerate = function(t) {
p.NetMgr.http.sendReqWithMask(c.HttpConst.COOK_ACCELERATE, {
cookNum: t
});
};
e.prototype.reqTableUnlock = function(t) {
v.SoundMgr.playEffect("sim_unlock");
p.NetMgr.http.sendReqWithMask(c.HttpConst.TABLE_UNLOCK, {
tableId: t
});
};
e.prototype.reqStartEat = function(t) {
this.sss[t - 1] && console.error("Error, this table " + t + " has a guest eating");
cc.log("Table " + t + " is asking for starting eat.");
this.sss[t - 1] = !0;
p.NetMgr.http.sendReqWithMask(c.HttpConst.START_EAT_BY_TABLE, {
tableId: t
});
};
e.prototype.reqReceiveTable = function(t) {
v.SoundMgr.playEffect("sim_money");
p.NetMgr.http.sendReqWithMask(c.HttpConst.TABLE_RECEIVE, {
tableId: t
});
};
e.prototype.recordFinishTables = function(t) {
this.finishTableIdxArr.push(t);
};
e.prototype.reqEndEat = function() {
if (!(this.finishTableIdxArr.length <= 0)) {
for (var t = "Table ", e = 0; e < this.finishTableIdxArr.length; e++) {
this.sss[this.finishTableIdxArr[e] - 1] || console.error("Error, this table " + this.finishTableIdxArr[e] + " doesn't has a guest eating");
t += " " + this.finishTableIdxArr[e];
this.sss[this.finishTableIdxArr[e] - 1] = !1;
}
cc.log(t + " is asking for ending eat.");
var o = this.finishTableIdxArr.splice(0);
p.NetMgr.http.sendReqWithMask(c.HttpConst.END_EAT_BY_TABLE, {
tableIds: o
});
this.finishTableIdxArr = [];
}
};
e.prototype.reqRedeemTable = function(t, e, o) {
this.angryGuest = o;
p.NetMgr.http.sendReqWithMask(c.HttpConst.REDEEM_TABLE, {
tableId: t,
redeemId: e
});
};
e.prototype.reqGetInnProductList = function() {
p.NetMgr.http.sendRequest(c.HttpConst.GET_INN_PRODUCT_LIST, {});
};
e.prototype.reqGetInnKitchenData = function() {
p.NetMgr.http.sendRequest(c.HttpConst.GET_INN_COOK_LIST, {});
};
e.prototype.reqGetInnBagDataList = function() {
p.NetMgr.http.sendRequest(c.HttpConst.GET_INN_BAG_DATA, {});
};
e.prototype.reqGetInnFoodBookData = function() {
p.NetMgr.http.sendRequest(c.HttpConst.GET_INN_COOK, {});
};
e.prototype.reqCreateOrder = function() {
if (!this.ordered) {
this.ordered = !0;
p.NetMgr.http.sendReqWithMask(c.HttpConst.CREATE_ORDER_BY_HOTVAL, {});
}
};
e.prototype.reqFinishOrder = function(t) {
v.SoundMgr.playEffect("sim_order");
p.NetMgr.http.sendReqWithMask(c.HttpConst.COMPLETE_ORDER_BY_HOTVAL, {
dishList: t
});
};
e.prototype.reqGetInnRank = function() {
p.NetMgr.http.sendReqWithMask(c.HttpConst.GET_INN_RANK, {});
};
e.prototype.reqGetInnShop = function() {
p.NetMgr.http.sendReqWithMask(c.HttpConst.GET_INN_SHOP, {});
};
e.prototype.reqInnShopBuy = function(t, e) {
p.NetMgr.http.sendReqWithMask(c.HttpConst.INN_BUY_SHOP, {
shopId: t,
shopCount: e
});
};
e.prototype.onShopBuyItem = function(t, e) {
if (1 == e.eRet) {
var o = "", a = e.foodBag;
for (var l in a) {
var c = i.getItem(l, "foodconfig"), p = 0;
this.foodBag.hasOwnProperty(l) && (p = this.foodBag[l]);
o += n.getText(c.name) + "x" + (a[l] - p) + "\r\n";
this.foodBag[l] = a[l];
}
for (var u = 0; u < e.cookBook.length; u++) if (this.bookBag.indexOf(e.cookBook[u]) < 0) {
var f = i.getItem(e.cookBook[u], "cookbookconfig");
o += n.getText(f.name) + "x1\r\n";
}
this.bookBag = e.cookBook;
h.default.show(o, null, null, n.getText(123));
r.MessageCenter.dispatch(s.EvName.INN_BUY_SUCCESS, e.innSimShopData);
} else 6 == e.eRet && h.default.show(n.getText(202201181));
};
e.prototype.onShowInnShop = function(t, e) {
1 == e.eRet && u.default.prefabs.load("homeSim/InnManage/InnShop", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
i.addComponent("InnShop").setData(e.innSimShopDatas);
g.PopUpMgr.addPopUp(i, f.LayerMgr.popUpLayer);
});
};
e.prototype.onShowInnRank = function(t, e) {
1 == e.eRet && u.default.prefabs.load("homeSim/InnManage/HotRank", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
i.addComponent("HotRank").setData(e.innRankList);
g.PopUpMgr.addPopUp(i, f.LayerMgr.popUpLayer);
});
};
e.prototype.onStartEat = function(t, e) {
if (1 == e.eRet) {
var o = [];
this.guestNum = e.gn;
for (var i in e.tableData) {
this.tablesData[i] = e.tableData[i];
o.push(i);
}
for (var i in e.dishBag) this.dishBag[i] = e.dishBag[i];
r.MessageCenter.dispatch(s.EvName.INN_START_EAT, o);
} else if (0 == e.eRet) cc.log("数据错误"); else if (11 == e.eRet) r.MessageCenter.dispatch(s.EvName.INN_CHECK_CLEAN); else {
var n = parseInt(e.eRet);
cc.log([ "2获取数据错误", "3活动结束", "4饭桌配置表找不到", "5桌子还未解锁", "6桌子有人正在用餐", "7背包中没有食物", "8用餐失败", "9已经关店 无法用餐", "10不在营业时间内", "11达到接客人数上限" ][n - 2]);
}
};
e.prototype.onEndEatEvent = function(t, e) {
if (1 == e.eRet) {
this.tablesData = e.tableList;
var o = i.getTable("tableconfig");
for (var n in o) if (!this.tablesData[n]) {
this.tablesData[n] = {
state: -1
};
}
this.hotVal = e.hotVal;
var a = e.showPopMap;
this.maxHot = e.mhv;
r.MessageCenter.dispatch(s.EvName.INN_CLEAN_TABLE, a);
}
};
e.prototype.onTableReceive = function(t, e) {
if (1 == e.eRet) {
var o = [];
for (var i in e.tableData) {
this.tablesData[i] = e.tableData[i];
o.push(i);
}
if (e.hasOwnProperty("rewardArray")) {
var a = e.rewardArray[8114];
if (a) {
var l = f.LayerMgr.camera.getWorldToScreenPoint(this.tablePs[o[0]]);
this.popText([ n.getText(202201175) + "+" + a ], cc.v2(l.x + 100, l.y));
}
}
r.MessageCenter.dispatch(s.EvName.INN_RECEIVE_TABLE, o);
}
};
e.prototype.onTableUnlock = function(t, e) {
if (1 == e.eRet) {
var o = [];
for (var i in e.tableData) {
this.tablesData[i] = e.tableData[i];
o.push(i);
}
this.updateMainMenu();
r.MessageCenter.dispatch(s.EvName.INN_UNLOCK_TABLE, o);
}
};
e.prototype.onRedeemTable = function(t, e) {
if (1 == e.eRet) {
var o = this.angryGuest;
this.angryGuest = 0;
this.hotVal = e.hotVal;
this.maxHot = e.mhv;
this.updateMainMenu();
r.MessageCenter.dispatch(s.EvName.INN_REDEEMED_TABLE, o);
}
};
e.prototype.onGetInnData = function(t, e) {
if (1 == e.eRet) {
this.setInnOpened();
this.openTime[0] = e.tableStartTime;
this.openTime[1] = e.tableEndTime;
this.showRewardPrice = 0;
this.offlineHot = 0;
this.ordered = !1;
if (e.hasOwnProperty("showRewardPrice")) {
this.showRewardPrice = e.showRewardPrice;
this.costItems = e.costDishMap;
this.offlineHot = e.showRewardPop;
}
this.initInnData(e.innData);
this.readyToChangeScene();
} else if (0 == e.eRet) {
cc.log("活动数据获取失败");
this.opening = !1;
} else if (2 == e.eRet) {
cc.log("数据错误");
this.opening = !1;
} else if (4 == e.eRet) {
h.default.show(n.getText(5022));
this.opening = !1;
} else {
h.default.show(n.getText(1093));
this.opening = !1;
}
};
e.prototype.initInnData = function(t) {
this.innData = t;
this.bookBag = this.innData.cookBook;
this.cookData = this.innData.cookList;
this.dishBag = this.innData.dishBag;
this.foodBag = this.innData.foodBag;
this._hotVal = this.innData.hotVal;
this.maxHot = this.innData.mhv;
this.guestNum = this.innData.gn;
this.olGuestNum = this.innData.olGn;
var e = i.getTable("hotlevelconfig");
for (var o in e) {
if (!(this._hotVal >= e[o].pop_require)) break;
this.hotLv = parseInt(o);
}
this.productList = this.innData.productList;
this.tablesData = this.innData.tableList;
this.unlockDishData = this.innData.unlockDish;
var n = i.getTable("tableconfig");
this.sss = [];
for (var o in n) if (this.tablesData[o]) this.sss.push(1 == this.tablesData[o].state); else {
this.tablesData[o] = {
state: -1,
tableTaskInfo: {}
};
this.sss.push(!1);
}
};
e.prototype.checkDishEmpty = function() {
var t = !0;
for (var e in this.dishBag) if (this.dishBag[e] > 0) {
t = !1;
break;
}
return t;
};
e.prototype.getFoodNum = function(t) {
var e = 0;
this.foodBag.hasOwnProperty(t) && (e = this.foodBag[t]);
return e;
};
e.prototype.getDishNum = function(t) {
var e = 0;
this.dishBag.hasOwnProperty(t) && (e = this.dishBag[t]);
return e;
};
e.prototype.readyToChangeScene = function() {
var t = this, e = cc.v3(E.UserModel.playerPos.x, E.UserModel.playerPos.y), o = this;
this.saveMapData = {
sceneId: a.GSceneMgr.getCurSceneID(),
pos: e
};
for (var i = [], n = 0; n < this.resArr.length; ++n) i.push(this.resArr[n]);
d.ResMgr.loadGroup(i, function() {}, function() {
var e;
g.PopUpMgr.cleanup();
o.imgRes = u.default.common.get("ui/sim/simIcon", cc.SpriteAtlas);
a.GSceneMgr.mode = 8;
null === (e = a.GSceneMgr.go2Scene(202201)) || void 0 === e || e.then(function() {
r.MessageCenter.dispatch(s.EvName.ON_HOOK_BG_CLOSE);
t.opening = !1;
});
});
};
e.prototype.getPlistImg = function(t) {
return this.imgRes.getSpriteFrame(t);
};
e.prototype.readyToGoBack = function() {
var t, e = this;
if (this.saveMapData.sceneId) {
a.GSceneMgr.mode = 0;
for (var o = 0; o < this.resArr.length; o++) this.resArr[o].bundle.release(this.resArr[o].path, this.resArr[o].type);
r.MessageCenter.dispatch(s.EvName.INN_QUIT);
null === (t = a.GSceneMgr.go2Scene(this.saveMapData.sceneId, this.saveMapData.pos)) || void 0 === t || t.then(function() {
e.isIdle && M.loginModel.reqCheckOnHook();
});
} else cc.log("error, no saveMapData");
};
e.prototype.onInnCookListEvent = function(t, e) {
if (1 == e.eRet) {
this.cookData = e.cookList;
r.MessageCenter.dispatch(s.EvName.ON_SELECT_COOK_MANAGE, {
tag1: 1,
data: e
});
}
};
e.prototype.onInnProductListEvent = function(t, e) {
if (1 == e.eRet) {
this.productList = e.productList;
r.MessageCenter.dispatch(s.EvName.ON_SELECT_COOK_MANAGE, {
tag1: 0,
data: e
});
}
};
e.prototype.saveInnPoints = function(t, e, o) {
switch (e) {
case "guest":
"0" == o ? this.orderP = t : "1" == o ? this.startP = t : this.transPs[o] = t;
break;

case "table":
this.tablePs[o] = t;
break;

default:
this.eatPs[o] = t;
}
};
e.prototype.getGuestCreatePos = function() {
return cc.v2(this.startP.x, this.startP.y);
};
e.prototype.getOrderCreatePos = function() {
return cc.v2(this.orderP.x, this.orderP.y);
};
e.prototype.getTransPos = function(t) {
return cc.v2(this.transPs[t].x, this.transPs[t].y);
};
e.prototype.getEatPos = function(t) {
return cc.v2(this.eatPs[t].x, this.eatPs[t].y);
};
e.prototype.getTableCreatePos = function(t) {
void 0 === t && (t = null);
if (t) return cc.v2(this.tablePs[t].x, this.tablePs[t].y);
var e = {};
for (var o in this.tablePs) e[o] = cc.v2(this.tablePs[o].x, this.tablePs[o].y);
return e;
};
e.prototype.getInnData = function() {
return this.innData;
};
e.prototype.getBackgroudData = function() {
return {};
};
e.prototype.getKitchenData = function() {
return this.cookData;
};
e.prototype.generateFakeData = function() {
var t = {};
t.age = this.getRandomNum([ [ 13, 60 ] ]);
t.coat = this.getRandomNum([ [ 2719, 2729 ], [ 2701, 2713 ], [ 2742, 2744 ] ]);
t.sex = this.getRandomNum([ [ 0, 1 ] ]);
t.weapnDisplayID = t.equip;
t.face = this.getRandomNum([ [ -1, 4 ] ]);
t.fashi = this.getRandomNum([ [ 2623, 2649 ] ]);
t.head = 0;
t.isShowName = !0;
t.school = this.getRandomNum([ [ 0, 6 ] ]);
t.sexState = t.sex;
t.titleId = 0;
t.roleSkillLevel = this.getRandomNum([ [ 1, 600 ] ]);
return t;
};
e.prototype.getRandomNum = function(t) {
var e = Math.floor(Math.random() * t.length);
return Math.floor(Math.random() * (t[e][1] - t[e][0] + 1) + t[e][0]);
};
e.prototype.getRandomName = function(t) {
var e = i.getTable("RandomName"), o = [], r = [], a = [];
for (var s in e) {
var l = e[s];
o.push(l.surname);
r.push(l.man);
a.push(l.woman);
}
var c = Math.floor(Math.random() * o.length), p = 0;
p = 0 == t ? r[Math.floor(Math.random() * r.length)] : a[Math.floor(Math.random() * a.length)];
return n.getText(o[c]) + n.getText(p);
};
e.prototype.getRandomMenu = function() {
var t = i.getTable("dishconfig"), e = 0;
for (var o in t) e++;
for (var n = [], r = 0; r < Math.floor(3 * Math.random() + 1); r++) n.push(Math.floor(Math.random() * e) + 1);
return n;
};
e.prototype.showOrderUI = function(t) {
u.default.prefabs.load("homeSim/InnManage/InnOrder", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.addComponent("InnOrder").setData(t);
g.PopUpMgr.addPopUp(i, f.LayerMgr.popUpLayer, 2);
});
};
e.prototype.showAlert = function(e, o, i, n, r, a) {
void 0 === o && (o = []);
void 0 === i && (i = []);
void 0 === n && (n = null);
void 0 === r && (r = null);
void 0 === a && (a = !0);
return Promise.resolve().then(function() {
return t("../../scripts2/ui/activeSystem/innManage/AlertWithIcon");
}).then(function(t) {
var s = t.AlertWithIcon;
return new Promise(function(t) {
u.default.prefabs.load("homeSim/InnManage/AlertWithIcon", cc.Prefab, function(l, c) {
var p = cc.instantiate(c), h = p.addComponent(s);
g.PopUpMgr.addPopUp(p, f.LayerMgr.popUpLayer, 1, a);
h.setShowData(e, o, i, n, r);
t(h);
});
});
});
};
e.prototype.getPageBtn = function(t) {
var e = null;
this.mainmenu && cc.isValid(this.mainmenu.node, !0) && (e = this.mainmenu.pageBtns[t]);
return e;
};
e.prototype.calculateEndTime = function(t) {
for (var e = 0, o = 0; o < t.length; o++) e += 1e3 * i.getItem(t[o], "dishconfig").eattime;
return e;
};
e.prototype.getTitleIcon = function(t) {
var e = null;
this.mainmenu && cc.isValid(this.mainmenu.node, !0) && (e = this.mainmenu.sprs[t]);
return e;
};
e.prototype.setInnOpened = function() {
m.LocalStorageMgr.setItem("inn", 1);
};
e.prototype.checkInnOpened = function() {
return m.LocalStorageMgr.getItem("inn") > 0;
};
e.prototype.checkInnOpen = function() {
return S.ActiveModel.checkActive(38) && 0 == a.GSceneMgr.mode && 0 == I.SchoolSquareModel.intoSchool && !(b.SServerFightModel.teamServerData && b.SServerFightModel.teamServerData.length) && C.RoleOtherInfo.teamFlag <= 0 && !T.CrossServiceModel.isEnterCrossServer(!1);
};
e.prototype.openInn = function(t) {
void 0 === t && (t = !1);
this.isIdle = t;
r.MessageCenter.dispatch(s.EvName.STOP_PLAYER);
I.SchoolSquareModel.intoSchool > 0 ? cc.log("At school!") : this.lockState ? cc.log("Is locked.") : S.ActiveModel.getSaveVillageState() ? h.default.show(n.getText("1013")) : this.checkInnOpen() && o.InnManageModel.reqInnActive();
};
e.prototype.checkFinish = function() {
var t = y.TimeMgr.getSTimestamp(), e = !1, o = 0, n = this.productList;
for (var r in n) 0 == n[r].state ? o++ : 2 == n[r].state ? e = !0 : t > 1e3 * ((c = n[r].productTaskInfo).beginTime + 3600 * c.foodsNumsId) && (e = !0);
var a = !1, s = 0, l = this.cookData;
for (var r in l) {
var c = l[r].cookTaskInfo;
if (0 == l[r].state) s++; else if (2 != l[r].state && c.dishId) {
var p = i.getItem(c.dishId, "dishconfig");
t > 1e3 * (c.beginTime + p.cooktime * c.dishNum) && (a = !0);
} else a = !0;
}
var h = !1, u = this.bookBag, f = this.unlockDishData, d = i.getTable("dishconfig");
for (var r in d) {
var g = parseInt(r), m = d[r].unlock_cookbook, v = d[r].unlock_pop;
if (f.indexOf(g) < 0 && (m > 0 && u.indexOf(m) >= 0 || v > 0 && this.hotVal >= v || 0 == m && 0 == v)) {
h = !0;
break;
}
}
return [ e, o, a, s, h ];
};
e.prototype.rewardAnim = function(t, e, o, i) {
var n = f.LayerMgr.popUpLayer1, r = n.convertToNodeSpaceAR(e), a = n.convertToNodeSpaceAR(o);
t.setPosition(r);
n.addChild(t);
var s = cc.v2(r.x + 75, r.y + 75), l = cc.v2(r.x + 150, r.y + 150);
cc.tween(t).parallel(cc.tween().bezierTo(.5, s, l, cc.v2(a.x, a.y)), cc.tween().to(.5, {
scale: .2
})).removeSelf().call(function() {
i && i();
}).start();
cc.tween().parallel;
};
e.prototype.updateMainMenu = function() {
this.mainmenu && cc.isValid(this.mainmenu.node) && this.mainmenu.updateTitles();
};
Object.defineProperty(e.prototype, "hotVal", {
get: function() {
return this._hotVal;
},
set: function(t) {
if (t != this._hotVal) {
this._hotVal = t;
var e = i.getTable("hotlevelconfig");
for (var o in e) {
if (!(t >= e[o].pop_require)) break;
this.hotLv = parseInt(o);
}
r.MessageCenter.dispatch(s.EvName.INN_HOT_VAL_CHANGED);
this.updateMainMenu();
}
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "maxHot", {
set: function(t) {
if (t != this._maxHot) {
this._maxHot = t;
var e = i.getTable("hotlevelconfig");
for (var o in e) {
if (!(t >= e[o].pop_require)) break;
var n = parseInt(o);
if (this.maxLv != n) {
this.maxLv = n;
r.MessageCenter.dispatch(s.EvName.INN_MAX_NUM_CHANGED);
}
}
}
},
enumerable: !1,
configurable: !0
});
e.prototype.destroy = function() {
this.ordered = !1;
this.saveData = {};
this.saveMapData = {};
};
return e;
}();
o.InnManageModel = new A();
cc._RF.pop();
}, {
"../../scripts2/ui/activeSystem/innManage/AlertWithIcon": void 0,
"../core/events/MessageCenter": "MessageCenter",
"../core/resmgr/ResMgr": "ResMgr",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/GSceneMgr": "GSceneMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/LocalStorageMgr": "LocalStorageMgr",
"../mgrs/SoundMgr": "SoundMgr",
"../mgrs/TimeMgr": "TimeMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./ActiveModel": "ActiveModel",
"./ColorVerModel": "ColorVerModel",
"./CrossServiceModel": "CrossServiceModel",
"./LoginModel": "LoginModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./SServerFightModel": "SServerFightModel",
"./SchoolSquareModel": "SchoolSquareModel",
"./UserModel": "UserModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],