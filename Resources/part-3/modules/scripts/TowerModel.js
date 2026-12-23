TowerModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "210feU/yylG4KhI3xMhAdxH", "TowerModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.TowerModel = void 0;
var i = t("../battlesystem/statuseffects/StatusEffectFactory"), n = t("../battlesystem/Equipment"), r = t("../gameconfigs/CFMgr"), a = t("../gameconfigs/LangMgr"), s = t("../core/events/MessageCenter"), l = t("../net/HttpConst"), c = t("./UserModel"), p = t("../mgrs/BundleMgr"), h = t("../core/ui/mgrs/PopUpMgr"), u = t("../mgrs/LayerMgr"), f = t("./vos/RoleBaseInfo"), d = t("../net/NetMgr"), g = t("./InventoryModel"), m = t("../gui/uicomponents/Alert"), y = t("../mgrs/GSceneMgr"), v = t("../mgrs/StoryDialogMgr"), _ = t("../utils/EvName"), S = t("./vos/IvItem"), M = t("./vos/EqItem"), I = t("./InhertEquipModel"), E = t("../mgrs/BattleMgr"), T = t("../core/resmgr/ResMgr"), b = t("../mgrs/SaveDataMgr"), C = t("../utils/MadUtilsTS"), A = t("./vos/PlayerInfo"), k = t("./ColorVerModel"), N = t("../mgrs/LoginMgr"), R = function() {
function e() {
this.curMapId = 0;
this.enterX = 0;
this.enterY = 0;
this.towerData = {};
this.randomMonsterData = [];
this.randomEventId = 0;
this.challengeTime = 0;
this.sum = 0;
this.curFloorNum = 0;
this.towerItemData = {};
this.towerEquipData = {};
this.equipObjDec = {};
this.resGlodNum = 0;
this.towerBuffer = [];
this.pandaEventId = 0;
this.pandaNpcId = {};
this.towerShowMapId = 0;
this.curStrengthNum = 0;
this.attriType = -1;
this.challeageState = 0;
this.tempFlootNum = 0;
this.fightEsc = 0;
this.elitMasterData = [];
this.maxFloor = 0;
this.sweepState = !1;
this.shopData = {};
this.shopBookShop = [];
this.pandaDatas = [];
this.qiyuDatas = [];
this.colorEggData = [];
this.rewardSweepList = {};
this.isCanSweep = !1;
this.isSweepEvent = !1;
this.sweepTotalLv = 0;
this.beginFloor = 0;
this.canActivateStatus = !1;
this.towerEventAy = [];
this.sweepLv = 0;
this.towerStartUI = null;
this.mysticShopUI = null;
this.towerTreasureUI = null;
this.eventType = 1;
this.toEatNum = 0;
this.adCode = 0;
this.isAD = !1;
this.curMapId = 0;
this.enterX = 0;
this.enterY = 0;
this.towerData = {};
this.randomMonsterData = [];
this.randomEventId = 0;
this.challengeTime = 0;
this.sum = 0;
this.curFloorNum = 0;
this.towerItemData = {};
this.towerEquipData = {};
this.equipObjDec = {};
this.resGlodNum = 0;
this.towerBuffer = [];
this.pandaEventId = 0;
this.pandaNpcId = {};
this.towerShowMapId = 0;
this.curStrengthNum = 0;
this.attriType = -1;
this.challeageState = 0;
this.tempFlootNum = 0;
this.fightEsc = 0;
this.elitMasterData = [];
this.maxFloor = 0;
this.sweepState = !1;
this.shopData = {};
this.shopBookShop = [];
this.pandaDatas = [];
this.qiyuDatas = [];
this.colorEggData = [];
this.rewardSweepList = {};
this.isCanSweep = !1;
this.isSweepEvent = !1;
this.sweepTotalLv = 0;
this.beginFloor = 0;
this.canActivateStatus = !1;
this.towerEventAy = [];
this.sweepLv = 0;
this.eventType = 1;
}
e.prototype.init = function() {
var t = this;
s.MessageCenter.on(l.HttpConst.ENTER_GET_CLIMBLING_EVENT, function(e, o) {
if (1 == o.eRet) {
t.curFloorNum = o.towerArray[0];
t.towerItemData = o.towerArray[2];
t.maxFloor = o.towerArray[7];
t.isCanSweep = o.towerArray[6];
t.towerEquipData = {};
var n = o.towerArray[3];
t.challengeTime = o.towerArray[4];
o.towerArray[5] ? t.towerBuffer = o.towerArray[5] : t.towerBuffer = [];
t.toEatNum = o.chickenLegNum;
t.towerData = o.towerArray;
for (var r = c.UserModel.entity, a = 0; a < t.towerBuffer.length; ++a) {
var s = i.createStatusEffect(t.towerBuffer[a], r, r, 0);
r.addStatusAtOnce(s);
}
for (var g in n) t.towerEquipData[g] = n[g][1];
t.setTowerEquips(t.towerEquipData);
if (null == t.towerStartUI) {
p.default.prefabs.load("towerUI/TowerStartUI", cc.Prefab, function(e, i) {
var n = cc.instantiate(i);
h.PopUpMgr.addPopUp(n, u.LayerMgr.popUpLayer, 1, !0);
n.addComponent("TowerStartUI").setData(o.towerArray);
t.towerStartUI = n;
});
d.NetMgr.http.sendRequest(l.HttpConst.SYCN_TASK, {
roleID: f.RoleBaseInfo.roleID
}, null, !1);
}
} else cc.log("error!!");
}, this);
s.MessageCenter.on(l.HttpConst.TOWER_RANK_LIST, function(t, e) {
1 == e.eRet && e.hasOwnProperty("rankArr") && p.default.prefabs.load("towerUI/TowerRank", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
h.PopUpMgr.addPopUp(i, u.LayerMgr.popUpLayer);
i.addComponent("TowerRank").setData(e.rankArr);
});
}, this);
s.MessageCenter.on(l.HttpConst.TOWER_RANDOM_EVENT, function(e, o) {
if (1 == o.eRet) {
t.sweepState = !1;
if (0 == t.eventType) {
t.curFloorNum++;
t.eventType = 1;
}
t.randomMonsterData = o.npcArr;
o.hasOwnProperty("eventID") && (t.randomEventId = o.eventID);
o.hasOwnProperty("muscle") && (t.curStrengthNum = o.muscle);
o.hasOwnProperty("attrType") && (t.attriType = o.attrType);
if (o.hasOwnProperty("equipments")) {
var i = o.equipments;
for (var r in i) {
A.playerInfo.entity.putOffEquipment(parseInt(r));
if (i[r]) {
var s = g.InventoryModel.getEquipmentInfo(i[r]);
if (s) {
var l = {
id: s.id,
type: s.type,
itemID: s.itemID,
attrs: s.attrs,
numAttr: s.numAttr,
crystalIds: s.crystalIds
}, c = I.InhertEquipModel.allInhertEquips, p = c.hasOwnProperty(s.id) ? c[s.id] : 0;
A.playerInfo.entity.putOnEquipment(new n(l, p), parseInt(r));
1 == parseInt(r) && g.InventoryModel.freshEquipWeap(parseInt(r), l.id);
}
}
}
}
if (o.mapID > 0) {
t.towerShowMapId = o.mapID;
t.enterNextTower(o.mapID);
}
o.hasOwnProperty("eggNpc") ? t.elitMasterData = o.eggNpc : t.elitMasterData = [];
t.canActivateStatus = !!o.hasOwnProperty("canActivateStatus") && o.canActivateStatus;
t.towerEventAy = o.hasOwnProperty("eventIds") ? o.eventIds : [];
o.hasOwnProperty("chickenLegNum") && (t.toEatNum = o.chickenLegNum);
} else 4 == o.eRet ? m.default.show(a.getText(3075)) : 2 == o.eRet ? m.default.show(a.getText(1624)) : y.GSceneMgr.mode = 0;
}, this);
s.MessageCenter.on(l.HttpConst.TOWER_SPECIAL_SHOP, function(e, o) {
1 == o.eRet ? o.hasOwnProperty("shopData") && null == t.mysticShopUI && p.default.prefabs.load("towerUI/MysticShopUI", cc.Prefab, function(e, i) {
var n = cc.instantiate(i);
h.PopUpMgr.addPopUp(n, u.LayerMgr.popUpLayer);
n.getComponent("MysticShopUI").setData(o);
t.mysticShopUI = n;
}) : cc.log("error!!");
}, this);
s.MessageCenter.on(l.HttpConst.TOWER_BUY_PROP, function(e, o) {
if (1 == o.eRet) {
var i = {
itemId: o.itemID,
num: t.sum
};
if (r.getItem(o.itemID, "lh_temporary")) {
var n = {};
n[o.itemID] = t.sum;
t.updateTowerItem(n);
}
o.hasOwnProperty("hjzcNum") && (t.towerItemData[5] = o.hjzcNum);
s.MessageCenter.dispatch(_.EvName.UPDATE_TOWER_ITEM_EVENT);
s.MessageCenter.dispatch(_.EvName.MYSTIC_SHOP_EVENT, i);
} else 2 == o.eRet ? m.default.show(a.getText(3073)) : 3 == o.eRet || m.default.show(a.getText("1184"));
}, this);
s.MessageCenter.on(l.HttpConst.TOWER_GET_PANDA_EVENT, function(e, o) {
if (1 == o.eRet && o.hasOwnProperty("eventArr")) {
var i = r.getItem(o.eventArr[0], "lh_panda"), n = r.getItem(o.eventArr[1], "lh_panda"), s = r.getItem(o.eventArr[2], "lh_panda");
m.default.show(a.getText(5922), [ {
name: a.getText(i.name),
flag: 0
}, {
name: a.getText(n.name),
flag: 1
}, {
name: a.getText(s.name),
flag: 2
} ], function(e) {
var i = r.getItem(o.eventArr[e], "lh_panda");
t.reqSelectPandaEvent(e, i.event);
});
}
}, this);
s.MessageCenter.on(l.HttpConst.TOWER_CHOOSE_PANDA_EVENT, function(e, o) {
if (1 == o.eRet) {
var n = r.getItem(t.pandaEventId, "lh_event");
if (1 == n.type || 8 == n.type) t.enterNextTower(n.parameter[0]); else if (o.hasOwnProperty("rewardArray")) {
t.updateTowerItem(o.rewardArray);
v.default.addShowRewardUI1(o.rewardArray, 0, {});
s.MessageCenter.dispatch(_.EvName.UPDATE_TOWER_ITEM_EVENT);
} else if (o.hasOwnProperty("buffID")) {
t.towerBuffer.push(o.buffID);
var l = r.getItem(o.buffID, "buff"), f = {
str: a.getText(l.Description)
};
p.default.prefabs.load("comUI/KillDeadUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
h.PopUpMgr.addPopUp(o, u.LayerMgr.popUpLayer);
o.addComponent("KillDeadUI").setData(f);
});
var d = c.UserModel.entity, g = i.createStatusEffect(o.buffID, d, d, 0);
d.addStatusAtOnce(g);
}
s.MessageCenter.dispatch(_.EvName.TOWER_DELETE_NPC_EVENT, 0);
o.hasOwnProperty("batch_sweep_data") && t.setNewSweepData(o.batch_sweep_data);
1 != n.type && 8 != n.type && s.MessageCenter.dispatch(_.EvName.CHEAK_SWEEP_EVENT_EVENT, t.getSweepRewardDatas());
}
}, this);
s.MessageCenter.on(l.HttpConst.TOWER_LEAVE_EVENT, function(e, o) {
if (1 == o.eRet) {
t.sweepState = !1;
g.InventoryModel.equipmentDic = {};
g.InventoryModel.equipByItemID = {};
b.SaveDataMgr.updateEquipments(o);
o.hasOwnProperty("PlayerEquip") && g.InventoryModel.parseEqData(o.PlayerEquip);
for (var i in f.RoleBaseInfo.equipments) {
var n = c.UserModel.entity.getEquipment(i), r = f.RoleBaseInfo.equipments[i];
if (n) {
var a = n.id;
r && a != r ? t.setLeaveTowerEquips(r, i) : r || c.UserModel.entity.putOffEquipment(parseInt(i));
} else r && t.setLeaveTowerEquips(r, i);
}
g.InventoryModel.cleanLHTempSigns();
t.exitTower();
o.hasOwnProperty("rewardArray") && v.default.addShowRewardUI1(o.rewardArray, 0, {});
s.MessageCenter.dispatch(_.EvName.CLOSE_SWEEP_UI_EVENT);
}
}, this);
s.MessageCenter.on(l.HttpConst.TOWER_GET_REWARD_BOX, function(e, o) {
if (1 == o.eRet) {
s.MessageCenter.dispatch(_.EvName.TOWER_DELETE_NPC_EVENT, 0);
s.MessageCenter.dispatch(_.EvName.UPDATE_TOWER_ITEM_EVENT);
if (0 == t.challeageState && !C.MadUtilsTS.isNullObj(o.rewardArray)) {
t.updateTowerItem(o.rewardArray);
v.default.addShowRewardUI1(o.rewardArray, 0, {});
}
}
}, this);
s.MessageCenter.on(l.HttpConst.LOOK_SECRET_PANDA_EVENT, function(e, o) {
if (1 == o.eRet) {
var i = r.getItem(t.pandaNpcId, "lh_pavilion");
i.secret = o.secret;
if (t.towerTreasureUI) return;
p.default.prefabs.load("towerUI/TowerTreasureUI", cc.Prefab, function(e, o) {
var n = cc.instantiate(o);
h.PopUpMgr.addPopUp(n, u.LayerMgr.popUpLayer, 1, !0);
n.addComponent("TowerTreasureUI").setData(i);
t.towerTreasureUI = n;
});
} else m.default.show(a.getText(1623));
t.setNewSweepData(o);
}, this);
s.MessageCenter.on(l.HttpConst.SELECT_SECRET_PANDA_EVENT, function(e, o) {
if (1 == o.eRet) {
if (!C.MadUtilsTS.isNullObj(o.rewardArray)) {
t.updateTowerItem(o.rewardArray);
v.default.addShowRewardUI1(o.rewardArray, 0, {});
}
} else 3 == o.eRet ? m.default.show(a.getText(1621)) : m.default.show(a.getText(1623));
o.hasOwnProperty("batch_sweep_data") && t.setNewSweepData(o.batch_sweep_data);
}, this);
s.MessageCenter.on(l.HttpConst.GET_NEW_SWEEP_EVENT, function(e, o) {
if (1 == o.eRet) {
t.shopData = {};
t.shopBookShop = [];
t.pandaDatas = [];
t.qiyuDatas = [];
t.colorEggData = [];
t.sweepState = !0;
o.hasOwnProperty("adCode") && (t.adCode = o.adCode);
if (o.hasOwnProperty("batch_sweep_data")) {
var i = o.batch_sweep_data;
t.checkCurrentTowerItem(i.items);
t.setNewSweepData(i);
p.default.prefabs.load("towerUI/SweepUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
h.PopUpMgr.addPopUp(i, u.LayerMgr.popUpLayer);
i.addComponent("SweepUI").setData(t.getSweepRewardDatas());
});
}
}
}, this);
s.MessageCenter.on(l.HttpConst.NEW_TOWER_SWEEP_EVENT, function(e, o) {
t.rewardSweepList = {};
t.isAD = !1;
if (1 == o.eRet) {
t.isSweepEvent = !1;
t.curFloorNum = o.batch_sweep_data.clv;
var i = o.batch_sweep_data.awardObj;
t.rewardSweepList = i;
t.checkCurrentTowerItem(o.batch_sweep_data.items);
t.beginFloor = o.batch_sweep_data.beginLv;
t.isCanSweep = o.batch_sweep_data.canSweep;
o.hasOwnProperty("adCode") && (t.adCode = o.adCode);
t.sweepTotalLv = parseInt(o.batch_sweep_data.clv) - parseInt(o.batch_sweep_data.beginLv) + 1;
if (o.hasOwnProperty("batch_sweep_data")) {
var n = o.batch_sweep_data;
t.setNewSweepData(n);
s.MessageCenter.dispatch(_.EvName.FINISH_SWEEP_EVENT, t.getSweepRewardDatas());
}
} else if (2 == o.eRet) {
m.default.show(a.getText(4714));
s.MessageCenter.dispatch(_.EvName.BOX_SWEEP_TOGGLE_BTN_EVENT, !0);
} else if (3 == o.eRet) {
m.default.show(a.getText(4715));
s.MessageCenter.dispatch(_.EvName.BOX_SWEEP_TOGGLE_BTN_EVENT, !0);
} else if (4 == o.eRet) {
m.default.show(a.getText(4716));
s.MessageCenter.dispatch(_.EvName.BOX_SWEEP_TOGGLE_BTN_EVENT, !0);
} else if (5 == o.eRet) {
m.default.show(a.getText(4717));
s.MessageCenter.dispatch(_.EvName.BOX_SWEEP_TOGGLE_BTN_EVENT, !0);
} else if (8 == o.eRet) {
m.default.show(a.getText(4719));
s.MessageCenter.dispatch(_.EvName.BOX_SWEEP_TOGGLE_BTN_EVENT, !0);
} else {
m.default.show(a.getText(4718));
s.MessageCenter.dispatch(_.EvName.BOX_SWEEP_TOGGLE_BTN_EVENT, !0);
}
}, this);
s.MessageCenter.on(l.HttpConst.CLOSE_NEW_SWEEP_EVENT, function(e, o) {
if (1 == o.eRet) {
if (o.hasOwnProperty("batch_sweep_data")) {
var i = o.batch_sweep_data;
t.setNewSweepData(i);
}
14 == t.sweepLv ? s.MessageCenter.dispatch(_.EvName.CHEAK_SWEEP_EVENT_EVENT, t.getSweepRewardDatas()) : t.sweepMapQuit();
t.sweepLv = 0;
}
}, this);
s.MessageCenter.on(l.HttpConst.ACTIVE_TOWER_EVENT, function(e, o) {
if (1 == o.eRet) {
t.randomMonsterData = o.npcArr;
o.hasOwnProperty("eventID") && (t.randomEventId = o.eventID);
o.hasOwnProperty("muscle") && (t.curStrengthNum = o.muscle);
o.hasOwnProperty("attrType") && (t.attriType = o.attrType);
o.hasOwnProperty("eggNpc") ? t.elitMasterData = o.eggNpc : t.elitMasterData = [];
o.hasOwnProperty("chickenLegNum") && (t.toEatNum = o.chickenLegNum);
t.canActivateStatus = !!o.hasOwnProperty("canActivateStatus") && o.canActivateStatus;
t.towerEventAy = o.hasOwnProperty("eventIds") ? o.eventIds : [];
s.MessageCenter.dispatch(_.EvName.TOWER_AUTO_FIGHT_EVENT);
}
}, this);
};
e.prototype.setNewSweepData = function(t) {
if (t.hasOwnProperty("eggs")) {
this.colorEggData = [];
for (var e in t.eggs) this.colorEggData.push(t.eggs[e]);
}
if (t.hasOwnProperty("qiyus")) {
this.qiyuDatas = [];
for (var o in t.qiyus) this.qiyuDatas.push(t.qiyus[o]);
}
if (t.hasOwnProperty("pandas")) {
this.pandaDatas = [];
for (var i in t.pandas) this.pandaDatas.push(t.pandas[i]);
}
t.hasOwnProperty("shopids") && (this.shopData = t.shopids);
if (t.hasOwnProperty("shopidsBook")) {
this.shopBookShop = [];
for (var n in t.shopidsBook) this.shopBookShop.push(t.shopidsBook[n]);
}
t.hasOwnProperty("isHaveEvent") && (this.isSweepEvent = t.isHaveEvent);
};
e.prototype.reqOpenClimbingTower = function() {
d.NetMgr.http.sendReqWithMask(l.HttpConst.ENTER_GET_CLIMBLING_EVENT, {});
};
e.prototype.reqEnterTower = function(t) {
var e = this.curFloorNum;
this.eventType = t;
0 == t && e++;
this.challeageState = 0;
d.NetMgr.http.sendRequest(l.HttpConst.TOWER_RANDOM_EVENT, {
lv: parseInt(e)
});
};
e.prototype.taskFinishEnterTower = function(t) {
if (this.sweepState) this.reqCloseNewSweepTowerByLv(); else {
var e = this.curFloorNum;
this.eventType = t;
0 == t && e++;
this.challeageState = 0;
d.NetMgr.http.sendRequest(l.HttpConst.TOWER_RANDOM_EVENT, {
lv: parseInt(e)
});
}
};
e.prototype.leaveTowerShowUI = function() {
var t = this;
s.MessageCenter.dispatch(_.EvName.STOP_PLAYER);
m.default.show(a.getText("3065"), [ {
flag: 0,
name: a.getText("3066")
}, {
flag: 1,
name: a.getText("3067")
} ], function(e) {
var o = 0 == e ? 1 : 0;
t.reqLeaveTower(o);
});
};
e.prototype.reqLeaveTower = function(t) {
var e = this;
1 == t ? C.MadUtilsTS.isNullObj(this.judgeTowerItems()) ? m.default.show(a.getText(1613), [ {
flag: 0,
name: a.getText("332")
}, {
flag: 1,
name: a.getText("333")
} ], function(e) {
0 == e && k.ColorVerModel.changeColorBeforeOut(function() {
d.NetMgr.http.sendRequest(l.HttpConst.TOWER_LEAVE_EVENT, {
type: t
});
});
}) : p.default.prefabs.load("comUI/PromptUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
h.PopUpMgr.addPopUp(i, u.LayerMgr.popUpLayer);
var n = "";
if (N.LoginMgr.judgeLangEn()) {
n = [];
for (var s in e.judgeTowerItems()) {
var c = e.judgeTowerItems()[s], p = r.getItem(c.itemId, "item");
n.push([ a.getText(p.Name), c.numbers ]);
}
} else {
var f = 0;
for (var s in e.judgeTowerItems()) {
c = e.judgeTowerItems()[s], p = r.getItem(c.itemId, "item");
n = n + a.getText(p.Name) + "       " + c.numbers + "\n";
f++;
}
0 == f && (n = null);
}
i.addComponent("PromptUI").setData(a.getText(3915), !0, null, function() {
k.ColorVerModel.changeColorBeforeOut(function() {
d.NetMgr.http.sendRequest(l.HttpConst.TOWER_LEAVE_EVENT, {
type: 1
});
});
}, n);
}) : 0 == t && k.ColorVerModel.changeColorBeforeOut(function() {
d.NetMgr.http.sendRequest(l.HttpConst.TOWER_LEAVE_EVENT, {
type: t
});
});
};
e.prototype.reqForceLeaveTower = function() {};
e.prototype.reqOpenBoxAward = function(t) {
d.NetMgr.http.sendRequest(l.HttpConst.TOWER_GET_REWARD_BOX, {
eventID: t
});
};
e.prototype.reqTowerRankList = function() {
d.NetMgr.http.sendRequest(l.HttpConst.TOWER_RANK_LIST, {});
};
e.prototype.reqGetShopList = function(t, e) {
d.NetMgr.http.sendRequest(l.HttpConst.TOWER_SPECIAL_SHOP, {
npcID: t,
lv: e
});
};
e.prototype.reqBuyTowerItem = function(t, e) {
this.sum = e;
this.sweepState ? d.NetMgr.http.sendRequest(l.HttpConst.TOWER_BUY_PROP, {
itemID: t,
itemNum: e,
lv: this.sweepLv
}) : d.NetMgr.http.sendRequest(l.HttpConst.TOWER_BUY_PROP, {
itemID: t,
itemNum: e
});
};
e.prototype.reqGetPandaEvent = function(t) {
void 0 === t && (t = 0);
void 0 === t && (t = 0);
0 == t ? d.NetMgr.http.sendRequest(l.HttpConst.TOWER_GET_PANDA_EVENT, {}) : d.NetMgr.http.sendRequest(l.HttpConst.TOWER_GET_PANDA_EVENT, {
lv: t
});
};
e.prototype.reqSelectPandaEvent = function(t, e) {
this.pandaEventId = e;
this.sweepState ? d.NetMgr.http.sendRequest(l.HttpConst.TOWER_CHOOSE_PANDA_EVENT, {
idx: t,
lv: this.sweepLv
}) : d.NetMgr.http.sendRequest(l.HttpConst.TOWER_CHOOSE_PANDA_EVENT, {
idx: t
});
};
e.prototype.reqLookPandaNpc = function(t) {
var e = this;
this.pandaNpcId = t.id;
if (3 == t.type) this.sweepState ? d.NetMgr.http.sendRequest(l.HttpConst.LOOK_SECRET_PANDA_EVENT, {
npcID: t.id,
lv: this.sweepLv
}) : d.NetMgr.http.sendRequest(l.HttpConst.LOOK_SECRET_PANDA_EVENT, {
npcID: t.id
}); else {
if (this.towerTreasureUI) return;
p.default.prefabs.load("towerUI/TowerTreasureUI", cc.Prefab, function(o, i) {
var n = cc.instantiate(i);
h.PopUpMgr.addPopUp(n, u.LayerMgr.popUpLayer, 1, !0);
n.addComponent("TowerTreasureUI").setData(t);
e.towerTreasureUI = n;
});
}
};
e.prototype.reqChooseSecretEvent = function(t, e) {
var o = {};
o = void 0 === e ? {
npcID: t
} : {
npcID: t,
secret: e
};
this.sweepState && (o.lv = this.sweepLv);
d.NetMgr.http.sendRequest(l.HttpConst.SELECT_SECRET_PANDA_EVENT, o);
};
e.prototype.startChanllengeTower = function() {
y.GSceneMgr.mode = 2;
this.curMapId = 2038;
this.enterX = c.UserModel.player.x;
this.enterY = c.UserModel.player.y;
this.reqEnterTower(1);
};
e.prototype.exitTower = function() {
var t, e = this;
y.GSceneMgr.mode = 0;
if (parseInt(this.curMapId) > 0) {
s.MessageCenter.dispatch(_.EvName.CLOSE_SWEEP_UI_EVENT);
h.PopUpMgr.cleanup();
null === (t = y.GSceneMgr.go2Scene(this.curMapId, cc.v3(360, 760))) || void 0 === t || t.then(function() {
e.destroy();
});
} else this.destroy();
};
e.prototype.sweepMapQuit = function() {
var t = this;
y.GSceneMgr.mode = 0;
var e = [ {
path: "towerUI/SweepUI",
bundle: p.default.prefabs,
type: cc.Prefab
} ];
T.ResMgr.loadGroup(e, null, function() {
var e, o = t;
y.GSceneMgr.mode = 2;
s.MessageCenter.dispatch(_.EvName.CLOSE_SWEEP_UI_EVENT);
h.PopUpMgr.cleanup();
null === (e = y.GSceneMgr.go2Scene(2038, cc.v3(360, 760))) || void 0 === e || e.then(function() {
var t = p.default.prefabs.get("towerUI/SweepUI", cc.Prefab), e = cc.instantiate(t);
h.PopUpMgr.addPopUp(e, u.LayerMgr.popUpLayer);
e.addComponent("SweepUI").setData(o.getSweepRewardDatas());
});
});
};
e.prototype.getSweepRewardDatas = function() {
var t = {};
t.eggs = this.colorEggData;
t.qiyus = this.qiyuDatas;
t.pandas = this.pandaDatas;
t.shopids = this.shopData;
t.shopidsBook = this.shopBookShop;
return t;
};
e.prototype.enterNextTower = function(t) {
y.GSceneMgr.mode = 2;
for (var e = this.towerShowMapId, o = r.getItem(t, "map"), i = "", n = 0; n < o.inmap.length; n++) if (e == o.inmap[n]) {
i = a.getText(o.describe[n]);
break;
}
if (i.length > 0) {
var s = this, l = {
str: i,
callBack: function() {
s.towerChangeMap(t);
}
};
p.default.prefabs.load("comUI/KillDeadUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
h.PopUpMgr.addPopUp(o, u.LayerMgr.popUpLayer);
o.addComponent("KillDeadUI").setData(l);
});
} else this.towerChangeMap(t);
};
e.prototype.towerChangeMap = function(e) {
var o = this;
Promise.resolve().then(function() {
return t("./ColorVerModel");
}).then(function(t) {
if (t.ColorVerModel.colorState > 0) {
t.ColorVerModel.colorState = 0;
y.GSceneMgr.mode = 2;
o.enterColorScene(e);
} else {
s.MessageCenter.dispatch(_.EvName.CLOSE_SWEEP_UI_EVENT);
h.PopUpMgr.cleanup();
y.GSceneMgr.mode = 2;
y.GSceneMgr.go2Scene(e);
}
});
};
e.prototype.enterColorScene = function(e) {
Promise.resolve().then(function() {
return t("./ColorVerModel");
}).then(function(t) {
t.ColorVerModel.autoChangeColor(function() {
s.MessageCenter.dispatch(_.EvName.CLOSE_SWEEP_UI_EVENT);
h.PopUpMgr.cleanup();
y.GSceneMgr.go2Scene(e);
});
});
};
e.prototype.selectEventUI = function() {
0 == this.randomMonsterData[0].s ? m.default.show(a.getText(3076)) : p.default.prefabs.load("towerUI/TowerSelectEventUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
h.PopUpMgr.addPopUp(o, u.LayerMgr.popUpLayer, 1, !0);
o.addComponent("TowerSelectEventUI");
});
};
e.prototype.openEventNpc = function(t) {
0 == this.randomMonsterData[0].s ? m.default.show(a.getText(3076)) : t.hasOwnProperty("parameter") && (1 == t.type || 11 == t.type ? this.enterNextTower(t.parameter[0]) : 2 == t.type ? this.reqOpenBoxAward(this.randomEventId) : 4 == t.type ? this.reqGetShopList(t.parameter[0], this.curFloorNum) : 5 == t.type ? this.reqGetPandaEvent() : this.enterNextTower(t.parameter[0]));
};
e.prototype.openCollectNpcEvent = function() {
this.sweepState ? this.randomEventId > 0 && this.reqOpenBoxAward(this.randomEventId) : 0 == this.randomMonsterData[0].s ? m.default.show(a.getText(3076)) : this.randomEventId > 0 && this.reqOpenBoxAward(this.randomEventId);
};
e.prototype.getNewGlodNum = function() {
this.towerItemData.hasOwnProperty(5) && (this.resGlodNum = parseInt(this.towerItemData[5]));
return this.resGlodNum;
};
e.prototype.getCurMonsterObj = function() {
return this.randomMonsterData.length ? this.randomMonsterData[0] : {
id: 0
};
};
e.prototype.checkCurrentTowerItem = function(t) {
for (var e in t) this.towerItemData.hasOwnProperty(e) || g.InventoryModel.signNewItems([ e ], 0);
this.towerItemData = t;
};
e.prototype.updateTowerItem = function(t) {
for (var e in t) {
var o = r.getItem(e, "item");
if (r.getItem(e, "lh_temporary") && o) if (1 == o.Type) if (this.towerEquipData.hasOwnProperty(e)) this.towerEquipData[e] += t[e]; else {
g.InventoryModel.signNewItems([ e ], 1);
this.towerEquipData[e] = t[e];
} else if (this.towerItemData.hasOwnProperty(e)) this.towerItemData[e] += t[e]; else {
g.InventoryModel.signNewItems([ e ], 0);
this.towerItemData[e] = t[e];
}
}
this.setTowerEquips(this.towerEquipData);
};
e.prototype.setItem = function(t, e) {
this.towerItemData[t] = e;
if (0 == e) {
delete this.towerItemData[t];
g.InventoryModel.setItemChecked([ parseInt(t) ], 0);
}
};
e.prototype.getTowerUseItems = function() {
var t = {};
if (!this.sweepState && 2 != y.GSceneMgr.mode) return t;
for (var e in this.towerItemData) if (5 != parseInt(e)) {
var o = r.getItem(e, "item");
t[e] = new S.IvItem(parseInt(e), this.towerItemData[e], o.quality);
}
return t;
};
e.prototype.judgeTowerItems = function() {
var t = {};
if (!this.sweepState && 2 != y.GSceneMgr.mode) return t;
for (var e in this.towerItemData) {
var o = r.getItem(e, "lh_temporary");
if (o && 1 == parseInt(o.main)) {
var i = r.getItem(e, "item");
t[e] = new S.IvItem(parseInt(e), this.towerItemData[e], i.quality);
}
}
return t;
};
e.prototype.getSweepBoxList = function() {
var t = [];
for (var e in this.towerItemData) {
var o = r.getItem(e, "lh_temporary");
if (o && 1 == parseInt(o.main)) {
var i = r.getItem(e, "item");
t.push(new S.IvItem(parseInt(e), this.towerItemData[e], i.quality));
}
}
return t;
};
e.prototype.setTowerEquips = function(t) {
this.equipObjDec = {};
for (var e in t) {
var o = new M.EqItem();
o.id = parseInt(e);
o.type = 1;
o.itemID = o.id;
o.num = t[e];
this.equipObjDec[o.id] = o;
}
};
e.prototype.getTowerEquipMap = function() {
return this.sweepState || 2 == y.GSceneMgr.mode ? this.equipObjDec : {};
};
e.prototype.getTowerEquips = function() {
var t = {};
if (!this.sweepState && 2 != y.GSceneMgr.mode) return {};
for (var e in this.towerEquipData) {
var o = new M.EqItem();
o.id = parseInt(e);
o.type = 1;
o.itemID = o.id;
o.num = this.towerEquipData[e];
t[o.id] = o;
}
return t;
};
e.prototype.towerCurEquipObj = function(t, e) {
var o = {
uID: t,
type: e.type,
numbers: 0,
itemId: e.itemID,
infoAy: null,
numAttr: 0,
price: 0
}, i = r.getItem(e.itemID, "item"), n = c.UserModel.entity.getEquipment(i.EquipType);
n && n.id == e.itemID ? o.numbers = parseInt(e.num) - 1 : o.numbers = parseInt(e.num);
return o;
};
e.prototype.getTowerItemNum = function(t) {
return this.towerItemData.hasOwnProperty(t) ? this.towerItemData[t] : 0;
};
e.prototype.getTowerEquipNum = function(t) {
var e = r.getItem(t, "item"), o = c.UserModel.entity.getEquipment(e.EquipType);
return o && o.id == t ? parseInt(this.towerEquipData[t]) - 1 : parseInt(this.towerEquipData[t]);
};
e.prototype.setKillMonsterState = function() {
this.randomMonsterData.length && (this.randomMonsterData[0].s = 1);
};
e.prototype.getStrengthNum = function() {
return this.curStrengthNum;
};
e.prototype.reqGetNewSweepTowerData = function() {
var e = this;
Promise.resolve().then(function() {
return t("./ColorVerModel");
}).then(function(t) {
e.curMapId = 2038;
t.ColorVerModel.saveEnterState();
t.ColorVerModel.pullInCopyState = 0;
if (t.ColorVerModel.colorState > 0) {
t.ColorVerModel.colorState = 0;
cc.assetManager.loadBundle("bundles/colorRes", function(t, e) {
var o;
p.default.colorBd = e;
null === (o = y.GSceneMgr.go2Scene(y.GSceneMgr.getCurSceneID(), cc.v3(c.UserModel.playerPos.x, c.UserModel.playerPos.y))) || void 0 === o || o.then(function() {
d.NetMgr.http.sendRequest(l.HttpConst.GET_NEW_SWEEP_EVENT, {});
});
});
} else d.NetMgr.http.sendRequest(l.HttpConst.GET_NEW_SWEEP_EVENT, {});
});
};
e.prototype.reqNewSweepTower = function(t, e) {
d.NetMgr.http.sendRequest(l.HttpConst.NEW_TOWER_SWEEP_EVENT, {
isAd: t,
isPay: e,
adCode: this.adCode
});
};
e.prototype.reqCloseNewSweepTowerByLv = function() {
if (this.sweepLv > 0) {
d.NetMgr.http.sendRequest(l.HttpConst.CLOSE_NEW_SWEEP_EVENT, {
lv: this.sweepLv
});
14 != this.sweepLv && s.MessageCenter.dispatch(_.EvName.CLOSE_SWEEP_UI_EVENT);
}
};
e.prototype.openSweepShop = function() {
var t = this.shopData[14].eventID;
this.sweepLv = this.shopData[14].lv;
var e = r.getItem(t, "lh_event");
this.reqGetShopList(e.parameter[0], this.shopData[14].lv);
};
e.prototype.openSweepBookShop = function() {
var t = this.shopBookShop[0].eventID;
this.sweepLv = this.shopBookShop[0].lv;
var e = r.getItem(t, "lh_event");
this.reqGetShopList(e.parameter[0], this.shopBookShop[0].lv);
};
e.prototype.enterColorEgg = function(t) {
var e = this;
this.sweepLv = this.colorEggData[t].lv;
this.colorEggData[t].eventID;
if (this.colorEggData[t].egg.length > 0) {
this.elitMasterData = this.colorEggData[t].egg;
var o = r.getItem(this.elitMasterData[0], "npc"), i = this.elitMasterData;
o.AttributeType = i[2];
o.hasOwnProperty("jineng") && o.jineng.length && (o.jineng[1] = i[1]);
o.hasOwnProperty("qinggong") && o.qinggong.length && (o.qinggong[1] = i[1]);
o.hasOwnProperty("neigong") && o.neigong.length && (o.neigong[1] = i[1]);
var n = {
npcSceneID: 1,
npcID: this.elitMasterData[0],
npcData: o,
floorLv: this.sweepLv
};
E.BattleMgr.startLangHFight(n).then(function() {
s.MessageCenter.dispatch(_.EvName.CHEAK_SWEEP_EVENT_EVENT, e.getSweepRewardDatas());
});
}
};
e.prototype.enterQiyuMap = function() {
this.sweepLv = this.qiyuDatas[0].lv;
var t = this.qiyuDatas[0].eventID;
this.randomEventId = this.qiyuDatas[0].eventID;
var e = r.getItem(t, "lh_event");
this.enterNextTower(e.parameter[0]);
};
e.prototype.enterPanda = function() {
this.sweepLv = this.pandaDatas[0].lv;
if (0 == this.pandaDatas[0].panda.length) {
var t = this.pandaDatas[0].eventID, e = r.getItem(t, "lh_event");
this.enterNextTower(e.parameter[0]);
} else this.reqGetPandaEvent(this.sweepLv);
};
e.prototype.checkSweepMaxFloor = function() {
return !(this.curFloorNum <= this.maxFloor && this.isCanSweep);
};
e.prototype.reqSelectTowerEvent = function(t) {
d.NetMgr.http.sendRequest(l.HttpConst.ACTIVE_TOWER_EVENT, {
eventID: t
});
};
e.prototype.setLeaveTowerEquips = function(t, e) {
var o = g.InventoryModel.getEquipmentInfo(t), i = {
id: o.id,
type: o.type,
itemID: o.itemID,
attrs: o.attrs,
numAttr: o.numAttr,
crystalIds: o.crystalIds
}, r = I.InhertEquipModel.allInhertEquips, a = r.hasOwnProperty(o.id) ? r[o.id] : 0;
c.UserModel.entity.putOffEquipment(parseInt(e));
c.UserModel.entity.putOnEquipment(new n(i, a), parseInt(e));
1 == e && g.InventoryModel.freshEquipWeap(e, i.id);
};
e.prototype.destroy = function() {
this.curMapId = 0;
this.enterX = 0;
this.enterY = 0;
this.towerData = {};
this.randomMonsterData = [];
this.randomEventId = 0;
this.challengeTime = 0;
this.sum = 0;
this.curFloorNum = 0;
this.towerItemData = {};
this.towerEquipData = {};
this.equipObjDec = {};
this.resGlodNum = 0;
this.pandaEventId = 0;
this.pandaNpcId = {};
this.towerShowMapId = 0;
this.curStrengthNum = 0;
this.attriType = -1;
this.challeageState = 0;
this.tempFlootNum = 0;
this.fightEsc = 0;
this.elitMasterData = [];
this.maxFloor = 0;
this.sweepState = !1;
this.shopData = {};
this.shopBookShop = [];
this.pandaDatas = [];
this.qiyuDatas = [];
this.colorEggData = [];
this.sweepLv = 0;
this.mysticShopUI = null;
this.eventType = 1;
y.GSceneMgr.mode = 0;
var t = c.UserModel.entity;
if (t) for (var e = 0; e < this.towerBuffer.length; ++e) {
var o = t.getStateByEffectID(this.towerBuffer[e]);
o && t.removeStatusEffect(o);
}
this.towerBuffer = [];
};
return e;
}();
o.TowerModel = new R();
cc._RF.pop();
}, {
"../battlesystem/Equipment": "Equipment",
"../battlesystem/statuseffects/StatusEffectFactory": "StatusEffectFactory",
"../core/events/MessageCenter": "MessageCenter",
"../core/resmgr/ResMgr": "ResMgr",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BattleMgr": "BattleMgr",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/GSceneMgr": "GSceneMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/LoginMgr": "LoginMgr",
"../mgrs/SaveDataMgr": "SaveDataMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"../utils/MadUtilsTS": "MadUtilsTS",
"./ColorVerModel": "ColorVerModel",
"./InhertEquipModel": "InhertEquipModel",
"./InventoryModel": "InventoryModel",
"./UserModel": "UserModel",
"./vos/EqItem": "EqItem",
"./vos/IvItem": "IvItem",
"./vos/PlayerInfo": "PlayerInfo",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],