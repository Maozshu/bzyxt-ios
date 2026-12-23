MonopoModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "fa3b3Tr9GVCcJ0Y90sAkzw7", "MonopoModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MonopoModel = void 0;
var i = t("../../scripts/gui/uicomponents/Alert"), s = t("../../scripts/net/HttpConst"), n = t("../../scripts/gameconfigs/CFMgr"), r = t("../../scripts/gameconfigs/LangMgr"), a = t("../../scripts/mgrs/BundleMgr"), c = t("../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../scripts/mgrs/LayerMgr"), l = t("../../scripts/net/NetMgr"), h = t("../../scripts/models/vos/RoleBaseInfo"), u = t("../../scripts/mgrs/StoryDialogMgr"), d = t("../../scripts/utils/EvName"), g = t("../../scripts/models/ActiveModel"), m = t("../../scripts/models/StoreModel"), f = t("../../scripts/core/events/MessageCenter"), y = t("../ui3/activeSystem/monopolySys/MonoplyStateMgr"), v = t("../../scripts/mgrs/BattleMgr"), _ = t("../../scripts/models/UserModel"), M = t("../../scripts/models/ColorVerModel"), C = t("../../scripts/models/RoleOtherInfo"), I = t("../net3/HttpConst3"), b = t("../utils3/EvName3"), N = function() {
function e() {
this.gridMapArray = [];
this.currentGridIndex = 0;
this.currentCellData = {};
this.curGridType = 0;
this.teampGridId = 0;
this.curItemObj = {};
this.buildData = {};
this.currBuffer = {};
this.curGoodsBag = {};
this.isWeight = 0;
this.curGoodsShop = [];
this.allGridNode = [];
this.teampData = {};
this.originRefreshData = {};
this.isStartAward = 0;
this.chirstData = {};
this.dogMoveState = 0;
this.candyState = 0;
this.dogReward = !1;
this.candyRewardData = {};
this.robotDog = {};
this.teamIndex = 0;
this.curDiceData = {};
this.isMoveState = !1;
this.battleProduceEvent = {};
this.hideState = !1;
this.riderId = 0;
this.chirstGiftData = {};
this.teamItemID = 0;
this.isBuildState = !1;
this.bodyValue = 0;
this.showMark = !1;
this.curClickDice = !1;
this.monoFightState = !1;
this.isExchangeState = !0;
this.monoNpcsMap = {};
this.npcEventsMap = {};
this.millEventData = [];
this.curCircleNum = 0;
}
e.prototype.init = function() {
this.allGridNode = [];
this.gridMapArray = [];
this.currentGridIndex = 0;
this.currentCellData = {};
this.curGridType = 0;
this.teampGridId = 0;
this.curItemObj = [];
this.currBuffer = {};
this.buildData = {};
this.battleProduceEvent = {};
this.curDiceData = {};
this.isMoveState = !1;
this.isBuildState = !1;
this.originRefreshData = {};
this.bodyValue = 0;
this.teampData = {};
this.teamIndex = 0;
this.teamItemID = 0;
this.isStartAward = 0;
this.chirstData = {};
this.candyRewardData = {};
this.candyState = 0;
this.robotDog = {};
this.dogMoveState = 0;
this.chirstGiftData = {};
this.dogReward = !1;
this.curClickDice = !1;
this.curGoodsBag = {};
this.curGoodsShop = [];
this.isWeight = 0;
this.showMark = !1;
this.hideState = !1;
this.riderId = n.getConstByID(460);
this.teamItemID = 0;
this.isExchangeState = !0;
this.monoFightState = !1;
this.monoNpcsMap = {};
this.npcEventsMap = {};
this.millEventData = [];
this.curCircleNum = 0;
f.MessageCenter.on(s.HttpConst.GET_DICE_ACTIVE, this.openDiceAcitveCallBack, this);
f.MessageCenter.on(s.HttpConst.FLING_DICE, this.starDiceCallBack, this);
f.MessageCenter.on(s.HttpConst.CELL_ARRIVE, this.playerArriveCallBack, this);
f.MessageCenter.on(s.HttpConst.CHOOSE_DICE_BOXITEM, this.chooseBoxItemCallBack, this);
f.MessageCenter.on(s.HttpConst.CLOSE_CELL_EVENT, this.closeCellCallBack, this);
f.MessageCenter.on(s.HttpConst.BUY_DICE_SHOP_EVENT, this.buyDiceShopCallBack, this);
f.MessageCenter.on(s.HttpConst.EXCHANGE_GIFTCOIN_EVENT, this.exchangeGiftCallBack, this);
f.MessageCenter.on(s.HttpConst.MILL_BUILD_EVENT, this.millBuildCallBack, this);
f.MessageCenter.on(s.HttpConst.MILL_UPGRADE_EVENT, this.buildUpgradeCallBack, this);
f.MessageCenter.on(s.HttpConst.MILL_EARNINGS_OBTAIN_EVENT, this.earningCallBack, this);
f.MessageCenter.on(s.HttpConst.GOLD_SHOP_REFRESHH_EVENT, this.goldShopFreshgCallBack, this);
f.MessageCenter.on(s.HttpConst.GET_EXCHANGE_ALL_EVENT, this.getExchangeAllCallBack, this);
f.MessageCenter.on(s.HttpConst.GET_EXCHANGE_ITEM_EVENT, this.getExchangeItemCallBack, this);
f.MessageCenter.on(s.HttpConst.EXCHANGE_ITEM_EVENT, this.exchangeItemEventCallBack, this);
f.MessageCenter.on(s.HttpConst.USE_CARD, this.useCardCallBack, this);
f.MessageCenter.on(s.HttpConst.TRIGGER_EVENT, this.triggerEventCallBack, this);
f.MessageCenter.on(s.HttpConst.DICE_BATTLE_RESULT, this.battleEventCallBack, this);
f.MessageCenter.on(s.HttpConst.TRIGGER_CANDY, this.triggerCandyEventCallBack, this);
f.MessageCenter.on(s.HttpConst.ROBOT_MOVE_ACTION, this.RobotMoveEventCallBack, this);
f.MessageCenter.on(s.HttpConst.DICE_BUY_PLACE_GOODS, this.diceBuyPlaceGoodsCallBack, this);
f.MessageCenter.on(s.HttpConst.DICE_SELL_PLACE_GOODS, this.DiceSellPlaceCallBack, this);
f.MessageCenter.on(s.HttpConst.HIRE_BAG_WEIGHT, this.hireBagCallBack, this);
f.MessageCenter.on(s.HttpConst.GET_DICE_SHOP_EVENT, this.getDiceShopCallBack, this);
f.MessageCenter.on(I.HttpConst3.GET_MONOLOP_RANK_DATA, this.getDiceRankCallBack, this);
};
e.prototype.reqDiceFight = function() {
var t = _.UserModel.entity, e = {
gTime: t.totalGameTime.gameTime,
speed: t.hungerConsumingSpeed.finalValue,
hgtimes: t.numStuffed
};
l.NetMgr.http.sendReqWithMask(s.HttpConst.DICE_BATTLE_RESULT, e);
};
e.prototype.reqGetMonopoDatas = function() {
l.NetMgr.http.sendReqWithMask(s.HttpConst.GET_DICE_ACTIVE, {});
};
e.prototype.openDiceAcitveCallBack = function(t, e) {
var o = this;
if (1 == e.eRet) {
M.ColorVerModel.colorState > 0 && f.MessageCenter.dispatch(d.EvName.SAVE_FOUR_OPENER_EVENT);
M.ColorVerModel.changeColorBeforeEnter(function() {
o.gridMapArray = e.dice.mapDic;
for (var t = 0; t < o.gridMapArray.length; t++) 4 == o.gridMapArray[t][0] && (o.buildData[t] = o.gridMapArray[t][2]);
o.currBuffer = e.dice.buffs;
o.currentGridIndex = e.dice.diceMapIndex;
o.currentCellData = e.dice.currentCell;
o.curDiceData = e.dice;
o.chirstGiftData = e.pedometer;
e.dice.hasOwnProperty("daysTurns") ? o.curCircleNum = e.dice.daysTurns : o.curCircleNum = 0;
o.checkGoodsData(e.dice);
o.createDogNpc(e);
o.setCandyData(e);
o.setChirstManData(e.dice);
a.default.loadFrom(a.default.monolopBundle, "monopoly/MonopolyUI", cc.Prefab).then(function(t) {
var o = cc.instantiate(t);
c.PopUpMgr.addPopUp(o, p.LayerMgr.popUpLayer);
o.addComponent("MonopolyUI");
e.hasOwnProperty("rewardArray") && u.default.addShowRewardUI1(e.rewardArray, 0, {});
});
}, 0);
} else 0 == e.eRet && i.default.show(r.getText(4881));
};
e.prototype.checkGoodsData = function(t) {
var e = t.goodsBag, o = t.goodsShop;
e && (this.curGoodsBag = e);
if (o) {
this.curGoodsShop = [];
for (var i in o) {
var s = {};
s.id = i;
s.price = o[i][0];
s.former = o[i][1];
s.lockState = o[i][2];
this.curGoodsShop.push(s);
}
this.curGoodsShop.sort(function(t, e) {
return t.lockState < e.lockState ? 1 : t.lockState > e.lockState ? -1 : 0;
});
}
this.isWeight = t.hasOwnProperty("isWeight") ? t.isWeight : 0;
};
e.prototype.starDiceCallBack = function(t, e) {
if (1 == e.eRet) {
cc.log("------最终位置点------" + e.dice.diceMapIndex);
this.currentGridIndex = e.dice.diceMapIndex;
this.currentCellData = e.dice.currentCell;
f.MessageCenter.dispatch(d.EvName.DICE_START_ACTION_EVENT, e);
e.hasOwnProperty("useBuff") && this.flingDiceUseBuffer(e.useBuff);
e.hasOwnProperty("addBuff") && this.flingDiceAddBuff(e.addBuff);
this.teampData = e;
this.changeBuildDateState(e);
var o = {
dice: e.dice
};
f.MessageCenter.dispatch(d.EvName.DICE_START_ACTION_EVENT, o);
this.setResetGridData(e);
this.setChirstManData(e.dice);
this.setCandyData(e);
this.checkGoodsData(e.dice);
this.updateNpcsDatas(e);
} else 8 == e.eRet ? i.default.show(r.getText(4884)) : 7 == e.eRet ? i.default.show(r.getText(4885)) : 10 == e.eRet ? this.reqRobotDogMove() : 11 == e.eRet && this.reqCandyData();
if (1 != e.eRet) {
this.isMoveState = !1;
this.curClickDice = !1;
f.MessageCenter.dispatch(d.EvName.CLOSE_SCROLL_MOVE, !1);
}
};
e.prototype.playerArriveCallBack = function(t, e) {
if (1 == e.eRet) {
this.currentCellData = e.dice.currentCell;
this.currentGridIndex = e.dice.diceMapIndex;
this.curDiceData = e.dice;
var s = this.curGridType;
if (8 != s) {
this.checkGoodsData(e.dice);
this.addBufferOrUseBuff(e);
} else {
this.addBufferOrUseBuff(e);
this.checkGoodsData(e.dice);
}
switch (s) {
case 3:
this.checkRewardGetFinish(e.dice.currentCell[3]) ? y.MonoplyState.showSelectBoxUI(e.dice.currentCell[3]) : this.isMoveState = !1;
break;

case 8:
o.MonopoModel.isMoveState = !0;
this.gridMapArray[this.teampGridId][1] = !0;
var a = e.directionCellRoll;
f.MessageCenter.dispatch(d.EvName.MONOLOY_SPECIAL_EVENT, {
value: a.roll,
exdata: a.direction
});
this.teampData = e;
break;

case 4:
o.MonopoModel.reqMachineState(this.currentGridIndex);
e.dice.hasOwnProperty("currentEventEffect") && this.showMonolopEvent(e.dice.currentEventEffect);
break;

case 7:
y.MonoplyState.openTurntable();
break;

case 9:
if (e.hasOwnProperty("christmas")) {
var c = 0;
for (var p in e.christmas) c = parseInt(p);
i.default.popLayer(r.getText(5910), function() {
f.MessageCenter.dispatch(d.EvName.SET_MAP_POX_EVENT, {
index: c,
type: 0
});
});
}
break;

default:
var l = !1, h = 0;
if (e.dice.hasOwnProperty("currentEventEffect")) {
this.showMonolopEvent(e.dice.currentEventEffect);
var g = e.dice.currentEventEffect.eventId, m = n.getItem(g, "diceevent");
h = m.type;
3 != m.type && 4 != m.type || (l = !0);
}
if (l) {
this.teampData = {
dice: {},
rewardArray: {}
};
e.hasOwnProperty("rewardArray") && (this.teampData.rewardArray = e.rewardArray);
} else e.hasOwnProperty("rewardArray") ? u.default.addShowRewardUI1(e.rewardArray, 0, {}, this.reqCandyData.bind(this)) : 7 != h && (this.isMoveState = !1);
}
this.changeBuildDateState(e);
this.setResetGridData(e);
this.setChirstManData(e.dice);
this.setCandyData(e);
f.MessageCenter.dispatch(d.EvName.DICE_MONEY_EVENT);
f.MessageCenter.dispatch(d.EvName.CLOSE_SCROLL_MOVE, this.isMoveState);
this.updateNpcsDatas(e);
} else {
cc.log("到达位置失败了！！！");
this.isMoveState = !1;
f.MessageCenter.dispatch(d.EvName.CLOSE_SCROLL_MOVE, this.isMoveState);
}
};
e.prototype.chooseBoxItemCallBack = function(t, e) {
if (1 == e.eRet) {
e.hasOwnProperty("rewardArray") && u.default.addShowRewardUI1(e.rewardArray, 0, {});
this.currentCellData = e.dice.currentCell;
this.currentGridIndex = e.dice.diceMapIndex;
f.MessageCenter.dispatch(d.EvName.BUY_RANDOM_ITEM_EVENT, e.dice.currentCell[3]);
3 == this.currentCellData[0] && f.MessageCenter.dispatch(d.EvName.SINGLE_REFRESH_GRID_FINISH, this.currentGridIndex);
} else 10 == e.eRet ? i.default.show(r.getText(535), [ {
flag: 0,
name: r.getText(332)
}, {
flag: 1,
name: r.getText(333)
} ], function(t) {
0 == t && m.StoreModel.reqStoreList({
type: 2,
back: 1,
bgmusic: "jinglebells"
});
}) : cc.log("打开宝箱失败了！");
};
e.prototype.closeCellCallBack = function(t, e) {
if (1 == e.eRet) {
cc.log("关闭事件功能");
this.currentCellData = e.dice.currentCell;
this.currentGridIndex = e.dice.diceMapIndex;
this.setCandyData(e);
this.reqCandyData();
}
};
e.prototype.getDiceShopCallBack = function(t, e) {
1 == e.eRet && a.default.loadFrom(a.default.monolopBundle, "monopoly/MonolopCardShop", cc.Prefab).then(function(t) {
var o = cc.instantiate(t);
c.PopUpMgr.addPopUp(o, p.LayerMgr.popUpLayer);
o.addComponent("MonolopCardShop").setData(e);
});
};
e.prototype.buyDiceShopCallBack = function(t, e) {
if (1 == e.eRet) {
var o = {};
if (e.hasOwnProperty("useBuff")) {
for (var i in e.useBuff) o = e.useBuff[i];
this.flingDiceUseBuffer(e.useBuff);
}
var s = {
shop: {},
index: this.teamIndex,
buff: o
};
e.dice.hasOwnProperty("shops") && (s.shop = e.dice.shops[0]);
u.default.addShowRewardUI1(e.rewardArray, 0, {});
f.MessageCenter.dispatch(d.EvName.MONOLOP_MONEY_REFRESH_EVENT, s);
f.MessageCenter.dispatch(d.EvName.DICE_MONEY_EVENT);
}
};
e.prototype.exchangeGiftCallBack = function(t, e) {
if (1 == e.eRet) {
u.default.addShowRewardUI1(e.rewardArray, 0, {});
var o = {
giftBuyTimes: e.dice.giftBuyTimes
};
f.MessageCenter.dispatch(d.EvName.DICE_MONEY_EVENT);
f.MessageCenter.dispatch(d.EvName.MONOLOP_MONEY_REFRESH_EVENT, o);
} else 1 == e.eRet && i.default.show(r.getText(4887));
};
e.prototype.millBuildCallBack = function(t, e) {
if (1 == e.eRet) {
this.currentCellData = e.dice.currentCell;
this.currentGridIndex = e.dice.diceMapIndex;
var s = [], n = {
gridIndx: this.currentGridIndex,
lv: this.currentCellData[3].cellLv,
handlv: 1
};
s.push(n);
this.buildData[this.currentGridIndex].cellLv = n.lv;
f.MessageCenter.dispatch(d.EvName.CLOSE_MONO_UPGRADE, {});
f.MessageCenter.dispatch(d.EvName.BUIILD_GRID_FINISH, s);
f.MessageCenter.dispatch(d.EvName.MACHINE_STATE_TIP_EVENT, {
index: 0,
b: !1
});
f.MessageCenter.dispatch(d.EvName.DICE_MONEY_EVENT, {});
this.reqCandyData();
this.checkGoodsData(e.dice);
e.hasOwnProperty("isBlessing") && i.default.show(r.getText("6000277"));
} else 9 == e.eRet && i.default.popLayer(r.getText(4887), function() {
o.MonopoModel.reqCandyData();
});
};
e.prototype.buildUpgradeCallBack = function(t, e) {
if (1 == e.eRet) {
this.currentCellData = e.dice.currentCell;
this.currentGridIndex = e.dice.diceMapIndex;
var s = [], n = {
gridIndx: this.currentGridIndex,
lv: this.currentCellData[3].cellLv,
handlv: 1
};
s.push(n);
this.buildData[this.currentGridIndex].cellLv = n.lv;
f.MessageCenter.dispatch(d.EvName.CLOSE_MONO_UPGRADE, {});
f.MessageCenter.dispatch(d.EvName.BUIILD_GRID_FINISH, s);
f.MessageCenter.dispatch(d.EvName.MACHINE_STATE_TIP_EVENT, {
index: 0,
b: !1
});
f.MessageCenter.dispatch(d.EvName.DICE_MONEY_EVENT, {});
this.reqCandyData();
this.checkGoodsData(e.dice);
e.hasOwnProperty("isBlessing") && i.default.show(r.getText("6000277"));
} else 9 == e.eRet ? i.default.popLayer(r.getText(4886), function() {
o.MonopoModel.reqCandyData();
}) : 12 == e.eRet && i.default.popLayer(r.getText(4887), function() {
o.MonopoModel.reqCandyData();
});
};
e.prototype.earningCallBack = function(t, e) {
if (1 == e.eRet) {
if (e.hasOwnProperty("rewardArray")) {
u.default.addShowRewardUI1(e.rewardArray, 0, {});
f.MessageCenter.dispatch(d.EvName.DICE_MONEY_EVENT);
}
var o = e.dice.diceMapIndex;
this.buildData[o] = e.dice.currentCell[2];
f.MessageCenter.dispatch(d.EvName.MACHINE_STAR_REWARD, [ o ]);
} else 6 == e.eRet && cc.log("此建筑没有没有产生收益");
};
e.prototype.goldShopFreshgCallBack = function(t, e) {
1 == e.eRet ? f.MessageCenter.dispatch(d.EvName.SHOP_ITEM_REFRESH_EVENT, e.dice) : 3 == e.eRet && i.default.show(r.getText(535), [ {
flag: 0,
name: r.getText(332)
}, {
flag: 1,
name: r.getText(333)
} ], function(t) {
0 == t && m.StoreModel.reqStoreList({
type: 2,
back: 1,
bgmusic: "jinglebells"
});
});
};
e.prototype.getExchangeAllCallBack = function(t, e) {
if (1 == e.eRet) if (0 == Object.keys(e.dice.shops).length) i.default.show(r.getText(1014)); else {
var o = this;
a.default.loadFrom(a.default.monolopBundle, "monopoly/MonoExchangeShop", cc.Prefab).then(function(t) {
var i = cc.instantiate(t);
i.getComponent("MonoExchangeShop").setDatas(e.dice.shops, o.isExchangeState);
c.PopUpMgr.addPopUp(i, p.LayerMgr.popUpLayer);
});
} else i.default.show(r.getText(1093));
};
e.prototype.getExchangeItemCallBack = function(t, e) {
if (1 == e.eRet) {
var o = this;
a.default.prefabs.load("comUI/tanchuang/SelectItem", cc.Prefab, function(t, i) {
var s = cc.instantiate(i);
c.PopUpMgr.addPopUp(s, p.LayerMgr.popUpLayer, 1, !0);
s.addComponent("ExchangeBuyUI").setDatas(o.curItemObj, e.limit, 2);
});
}
};
e.prototype.exchangeItemEventCallBack = function(t, e) {
if (1 == e.eRet) {
f.MessageCenter.dispatch(d.EvName.DICE_MONEY_EVENT);
f.MessageCenter.dispatch(d.EvName.EXCHANGE_ITEM_SHOP);
f.MessageCenter.dispatch(d.EvName.HALLOWEEN_EXCHANGE_SHOP_EVENT);
var o = n.getItem(e.itemId, "item");
i.default.show(r.getText(123) + r.getText(o.Name) + "x" + e.itemNum);
} else 7 == e.eRet && i.default.show(r.getText(1455));
};
e.prototype.useCardCallBack = function(t, e) {
if (1 == e.eRet) {
this.curDiceData = e.dice;
this.addBufferOrUseBuff(e);
this.checkGoodsData(e.dice);
var s = this.currentCellData[0], a = n.getItem(this.teamItemID, "dicecardshow");
e.dice.hasOwnProperty("currentCell") && (this.currentCellData = e.dice.currentCell);
e.dice.hasOwnProperty("diceMapIndex") && (this.currentGridIndex = e.dice.diceMapIndex);
if (5 == a.type && 3 == s) this.checkRewardGetFinish(e.dice.currentCell[3]) && y.MonoplyState.showSelectBoxUI(e.dice.currentCell[3]); else if (5 == a.type && 4 == s) {
o.MonopoModel.reqMachineState(this.currentGridIndex);
e.dice.hasOwnProperty("currentEventEffect") && this.showMonolopEvent(e.dice.currentEventEffect);
} else 7 != this.currentCellData[0] || this.currentCellData[1] ? this.newMonolopEventData(e) : y.MonoplyState.openTurntable();
this.changeBuildDateState(e);
this.setResetGridData(e);
f.MessageCenter.dispatch(d.EvName.DICE_MONEY_EVENT);
5 == a.type && 4 == s && this.stopCardGetStarCoin(e);
this.setChirstManData(e.dice);
this.setCandyData(e);
} else {
var c = {
7: r.getText(4885),
8: r.getText(5926),
9: r.getText(4776),
10: r.getText(4775)
};
c.hasOwnProperty(e.eRet) && i.default.popLayer(c[e.eRet], function() {
o.MonopoModel.reqCandyData();
});
}
};
e.prototype.triggerEventCallBack = function(t, e) {
if (1 == e.eRet) {
this.curDiceData = e.dice;
e.dice.hasOwnProperty("currentCell") && (this.currentCellData = e.dice.currentCell);
e.dice.hasOwnProperty("diceMapIndex") && (this.currentGridIndex = e.dice.diceMapIndex);
this.addBufferOrUseBuff(e);
this.showTriggerEvent(e);
this.setChirstManData(e.dice);
this.setCandyData(e);
if (e.dice.hasOwnProperty("currentEventEffect")) {
if (e.dice.currentEventEffect.hasOwnProperty("eventId") && e.dice.currentEventEffect.eventId > 0) {
var i = e.dice.currentEventEffect.eventId, s = n.getItem(i, "diceevent").type;
2 != s && 3 != s && 4 != s ? o.MonopoModel.reqCandyData() : 2 != s && 3 != s && 4 != s || this.singleRewardSweet();
}
} else o.MonopoModel.reqCandyData();
this.updateNpcsDatas(e);
}
};
e.prototype.battleEventCallBack = function(t, e) {
if (1 == e.eRet) {
this.curDiceData = e.dice;
0 == e.win ? this.battleProduceEvent = e : f.MessageCenter.dispatch(d.EvName.DICE_MONEY_EVENT);
f.MessageCenter.dispatch(s.HttpConst.REQ_MP_RESULT, e);
this.setChirstManData(e.dice);
this.setCandyData(e);
this.updateNpcsDatas(e);
}
};
e.prototype.triggerCandyEventCallBack = function(t, e) {
if (1 == e.eRet) {
f.MessageCenter.dispatch(d.EvName.SWEER_CHANGE_POX, {
x: 0,
y: 0
});
f.MessageCenter.dispatch(d.EvName.CHIRST_PRODUCE_EVENT, e.candyDrop);
if (e.hasOwnProperty("candyReward")) {
var o = this.candyRewardData;
for (var i in o) e.candyReward.hasOwnProperty(i) ? e.candyReward[i] += o[i] : e.candyReward[i] = o[i];
}
this.setCandyRewardData(e);
if (e.hasOwnProperty("blankNpcCellMap")) {
for (var s in e.blankNpcCellMap) this.monoNpcsMap[s] = e.blankNpcCellMap[s];
f.MessageCenter.dispatch(d.EvName.MONOLOP_DROP_NPC, e.blankNpcCellMap);
}
}
};
e.prototype.RobotMoveEventCallBack = function(t, e) {
if (1 == e.eRet) {
cc.log("---------------侠客狗移动----------");
this.robotDog = e.diceRobot;
f.MessageCenter.dispatch(d.EvName.MONOLOY_DOG_MOVE_EVENT, e.diceRobot);
f.MessageCenter.dispatch(d.EvName.MONOLOY_RANDOM_EVENT, {
type: 0,
txtStr: r.getText("6000464") + e.diceRobot.stepCount
});
}
};
e.prototype.diceBuyPlaceGoodsCallBack = function(t, e) {
if (0 == e.eRet) i.default.show(r.getText(1093)); else if (1 == e.eRet) {
if (e.hasOwnProperty("useBuff")) {
for (var o in e.useBuff) e.useBuff[o];
this.flingDiceUseBuffer(e.useBuff);
}
this.checkGoodsData(e.dice);
this.checkGoodsChange(e.dice.gbra, 0);
f.MessageCenter.dispatch(d.EvName.UPDATE_MONO_BAG_DATA);
f.MessageCenter.dispatch(d.EvName.UPDATE_MONO_BAG_DATA_NUMS);
f.MessageCenter.dispatch(d.EvName.DICE_MONEY_EVENT);
f.MessageCenter.dispatch(d.EvName.DICE_MONEY_EXCHANGE_EVENT);
} else 2 == e.eRet ? cc.log("出现错误") : 3 == e.eRet ? cc.log("未完成引导，无法开启大富翁") : cc.log("购买失败，code：" + e.eRet);
};
e.prototype.DiceSellPlaceCallBack = function(t, e) {
if (0 == e.eRet) i.default.show(r.getText(1093)); else if (1 == e.eRet) {
if (e.hasOwnProperty("useBuff")) {
for (var o in e.useBuff) e.useBuff[o];
this.flingDiceUseBuffer(e.useBuff);
}
this.checkGoodsData(e.dice);
this.checkGoodsChange(e.dice.gbra, 1);
f.MessageCenter.dispatch(d.EvName.UPDATE_MONO_BAG_DATA);
f.MessageCenter.dispatch(d.EvName.UPDATE_MONO_BAG_DATA_NUMS);
f.MessageCenter.dispatch(d.EvName.DICE_MONEY_EVENT);
f.MessageCenter.dispatch(d.EvName.DICE_MONEY_EXCHANGE_EVENT);
} else 2 == e.eRet ? cc.log("出现错误") : 3 == e.eRet ? cc.log("未完成引导，无法开启大富翁") : cc.log("购买失败，code：" + e.eRet);
};
e.prototype.hireBagCallBack = function(t, e) {
if (0 == e.eRet) i.default.show(r.getText(1093)); else if (1 == e.eRet) {
i.default.show(r.getText(7562));
if (e.hasOwnProperty("useBuff")) {
for (var o in e.useBuff) e.useBuff[o];
this.flingDiceUseBuffer(e.useBuff);
}
this.checkGoodsData(e.dice);
var s = this.getDriverId();
this.hideState = !1;
f.MessageCenter.dispatch(d.EvName.UPDATE_MONO_BAG_DATA);
f.MessageCenter.dispatch(d.EvName.UPDATE_MONO_BAG_DATA_NUMS);
f.MessageCenter.dispatch(d.EvName.DICE_MONEY_EVENT);
f.MessageCenter.dispatch(d.EvName.MONOLOY_CHANGRROLE_EVENT, s);
} else 2 == e.eRet ? cc.log("出现错误") : 3 == e.eRet ? cc.log("未完成引导，无法开启大富翁") : 8 == e.eRet && i.default.show(r.getText(7594));
};
e.prototype.getBuildRewardNum = function() {
var t = 0;
for (var e in this.buildData) this.buildData[e].starCoin > 0 && (t += parseInt(this.buildData[e].starCoin));
return t;
};
e.prototype.getBuildNum = function() {
var t = 0;
for (var e in this.buildData) this.buildData[e].cellLv > 0 && t++;
return t;
};
e.prototype.getStartCoinNum = function() {
return h.RoleBaseInfo.getItemNum(7428);
};
e.prototype.getGiftItemNum = function() {
return h.RoleBaseInfo.getItemNum(7429);
};
e.prototype.getWeightData = function() {
return [ this.curGoodsBag.weight, this.curGoodsBag.maxWeight, this.isWeight ];
};
e.prototype.getCardsDataList = function() {
var t = n.getTable("dicecardshow"), e = [];
for (var o in t) {
var i = h.RoleBaseInfo.getItemNum(Number(o));
if (0 != t[o].type && i > 0) {
var s = {
itemId: o,
num: i
};
e.push(s);
}
}
return e;
};
e.prototype.reqDiceData = function() {
if (h.RoleBaseInfo.getItemNum(7426) > 0) {
this.isMoveState = !0;
f.MessageCenter.dispatch(d.EvName.CLOSE_SCROLL_MOVE, !0);
f.MessageCenter.dispatch(d.EvName.MONOLOY_MAPRESET_EVENT);
l.NetMgr.http.sendRequest(s.HttpConst.FLING_DICE, {
isAutoDice: 1,
stepCount: 0
});
} else {
var t = this;
i.default.show(r.getText(4884), [ {
flag: 0,
name: r.getText("4992")
} ], function() {
t.reqDiceShopData();
});
}
};
e.prototype.reqChooseBoxItem = function(t) {
l.NetMgr.http.sendRequest(s.HttpConst.CHOOSE_DICE_BOXITEM, {
index: t
});
};
e.prototype.reqTurnTable = function(t) {
l.NetMgr.http.sendRequest(s.HttpConst.DICE_CHECKEXTRA_EVENT, {
index: this.currentGridIndex,
type: t
});
};
e.prototype.reqDiceShopData = function() {
l.NetMgr.http.sendReqWithMask(s.HttpConst.GET_DICE_SHOP_EVENT, {});
};
e.prototype.reqBuyDiceShopItem = function(t) {
this.teamIndex = t;
l.NetMgr.http.sendRequest(s.HttpConst.BUY_DICE_SHOP_EVENT, {
itemIndex: t
});
};
e.prototype.reqRefreshShopData = function() {
var t = r.getText(4805).replace(/\[1\]/, 20);
i.default.show(t, [ {
flag: 0,
name: r.getText("332")
}, {
flag: 1,
name: r.getText("333")
} ], function(t) {
0 == t && l.NetMgr.http.sendRequest(s.HttpConst.GOLD_SHOP_REFRESHH_EVENT, {});
});
};
e.prototype.reqGetAllExchangeData = function(t) {
this.isExchangeState = t;
l.NetMgr.http.sendRequest(s.HttpConst.GET_EXCHANGE_ALL_EVENT, {});
};
e.prototype.reqGetExchangeItem = function(t) {
void 0 === t && (t = []);
this.curItemObj = t;
l.NetMgr.http.sendRequest(s.HttpConst.GET_EXCHANGE_ITEM_EVENT, {
itemId: t[0]
});
};
e.prototype.reqExchangeItem = function(t, e) {
l.NetMgr.http.sendRequest(s.HttpConst.EXCHANGE_ITEM_EVENT, {
itemId: t,
itemNum: e
});
};
e.prototype.reqExchangeGiftNum = function(t) {
l.NetMgr.http.sendRequest(s.HttpConst.EXCHANGE_GIFTCOIN_EVENT, {
num: t
});
};
e.prototype.reqTriggerEvent = function(t) {
l.NetMgr.http.sendRequest(s.HttpConst.TRIGGER_EVENT, {
isUseCard: t
});
};
e.prototype.reqHireBagWeight = function() {
l.NetMgr.http.sendReqWithMask(s.HttpConst.HIRE_BAG_WEIGHT, {});
};
e.prototype.reqUseCard = function(t) {
this.teamItemID = t;
l.NetMgr.http.sendReqWithMask(s.HttpConst.USE_CARD, {
cardId: t
});
};
e.prototype.reqUseDiceCard = function(t) {
this.isMoveState = !0;
this.curClickDice = !0;
f.MessageCenter.dispatch(d.EvName.CLOSE_SCROLL_MOVE, !0);
f.MessageCenter.dispatch(d.EvName.MONOLOY_MAPRESET_EVENT);
l.NetMgr.http.sendReqWithMask(s.HttpConst.FLING_DICE, {
isAutoDice: 2,
stepCount: t
});
};
e.prototype.reqMachineState = function(t) {
var e = this.currentCellData[0];
if (this.currentGridIndex == t) {
if (4 == e) {
this.currentCellData[3].cellLv < 5 ? f.MessageCenter.dispatch(d.EvName.MACHINE_STATE_TIP_EVENT, {
index: t,
b: !0
}) : f.MessageCenter.dispatch(d.EvName.MACHINE_STATE_TIP_EVENT, {
index: 0,
b: !1
});
y.MonoplyState.showBuildUpUI(t, this.buildData[t].cellLv);
}
} else {
this.buildData[t].cellLv > 0 && this.reqObtainBuild(t);
this.isMoveState = !1;
f.MessageCenter.dispatch(d.EvName.CLOSE_SCROLL_MOVE, !1);
}
};
e.prototype.reqObtainBuild = function(t) {
l.NetMgr.http.sendReqWithMask(s.HttpConst.MILL_EARNINGS_OBTAIN_EVENT, {
index: t
});
};
e.prototype.flingDiceAddBuff = function(t) {
var e = {
buffid: t.buffid,
surplusRound: t.surplusRound,
value: t.value,
s: t.s,
t: t.t
};
this.currBuffer[t.buffid] = e;
t.hasOwnProperty("delBuffId") && parseInt(t.delBuffId) > 0 && delete this.currBuffer[t.delBuffId];
};
e.prototype.flingDiceUseBuffer = function(t) {
var e = [];
for (var o in t) if (0 == t[o].surplusRound) {
e.push(o);
delete this.currBuffer[o];
} else this.currBuffer[o] = t[o];
f.MessageCenter.dispatch(d.EvName.MONOLOY_BUFFER_EVENT, {});
};
e.prototype.changeBuildDateState = function(t) {
var e = [], o = [], i = [], s = {};
if (t.hasOwnProperty("millEarningsCellMap")) for (var n in t.millEarningsCellMap) {
var r = t.millEarningsCellMap[n][2], a = this.buildData[n].starCoin, c = this.buildData[n].cellLv, p = r.eventInfo;
this.buildData[n] = r;
var l = {
gridIndx: n,
lv: r.cellLv,
starCoin: r.starCoin
};
e.push(l);
a != parseInt(r.starCoin) && 0 == parseInt(r.starCoin) && o.push(n);
c != parseInt(l.lv) && i.push(n);
s[n] = p;
}
i.length > 0 && f.MessageCenter.dispatch(d.EvName.MACHINE_UPGRADE_STATE_EVENT, i[0]);
e.length > 0 && f.MessageCenter.dispatch(d.EvName.BUIILD_GRID_FINISH, e);
o.length > 0 && f.MessageCenter.dispatch(d.EvName.MACHINE_STAR_REWARD, o);
f.MessageCenter.dispatch(d.EvName.MACHINE_EVENT_UPDATE, s);
t.hasOwnProperty("pedometer") && (this.chirstGiftData = t.pedometer);
};
e.prototype.setResetGridData = function(t) {
this.originRefreshData = {};
if (t.hasOwnProperty("cellRefreshStartMap")) {
var e = t.cellRefreshStartMap;
for (var o in e) {
var i = e[o];
this.gridMapArray[o] = i;
g.ActiveModel.isNullMap(i[2]) || (this.buildData[o] = i[2]);
}
this.originRefreshData = e;
}
this.isStartAward = 0;
t.hasOwnProperty("isStartAward") && (this.isStartAward = 1);
t.hasOwnProperty("daysTurns") && (this.curCircleNum = t.daysTurns);
};
e.prototype.judgeDogAndPlayerGrid = function(t) {
if (0 == this.robotDog.eventId && this.robotDog.hasOwnProperty("robotCurrentDiceMapIndex") && this.robotDog.robotCurrentDiceMapIndex == t) {
cc.log("删除狗 效果");
this.robotDog.eventId = -1;
f.MessageCenter.dispatch(d.EvName.MONOLOY_DOG_DELETE_EVENT, !0);
}
};
e.prototype.setChirstManData = function(t) {
t.hasOwnProperty("xMasRevice") && (this.chirstData = t.xMasRevice);
};
e.prototype.setCandyData = function(t) {
this.setCandyRewardData(t);
t.hasOwnProperty("robotMoveActionState") && (this.dogMoveState = t.robotMoveActionState);
if (t.hasOwnProperty("canCreateState")) {
this.candyState = t.canCreateState;
cc.log("撒糖果");
}
t.hasOwnProperty("robotReward") && (this.dogReward = !0);
};
e.prototype.setCandyRewardData = function(t) {
t.hasOwnProperty("candyReward") && (this.candyRewardData = t.candyReward);
this.createDogNpc(t);
};
e.prototype.createDogNpc = function(t) {
t.hasOwnProperty("diceRobot") && (this.robotDog = t.diceRobot);
};
e.prototype.reqCheckGridEvent = function() {
this.singleRewardSweet();
f.MessageCenter.dispatch(d.EvName.MACHINE_STATE_TIP_EVENT, {
index: 0,
b: !1
});
this.showRewardUI();
this.checkBuffState();
var t = this.currentCellData[0];
this.teampGridId = this.currentGridIndex;
this.curGridType = t;
var e = 0;
this.currentCellData[1] ? this.isMoveState = !1 : e = 3 == t || 4 == t || 5 == t || 6 == t || 7 == t || 9 == t ? 1 : 8 == t ? 2 : 3;
var n = !0;
switch (e) {
case 1:
this.isMoveState = !0;
l.NetMgr.http.sendRequest(s.HttpConst.CELL_ARRIVE, {
index: this.currentGridIndex
});
break;

case 2:
var a = this;
this.singleRewardSweet();
i.default.show(r.getText(4825), [ {
flag: 0,
name: r.getText("332")
}, {
flag: 1,
name: r.getText("333")
} ], function(t) {
if (0 == t) {
f.MessageCenter.dispatch(d.EvName.CLOSE_SCROLL_MOVE, !0);
o.MonopoModel.isMoveState = !0;
l.NetMgr.http.sendRequest(s.HttpConst.CELL_ARRIVE, {
index: a.currentGridIndex
});
} else l.NetMgr.http.sendRequest(s.HttpConst.CLOSE_CELL_EVENT, {
index: a.currentGridIndex
});
}, "", !1);
break;

case 3:
f.MessageCenter.dispatch(d.EvName.DICE_MONEY_EVENT);
this.isMoveState = !1;
break;

default:
if (3 == t && this.checkRewardGetFinish(this.currentCellData[3])) {
y.MonoplyState.showSelectBoxUI(this.currentCellData[3]);
this.isMoveState = !0;
} else {
n = !1;
this.isMoveState = !0;
f.MessageCenter.dispatch(d.EvName.CLOSE_SCROLL_MOVE, this.isMoveState);
this.reqCandyData();
}
f.MessageCenter.dispatch(d.EvName.DICE_MONEY_EVENT);
}
n && f.MessageCenter.dispatch(d.EvName.CLOSE_SCROLL_MOVE, this.isMoveState);
0 == t && this.judgetChirstState();
f.MessageCenter.dispatch(d.EvName.UPDATE_GIFT_NUM_EVENT);
if (this.currentCellData[1]) {
this.isMoveState = !0;
f.MessageCenter.dispatch(d.EvName.CLOSE_SCROLL_MOVE, this.isMoveState);
this.reqCandyData();
}
};
e.prototype.reqCandyData = function() {
if (this.robotDog.hasOwnProperty("robotCreateStatus") && 1 == this.robotDog.robotCreateStatus) {
cc.log("生成狗");
o.MonopoModel.isMoveState = !0;
f.MessageCenter.dispatch(d.EvName.CLOSE_SCROLL_MOVE, !0);
this.robotDog.robotCreateStatus = 0;
f.MessageCenter.dispatch(d.EvName.SET_MAP_POX_EVENT, {
index: this.robotDog.robotCurrentDiceMapIndex,
type: 1
});
} else if (this.candyState > 0) {
cc.log("请求糖果数据");
f.MessageCenter.dispatch(d.EvName.CLOSE_SCROLL_MOVE, !0);
o.MonopoModel.isMoveState = !0;
this.reqTriggerCandy();
this.candyState = 0;
} else this.openSweetCandyReward();
};
e.prototype.reqTriggerCandy = function() {
l.NetMgr.http.sendReqWithMask(s.HttpConst.TRIGGER_CANDY, {});
};
e.prototype.singleRewardSweet = function() {
var t = {
type: 1,
txtStr: ""
};
for (var e in this.candyRewardData) {
var o = n.getItem(Number(e), "item");
t.txtStr = r.getText(o.Name) + " + " + this.candyRewardData[e];
f.MessageCenter.dispatch(d.EvName.MONOLOY_RANDOM_EVENT, t);
}
this.candyRewardData = {};
f.MessageCenter.dispatch(d.EvName.GET_SWEET_REWARD, this.currentGridIndex);
};
e.prototype.showRewardUI = function() {
if (!g.ActiveModel.isNullMap(this.teampData)) {
this.teampData.dice.hasOwnProperty("currentEventEffect") && this.showMonolopEvent(this.teampData.dice.currentEventEffect);
if (this.teampData.hasOwnProperty("rewardArray") && !g.ActiveModel.isNullMap(this.teampData.rewardArray)) {
u.default.addShowRewardUI1(this.teampData.rewardArray, 0, {}, this.reqCandyData.bind(this));
f.MessageCenter.dispatch(d.EvName.DICE_MONEY_EVENT, {});
2 == this.currentCellData[0] && f.MessageCenter.dispatch(d.EvName.SINGLE_REFRESH_GRID_FINISH, this.currentGridIndex);
}
this.changeBuildDateState(this.teampData);
this.setResetGridData(this.teampData);
this.teampData = {};
}
};
e.prototype.checkBuffState = function() {
var t = this.getDriverId();
this.bodyValue = this.getBodyNumBuffer();
f.MessageCenter.dispatch(d.EvName.MONOLOY_CHANGRROLE_EVENT, t);
f.MessageCenter.dispatch(d.EvName.MONOLOY_BUFFER_EVENT);
};
e.prototype.checkRewardGetFinish = function(t) {
var e = !1;
for (var o in t) if (0 == t[o].state) {
e = !0;
break;
}
return e;
};
e.prototype.judgetChirstState = function() {
if (this.chirstData.hasOwnProperty("xMas") && 1 == this.chirstData.xMas) {
f.MessageCenter.dispatch(d.EvName.CHIRST_GRID_FINISH, {
index: this.currentGridIndex,
b: !1
});
this.chirstData.xMas = 0;
i.default.show(r.getText(5911));
}
if (0 != Object.keys(this.npcEventsMap).length) {
var t = this.npcEventsMap;
a.default.monolopBundle.load("monopoly/MonoPullBarUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.getComponent("MonoPullBarUI").setData(t);
c.PopUpMgr.addPopUp(i, p.LayerMgr.popUpLayer, c.Modal.Transparent);
});
this.npcEventsMap = {};
f.MessageCenter.dispatch(d.EvName.MONOLOP_DROP_NPC_DELETE, [ this.currentGridIndex ]);
} else if (this.millEventData.length > 0) {
var e = this.millEventData[0], o = n.getItem(e, "dice_scenery");
i.default.show(r.getText(6000276).replace(/\[1\]/, r.getText(o.title)));
this.millEventData = [];
f.MessageCenter.dispatch(d.EvName.MONOLOP_ADD_NPC_TIP, e);
f.MessageCenter.dispatch(d.EvName.MONOLOP_DROP_NPC_DELETE, [ this.currentGridIndex ]);
}
};
e.prototype.addBufferOrUseBuff = function(t) {
if (t.hasOwnProperty("useBuff")) {
var e = t.useBuff;
for (var o in e) 0 == e[o].surplusRound ? delete this.currBuffer[o] : this.currBuffer[o] = e[o];
}
if (t.hasOwnProperty("addBuff")) {
var i = t.addBuff, s = {
buffid: i.buffid,
surplusRound: i.surplusRound,
value: i.value,
s: i.s,
t: i.t
};
this.currBuffer[i.buffid] = s;
i.hasOwnProperty("delBuffId") && parseInt(i.delBuffId) > 0 && delete this.currBuffer[i.delBuffId];
}
this.checkBuffState();
};
e.prototype.showMonolopEvent = function(t) {
if (!g.ActiveModel.isNullMap(t)) {
var e = t.eventId, s = n.getItem(e, "diceevent"), a = s.offset, c = h.RoleBaseInfo.getItemNum(7452), p = h.RoleBaseInfo.getItemNum(7453), l = this, u = s.type, m = !0;
switch (u) {
case 8:
case 9:
case 10:
var y = n.getItem(t.mapId, "dice_scenery");
y || cc.log(s + "没能读到对应表");
var v = t.exdata, _ = r.getText(s.text).replace(/\[1\]/, r.getText(y.title)).replace(/\[2\]/, v);
i.default.popLayer(_, function() {
o.MonopoModel.reqCandyData();
});
break;

case 11:
case 12:
case 13:
v = t.exdata, _ = r.getText(s.text).replace(/\[1\]/, v);
i.default.popLayer(_, function() {
o.MonopoModel.reqCandyData();
});
break;

case 14:
_ = r.getText(s.text);
i.default.popLayer(_, function() {
o.MonopoModel.reqCandyData();
});
break;

default:
m = !1;
}
if (!m) {
var M = r.getText(s.text).replace(/\[1\]/, t.value), C = "";
2 != u && 1 == a && c > 0 ? C = r.getText(4762).replace(/\[1\]/, M) : 2 == u && p > 0 && (C = r.getText(4763).replace(/\[1\]/, M));
if (C.length) {
f.MessageCenter.dispatch(d.EvName.CLOSE_SCROLL_MOVE, !0);
o.MonopoModel.isMoveState = !0;
i.default.show(C, [ {
flag: 0,
name: r.getText("332")
}, {
flag: 1,
name: r.getText("333")
} ], function(t) {
var e = 0 == t ? 1 : 0;
o.MonopoModel.isMoveState = !1;
f.MessageCenter.dispatch(d.EvName.CLOSE_SCROLL_MOVE, !1);
l.reqTriggerEvent(e);
}, "", !1);
} else {
if (5 == u || 6 == u) {
var I = {
type: 1,
txtStr: r.getText(s.text).replace(/\[1\]/, t.value)
};
f.MessageCenter.dispatch(d.EvName.MONOLOY_RANDOM_EVENT, I);
} else 2 != u && i.default.popLayer(M, function() {
o.MonopoModel.reqCandyData();
});
this.startEnterEventUI(t);
}
}
}
};
e.prototype.startEnterEventUI = function(e) {
var i = this, s = e.eventId, r = n.getItem(s, "diceevent");
if (2 == r.type) {
this.openSweetCandyReward();
var a = n.getItem(e.value, "npc"), c = {
npcSceneID: 1,
npcID: e.value,
npcData: a,
special: !0
};
this.monoFightState = !0;
v.BattleMgr.startNpcFight(c).then(function(e) {
if (e.win) i.reqCandyData(); else {
i.curDiceData = i.battleProduceEvent.dice;
i.fightFailEvent(i.battleProduceEvent);
}
Promise.resolve().then(function() {
return t("../../scripts/mgrs/SoundMgr");
}).then(function(t) {
t.SoundMgr.playBgMusic("jinglebells", !0, !0, !1);
});
});
} else if (3 == r.type || 4 == r.type) {
o.MonopoModel.isMoveState = !0;
f.MessageCenter.dispatch(d.EvName.CLOSE_SCROLL_MOVE, !0);
this.singleRewardSweet();
f.MessageCenter.dispatch(d.EvName.DICE_ROLE_MOVE_EVENT, {
dice: this.curDiceData
});
}
};
e.prototype.fightFailEvent = function(t) {
this.curDiceData = t.dice;
t.dice.hasOwnProperty("currentCell") && (this.currentCellData = t.dice.currentCell);
t.dice.hasOwnProperty("diceMapIndex") && (this.currentGridIndex = t.dice.diceMapIndex);
this.addBufferOrUseBuff(t);
if (t.dice.hasOwnProperty("currentEventEffect")) {
var e = t.dice.currentEventEffect, s = e.eventId, a = n.getItem(s, "diceevent"), c = r.getText(a.text).replace(/\[1\]/, e.value);
if (8 == a.type || 9 == a.type || 10 == a.type) {
var p = n.getItem(e.mapId, "dice_scenery");
p || cc.log(a + "没能读到对应表");
var l = e.exdata, h = r.getText(a.text).replace(/\[1\]/, r.getText(p.title)).replace(/\[2\]/, l);
i.default.popLayer(h, function() {
o.MonopoModel.reqCandyData();
});
} else if (11 == a.type || 12 == a.type || 13 == a.type) {
l = e.exdata, h = r.getText(a.text).replace(/\[1\]/, l);
i.default.popLayer(h, function() {
o.MonopoModel.reqCandyData();
});
} else if (14 == a.type) {
h = r.getText(a.text);
i.default.popLayer(h, function() {
o.MonopoModel.reqCandyData();
});
} else if (6 == a.type) {
var u = {
type: 1,
txtStr: r.getText(a.text).replace(/\[1\]/, e.value)
};
f.MessageCenter.dispatch(d.EvName.MONOLOY_RANDOM_EVENT, u);
this.reqCandyData();
} else 2 != a.type && i.default.popLayer(c, function() {
o.MonopoModel.reqCandyData();
});
}
this.showTriggerEvent(t);
};
e.prototype.showTriggerEvent = function(t) {
var e = 0;
if (t.dice.hasOwnProperty("currentEventEffect")) {
this.startEnterEventUI(t.dice.currentEventEffect);
var o = t.dice.currentEventEffect.eventId;
e = n.getItem(o, "diceevent").type;
}
if (3 == e || 4 == e) {
this.teampData = {
dice: {},
rewardArray: {}
};
t.hasOwnProperty("rewardArray") && (this.teampData.rewardArray = t.rewardArray);
} else {
t.hasOwnProperty("rewardArray") && u.default.addShowRewardUI1(t.rewardArray, 0, {}, this.reqCandyData.bind(this));
f.MessageCenter.dispatch(d.EvName.DICE_MONEY_EVENT);
}
this.changeBuildDateState(t);
this.setResetGridData(t);
};
e.prototype.checkGoodsChange = function(t, e) {
for (var o in t) {
var i = o, s = n.getItem(i, "dicegoods"), a = t[o][0], c = t[o][1], p = r.getText(s.goods), l = {
type: 1,
txtStr: r.getText(0 == e ? 7552 : 7553).replace(/\[1\]/, a).replace(/\[2\]/, p).replace(/\[3\]/, c)
};
f.MessageCenter.dispatch(d.EvName.MONOLOY_RANDOM_EVENT, l);
}
};
e.prototype.getDriverId = function() {
var t = 0;
for (var e in this.currBuffer) if (this.currBuffer[e].hasOwnProperty("s") && parseInt(this.currBuffer[e].s) > 0) {
t = parseInt(this.currBuffer[e].s);
break;
}
0 == t && this.getBalloonState() && (t = this.riderId);
return t;
};
e.prototype.getBalloonState = function() {
return this.curGoodsBag.hireWeight > 0;
};
e.prototype.getHireId = function() {
return this.curGoodsBag.hireId;
};
e.prototype.getAllBufferShow = function() {
var t = [];
for (var e in this.currBuffer) t.push(this.currBuffer[e]);
return t;
};
e.prototype.getCurShopData = function() {
for (var t = [], e = 0; e < this.curGoodsShop.length; e++) {
var o = {};
o.id = this.curGoodsShop[e].id;
o.price = this.curGoodsShop[e].price;
o.former = this.curGoodsShop[e].former;
o.lockState = this.curGoodsShop[e].lockState;
t.push(o);
}
return t;
};
e.prototype.getCurBagData = function() {
var t = [], e = this.curGoodsBag.goods;
for (var o in e) {
var i = {};
i.id = o;
i.num = e[o][0];
i.total = e[o][1];
i.sell = e[o][2];
i.former = e[o][3];
t.push(i);
}
return t;
};
e.prototype.reqCheckResetLogin = function() {
var t = this.currentCellData[0];
this.teampGridId = this.currentGridIndex;
this.curGridType = t;
if (this.currentCellData[1]) 3 == this.curGridType ? this.checkRewardGetFinish(this.currentCellData[3]) ? y.MonoplyState.showSelectBoxUI(this.currentCellData[3]) : this.reqCandyData() : this.curDiceData.hasOwnProperty("eventInfo") && !g.ActiveModel.isNullMap(this.curDiceData.eventInfo) ? this.showMonolopEvent(this.curDiceData.eventInfo) : this.reqCandyData(); else if (8 == t) {
var e = this;
i.default.show(r.getText(4825), [ {
flag: 0,
name: r.getText("332")
}, {
flag: 1,
name: r.getText("333")
} ], function(t) {
0 == t ? l.NetMgr.http.sendReqWithMask(s.HttpConst.CELL_ARRIVE, {
index: e.currentGridIndex
}) : l.NetMgr.http.sendReqWithMask(s.HttpConst.CLOSE_CELL_EVENT, {
index: e.currentGridIndex
});
}, "", !1);
} else l.NetMgr.http.sendReqWithMask(s.HttpConst.CELL_ARRIVE, {
index: this.currentGridIndex
});
};
e.prototype.getBodyNumBuffer = function() {
var t = 0;
for (var e in this.currBuffer) if (8 == parseInt(e)) {
t = parseInt(e);
break;
}
return t;
};
e.prototype.openSweetCandyReward = function() {
var t = {
type: 1,
txtStr: ""
};
for (var e in this.candyRewardData) {
var i = n.getItem(Number(e), "item");
t.txtStr = r.getText(i.Name) + " + " + this.candyRewardData[e];
f.MessageCenter.dispatch(d.EvName.MONOLOY_RANDOM_EVENT, t);
}
this.candyRewardData = {};
f.MessageCenter.dispatch(d.EvName.GET_SWEET_REWARD, this.currentGridIndex);
o.MonopoModel.isMoveState = !1;
f.MessageCenter.dispatch(d.EvName.CLOSE_SCROLL_MOVE, !1);
this.reqRobotDogMove();
};
e.prototype.reqRobotDogMove = function() {
if (this.dogMoveState > 0) {
o.MonopoModel.isMoveState = !0;
f.MessageCenter.dispatch(d.EvName.CLOSE_SCROLL_MOVE, !0);
l.NetMgr.http.sendReqWithMask(s.HttpConst.ROBOT_MOVE_ACTION, {});
this.dogMoveState = 0;
} else this.dogMoveFinish();
};
e.prototype.dogMoveFinish = function() {
0 == this.robotDog.eventId && f.MessageCenter.dispatch(d.EvName.MONOLOY_DOG_DELETE_EVENT, !1);
if (this.dogReward) {
this.dogReward = !1;
i.default.show(r.getText(5909));
}
};
e.prototype.buildGrid = function(t, e) {
var a = n.getCfItem(t + 1, "dicebuilding"), c = r.getText("4823").replace(/\[1\]/, e);
c = (c = c.replace(/\[2\]/, a.level)).replace(/\[3\]/, r.getText(a.name));
var p = this;
i.default.show(c, [ {
flag: 0,
name: r.getText("332")
}, {
flag: 1,
name: r.getText("333")
} ], function(e) {
0 == e ? 0 == t ? l.NetMgr.http.sendReqWithMask(s.HttpConst.MILL_BUILD_EVENT, {
index: p.currentGridIndex
}) : l.NetMgr.http.sendReqWithMask(s.HttpConst.MILL_UPGRADE_EVENT, {
index: p.currentGridIndex
}) : o.MonopoModel.reqCandyData();
});
};
e.prototype.setReshowBuildState = function() {
this.showMark = !0;
};
e.prototype.reshowBuildUp = function(t) {
if (this.showMark) {
y.MonoplyState.showBuildUpUI(t, this.buildData[t].cellLv);
this.showMark = !1;
}
};
e.prototype.getGoodsNum = function(t) {
var e = 0, o = this.curGoodsBag.goods;
for (var i in o) i == t && (e = o[i][0]);
return e;
};
e.prototype.reqBuyPlaceGoods = function(t, e) {
var o = {
goodsId: t,
num: e
};
l.NetMgr.http.sendReqWithMask(s.HttpConst.DICE_BUY_PLACE_GOODS, o);
};
e.prototype.reqSellPlaceGoods = function(t, e) {
var o = {
goodsId: t,
num: e
};
l.NetMgr.http.sendReqWithMask(s.HttpConst.DICE_SELL_PLACE_GOODS, o);
};
e.prototype.openChooseBoxUI = function(t, e) {
var i = this.currentCellData[0], s = t[0];
e == this.currentGridIndex ? 3 == i && o.MonopoModel.checkRewardGetFinish(this.currentCellData[3]) && y.MonoplyState.showSelectBoxUI(this.currentCellData[3]) : a.default.loadFrom(a.default.monolopBundle, "monopoly/GridsInfoShowUI", cc.Prefab).then(function(t) {
var o = cc.instantiate(t);
c.PopUpMgr.addPopUp(o, p.LayerMgr.popUpLayer, 1, !0);
o.addComponent("GridsInfoShowUI").setData(s, e);
});
};
e.prototype.newMonolopEventData = function(t) {
var e = !1;
if (t.dice.hasOwnProperty("currentEventEffect")) {
this.showMonolopEvent(t.dice.currentEventEffect);
var o = t.dice.currentEventEffect.eventId, i = n.getItem(o, "diceevent");
3 != i.type && 4 != i.type || (e = !0);
}
if (e) {
this.teampData = {
dice: {},
rewardArray: {}
};
t.hasOwnProperty("rewardArray") && (this.teampData.rewardArray = t.rewardArray);
} else if (t.hasOwnProperty("rewardArray")) {
u.default.addShowRewardUI1(t.rewardArray, 0, {}, this.reqCandyData.bind(this));
f.MessageCenter.dispatch(d.EvName.DICE_MONEY_EVENT);
}
this.changeBuildDateState(t);
this.setResetGridData(t);
};
e.prototype.stopCardGetStarCoin = function(t) {
var e = [];
if (t.hasOwnProperty("millEarningsCellMap")) for (var o in t.millEarningsCellMap) e.push(o);
e.length > 0 && f.MessageCenter.dispatch(d.EvName.MACHINE_STAR_REWARD, e);
};
e.prototype.updateNpcsDatas = function(t) {
if (t.hasOwnProperty("blankNpcCellMap")) {
this.monoNpcsMap = {};
var e = t.blankNpcCellMap, o = [];
for (var i in e) {
var s = e[i];
0 == Object.keys(s[2]).length ? o.push(i) : this.monoNpcsMap[i] = s;
}
o.length > 0 && f.MessageCenter.dispatch(d.EvName.MONOLOP_DROP_NPC_DELETE, o);
}
if (t.hasOwnProperty("millCellEventMap")) this.millEventData = t.millCellEventMap; else if (t.hasOwnProperty("diceEventData")) {
this.npcEventsMap = t.diceEventData;
var n = this.npcEventsMap.award;
for (var r in n) h.RoleBaseInfo.removeItem(r, n[r]);
f.MessageCenter.dispatch(d.EvName.MONOLOY_MONEY_EVENT);
}
};
e.prototype.reqMonolopRank = function(t) {
var e = {
type: t
};
l.NetMgr.http.sendReqWithMask(I.HttpConst3.GET_MONOLOP_RANK_DATA, e);
};
e.prototype.getDiceRankCallBack = function(t, e) {
cc.log("onTapRankEvent");
1 == e.eRet && f.MessageCenter.dispatch(b.EvName3.GET_MONOLOP_RANK_EVENT, e);
};
e.prototype.destroy = function() {
this.gridMapArray = [];
this.currentGridIndex = 0;
this.currentCellData = {};
this.curGridType = 0;
this.teampGridId = 0;
this.curItemObj = [];
this.currBuffer = {};
this.isMoveState = !1;
this.originRefreshData = {};
this.bodyValue = 0;
this.chirstData = {};
this.candyRewardData = {};
this.robotDog = {};
this.chirstGiftData = {};
this.dogReward = !1;
this.monoFightState = !1;
this.isBuildState = !1;
this.curCircleNum = 0;
};
e.prototype.getMonolopActiveState = function() {
return !!(C.RoleOtherInfo.activeResData.hasOwnProperty(25) && C.RoleOtherInfo.activeResData[25][0].length > 0);
};
return e;
}();
o.MonopoModel = new N();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/BattleMgr": void 0,
"../../scripts/mgrs/BundleMgr": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/mgrs/SoundMgr": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/models/ActiveModel": void 0,
"../../scripts/models/ColorVerModel": void 0,
"../../scripts/models/RoleOtherInfo": void 0,
"../../scripts/models/StoreModel": void 0,
"../../scripts/models/UserModel": void 0,
"../../scripts/models/vos/RoleBaseInfo": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0,
"../net3/HttpConst3": "HttpConst3",
"../ui3/activeSystem/monopolySys/MonoplyStateMgr": "MonoplyStateMgr",
"../utils3/EvName3": "EvName3"
} ],