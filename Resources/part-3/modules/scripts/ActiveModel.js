ActiveModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "94804xZS29M1p2/X2DcYLHC", "ActiveModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ActiveModel = o.ActiveIDEnum = void 0;
var i = t("../gameconfigs/LangMgr"), n = t("../gameconfigs/CFMgr"), r = t("../core/events/MessageCenter"), a = t("../net/HttpConst"), s = t("../mgrs/BundleMgr"), l = t("../core/ui/mgrs/PopUpMgr"), c = t("../mgrs/LayerMgr"), p = t("../gui/uicomponents/Alert"), h = t("../utils/EvName"), u = t("./IntimacyModel"), f = t("../mgrs/StoryDialogMgr"), d = t("./RoleOtherInfo"), g = t("../net/NetMgr"), m = t("../utils/MadUtilsTS"), y = t("../gamescenes/helpers/NpcFactory"), v = t("../mgrs/TimeMgr"), _ = t("./vos/PlayerInfo"), S = t("./vos/RoleBaseInfo"), M = t("./GrowthModel"), I = t("./PackageModel");
(function(t) {
t[t.ExerciseBook = 2] = "ExerciseBook";
t[t.ClimbingTower = 7] = "ClimbingTower";
})(o.ActiveIDEnum || (o.ActiveIDEnum = {}));
var E = function() {
function e() {
this.taskSelect = 0;
this.saveVillageState = 0;
this.killNpcMap = {};
this.killNum = 0;
this.beginTime = 0;
this.attruNum = 0;
this.shopState = 0;
this.eventID = 0;
this.sum = 0;
this.activeSuccess = 0;
this.curFightNpc = 0;
this._homeMain = null;
this.randOldManObj = null;
this.isOverKill = !1;
this.releaseShopres = !1;
this.curItemIsServer = 0;
this.ActiveEventId = 0;
this.oldManState = !1;
this.stopOnce = 0;
this.openChargeUI = !1;
this.openRedDot = !1;
this.rechargedIsEnd = 1;
this.taskId = 0;
this.likeNum = 0;
this.isCountdown = !0;
this.nameStr = "";
this.FirstChargeState = 0;
this.furnaceId = 0;
this.doubleEndTime = 0;
this.tempData = null;
}
e.prototype.init = function() {
r.MessageCenter.on(a.HttpConst.SPECIAL_SHOP, this.specialShopCallBack.bind(this), this);
r.MessageCenter.on(a.HttpConst.ACTIVITE_SHOP, this.activeShppCallBack.bind(this), this);
r.MessageCenter.on(a.HttpConst.SAVR_VILLAGE, this.savrVillageCallBack.bind(this), this);
r.MessageCenter.on(a.HttpConst.GET_PAYSIGN_DATA, this.getPaySignCallBack.bind(this), this);
r.MessageCenter.on(a.HttpConst.GET_PAYSIGN_AWARD, this.paySignRewardCallBack.bind(this), this);
r.MessageCenter.on(a.HttpConst.GET_CRL_ACTIVE_DATA, this.crlActiveDataCallBack.bind(this), this);
r.MessageCenter.on(a.HttpConst.CRL_GET_REWARD, this.crlGetRewardCallBack.bind(this), this);
r.MessageCenter.on(a.HttpConst.CRL_ACTIVE_PAYINFO, this.crlActivePayinfoCallBack.bind(this), this);
r.MessageCenter.on(a.HttpConst.GET_CRL_ACTIVE_PAY_RESULT, this.getCrlActivePayResultCallBack.bind(this), this);
r.MessageCenter.on(a.HttpConst.GET_FURNACE_DATA, this.getFurnaceData.bind(this), this);
r.MessageCenter.on(a.HttpConst.START_REFINING_FURNACE, this.startRefiningFurnace.bind(this), this);
r.MessageCenter.on(a.HttpConst.PUT_REFINING_ITEM_FURNACE, this.putRefiningItemFurnace.bind(this), this);
r.MessageCenter.on(a.HttpConst.GET_REFINING_RESOURCE, this.getRefiningResource.bind(this), this);
r.MessageCenter.on(a.HttpConst.GET_SCRATH_LOTTO, this.onGetScrathData.bind(this), this);
r.MessageCenter.on(a.HttpConst.SCRAPING_LOTTERY, this.onScrapLottery.bind(this), this);
r.MessageCenter.on(a.HttpConst.BUY_TICKET, this.onBuyTicket.bind(this), this);
r.MessageCenter.on(a.HttpConst.GET_NATIONAL_DAY_COPY, this.onGetNationalCopy.bind(this), this);
};
e.prototype.onGetNationalCopy = function(t, e) {
var o = this;
if (1 == e.eRet) {
if (!this.tempData) return;
s.default.prefabs.load("checkNpc/ConvstnBoard", cc.Prefab, function(t, i) {
var n = cc.instantiate(i);
l.PopUpMgr.addPopUp(n, c.LayerMgr.popUpLayer, 2, !1);
n.addComponent("ConvstnBoard").setNpcData(e, o.tempData);
o.tempData = null;
});
} else p.default.show(i.getText(1093));
};
e.prototype.onGetScrathData = function(t, e) {
1 == e.eRet && r.MessageCenter.dispatch(h.EvName.GET_SCRAPE_EVENT, e);
};
e.prototype.onScrapLottery = function(t, e) {
if (1 == e.eRet) {
d.RoleOtherInfo.setActivityData(66, !1);
r.MessageCenter.dispatch(h.EvName.SCRAPE_SUCCESS_EVENT, e);
}
};
e.prototype.onBuyTicket = function(t, e) {
1 == e.eRet && r.MessageCenter.dispatch(h.EvName.BUY_ITEM_SUCCESS, e);
};
e.prototype.getFurnaceData = function(t, e) {
1 == e.eRet ? s.default.prefabs.load("activeUI/FurnaceUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
l.PopUpMgr.addPopUp(i, c.LayerMgr.popUpLayer);
i.addComponent("FurnaceUI").setData(e);
}) : 2 == e.eRet && p.default.show(i.getText("1014"));
};
e.prototype.startRefiningFurnace = function(t, e) {
1 == e.eRet ? r.MessageCenter.dispatch(h.EvName.SUCCESS_REFINING, e) : 2 == e.eRet && p.default.show(i.getText("1014"));
};
e.prototype.putRefiningItemFurnace = function(t, e) {
1 == e.eRet ? r.MessageCenter.dispatch(h.EvName.PUT_REFINING_ITEM_FURNACE, e.refiningProgress) : 2 == e.eRet && p.default.show(i.getText("1014"));
};
e.prototype.getRefiningResource = function(t, e) {
var o = this;
1 == e.eRet ? s.default.prefabs.load("activeUI/FurnaceFrame", cc.Prefab, function(t, i) {
var n = cc.instantiate(i);
l.PopUpMgr.addPopUp(n, c.LayerMgr.popUpLayer, 2, !0);
n.addComponent("FurnaceFrame").setData(e.resourceData, o.furnaceId);
}) : 2 == e.eRet && p.default.show(i.getText("1014"));
};
e.prototype.specialShopCallBack = function(t, e) {
if (e.hasOwnProperty("shopData")) cc.director.once(cc.Director.EVENT_AFTER_DRAW, function() {
s.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
l.PopUpMgr.addPopUp(i, c.LayerMgr.popUpLayer);
i.addComponent("SaleShopQiMain").showSaleShopUI(e);
});
}); else {
this.shopState = 0;
p.default.show(i.getText("1000"));
r.MessageCenter.dispatch(h.EvName.CHANGE_ACTIVE_PAGE, {
prefabName: ""
});
r.MessageCenter.dispatch(h.EvName.DELETE_OLDBEGGAR_EVENT);
r.MessageCenter.dispatch(h.EvName.CONTROL_BEGGAR_BUTTON, !1);
}
};
e.prototype.activeShppCallBack = function(t, e) {
if (1 == e.eRet) {
var o = {
itemId: e.itemID,
num: this.sum
};
1 == this.curItemIsServer && (o.num = e.itemNum);
r.MessageCenter.dispatch(h.EvName.SALE_RANDOM_SHOP, o);
r.MessageCenter.dispatch(h.EvName.SHOP_BUY_ITEM, {});
} else if (4 == e.eRet || 5 == e.eRet || 6 == e.eRet || 7 == e.eRet) {
p.default.show(i.getText("998"));
o = {
itemId: e.itemID,
num: this.sum
};
if (1 == this.curItemIsServer) {
o.num = e.itemNum;
r.MessageCenter.dispatch(h.EvName.SALE_RANDOM_SHOP, o);
}
} else if (9 == e.eRet) p.default.show(i.getText("1184")); else {
p.default.show(i.getText("1000"));
r.MessageCenter.dispatch(h.EvName.CHANGE_ACTIVE_PAGE, {
prefabName: ""
});
r.MessageCenter.dispatch(h.EvName.DELETE_OLDBEGGAR_EVENT);
r.MessageCenter.dispatch(h.EvName.CONTROL_BEGGAR_BUTTON, !1);
}
};
e.prototype.savrVillageCallBack = function(e, o) {
var i = this;
r.MessageCenter.dispatch(h.EvName.SAVE_VILLAGE_END);
var n = [], a = 0, s = 1500023;
if (1 == o.eRet) if (1 == this.taskSelect) {
u.default.setSchoolIntimacy(9, 5, -1);
n.push([ 9, 0, 5 ]);
a = 5;
s = 1500023;
} else {
a = -5;
s = 1500025;
} else {
2 == this.taskSelect && (a = -5);
s = 2 == this.taskSelect ? 1500026 : 1500024;
}
f.default.addDialogEvent(s, 0, function() {
if (o.hasOwnProperty("rewardArray") && !i.isNullMap(o.rewardArray)) {
0 != a && (o.rewardArray[2] = a);
f.default.addShowRewardUI2(o.rewardArray, n);
} else {
var e = {};
if (0 != a) {
e[2] = a;
f.default.addShowRewardUI2(e, n);
}
}
o.hasOwnProperty("npcIDArr") && o.hasOwnProperty("endTime") && Promise.resolve().then(function() {
return t("./NpcDeadModel");
}).then(function(t) {
t.NpcDeadModel.setOtherKillState(o.npcIDArr, o.endTime);
});
i.resetVillageState();
i.refreshDispatch();
});
};
e.prototype.refreshDispatch = function() {
Promise.resolve().then(function() {
return t("../../scripts3/model3/DelegateModel");
}).then(function(t) {
t.DelegateModel.noticeEvilData = null;
t.DelegateModel.hideButtonState = !1;
-1 != t.DelegateModel.noticeIndex && (t.DelegateModel.noticeIndex = -1);
if (1 == t.DelegateModel.noticeArr.length) {
t.DelegateModel.noticeArr = [];
r.MessageCenter.dispatch(h.EvName.REFRESH_DISPATCH_NOTICE_BUTTON, !1);
}
});
};
e.prototype.getPaySignCallBack = function(t, e) {
if (this.stopOnce > 0) {
1 == e.eRet && (d.RoleOtherInfo.rechargeLimitArr[2] = e.payData.time);
this.stopOnce = 0;
} else if (1 == e.eRet) s.default.prefabs.load("activeUI/dailygift", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
l.PopUpMgr.addPopUp(i, c.LayerMgr.popUpLayer);
i.addComponent("RechargeGiftUI").setData(e.payData);
}); else if (2 == e.eRet) d.RoleOtherInfo.rechargeLimitArr[1] = 2; else {
p.default.show(i.getText("1000"));
r.MessageCenter.dispatch(h.EvName.CHANGE_ACTIVE_PAGE, {
prefabName: ""
});
d.RoleOtherInfo.rechargeLimitArr[1] = 3;
r.MessageCenter.dispatch(h.EvName.MAIN_MENU_EVENT, 6);
}
};
e.prototype.paySignRewardCallBack = function(t, e) {
if (1 == e.eRet) {
f.default.addShowRewardUI1(e.rewardArray, 0, {});
d.RoleOtherInfo.rechargeLimitArr[1] = 3;
e.hasOwnProperty("flag") || r.MessageCenter.dispatch(h.EvName.MAIN_MENU_EVENT, 6);
} else 2 == e.eRet ? p.default.show(i.getText(4189)) : 3 == e.eRet ? p.default.show(i.getText(4190)) : p.default.show(i.getText(4191));
};
e.prototype.getCrlActivePayResultCallBack = function(t, e) {
1 == e.eRet && r.MessageCenter.dispatch(h.EvName.REFRESH_EVERY_GIFT_STATE, e.pays);
};
e.prototype.crlActivePayinfoCallBack = function(t, e) {
if (1 == e.eRet) p.default.show(i.getText("7328").replace(/\[1\]/, this.nameStr), [ {
name: i.getText("579"),
flag: 0
}, {
name: i.getText("580"),
flag: 1
} ], function(t) {
0 == t && M.GrowthModel.reqRechargeMoney(e.payData);
}, "", !1); else {
p.default.show(i.getText(1e3));
r.MessageCenter.dispatch(h.EvName.CHANGE_ACTIVE_PAGE, {
prefabName: ""
});
}
};
e.prototype.crlGetRewardCallBack = function(t, e) {
if (1 == e.eRet) f.default.addShowRewardUI1(e.rewardArray, 0, {}); else {
p.default.show(i.getText(1e3));
r.MessageCenter.dispatch(h.EvName.CHANGE_ACTIVE_PAGE, {
prefabName: ""
});
}
};
e.prototype.crlActiveDataCallBack = function(t, e) {
if (1 == e.eRet) r.MessageCenter.dispatch(h.EvName.NEW_ROLE_RECHARGE_EVENT, e); else {
p.default.show(i.getText(1e3));
r.MessageCenter.dispatch(h.EvName.CHANGE_ACTIVE_PAGE, {
prefabName: ""
});
}
};
e.prototype.isNullMap = function(t) {
var e = !0;
for (var o in t) {
e = !1;
break;
}
return e;
};
e.prototype.reqBuyActiveItem = function(t, e, o) {
this.sum = e;
this.curItemIsServer = o;
var i = {
itemID: t,
itemNum: e
};
g.NetMgr.http.sendRequest(a.HttpConst.ACTIVITE_SHOP, i);
};
e.prototype.reqRandomShop = function(t) {
var e = {
npcID: t
};
g.NetMgr.http.sendRequest(a.HttpConst.SPECIAL_SHOP, e);
};
e.prototype.setActiveState = function(t, e) {
this.eventID = e;
switch (t) {
case 4:
case 9:
this.shopState = 1;
break;

case 7:
this.shopState = 2;
this.getRandomBeggarAy();
r.MessageCenter.dispatch(h.EvName.SHOW_OLDBEGGAR_EVENT);
r.MessageCenter.dispatch(h.EvName.CONTROL_BEGGAR_BUTTON, !0);
}
};
e.prototype.setKillActiveEvent = function(t, e, o) {
this.ActiveEventId = e;
this.saveVillageState = 1;
this.beginTime = o;
r.MessageCenter.dispatch(h.EvName.START_VILLAGE_EVENT);
r.MessageCenter.dispatch(h.EvName.MAIN_MENU_EVENT, 0);
};
e.prototype.getRandomShopState = function() {
return this.shopState;
};
e.prototype.getSaveVillageState = function() {
return this.saveVillageState;
};
e.prototype.talkToTownDialog = function() {
f.default.addDialogEvent(1500006, 0, null, this.selectEscape.bind(this), this.selectSaveVillage.bind(this));
};
e.prototype.selectEscape = function() {
this.taskSelect = 1;
var t = setTimeout(function() {
clearTimeout(t);
f.default.addDialogEvent(1500009, 0);
}, 10);
};
e.prototype.selectSaveVillage = function() {
this.taskSelect = 2;
var t = setTimeout(function() {
clearTimeout(t);
f.default.addDialogEvent(1500010, 0);
}, 10);
};
e.prototype.getTaskSelectState = function() {
return this.taskSelect;
};
e.prototype.resetVillageState = function() {
this.taskSelect = 0;
this.saveVillageState = 0;
this.killNpcMap = {};
this.killNum = 0;
this.beginTime = 0;
this.attruNum = 0;
r.MessageCenter.dispatch(h.EvName.MAIN_MENU_EVENT, 1);
};
e.prototype.judgeFightNpcType = function(t) {
var e = n.getTable("destroy_town");
return !(!e.hasOwnProperty(t) || 1 != e[t].type && 2 != e[t].type && 3 != e[t].type);
};
e.prototype.startFightMonster = function(e, o) {
var i = this, r = n.getTable("destroy_town");
this.curFightNpc = e;
var a = this;
r.hasOwnProperty(e) && r[e].bedialog.length && this.taskSelect > 0 && r[e].bedialog[this.taskSelect - 1] > 0 ? f.default.addDialogEvent(r[e].bedialog[this.taskSelect - 1], e, function() {
if (3 == r[e].type) {
m.MadUtilsTS.resetRandomAttribute(o.npcData);
i.setFourBadMan(o.npcData);
}
Promise.resolve().then(function() {
return t("../mgrs/BattleMgr");
}).then(function(t) {
t.BattleMgr.startNpcFight(o).then(a.fightOverDialog.bind(a));
});
}) : Promise.resolve().then(function() {
return t("../mgrs/BattleMgr");
}).then(function(t) {
t.BattleMgr.startNpcFight(o).then(a.fightOverDialog.bind(a));
});
};
e.prototype.setFourBadMan = function(t) {
var e = this.getKillsNum(), o = _.playerInfo.entity;
t.HP = (o.hp.finalValue - o.hp.getLv1Conversion()) * Math.floor(12 - 2 * e) * .1;
t.MP = (o.mp.finalValue - o.mp.getLv1Conversion()) * Math.floor(12 - 2 * e) * .1;
t.Attack = (o.attack.finalValue - o.attack.getLv1Conversion()) * Math.floor(12 - 2 * e) * .1;
t.Hit = (o.hitChance.finalValue - o.hitChance.getLv1Conversion()) * Math.floor(12 - 2 * e) * .1;
t.Miss = (o.dodge.finalValue - o.dodge.getLv1Conversion()) * Math.floor(12 - 2 * e) * .1;
t.Defense = (o.defense.finalValue - o.defense.getLv1Conversion()) * Math.floor(12 - 2 * e) * .1;
};
e.prototype.fightOverDialog = function(t) {
if (t.win && 0 != this.taskSelect) {
var e = this.curFightNpc, o = n.getTable("destroy_town");
if (o.hasOwnProperty(e) && (2 == o[e].type || 3 == o[e].type)) {
var i = [ e ].concat(o[e].killnpc);
r.MessageCenter.dispatch(h.EvName.KILL_MONSTER_EVENT, i);
o.hasOwnProperty(e) && o[e].afdialog.length && o[e].afdialog[this.taskSelect - 1] > 0 ? f.default.addDialogEvent(o[e].afdialog[this.taskSelect - 1], e, this.enterReward.bind(this)) : this.enterReward();
}
}
};
e.prototype.enterReward = function() {
1 == this.taskSelect && this.getKillBadManNum() >= 4 ? this.reqGetvillain(1009, 1) : 2 == this.taskSelect && this.getKillBadManNum() >= 1 && this.reqGetvillain(1010, 1);
};
e.prototype.reqGetvillain = function(t, e) {
var o = {
eventID: this.ActiveEventId,
typeID: t,
flag: e ? 1 : 0
};
o.npcIDArr = this.serverToKillNpc();
g.NetMgr.http.sendRequest(a.HttpConst.SAVR_VILLAGE, o);
};
e.prototype.serverToKillNpc = function() {
var t = n.getTable("destroy_town"), e = [];
for (var o in t) 5 != t[o].type && 7 != t[o].type || e.push(o);
return e;
};
e.prototype.saveKillNpc = function(t) {
this.killNpcMap[t] = !0;
};
e.prototype.getKillBadManNum = function() {
var t = 0, e = n.getTable("destroy_town");
for (var o in this.killNpcMap) 3 == e[o].type && t++;
return t;
};
e.prototype.getKillsNum = function() {
var t = 0, e = n.getTable("destroy_town");
for (var o in this.killNpcMap) 2 == e[o].type && t++;
return t;
};
e.prototype.getNpcDeadState = function(t) {
return !!this.killNpcMap.hasOwnProperty(t);
};
e.prototype.getRandomBeggarAy = function() {
var t = [], e = n.getTable("beggar");
for (var o in e) t.push(e[o]);
var i = Math.floor(Math.random() * t.length);
this.randOldManObj = t[i];
};
e.prototype.getRandomBeggarInfo = function() {
return this.randOldManObj;
};
e.prototype.reqLimitPayData = function(t) {
void 0 === t && (t = 0);
this.stopOnce = t;
g.NetMgr.http.sendReqWithMask(a.HttpConst.GET_PAYSIGN_DATA, {});
};
e.prototype.reqGetSignPayReward = function() {
d.RoleOtherInfo.rechargeLimitArr.length > 0 && g.NetMgr.http.sendReqWithMask(a.HttpConst.GET_PAYSIGN_AWARD, {
payid: parseInt(d.RoleOtherInfo.rechargeLimitArr[0])
});
};
e.prototype.reqNewRolePay = function() {
g.NetMgr.http.sendRequest(a.HttpConst.GET_CRL_ACTIVE_DATA, {
roleID: S.RoleBaseInfo.roleID
});
};
e.prototype.reqNewRoleGetPayData = function(t, e) {
this.nameStr = e;
g.NetMgr.http.sendRequest(a.HttpConst.CRL_ACTIVE_PAYINFO, {
giftId: t,
roleID: S.RoleBaseInfo.roleID
});
};
e.prototype.reqNewRolePayReward = function(t) {
g.NetMgr.http.sendRequest(a.HttpConst.CRL_GET_REWARD, {
giftId: t,
roleID: S.RoleBaseInfo.roleID
});
};
e.prototype.reqEveryRewardState = function() {
g.NetMgr.http.sendRequest(a.HttpConst.GET_CRL_ACTIVE_PAY_RESULT, {
roleID: S.RoleBaseInfo.roleID
});
};
e.prototype.reqGetFlipCard = function() {
g.NetMgr.http.sendRequest(a.HttpConst.GET_FLIP_CARD, {}, null);
};
e.prototype.reqFlipCardCell = function(t) {
g.NetMgr.http.sendRequest(a.HttpConst.FLIP_CARD_CELL, {
index: t
}, null, !1);
};
e.prototype.reqRefreshFlipCard = function() {
g.NetMgr.http.sendRequest(a.HttpConst.REFRESH_FLIP_CARD, {}, null, !1);
};
e.prototype.reqGetDailyPayActivity = function() {
g.NetMgr.http.sendRequest(a.HttpConst.GET_DAILY_PAY_ACTIVITY, {});
};
e.prototype.reqGetRecharged = function(t) {
this.FirstChargeState = t;
var e = {
roleID: S.RoleBaseInfo.roleID
};
g.NetMgr.http.sendReqWithMask(a.HttpConst.REQ_GET_RECHARDED, e);
};
e.prototype.reqRechargedAward = function(t) {
var e = {
roleID: S.RoleBaseInfo.roleID,
id: t
};
I.PackageModel.judgePackageLimit() || g.NetMgr.http.sendReqWithMask(a.HttpConst.REQ_AWARD_RECHARDED, e);
};
e.prototype.reqDailyPayActivityAward = function() {
g.NetMgr.http.sendRequest(a.HttpConst.DAILY_PAY_ACTIVITY_AWARD, {});
};
e.prototype.setOpenChargeUI = function(t) {
if (0 == t.accRechargedData.isEnd) {
this.rechargedIsEnd = 0;
1 == t.accRechargedData.isMainShow && (this.openChargeUI = !0);
1 == t.accRechargedData.isRedDot && (this.openRedDot = !0);
} else this.rechargedIsEnd = 1;
};
e.prototype.reqAddCostData = function() {
g.NetMgr.http.sendRequest(a.HttpConst.GET_GOLD_CONSUME_REWARD_DATA, {});
};
e.prototype.reqAddCostReward = function(t) {
g.NetMgr.http.sendRequest(a.HttpConst.RECEIVE_GOLD_CONSUME_REWARD, {
id: t
});
};
e.prototype.reqGetSpringData = function() {
g.NetMgr.http.sendRequest(a.HttpConst.GET_SPRING_SEVEN_DAY_DATA, {});
};
e.prototype.reqSevenDaysAwards = function(t) {
g.NetMgr.http.sendRequest(a.HttpConst.SPRING_SEVEN_DAYS_AWARDS, {
index: t
});
};
e.prototype.reqSpringAccReward = function() {
g.NetMgr.http.sendRequest(a.HttpConst.RECEIVE_SPRING_ACC_REWARD, {});
};
e.prototype.showOldBeggarNpc = function(t) {
var e = this.getRandomBeggarInfo();
if (null != t.id && null != e && e.hasOwnProperty("map") && e.map == t.id) {
var o = y.NpcFactory.createSceneObj({
id: 10163
});
o.setPosition(cc.v3(e.coordinate[0], e.coordinate[1]));
t.add2Scene(o);
t.oldMan = o;
}
};
e.prototype.deleteOldManNpc = function(t) {
if (null != t.oldMan) {
t.removeFromScene(t.oldMan);
this.randOldManObj = {};
t.oldMan = null;
}
};
e.prototype.checkActive = function(t) {
var e = d.RoleOtherInfo.activityList, o = !1;
if (this.preCheckActive(t)) for (var i = 0; i < e.length; i++) if (e[i] == t) {
o = !0;
break;
}
return o;
};
e.prototype.preCheckActive = function(t) {
var e = !0;
62 != t || d.RoleOtherInfo.getActivityData(62) || (e = !1);
return e;
};
e.prototype.outTimeActive = function(t) {
for (var e = d.RoleOtherInfo.activityList, o = 0; o < e.length; o++) e[o] == t && e.splice(o, 1);
};
e.prototype.reqGetFurnaceData = function() {
g.NetMgr.http.sendRequest(a.HttpConst.GET_FURNACE_DATA);
};
e.prototype.reqGetFiningResource = function(t) {
this.furnaceId = t;
var e = {
id: t
};
g.NetMgr.http.sendRequest(a.HttpConst.GET_REFINING_RESOURCE, e);
};
e.prototype.reqRefiningFurnace = function(t) {
var e = {
id: t
};
g.NetMgr.http.sendRequest(a.HttpConst.START_REFINING_FURNACE, e);
};
e.prototype.reqRefiningItem = function(t, e) {
var o = {
id: t,
itemMap: e
};
g.NetMgr.http.sendRequest(a.HttpConst.PUT_REFINING_ITEM_FURNACE, o);
};
e.prototype.reqScrathData = function() {
g.NetMgr.http.sendRequest(a.HttpConst.GET_SCRATH_LOTTO, {});
};
e.prototype.reqScrapLottery = function() {
g.NetMgr.http.sendRequest(a.HttpConst.SCRAPING_LOTTERY, {});
};
e.prototype.reqBuyTicket = function(t) {
g.NetMgr.http.sendRequest(a.HttpConst.BUY_TICKET, {
count: t
});
};
e.prototype.reqNationalCopy = function(t) {
this.tempData = t;
g.NetMgr.http.sendRequest(a.HttpConst.GET_NATIONAL_DAY_COPY, {});
};
e.prototype.reqGetDiggingGrids = function() {
Promise.resolve().then(function() {
return t("../../scripts3/net3/HttpConst3");
}).then(function(t) {
g.NetMgr.http.sendRequest(t.HttpConst3.GET_DIGGING_GRIDS, {});
});
};
e.prototype.cofirmRareDiggingGrid = function(e) {
Promise.resolve().then(function() {
return t("../../scripts3/net3/HttpConst3");
}).then(function(t) {
g.NetMgr.http.sendRequest(t.HttpConst3.GET_CONFIRM_RARE_DIG_GRID, {
indexArr: e
});
});
};
e.prototype.flipDiggingGrid = function(e) {
Promise.resolve().then(function() {
return t("../../scripts3/net3/HttpConst3");
}).then(function(t) {
g.NetMgr.http.sendRequest(t.HttpConst3.GET_FLIP_DIG_GRID, {
step: e
}, null, !1);
});
};
e.prototype.reqGetNextDiggingGrids = function() {
Promise.resolve().then(function() {
return t("../../scripts3/net3/HttpConst3");
}).then(function(t) {
g.NetMgr.http.sendRequest(t.HttpConst3.GET_NEXT_DIGGING_GRIDS, {});
});
};
e.prototype.reqGetDailyTask = function() {
Promise.resolve().then(function() {
return t("../../scripts3/net3/HttpConst3");
}).then(function(t) {
g.NetMgr.http.sendRequest(t.HttpConst3.GET_DAILY_TASKS, {});
});
};
e.prototype.reqGetDailyTaskReceive = function(e) {
Promise.resolve().then(function() {
return t("../../scripts3/net3/HttpConst3");
}).then(function(t) {
g.NetMgr.http.sendRequest(t.HttpConst3.GET_DAILY_TASKS_RECEIVE, {
tId: e
});
});
};
e.prototype.reqDiggingSubmitItem = function(e, o) {
Promise.resolve().then(function() {
return t("../../scripts3/net3/HttpConst3");
}).then(function(t) {
g.NetMgr.http.sendRequest(t.HttpConst3.DIGCELL_TASK_SUBMIT_ITEM, {
tId: e,
itemMap: o
});
});
};
e.prototype.reqGetBMCons = function() {
Promise.resolve().then(function() {
return t("../../scripts3/net3/HttpConst3");
}).then(function(t) {
g.NetMgr.http.sendReqWithMask(t.HttpConst3.GET_BOOKMARK_DATA, {});
});
};
e.prototype.reqReceiveTaskAwards = function(e) {
Promise.resolve().then(function() {
return t("../../scripts3/net3/HttpConst3");
}).then(function(t) {
g.NetMgr.http.sendReqWithMask(t.HttpConst3.GET_BOOKMARK_TASK_AWARDS, {
tId: e
});
});
};
e.prototype.reqGetBMExchangeShop = function() {
Promise.resolve().then(function() {
return t("../../scripts3/net3/HttpConst3");
}).then(function(t) {
g.NetMgr.http.sendReqWithMask(t.HttpConst3.GET_BOOKMARK_EXCHANGE_SHOP, {});
});
};
e.prototype.reqBMExchange = function(e, o) {
Promise.resolve().then(function() {
return t("../../scripts3/net3/HttpConst3");
}).then(function(t) {
g.NetMgr.http.sendReqWithMask(t.HttpConst3.EXCHANGE_BOOKMARK_SHOP, {
id: e,
num: o
});
});
};
e.prototype.countdown = function() {
var t = new Date(v.TimeMgr.getSTimestamp()), e = t.getHours(), o = t.getMinutes(), i = t.getSeconds(), n = 24 - e;
(o > 0 || i > 0) && (n -= 1);
var r = 60 - o;
i > 0 && (r -= 1);
60 == r && (r = 0);
var a = 60 - i;
60 == a && (a = 0);
var s = n.toString(), l = r.toString(), c = a.toString();
1 == s.length && (s = "0" + n);
1 == l.length && (l = "0" + r);
1 == c.length && (c = "0" + a);
var p = s + ":" + l + ":" + c;
if (24 == n && 0 == r && 0 == a) {
if (this.isCountdown) {
this.reqLimitPayData(1);
this.isCountdown = !1;
}
} else this.isCountdown = !0;
return p;
};
e.prototype.getDoubleGoldState = function() {
return v.TimeMgr.getSTimestamp() < this.doubleEndTime;
};
e.prototype.destroy = function() {
this.shopState = 0;
this.openChargeUI = !1;
this.openRedDot = !1;
};
e.prototype.clear = function() {
this.eventID = 0;
this.sum = 0;
this.taskSelect = 0;
this.killNpcMap = {};
this.killNum = 0;
this.beginTime = 0;
this.activeSuccess = 0;
this.attruNum = 0;
this.curFightNpc = 0;
this._homeMain = null;
this.randOldManObj = null;
this.isOverKill = !1;
this.curItemIsServer = 0;
this.ActiveEventId = 0;
this.oldManState = !1;
this.saveVillageState = 0;
this.taskId = 0;
this.killNpcMap = {};
this.killNum = 0;
this.beginTime = 0;
this.likeNum = 0;
this.attruNum = 0;
this.curFightNpc = 0;
this.shopState = 0;
this.furnaceId = 0;
};
return e;
}();
o.ActiveModel = new E();
cc._RF.pop();
}, {
"../../scripts3/model3/DelegateModel": void 0,
"../../scripts3/net3/HttpConst3": void 0,
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gamescenes/helpers/NpcFactory": "NpcFactory",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BattleMgr": "BattleMgr",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../mgrs/TimeMgr": "TimeMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"../utils/MadUtilsTS": "MadUtilsTS",
"./GrowthModel": "GrowthModel",
"./IntimacyModel": "IntimacyModel",
"./NpcDeadModel": "NpcDeadModel",
"./PackageModel": "PackageModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./vos/PlayerInfo": "PlayerInfo",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],