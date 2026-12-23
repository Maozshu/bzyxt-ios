RogueModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "29fefmVJ0xJzZ9RXsUOv4Oc", "RogueModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.RogueModel = void 0;
var i = t("../../scripts/core/ui/mgrs/PopUpMgr"), s = t("../../scripts/mgrs/BundleMgr"), n = t("../../scripts/gui/uicomponents/Alert"), r = t("../../scripts/mgrs/GSceneMgr"), a = t("../../scripts/gameconfigs/LangMgr"), c = t("../../scripts/gameconfigs/CFMgr"), p = t("../../scripts/core/events/MessageCenter"), l = t("../../scripts/net/HttpConst"), h = t("../../scripts/net/NetMgr"), u = t("../../scripts/models/RoleOtherInfo"), d = t("../../scripts/utils/EvName"), g = t("../utils3/RogueUtil"), m = t("./RogueRoleModel"), f = t("./vos/RogueRoleInfo"), y = t("../../scripts/mgrs/StoryDialogMgr"), v = t("../../scripts/models/TaskModel"), _ = t("../../scripts/models/UserModel"), M = t("../utils3/RogueUtils"), C = t("../../scripts/battlesystem/Equipment"), I = t("../../scripts/mgrs/BattleMgr"), b = t("../mgrs3/RogueMgr"), N = t("../mgrs3/GoodEvilMgr"), T = t("../../scripts/models/SServerFightModel"), R = t("../../scripts/mgrs/LayerMgr"), P = (t("../../scripts/gui/uicomponents/Screenshot"), 
t("../../scripts/models/StoreModel")), S = t("../../scripts/utils/MadUtilsTS"), E = t("../../scripts/models/AchieveModel"), L = t("../net3/HttpConst3"), k = function() {
function t() {
this.isIdle = !1;
this.logArr = [];
this.logSeed = 0;
this.creatorRoomData = null;
this.tiaoxiangId = 0;
this.hId = 0;
this.hpId = 0;
this.mapData2 = {};
this.isHide = !1;
this.passPoints2 = [];
this.spWalkObj = null;
this._mapSc = null;
this.castOrSellType = 0;
this.sellItemArr = [];
this.sellTreasureArr = [];
this.gatherId = 0;
this.shopData = [];
this.shopEndTime = 0;
this.reputationLevelId = 0;
this.lastSeasonRank = 0;
this.exBuyData = [];
this.exSellItemArr = [];
this.exSellTreasureArr = [];
this.exSilverData = null;
this.trunkId = 1;
this.refreshCZPrice = 0;
this.goldExData = [];
this.goldExChangeTime = 0;
this.refreshLimitNum = 0;
this.floorBuffId = [];
this.floorBuffIds = [];
this.eliteMap = {};
this.startBookNum = 0;
this.butlerId = 0;
this.difficulty = 0;
this.remainEnterTime = 0;
this.unlockDifficultys = [];
this.haveHistory = !1;
this.pointId = 0;
this.buyAwardsCount = 0;
this.showTalentTip = !1;
this.season = 0;
this.seasonEnd = 0;
this.floorNpc = null;
this.hiddenNpc = null;
this.pvpNpc = null;
this.floor = 0;
this.score = 0;
this.passPoints = [];
this.placeId = 0;
this.isPvP = !1;
this._nextState = !1;
this.isRobbed = !1;
this.trunkType = {
battle: 1001,
boss: 4001,
businessman: 5001,
pvp: 6001,
event: 7001
};
this.advPs = {};
this.npcs = {};
this.popStrs = [];
this.ranks = null;
this.gtArr = null;
}
t.prototype.init = function() {
p.MessageCenter.on(l.HttpConst.GET_ROGUE_DATA, this.onGetData, this);
p.MessageCenter.on(l.HttpConst.START_ROGUE_EXPLORE, this.onEnter, this);
p.MessageCenter.on(l.HttpConst.END_ROGUE_EXPLORE, this.onLeave, this);
p.MessageCenter.on(l.HttpConst.LAST_TIME_ROGUE_EXPLORE, this.onHistoryEnter, this);
p.MessageCenter.on(l.HttpConst.ROGUE_BUY_STORE, this.onStoreBuy, this);
p.MessageCenter.on(l.HttpConst.ROGUE_STORE_TRUNK_END, this.onStoreTrunkEnd, this);
p.MessageCenter.on(l.HttpConst.ROGUE_EVENT_OPTION, this.onEventOption, this);
p.MessageCenter.on(l.HttpConst.ROGUE_OUTFITTING, this.onOutfitting, this);
p.MessageCenter.on(l.HttpConst.RG_GET_SHOP_DATA, this.onGetShopData, this);
p.MessageCenter.on(l.HttpConst.RG_SHOP_BY_ITEM, this.onShopBuy, this);
p.MessageCenter.on(l.HttpConst.RG_EQUIP_UPGRADE, this.onEquipUpgrade, this);
p.MessageCenter.on(l.HttpConst.TEMPORARILY_ROGUE, this.onTemporarilyLeave, this);
p.MessageCenter.on(l.HttpConst.ROGUE_REFRESH_VALUABLES, this.onRefreshOutfitting, this);
p.MessageCenter.on(l.HttpConst.BUY_AWARDS_COUNT, this.onBuyTime, this);
p.MessageCenter.on(l.HttpConst.ROGUE_STORE_REFRESH, this.onStoreRefresh, this);
p.MessageCenter.on(l.HttpConst.ROGUE_BUY_GOLD_STORE, this.onBuyGoldStore, this);
p.MessageCenter.on(l.HttpConst.ROGUE_GOLD_STORE_REFRESH, this.onGoldStoreRefresh, this);
p.MessageCenter.on(l.HttpConst.ROGUE_GATHER_ITEMS, this.onGatherItems, this);
p.MessageCenter.on(l.HttpConst.ROGUE_SELL_STORE, this.onSellStore, this);
p.MessageCenter.on(l.HttpConst.GET_ROGUE_EXCHANGE_GOODS, this.onGetCastOrSellData, this);
p.MessageCenter.on(l.HttpConst.ROGUE_EXCHANGE_GOODS, this.onCast, this);
p.MessageCenter.on(l.HttpConst.ROGUE_TIANJIESHI_SELL_STORE, this.onSell, this);
p.MessageCenter.on(l.HttpConst.ROGUE_LOOK_OTHER, this.onLookOther, this);
p.MessageCenter.on(l.HttpConst.ROGUE_LEAVE_HIDE_FLOOR, this.onLeaveHideFloor, this);
p.MessageCenter.on(l.HttpConst.ROGUE_INIT_OPTION, this.onChooseOption, this);
p.MessageCenter.on(l.HttpConst.ROGUE_START_TURN_REFRESH, this.onRefreshStartOptions, this);
p.MessageCenter.on(l.HttpConst.ROGUE_ENTER_FLOOR, this.onEnterMap, this);
p.MessageCenter.on(l.HttpConst.ROGUE_GET_TALENT_DATA, this.onGetTalentData, this);
p.MessageCenter.on(l.HttpConst.ROGUE_TALENT_UPLV, this.onTalentUpgrade, this);
p.MessageCenter.on(l.HttpConst.ROGUE_TALENT_RESET, this.onResetTalent, this);
p.MessageCenter.on(l.HttpConst.ROGUE_GET_HONOR, this.onGetRogueHonorData, this);
p.MessageCenter.on(l.HttpConst.ROGUE_HONOR_RANK, this.onGetRogueHonorRankList, this);
p.MessageCenter.on(l.HttpConst.ROGUE_RECEIVE_HONOR, this.onReceiveRankReward, this);
p.MessageCenter.on(l.HttpConst.ROGUE_HONOR_WEEK_REWARD, this.onReceiveWeekReward, this);
p.MessageCenter.on(l.HttpConst.ROGUE_GET_HONOR_RED, this.onGetHonorRed, this);
p.MessageCenter.on(l.HttpConst.ROGUE_GET_RANK_REWARD, this.onGetRankReward, this);
p.MessageCenter.on(l.HttpConst.ROGUE_SEASON_TOP_DATA, this.onGetRankNpcs, this);
p.MessageCenter.on(l.HttpConst.ROGUE_FIND_OTHER_ID, this.onGetRoguePlayerData, this);
p.MessageCenter.on(l.HttpConst.ROGUE_PVE_BATTLE_END, this.onRoguePvEBattleEnd, this);
p.MessageCenter.on(l.HttpConst.ROGUE_PVP_BATTLE_END, this.onRoguePvPBattleEnd, this);
p.MessageCenter.on(l.HttpConst.SERVER_ROGUE_NPC_BATTLE_END, this.onRogueMpPvPBattleEnd, this);
p.MessageCenter.on(l.HttpConst.ROGUE_PVE_BATTLE_RESULT, this.onRoguePvEBattleEnd, this);
p.MessageCenter.on(l.HttpConst.USE_TREASURE, this.onUseTreasure, this);
p.MessageCenter.on(l.HttpConst.ROGUE_FLOOR_BUFF, this.onSelectBuff, this);
p.MessageCenter.on(d.EvName.SCENE_CHANGED, this.onSceneCh, this);
p.MessageCenter.on(L.HttpConst3.RG_CHOOSE_USEITEM_AWARD, this.onChooseItemAward, this);
};
t.prototype.reqChooseItemAward = function(t, e) {
h.NetMgr.http.sendRequest(L.HttpConst3.RG_CHOOSE_USEITEM_AWARD, {
itemID: t,
cData: e
});
};
t.prototype.onChooseItemAward = function(t, e) {
if (1 == e.eRet) {
e.chooseID;
y.default.addShowRewardUI1(e.cData);
var o = [];
for (var i in e.cData) o.push({
itemId: parseInt(i),
numbers: e.cData[i]
});
this.checkUpdateEquips(e);
p.MessageCenter.dispatch(d.EvName.REWARD_ITEM, o);
p.MessageCenter.dispatch(d.EvName.USE_NEW_ITEM_EVENT, e);
}
};
t.prototype.leaveHideFloor = function() {
h.NetMgr.http.sendRequest(l.HttpConst.ROGUE_LEAVE_HIDE_FLOOR);
};
t.prototype.onLeaveHideFloor = function(t, e) {
if (1 == e.eRet) {
this.mapData = e.mapData.md;
p.MessageCenter.dispatch(d.EvName.ROGUE_ENTER_NEXT);
var o = e.currentMapData;
this.nowTrunkData = o.td;
this.hpId = this.nowTrunkData.hpId;
this.isHide = 0 != e.isHide;
this.mapData2 = e.mapData2.md;
this.passPoints2 = e.mapData2.ps;
this.setExsData();
this.pointId = this.nowTrunkData.pId;
u.RoleOtherInfo.roguePoint = this.nowTrunkData.pId;
this.floor = o.f;
this.passPoints = o.ps;
this.spWalkObj = e.trEffectNum;
this.isRobbed = 1 == o.ir;
this.isPvP = !!o.hasOwnProperty("isPvP") && o.isPvP > 0;
this.nextState = this.isPassPoint();
b.RogueMgr.clearAllPop();
b.RogueMgr.enterMap();
e.hasOwnProperty("delTaskIds") && v.TaskModel.clearRogueTaskData(e.delTaskIds);
this.showBusinessmanTip();
this.floorBuffId = o.fbs;
this.floorBuffIds = o.fbz;
}
};
t.prototype.selectBuff = function(t) {
h.NetMgr.http.sendRequest(l.HttpConst.ROGUE_FLOOR_BUFF, {
index: t
});
};
t.prototype.onSelectBuff = function(t, e) {
if (1 == e.eRet) {
this.floorBuffId = e.currentMapData.fbs;
p.MessageCenter.dispatch(d.EvName.ROGUE_SELECT_BUFF);
}
};
t.prototype.useTreasure = function(t) {
h.NetMgr.http.sendRequest(l.HttpConst.USE_TREASURE, {
id: t
});
};
t.prototype.onUseTreasure = function(t, e) {
1 == e.eRet && g.RogueUtil.showEliminate(e.clearElites[0]);
};
t.prototype.lookOther = function(t) {
h.NetMgr.http.sendRequest(l.HttpConst.ROGUE_LOOK_OTHER, {
otherID: t
});
};
t.prototype.onLookOther = function(t, e) {
1 == e.eRet && s.default.prefabs.load("comUI/RoleInfoUI", cc.Prefab, function(t, o) {
var s = cc.instantiate(o);
i.PopUpMgr.addPopUp(s, R.LayerMgr.popUpLayer, 1, !0);
s.addComponent("RankRoleInfo").showRoleInfo(e, 1, 0);
});
};
t.prototype.sell = function(t, e) {
h.NetMgr.http.sendRequest(l.HttpConst.ROGUE_TIANJIESHI_SELL_STORE, {
shopId: t,
num: e
});
};
t.prototype.onSell = function(t, e) {
if (1 == e.eRet) {
e.rewardArray && Object.keys(e.rewardArray).length > 0 && y.default.addShowRewardUI1(e.rewardArray);
p.MessageCenter.dispatch(d.EvName.ROGUE_EXCHANGE);
}
};
t.prototype.cast = function(t, e, o) {
h.NetMgr.http.sendRequest(l.HttpConst.ROGUE_EXCHANGE_GOODS, {
shopId: t,
books: e,
coins: o,
hp: this.entity.hp.remaining,
hplmt: this.entity.hp.limit,
hpfinalValue: this.entity.hp.finalValue
});
};
t.prototype.onCast = function(t, e) {
if (1 == e.eRet) {
p.MessageCenter.dispatch(d.EvName.ROGUE_CAST);
this.checkUpdateEquips(e);
b.RogueMgr.addAllReward(e);
b.RogueMgr.showAllPop();
}
};
t.prototype.getSellData = function() {
this.getCastOrSellData(2);
};
t.prototype.getCastData = function() {
this.getCastOrSellData(1);
};
t.prototype.getCastOrSellData = function(t) {
this.castOrSellType = t;
h.NetMgr.http.sendRequest(l.HttpConst.GET_ROGUE_EXCHANGE_GOODS, {
type: t
});
};
t.prototype.setSellData = function(t) {
this.sellItemArr = [];
this.sellTreasureArr = [];
for (var e in t) {
var o = c.getItem(parseInt(e), "rogue_store");
1 == o.item[0] ? this.sellItemArr.push({
storeId: parseInt(e),
itemId: o.item[1],
costNum: t[e][0]
}) : 2 == o.item[0] && this.sellTreasureArr.push({
storeId: parseInt(e),
treasureId: o.item[1],
costNum: t[e][0]
});
}
};
t.prototype.onGetCastOrSellData = function(t, e) {
if (1 == e.eRet) if (1 == this.castOrSellType) {
this.castData = e.exchangeData;
g.RogueUtil.showCast();
} else if (2 == this.castOrSellType) {
this.setSellData(e.exchangeData);
g.RogueUtil.showSell();
}
};
t.prototype.sellStore = function(t, e) {
h.NetMgr.http.sendRequest(l.HttpConst.ROGUE_SELL_STORE, {
shopId: t,
num: e
});
};
t.prototype.onSellStore = function(t, e) {
1 == e.eRet && this.onStore(e);
};
t.prototype.gatherItems = function(t) {
this.gatherId = t;
h.NetMgr.http.sendRequest(l.HttpConst.ROGUE_GATHER_ITEMS, {
hp: this.entity.hp.remaining,
hplmt: this.entity.hp.limit,
hpfinalValue: this.entity.hp.finalValue
});
};
t.prototype.onGatherItems = function(t, e) {
if (1 == e.eRet) {
this.nowTrunkData = e.currentMapData.td;
this.checkUpdateEquips(e);
e.rewardArray && Object.keys(e.rewardArray).length > 0 && y.default.addShowRewardUI1(e.rewardArray);
e.rewardTreasure && Object.keys(e.rewardTreasure).length > 0 && g.RogueUtil.showRewardTreasure(e.rewardTreasure);
b.RogueMgr.setGatherInvisible(this.gatherId);
}
};
t.prototype.goldStoreRefresh = function() {
h.NetMgr.http.sendRequest(l.HttpConst.ROGUE_GOLD_STORE_REFRESH);
};
t.prototype.onGoldStoreRefresh = function(t, e) {
if (1 == e.eRet) {
this.nowTrunkData = e.currentMapData.td;
this.setGoldExData();
p.MessageCenter.dispatch(d.EvName.ROGUE_GOLD_STORE_REFRESH);
}
};
t.prototype.buyGoldStore = function(t, e) {
h.NetMgr.http.sendRequest(l.HttpConst.ROGUE_BUY_GOLD_STORE, {
shopId: t,
num: e
});
};
t.prototype.onBuyGoldStore = function(t, e) {
if (1 == e.eRet) {
this.nowTrunkData = e.currentMapData.td;
this.setGoldExData();
y.default.addShowRewardUI1(e.rewardArray);
p.MessageCenter.dispatch(d.EvName.ROGUE_GOLD_EXCHANGE);
}
};
t.prototype.storeRefresh = function() {
h.NetMgr.http.sendRequest(l.HttpConst.ROGUE_STORE_REFRESH);
};
t.prototype.onStoreRefresh = function(t, e) {
if (1 == e.eRet) {
this.nowTrunkData = e.currentMapData.td;
this.setExData();
p.MessageCenter.dispatch(d.EvName.ROGUE_STORE_REFRESH);
} else 9 == e.eRet && n.default.show(a.getText(7335));
};
t.prototype.buyTime = function() {
h.NetMgr.http.sendRequest(l.HttpConst.BUY_AWARDS_COUNT);
};
t.prototype.onBuyTime = function(t, e) {
if (1 == e.eRet) {
this.buyAwardsCount = e.buyAwardsCount;
p.MessageCenter.dispatch(d.EvName.ROGUE_BUY_TIME);
}
};
t.prototype.refreshOutfitting = function() {
h.NetMgr.http.sendRequest(l.HttpConst.ROGUE_REFRESH_VALUABLES);
};
t.prototype.onRefreshOutfitting = function(t, e) {
if (1 == e.eRet) {
this.nowTrunkData = e.currentMapData.td;
this.refreshCZPrice = e.refreshCZPrice;
p.MessageCenter.dispatch(d.EvName.ROGUE_REFRESH_OUTFITTING);
}
};
t.prototype.temporarilyLeave = function() {
h.NetMgr.http.sendRequest(l.HttpConst.TEMPORARILY_ROGUE);
};
t.prototype.onTemporarilyLeave = function(t, e) {
if (1 == e.eRet) {
b.RogueMgr.leave();
_.UserModel.moveMode = m.RogueRoleModel.protoMode;
}
};
t.prototype.equipUpgrade = function(t) {
var e = {
id: t,
hpLimit: this.entity.hp.limit,
hpRemaining: this.entity.hp.remaining,
hpfinalValue: this.entity.hp.finalValue
};
h.NetMgr.http.sendRequest(l.HttpConst.RG_EQUIP_UPGRADE, e);
};
t.prototype.onEquipUpgrade = function(t, e) {
if (1 == e.eRet) {
n.default.show(a.getText(4687));
this.checkUpdateEquips(e);
}
};
t.prototype.shopBuy = function(t, e) {
h.NetMgr.http.sendRequest(l.HttpConst.RG_SHOP_BY_ITEM, {
id: t,
itemNum: e
});
};
t.prototype.setShopData = function(t) {
for (var e = 0; e < this.shopData.length; e++) {
var o = this.shopData[e];
if (o.id == t.id) {
o.buyCount = t.buyCount;
break;
}
}
};
t.prototype.onShopBuy = function(t, e) {
if (1 == e.eRet) {
this.setShopData(e);
e.rewardArray && !cc.js.isEmptyObject(e.rewardArray) && y.default.addShowRewardUI1(e.rewardArray);
p.MessageCenter.dispatch(d.EvName.ROGUE_SHOP_BUY);
if (e.titleID && e.titleID > 0) {
var o = e.titleID, i = e.expireTime, s = {};
s[o] = i;
E.AchieveModel.showTitleReward([ o ]);
E.AchieveModel.setAchieveData(s);
}
}
};
t.prototype.getShopData = function() {
h.NetMgr.http.sendRequest(l.HttpConst.RG_GET_SHOP_DATA);
};
t.prototype.sortShopData = function() {
this.shopData.sort(function(t, e) {
return t.id <= e.id;
});
this.shopData.sort(function(t, e) {
return t.refresh <= e.refresh;
});
};
t.prototype.onGetShopData = function(t, e) {
if (1 == e.eRet) {
this.shopData = e.shop;
this.lastSeasonRank = e.rank;
this.shopEndTime = e.endTime;
this.reputationLevelId = e.reputationLevelId;
this.sortShopData();
g.RogueUtil.showShop();
} else 2 == e.eRet && n.default.show(a.getText(6003739));
};
t.prototype.outfitting = function(t) {
h.NetMgr.http.sendRequest(l.HttpConst.ROGUE_OUTFITTING, {
index: t
});
};
t.prototype.onOutfitting = function(t, e) {
if (1 == e.eRet) {
this.nowTrunkData = e.currentMapData.td;
var o = this.getNpcByName(1);
o || (o = this.getNpcByName(99));
o && o.showRewardBox();
b.RogueMgr.isHaveType(b.RogueMgr.showType.outfitting) && (this.isHaveOutfitting() || b.RogueMgr.removePop(b.RogueMgr.showType.outfitting));
e.booksObj && this.setBookData(e.booksObj);
b.RogueMgr.addAllReward(e);
b.RogueMgr.showAllPop();
}
};
t.prototype.eventOption = function(t) {
var e = f.RogueRoleInfo.entity;
h.NetMgr.http.sendRequest(l.HttpConst.ROGUE_EVENT_OPTION, {
index: t,
curHp: e.hp.remaining,
curMp: e.mp.remaining,
hpfinalValue: e.hp.finalValue,
maxmpLimit: e.mp.limit,
maxhpLimit: e.hp.limit
});
};
t.prototype.onEventOption = function(t, e) {
if (1 == e.eRet) {
this.checkUpdateEquips(e);
this.nowTrunkData = e.currentMapData.td;
this.passPoints = e.currentMapData.ps;
if (1 == this.nowTrunkData.fs) I.BattleMgr.startRoguePVEFight({
npcID: this.nowTrunkData.n
}); else {
e.booksObj && this.setBookData(e.booksObj);
if (e.mapData2) {
this.mapData2 = e.mapData2.md;
this.passPoints2 = e.mapData2.ps;
}
this.isHaveOutfitting() && b.RogueMgr.addPop(b.RogueMgr.showType.outfitting);
b.RogueMgr.addAllReward(e);
this.nextState = this.canGoNext();
b.RogueMgr.addCrossEnd(e.index);
b.RogueMgr.addAdventure();
b.RogueMgr.showAllPop();
}
var o = this.getNpcByName(1);
o && o.showRewardBox();
}
};
t.prototype.storeTrunkEnd = function() {
h.NetMgr.http.sendRequest(l.HttpConst.ROGUE_STORE_TRUNK_END);
};
t.prototype.onStoreTrunkEnd = function(t, e) {
if (1 == e.eRet) {
this.nowTrunkData = e.currentMapData.td;
this.passPoints = e.currentMapData.ps;
this.nextState = this.canGoNext();
if (e.mapData2) {
this.mapData2 = e.mapData2.md;
this.passPoints2 = e.mapData2.ps;
}
var o = this.getNpcByName(1);
o && o.showRewardBox();
this.checkUpdateEquips(e);
b.RogueMgr.addAdventure();
b.RogueMgr.showAllPop();
}
};
t.prototype.storeBuy = function(t, e) {
h.NetMgr.http.sendRequest(l.HttpConst.ROGUE_BUY_STORE, {
shopId: t,
num: e,
hp: this.entity.hp.remaining,
hplmt: this.entity.hp.limit,
hpfinalValue: this.entity.hp.finalValue
});
};
t.prototype.setBookData = function(t) {
for (var e in t) this.bookData[e] = t[e];
};
t.prototype.onStore = function(t) {
this.nowTrunkData = t.currentMapData.td;
this.checkUpdateEquips(t);
this.setExData();
t.booksObj && this.setBookData(t.booksObj);
b.RogueMgr.addAllReward(t);
b.RogueMgr.showAllPop();
p.MessageCenter.dispatch(d.EvName.ROGUE_EXCHANGE);
};
t.prototype.onStoreBuy = function(t, e) {
1 == e.eRet && this.onStore(e);
};
t.prototype.setExsData = function() {
this.setGoldExData();
this.setExData();
};
t.prototype.setGoldExData = function() {
var t = this.nowTrunkData.gb, e = [];
if (t) for (var o in t) e.push({
id: parseInt(o),
buyNum: t[o]
});
this.goldExData = e;
this.goldExChangeTime = this.nowTrunkData.gbn;
};
t.prototype.setExData = function() {
var t = this.nowTrunkData.ed;
this.exBuyData = [];
this.exSellItemArr = [];
this.exSellTreasureArr = [];
this.exSilverData = null;
if (t) for (var e in t) {
var o = c.getItem(parseInt(e), "rogue_store");
o && (1 == o.type ? this.exBuyData.push({
id: parseInt(e),
costNum: t[e][0],
buyNum: t[e][1]
}) : 4 == o.type ? 1 == o.item[0] ? this.exSellItemArr.push({
storeId: parseInt(e),
itemId: o.item[1],
costNum: t[e][0]
}) : 2 == o.item[0] && this.exSellTreasureArr.push({
storeId: parseInt(e),
treasureId: o.item[1],
costNum: t[e][0]
}) : 5 == o.type && (this.exSilverData = {
id: parseInt(e),
costNum: t[e][0],
buyNum: t[e][1]
}));
}
};
Object.defineProperty(t.prototype, "entity", {
get: function() {
return f.RogueRoleInfo.entity ? f.RogueRoleInfo.entity : null;
},
enumerable: !1,
configurable: !0
});
t.prototype.setEnterData = function(t) {
m.RogueRoleModel.protoMode = _.UserModel.moveMode;
_.UserModel.moveMode = 0;
this.butlerId = t.helperId ? t.helperId : 0;
this.placeId = t.placeId;
this.isHide = 0 != t.isHide;
this.mapData = t.mapData.md;
this.mapData2 = t.mapData2.md;
this.passPoints2 = t.mapData2.ps;
this.nowTrunkData = t.mapData.td;
this.floor = t.mapData.f;
this.hpId = this.nowTrunkData.hpId;
this.floorBuffId = t.mapData.fbs;
this.floorBuffIds = t.mapData.fbz;
this.eliteMap = t.mapData.mded;
this.pointId = this.nowTrunkData.pId;
u.RoleOtherInfo.roguePoint = this.nowTrunkData.pId;
this.isPvP = !!t.mapData.hasOwnProperty("isPvP") && t.mapData.isPvP > 0;
this.setExsData();
this.passPoints = t.mapData.ps;
this.score = t.mapData.s;
this.isRobbed = 1 == t.mapData.ir;
this.nextState = this.canGoNext();
m.RogueRoleModel.updatePlayerData(t.playerData, this.difficulty);
this.initState = t.initState;
this.initData = t.initData;
this.playerData = t.playerData;
this.bookData = t.playerData.books;
this.refreshCZPrice = t.refreshCZPrice;
this.refreshLimitNum = t.refreshLimitNum;
this.tiaoxiangId = t.rgTXId;
this.startBookNum = t.startBookNum;
this.spWalkObj = t.playerData.trEffectNum;
};
t.prototype.historyEnter = function() {
h.NetMgr.http.sendRequest(l.HttpConst.LAST_TIME_ROGUE_EXPLORE);
};
t.prototype.onHistoryEnter = function(t, e) {
if (1 == e.eRet) {
this.setEnterData(e);
this.nowTrunkData.pId > 0 && this.showBusinessmanTip();
b.RogueMgr.enter();
i.PopUpMgr.cleanup();
p.MessageCenter.dispatch(d.EvName.ON_HOOK_BG_CLOSE);
1 != this.nowTrunkData.fs || this.isPassPoint() || this.getTrunkType() != this.trunkType.businessman && this.getTrunkType() != this.trunkType.event || I.BattleMgr.startRoguePVEFight({
npcID: this.nowTrunkData.n
});
g.RogueUtil.isShowSelectBuff() && g.RogueUtil.showSelectBuff();
}
};
t.prototype.leaveNet = function() {
h.NetMgr.http.sendRequest(l.HttpConst.END_ROGUE_EXPLORE);
};
t.prototype.showEvaluation = function(t) {
var e = t.endData;
if (cc.js.isEmptyObject(e)) r.GSceneMgr.mode == r.GSceneMgr.modeMap.rogue && b.RogueMgr.leave(); else {
this.endData = e;
g.RogueUtil.showEvaluation();
if (t.hasOwnProperty("reputationLevelId") && c.getItem(t.reputationLevelId, "rogue_reputation")) {
var o = u.RoleOtherInfo.rogueRank;
u.RoleOtherInfo.rogueRank = t.reputationLevelId;
s.default.prefabs.load("rogue/glory/RogueGloryUp", cc.Prefab, function(t, e) {
var s = cc.instantiate(e), n = s.addComponent("RogueGloryUp");
i.PopUpMgr.addPopUp(s, R.LayerMgr.topLayer);
n.setRank(o, u.RoleOtherInfo.rogueRank);
});
}
}
};
t.prototype.onLeave = function(t, e) {
if (1 == e.eRet) {
this.showEvaluation(e);
e.hasOwnProperty("delTaskIds") && v.TaskModel.clearRogueTaskData(e.delTaskIds);
m.RogueRoleModel.clearTipData();
_.UserModel.moveMode = m.RogueRoleModel.protoMode;
}
};
t.prototype.enter = function(t) {
h.NetMgr.http.sendRequest(l.HttpConst.START_ROGUE_EXPLORE, {
levelId: t
});
};
t.prototype.onEnter = function(t, e) {
if (1 == e.eRet) {
this.difficulty = e.levelId;
this.setEnterData(e);
b.RogueMgr.enter();
b.RogueMgr.clearAllPop();
i.PopUpMgr.cleanup();
p.MessageCenter.dispatch(d.EvName.ON_HOOK_BG_CLOSE);
}
};
t.prototype.getRogueData = function(t) {
void 0 === t && (t = !1);
if (S.MadUtilsTS.isShowRogue()) {
this.isIdle = t;
h.NetMgr.http.sendRequest(l.HttpConst.GET_ROGUE_DATA);
} else n.default.show(a.getText(6003817));
};
t.prototype.onGetData = function(t, e) {
if (1 == e.eRet) {
this.difficulty = e.levelId;
this.floor = e.floor;
this.pointId = e.pointId;
this.remainEnterTime = e.enterCount;
this.unlockDifficultys = e.unlockLevelIds;
this.haveHistory = 1 == e.isRecord;
this.buyAwardsCount = e.buyAwardsCount;
this.showTalentTip = e.isTalentUpLv;
this.season = e.rgSeason;
this.tiaoxiangId = e.rgTXId;
this.seasonEnd = e.endTime;
this.open();
} else 0 == e.eRet ? n.default.show(a.getText(1093)) : 3 == e.eRet && n.default.show(a.getText(6002264));
};
t.prototype.reqChooseOption = function(t, e) {
var o = {
type: t,
optionId: e
};
if (2 == t) {
f.RogueRoleInfo.initBaseData();
f.RogueRoleInfo.setBaseHpAndMp(e, this.difficulty);
o.hpLimit = this.entity.hp.limit;
o.hpRemaining = this.entity.hp.remaining;
o.mpRemaining = this.entity.mp.remaining;
o.hpfinalValue = this.entity.hp.finalValue;
o.inser = T.SServerFightModel.curSeverID;
o.channel = cc.sys.isNative ? 1 : 2;
}
h.NetMgr.http.sendRequest(l.HttpConst.ROGUE_INIT_OPTION, o);
};
t.prototype.onChooseOption = function(t, e) {
if (1 == e.eRet) {
e.hasOwnProperty("currentMapData") && (this.nowTrunkData = e.currentMapData.td);
if (e.placeId > 0) {
this.placeId = e.placeId;
this.nextState = this.canGoNext();
var o = this.getNpcByName(99);
o && o.showRewardBox();
}
this.initState = e.initState;
this.initData = e.initData;
e.hasOwnProperty("equipObj") && f.RogueRoleInfo.parseEqData(e.equipObj);
this.checkUpdateEquips(e);
e.hasOwnProperty("booksObj") && this.setBookData(e.booksObj);
if (e.hasOwnProperty("WeapToSkill")) for (var i in e.WeapToSkill) {
var s = parseInt(e.WeapToSkill[i]);
f.RogueRoleInfo.sType2SkillIDDic[i] = s;
this.entity.setEquippedSkill(i, s);
}
this.entity.hp.init();
this.entity.mp.init();
this.placeId > 0 ? m.RogueRoleModel.reqSyncWaitData([]) : p.MessageCenter.dispatch(d.EvName.SELECT_NEXT_INIT);
} else if (0 == e.eRet) n.default.show(a.getText(1093)); else {
var r = {
2: "出现异常",
3: "未完成前置任务",
4: "初始状态不对应",
5: "没有这个选项",
6: "身份配置表找不到"
};
r.hasOwnProperty(e.eRet) && cc.log(r[e.eRet]);
}
};
t.prototype.reqRefreshInitOptions = function() {
h.NetMgr.http.sendReqWithMask(l.HttpConst.ROGUE_START_TURN_REFRESH);
};
t.prototype.onRefreshStartOptions = function(t, e) {
if (1 == e.eRet) {
this.initData = e.initData;
this.startBookNum = e.startBookNum;
p.MessageCenter.dispatch(d.EvName.ROGUE_REFRESH_START);
}
};
t.prototype.checkInitRewards = function() {
this.isHaveOutfitting() && b.RogueMgr.addPop(b.RogueMgr.showType.outfitting);
b.RogueMgr.showAllPop();
};
Object.defineProperty(t.prototype, "nextState", {
get: function() {
return this._nextState;
},
set: function(t) {
var e;
this._nextState = t;
var o = null === (e = this.floorNpc) || void 0 === e ? void 0 : e.node;
o && (g.RogueUtil.isHideLast() ? o.active = !1 : o.active = this._nextState);
this.setHiddenNpc();
},
enumerable: !1,
configurable: !0
});
t.prototype.setHiddenNpc = function() {
if (this.nowTrunkData) {
this.hId = this.nowTrunkData.hId;
if (this.hiddenNpc && this.hiddenNpc.node) {
if (this.hiddenNpc.getNpcID() <= 0 && this.hId > 0) {
var t = c.getItem(this.hId, "rogue_hidden");
this.hiddenNpc.setNpcID(t.npcid[0]);
b.RogueMgr.addHidden();
}
this.hiddenNpc.node.active = this.hId > 0;
}
}
};
t.prototype.toNextFloor = function() {
this.nextState && this.openMap();
};
t.prototype.openMap = function() {
var t = this;
s.default.prefabs.load("rogue/stage/RogueMapUI", cc.Prefab, function(e, o) {
var s = cc.instantiate(o), n = s.addComponent("RogueMapUI");
t._mapSc = n;
i.PopUpMgr.addPopUp(s);
});
};
t.prototype.cleanMapUI = function() {
this._mapSc = null;
};
t.prototype.chooseMap = function(t, e) {
h.NetMgr.http.sendRequest(l.HttpConst.ROGUE_ENTER_FLOOR, {
pointId: t,
isHide: e
});
};
t.prototype.reqGetTalentData = function() {
h.NetMgr.http.sendRequest(l.HttpConst.ROGUE_GET_TALENT_DATA, {});
};
t.prototype.onGetTalentData = function(t, e) {
if (1 == e.eRet) if (e.isInMap) n.default.show(a.getText(6003686)); else {
this.season = e.rgSeason;
s.default.prefabs.load("rogue/RogueTalentUI", cc.Prefab, function(t, o) {
var s = cc.instantiate(o), n = s.addComponent("RogueTalentUI");
i.PopUpMgr.addPopUp(s);
n.setData(e);
});
}
};
t.prototype.openTalent = function() {
s.default.prefabs.load("rogue/RogueTalentUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("RogueTalentUI");
i.PopUpMgr.addPopUp(o);
});
};
t.prototype.reqTalentUpgrade = function(t) {
h.NetMgr.http.sendRequest(l.HttpConst.ROGUE_TALENT_UPLV, {
talentId: t
});
};
t.prototype.onTalentUpgrade = function(t, e) {
if (1 == e.eRet) {
p.MessageCenter.dispatch(d.EvName.UPDATE_ROGUE_TALENT, e);
p.MessageCenter.dispatch(d.EvName.ROGUE_SHOW_TALENT_TIP, e.isTalentUpLv);
this.showTalentTip = e.isTalentUpLv;
}
};
t.prototype.reqResetTalent = function() {
h.NetMgr.http.sendRequest(l.HttpConst.ROGUE_TALENT_RESET, {});
};
t.prototype.onResetTalent = function(t, e) {
if (1 == e.eRet) {
p.MessageCenter.dispatch(d.EvName.UPDATE_ROGUE_TALENT, e);
p.MessageCenter.dispatch(d.EvName.ROGUE_SHOW_TALENT_TIP, !0);
} else 10 == e.eRet && P.StoreModel.openChargeList();
};
t.prototype.reqReceiveWeekReward = function() {
h.NetMgr.http.sendRequest(l.HttpConst.ROGUE_HONOR_WEEK_REWARD, {});
};
t.prototype.onReceiveWeekReward = function(t, e) {
if (1 == e.eRet) {
y.default.addShowRewardUI1(e.rewardArray, 0, {});
p.MessageCenter.dispatch(d.EvName.ROGUE_GOT_WEEK_REWARD, e);
}
};
t.prototype.reqGetHonorRed = function() {
h.NetMgr.http.sendRequest(l.HttpConst.ROGUE_GET_HONOR_RED, {});
};
t.prototype.onGetHonorRed = function(t, e) {
1 == e.eRet && p.MessageCenter.dispatch(d.EvName.ROGUE_GOT_HONOR_RED, e);
};
t.prototype.reqGetRankReward = function(t) {
h.NetMgr.http.sendRequest(l.HttpConst.ROGUE_GET_RANK_REWARD, {
seasonId: t
});
};
t.prototype.onGetRankReward = function(t, e) {
if (1 == e.eRet) {
e.rewardArray && !cc.js.isEmptyObject(e.rewardArray) && y.default.addShowRewardUI1(e.rewardArray, 0, {});
p.MessageCenter.dispatch(d.EvName.ROGUE_GOT_RANK_REWARD, e);
if (e.titleID && e.titleID > 0) {
var o = e.titleID, i = e.expireTime, s = {};
s[o] = i;
E.AchieveModel.setAchieveData(s);
}
}
};
t.prototype.reqGetHonorData = function() {
h.NetMgr.http.sendRequest(l.HttpConst.ROGUE_GET_HONOR, {});
};
t.prototype.onGetRogueHonorData = function(t, e) {
if (1 == e.eRet) {
this.season = e.curSeasonId ? e.curSeasonId : 0;
p.MessageCenter.dispatch(d.EvName.GET_ROGUE_HONOR_DATA, e);
}
};
t.prototype.openRogueGlory = function() {
s.default.prefabs.load("rogue/glory/RogueGloryUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("RogueGloryUI");
i.PopUpMgr.addPopUp(o);
});
};
t.prototype.reqGetRogueHonorRankList = function() {
h.NetMgr.http.sendRequest(l.HttpConst.ROGUE_HONOR_RANK, {});
};
t.prototype.onGetRogueHonorRankList = function(t, e) {
1 == e.eRet && p.MessageCenter.dispatch(d.EvName.ROGUE_GET_GLORY_RANK_LIST, e);
};
t.prototype.openRankList = function() {
s.default.prefabs.load("rogue/glory/RogueGloryList", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("RogueGloryList");
i.PopUpMgr.addPopUp(o);
});
};
t.prototype.reqReceiveHonorReward = function(t) {
var e = {};
t && (e.id = t);
h.NetMgr.http.sendRequest(l.HttpConst.ROGUE_RECEIVE_HONOR, e);
};
t.prototype.onReceiveRankReward = function(t, e) {
if (1 == e.eRet) {
y.default.addShowRewardUI1(e.rewardArray, 0, {});
p.MessageCenter.dispatch(d.EvName.GET_ROGUE_HONOR_REWARD, e);
}
};
t.prototype.getRoguePlayer = function() {
var t = _.UserModel.getRogueAvatar();
this.pvpNpc = t;
return t;
};
t.prototype.reqGetRoguePlayer = function() {
h.NetMgr.http.sendRequest(l.HttpConst.ROGUE_FIND_OTHER_ID, {});
};
t.prototype.onGetRoguePlayerData = function(t, e) {
var o;
if (1 == e.eRet) {
var i = M.RogueUtils.getRoleData(e.roleInfo);
null === (o = this.pvpNpc) || void 0 === o || o.getComponent("RogueAvatar").refreshLook(i);
}
};
t.prototype.onEnterMap = function(t, e) {
if (1 == e.eRet) {
0 == this.isHide && 1 == e.isHide && (this.mapData = this.mapData2);
var o = e.currentMapData;
this.nowTrunkData = o.td;
this.hpId = this.nowTrunkData.hpId;
this.isHide = 0 != e.isHide;
this.mapData2 = e.mapData2.md;
this.passPoints2 = e.mapData2.ps;
this.setExsData();
this.pointId = this.nowTrunkData.pId;
u.RoleOtherInfo.roguePoint = this.nowTrunkData.pId;
this.floor = o.f;
this.passPoints = o.ps;
e.trEffectNum && (this.spWalkObj = e.trEffectNum);
this.isRobbed = 1 == o.ir;
this.isPvP = !!o.hasOwnProperty("isPvP") && o.isPvP > 0;
this.nextState = this.isPassPoint();
b.RogueMgr.clearAllPop();
e.hasOwnProperty("delTaskIds") && v.TaskModel.clearRogueTaskData(e.delTaskIds);
this.gtArr = this.nowTrunkData.hasOwnProperty("gti") ? this.nowTrunkData.gti : null;
this.gtArr && this.gtArr.length > 0 && b.RogueMgr.addAutoCollect();
this.checkUpdateEquips(e);
this.floorBuffId = o.fbs;
this.floorBuffIds = o.fbz;
this.checkEnterNext();
}
};
t.prototype.checkEnterNext = function() {
this._mapSc && cc.isValid(this._mapSc, !0) ? this._mapSc.onSelectEnd() : this.enterNext();
};
t.prototype.enterNext = function() {
b.RogueMgr.enterMap();
this.showBusinessmanTip();
!this.isHide || 1 != this.nowTrunkData.fs || this.isPassPoint() || this.getTrunkType() != this.trunkType.businessman && this.getTrunkType() != this.trunkType.event || I.BattleMgr.startRoguePVEFight({
npcID: this.nowTrunkData.n
});
g.RogueUtil.isShowSelectBuff() ? g.RogueUtil.showSelectBuff() : b.RogueMgr.showAllPop();
};
t.prototype.canGoNext = function() {
var t = this.placeId > 0;
0 != this.nowTrunkData.pId && (this.passPoints.includes(this.nowTrunkData.pId) || (t = !1));
return t;
};
t.prototype.isHaveOutfitting = function() {
return this.nowTrunkData.zd.length > 0;
};
t.prototype.onClickNpc = function() {
if (this.isPassPoint()) {
if (this.isHaveOutfitting()) {
b.RogueMgr.addPop(b.RogueMgr.showType.outfitting);
b.RogueMgr.showAllPop();
}
} else g.RogueUtil.showStart();
};
t.prototype.onRoguePvEBattleEnd = function(t, e) {
if (1 == e.eRet) {
if (e.npcID == this.nowTrunkData.n) {
if (e.endData) this.showEvaluation(e); else if (e.win) {
this.checkUpdateEquips(e);
this.isRobbed = 1 == e.currentMapData.ir;
this.nowTrunkData = e.currentMapData.td;
this.setExsData();
this.passPoints = e.currentMapData.ps;
var o = this.getTrunkType();
this.nextState = this.canGoNext();
var i = this.getNpcByName(1);
i && i.showRewardBox();
if (o == this.trunkType.battle || o == this.trunkType.pvp) b.RogueMgr.addCrossEnd(0); else if (o == this.trunkType.boss) this.showEvaluation(e); else if (o == this.trunkType.businessman) N.GoodEvilMgr.showScreenWord(a.getText(6002712)); else if (o == this.trunkType.event) {
e.booksObj && this.setBookData(e.booksObj);
this.isHaveOutfitting() && b.RogueMgr.addPop(b.RogueMgr.showType.outfitting);
this.nextState = this.canGoNext();
b.RogueMgr.addCrossEnd(this.nowTrunkData.eI);
}
if (e.mapData2) {
this.mapData2 = e.mapData2.md;
this.passPoints2 = e.mapData2.ps;
}
b.RogueMgr.addAllReward(e);
b.RogueMgr.addAdventure();
b.RogueMgr.showAllPop();
g.RogueUtil.isHideLast() && 0 == c.getItem(this.hId, "rogue_hidden").back && this.leaveHideFloor();
}
} else e.win && p.MessageCenter.dispatch(d.EvName.FIGHT_TASK_DATA_SET, {
win: e,
npcId: e.npcID,
fightObj: null
});
e.hasOwnProperty("delTaskIds") && v.TaskModel.clearRogueTaskData(e.delTaskIds);
} else e.eRet;
};
t.prototype.onRoguePvPBattleEnd = function(t, e) {
if (1 == e.eRet) {
e.hasOwnProperty("delTaskIds") && v.TaskModel.clearRogueTaskData(e.delTaskIds);
if (e.endData) this.showEvaluation(e); else if (e.win) {
this.checkUpdateEquips(e);
this.nowTrunkData = e.currentMapData.td;
this.setGoldExData();
this.passPoints = e.currentMapData.ps;
this.nextState = this.canGoNext();
b.RogueMgr.addCrossEnd(0);
if (e.mapData2) {
this.mapData2 = e.mapData2.md;
this.passPoints2 = e.mapData2.ps;
}
b.RogueMgr.addAllReward(e);
p.MessageCenter.dispatch(d.EvName.ROGUE_PVP_END);
b.RogueMgr.addAdventure();
b.RogueMgr.showAllPop();
}
} else e.eRet;
};
t.prototype.onRogueMpPvPBattleEnd = function(t, e) {
1 == e.eRet && e.win && p.MessageCenter.dispatch(d.EvName.FIGHT_TASK_DATA_SET, {
win: e,
npcId: e.npcID,
fightObj: null
});
};
t.prototype.destroy = function() {
this.ranks = null;
this.nowTrunkData = null;
this.hId = 0;
this.nextState = !1;
};
t.prototype.getTrunkId = function() {
for (var t = this.mapData[this.floor], e = 1, o = 0; o < t.length; o++) for (var i in t[o]) if (this.pointId.toString() == i) {
e = t[o][i];
break;
}
return e;
};
t.prototype.getTrunkType = function() {
return c.getItem(this.getTrunkId(), "Rogue_trunk").type;
};
t.prototype.isUnlockDifficulty = function(t) {
for (var e = 0; e < this.unlockDifficultys.length; e++) if (t == this.unlockDifficultys[e]) return !0;
return !1;
};
t.prototype.open = function() {
var t;
t = this.haveHistory ? "RogueHistoryEntranceUI" : "RogueEntranceUI";
g.RogueUtil.show("rogue/entrance/" + t);
};
t.prototype.isPassPoint = function() {
return 0 == this.pointId ? this.placeId > 0 : this.pointId > 0 && this.passPoints.includes(this.pointId);
};
t.prototype.isHaveBook = function(t) {
var e = !1;
for (var o in this.bookData) if (t == parseInt(o)) {
e = !0;
break;
}
return e;
};
t.prototype.getBookNum = function(t) {
var e = 0;
for (var o in this.bookData) if (t == parseInt(o)) {
e = this.bookData[o];
break;
}
return e;
};
t.prototype.showBusinessmanTip = function() {
this.isRobbed && this.getTrunkType() == this.trunkType.businessman && 0 == this.nowTrunkData.n && n.default.show(a.getText(6002706));
};
t.prototype.setAdvPoint = function(t, e) {
this.advPs[t] = e;
};
t.prototype.setNpc = function(t, e) {
this.npcs[t] = e;
};
t.prototype.removeNpc = function(t) {
delete this.npcs[t];
};
t.prototype.getNpcByName = function(t) {
return this.npcs.hasOwnProperty(t) && cc.isValid(this.npcs[t]) ? this.npcs[t] : null;
};
t.prototype.cleanMap = function() {
this.advPs = {};
this.npcs = {};
this.pvpNpc = null;
};
t.prototype.checkUpdateEquips = function(t) {
if (t.hasOwnProperty("equipments")) {
var e = [];
for (var o in t.equipments) {
var i = t.equipments[o];
f.RogueRoleInfo.equipments[o] = i;
var s = f.RogueRoleInfo.getEquipmentInfo(i), n = c.getItem(s.id, "item");
1 != n.EquipType || e.includes(s.id) || e.push(s.id);
f.RogueRoleInfo.entity.putOffEquipment(n.EquipType);
var r = {
id: s.id,
type: s.type,
itemID: s.itemID,
attrs: s.attrs,
numAttr: s.numAttr
};
f.RogueRoleInfo.entity.putOnEquipment(new C(r), parseInt(o));
}
p.MessageCenter.dispatch(d.EvName.UPDATE_PLAYER_EVENT);
m.RogueRoleModel.setItemChecked(e, "item");
}
if (t.hasOwnProperty("eCoins")) {
var l = 0;
for (var o in t.eCoins) l += t.eCoins[o];
l > 0 && this.popText(a.getText(6001993).replace(/\[1\]/, "" + l));
}
};
t.prototype.popText = function(t) {
var e = this.getPopText(t);
R.LayerMgr.bulletTitleLayer.addChild(e);
return cc.tween(e).by(2, {
position: cc.v3(0, 150, 0)
}).call(function() {
e.removeFromParent();
e.destroy();
}).start();
};
t.prototype.getPopText = function(t) {
var e = new cc.Node(), o = e.addComponent(cc.Label), i = e.addComponent(cc.LabelOutline);
e.setAnchorPoint(.5, .5);
e.setPosition(0, 0);
e.color = cc.color(0, 0, 0, 255);
o.fontSize = 25;
o.string = t;
i.color = cc.color(255, 255, 255, 255);
i.width = 3;
return e;
};
t.prototype.checkTaskTips = function() {
for (var t in this.npcs) {
var e = this.npcs[t];
e || e.checkTaskTip();
}
};
t.prototype.onSceneCh = function() {
this.checkRankNpcs();
};
t.prototype.checkRankNpcs = function() {
if (this.ranks) this.showRanks(); else {
var t = r.GSceneMgr.scene.getNpcGroupByType("rank");
if (!t || cc.js.isEmptyObject(t)) return;
this.reqGetRankNpcs();
}
};
t.prototype.reqGetRankNpcs = function() {
h.NetMgr.http.sendRequest(l.HttpConst.ROGUE_SEASON_TOP_DATA, {});
};
t.prototype.onGetRankNpcs = function(t, e) {
if (1 == e.eRet) {
this.ranks = e.rankData;
this.showRanks();
}
};
t.prototype.showRanks = function() {
if (!(this.ranks.length <= 0)) {
var t = r.GSceneMgr.scene.getNpcGroupByType("rank");
if (t) for (var e = 0; e < this.ranks.length; e++) {
var o = t[e + 1];
if (o) {
var i = o.getComponent("RogueAvatar");
if (i) {
var s = this.ranks[e], n = u.RoleOtherInfo.getOtherRoleInfoData(s);
n.titleId = 200;
i.refreshLook(n);
}
}
}
}
};
t.prototype.getAutoCollects = function() {
var t = null;
if (this.gtArr && this.gtArr.length > 0) {
t = {};
for (var e = 0; e < this.gtArr.length; e++) {
var o = this.gtArr[e];
t[o[0]] = o[1];
}
}
return t;
};
t.prototype.getSpWalkTimes = function() {
var t = f.RogueRoleInfo.getTreasureEffectNum(15);
if (this.spWalkObj) for (var e in this.spWalkObj) for (var o = c.getItem(e, "rogue_item").buff.split("|"), i = 0; i < o.length; i++) 15 == o[i].split(",")[0] && (t -= this.spWalkObj[e]);
return t;
};
t.prototype.testFunc = function() {
this.onRoguePvEBattleEnd(null, {
error: 0,
p: "User.CheckRoguePVEBattleResult",
"User.CheckRoguePVEBattleResult": {
eRet: 1,
note: {
rogueCh: {
eco: {
coins: 21500
},
attrch: {
curhp: 13696,
curmp: 7300,
hplmt: 13696
},
ivch: {
9607: 1
},
eqch: {}
}
},
win: !0,
npcID: 16087,
rewardArray: {
9607: 1
},
currentMapData: {
td: {
pId: 23,
mId: 2226,
n: 16087,
ct: 0,
zd: [ [ 2, 3, 94 ], [ "b_2", 45, "b_43" ] ],
adv: [],
fs: 1,
ed: {},
tIds: [],
sc: 0,
gb: {},
gbn: 0,
eI: -1,
gt: 1
},
f: 1,
ps: [ 23 ],
ir: 0
}
}
});
};
return t;
}();
o.RogueModel = new k();
cc._RF.pop();
}, {
"../../scripts/battlesystem/Equipment": void 0,
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/gui/uicomponents/Screenshot": void 0,
"../../scripts/mgrs/BattleMgr": void 0,
"../../scripts/mgrs/BundleMgr": void 0,
"../../scripts/mgrs/GSceneMgr": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/models/AchieveModel": void 0,
"../../scripts/models/RoleOtherInfo": void 0,
"../../scripts/models/SServerFightModel": void 0,
"../../scripts/models/StoreModel": void 0,
"../../scripts/models/TaskModel": void 0,
"../../scripts/models/UserModel": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0,
"../../scripts/utils/MadUtilsTS": void 0,
"../mgrs3/GoodEvilMgr": "GoodEvilMgr",
"../mgrs3/RogueMgr": "RogueMgr",
"../net3/HttpConst3": "HttpConst3",
"../utils3/RogueUtil": "RogueUtil",
"../utils3/RogueUtils": "RogueUtils",
"./RogueRoleModel": "RogueRoleModel",
"./vos/RogueRoleInfo": "RogueRoleInfo"
} ],