InventoryModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "055eamtISdFDZorrB9mYBKN", "InventoryModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.InventoryModel = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../gameconfigs/LangMgr"), r = t("../core/events/MessageCenter"), a = t("../net/HttpConst"), s = t("../utils/EvName"), l = t("./vos/RoleBaseInfo"), c = t("../gui/uicomponents/Alert"), p = t("../mgrs/BundleMgr"), h = t("../core/ui/mgrs/PopUpMgr"), u = t("../mgrs/LayerMgr"), f = t("./vos/EqItem"), d = t("./InventoryDB"), g = t("./vos/IvItem"), m = t("../net/NetMgr"), y = t("./InhertEquipModel"), v = t("../mgrs/StoryDialogMgr"), _ = t("./TaskSystemMgr"), S = t("./AchieveModel"), M = t("./NonBattleBuffModel"), I = t("./StealModel"), E = t("./StoreModel"), T = t("./TowerModel"), b = t("./PackageModel"), C = t("./CrossServiceModel"), A = t("./AdModel"), k = t("./vos/PlayerInfo"), N = t("./SkillUpgradeModel"), R = t("./PartnerModel"), D = t("./RecastModel"), P = t("../mgrs/LocalStorageMgr"), O = t("./SkillTable"), B = t("./IceBedModel"), w = t("./TaskModel"), L = t("../mgrs/TimeMgr"), U = t("./UserModel"), x = t("./vos/CrystalItem"), F = t("./RoleOtherInfo"), H = function() {
function e() {
this.curItemId = 0;
this.boxType = 0;
this.equipmentDic = {};
this.equipByItemID = {};
this.batchUse = !1;
this.newName = "";
this.newItems = [];
this.newEquips = [];
this.newMaterias = [];
this.tipSkills = [];
this.homeMark = !1;
this.menuMarks = [ !1, !1 ];
this.TreasureMap = null;
this.lockEquips = [];
this.batchType = 1;
this.crystalDic = {};
this.cGuarantee = [];
this.batchItemNum = 0;
this.batchNumMap = {};
this.curItemId = 0;
this.equipmentDic = {};
this.equipByItemID = {};
this.batchUse = !1;
this.newName = "";
}
e.prototype.init = function() {
var e = this;
r.MessageCenter.on(a.HttpConst.INVENTORY_CHNG, function(t, o) {
for (var n in o) i.getItem(n, "lh_temporary") ? T.TowerModel.setItem(n, o[n]) : e.setItem(parseInt(n), o[n]);
w.TaskModel.taskTrack(w.TaskModel.trackTaskId);
}, this);
r.MessageCenter.on(a.HttpConst.EQ_CHNG, function(t, o) {
for (var i in o) if (0 == o[i][0]) {
e.deleteEq(parseInt(i));
e.setItemChecked([ parseInt(i) ], 1);
} else {
var n = e.getEquipmentInfo(parseInt(i));
if (n && 1 == n.type) {
n.num = o[i][1][1];
o[i][1].length > 2 && (n.weaponSkinId = o[i][1][2]);
} else {
var r = e.parseEq(parseInt(i), o[i][1]);
e.equipmentDic.hasOwnProperty(i) && r.itemID == e.equipmentDic[i].itemID || e.signNewItems([ i ], 1);
e.addEq(r);
}
}
w.TaskModel.taskTrack(w.TaskModel.trackTaskId);
}, this);
r.MessageCenter.on(a.HttpConst.GEM_CHNG, function(t, o) {
e.parseCrystalData(o);
}, this);
r.MessageCenter.on(a.HttpConst.ECONOMY_CHNG, function(t, e) {
for (var o in e) switch (o) {
case "coins":
l.RoleBaseInfo.coins = e[o];
break;

case "ptt":
l.RoleBaseInfo.potentials = e[o];
break;

case "gold":
l.RoleBaseInfo.gold = e[o];
break;

case "exp":
k.playerInfo.entity.exp = e[o];
break;

case "chips":
l.RoleBaseInfo.chipNum = e[o];
break;

case "yuanbao":
l.RoleBaseInfo.yuanbao = e[o];
}
r.MessageCenter.dispatch(s.EvName.SHOP_BUY_ITEM);
}, this);
r.MessageCenter.on(a.HttpConst.SELL_ITEM, function(t, o) {
if (1 == o.eRet) {
if (o.hasOwnProperty("note")) {
var i = 0;
if (o.note.hasOwnProperty("ivch") && !e.judgeObjectIsNull(o.note.ivch)) for (var n in o.note.ivch) i = Number(n); else if (o.note.hasOwnProperty("eqch") && !e.judgeObjectIsNull(o.note.eqch)) for (var a in o.note.eqch) i = Number(a);
r.MessageCenter.dispatch(s.EvName.SHOP_BUY_ITEM, {
itemId: i
});
}
} else if (5 == o.eRet) {
cc.log("锁定装备不能出售");
r.MessageCenter.dispatch(s.EvName.SHOP_BUY_ITEM);
} else if (6 == o.eRet) {
cc.log("服务器获取锁定装备数据出错");
r.MessageCenter.dispatch(s.EvName.SHOP_BUY_ITEM);
}
}, this);
r.MessageCenter.on(a.HttpConst.BUY_SHOP_ITEM, function(t, o) {
if (1 == o.eRet) {
var i = 0;
if (o.hasOwnProperty("note")) {
if (o.note.hasOwnProperty("ivch") && !e.judgeObjectIsNull(o.note.ivch)) for (var a in o.note.ivch) i = Number(a); else if (o.note.hasOwnProperty("eqch") && !e.judgeObjectIsNull(o.note.eqch)) for (var a in o.note.eqch) i = Number(a);
r.MessageCenter.dispatch(s.EvName.SHOP_BUY_ITEM, {
itemId: i
});
}
} else 4 == o.eRet && c.default.show(n.getText("1184"));
}, this);
r.MessageCenter.on(a.HttpConst.USE_ITEM, function(o, a) {
if (1 == a.eRet) {
var p = !1;
if (a.note.hasOwnProperty("skch")) {
var h = a.note.skch, u = 0;
for (var f in h) u = Number(f);
if (u > 0) {
var d = i.getItem(u, "skill");
c.default.show(n.getText(422).replace(/\[67\]/g, n.getText(d.Name)));
}
} else if (a.hasOwnProperty("rewardArray")) if (e.batchUse) {
e.batchUse = !1;
r.MessageCenter.dispatch(s.EvName.SAVE_BOX_REWARD_EVENT, a);
} else {
v.default.addShowRewardUI1(a.rewardArray, 0, a.equipObj, {}, null, a.getKnackIds, a.gemId);
var g = [];
for (var f in a.rewardArray) g.push({
itemId: parseInt(f),
numbers: parseInt(a.rewardArray[f])
});
r.MessageCenter.dispatch(s.EvName.REWARD_ITEM, g);
} else a.hasOwnProperty("getKnackIds") && v.default.addShowRewardUI1({}, 0, {}, {}, null, a.getKnackIds);
r.MessageCenter.dispatch(s.EvName.USE_NEW_ITEM_EVENT, a);
a.hasOwnProperty("partners") && R.PartnerModel.updatePartners(a.partners);
if (a.hasOwnProperty("mpnum")) {
if (a.note.hasOwnProperty("attrch") && a.note.attrch.hasOwnProperty("mpTrained")) {
l.RoleBaseInfo.mpTrained;
l.RoleBaseInfo.mpTrained = a.note.attrch.mpTrained;
}
c.default.show(n.getText("4671").replace(/\[1\]/, a.mpnum));
}
if (a.hasOwnProperty("taskID")) {
var m = {
npcState: 2,
reqTaskObj: {},
taskObj: i.getItem(a.taskID, "tasknew")
};
_.default.operationalTasks(0, m);
}
if (a.hasOwnProperty("formulaID")) {
var y = i.getItem(a.formulaID, "formula");
D.RecastModel.formulaArr.push("" + a.formulaID);
c.default.show(n.getText(1332).replace(/\[1\]/, n.getText(y.name)));
} else if (a.hasOwnProperty("mountID")) {
p = !0;
Promise.resolve().then(function() {
return t("./RoleOtherInfo");
}).then(function(t) {
var e = t.RoleOtherInfo.mountObj.e;
t.RoleOtherInfo.mountObj[a.mountID] = 1;
t.RoleOtherInfo.mountObj.e = a.mountID;
if (e != t.RoleOtherInfo.mountObj.e) {
cc.sys.localStorage.removeItem(l.RoleBaseInfo.roleID + "mountID");
r.MessageCenter.dispatch(s.EvName.CHANGE_PLAYER_EVENT);
}
});
var T = i.getItem(a.mountID, "mount");
T && c.default.show(n.getText(123) + n.getText(T.call));
} else if (a.hasOwnProperty("titleID")) S.AchieveModel.getAchieveData().hasOwnProperty(a.titleID) ? c.default.show(n.getText(3187)) : S.AchieveModel.showTitleReward([ a.titleID ]); else if (a.hasOwnProperty("bloodEndTime")) Promise.resolve().then(function() {
return t("./RoleOtherInfo");
}).then(function(t) {
t.RoleOtherInfo.setBloodEndTime(a.bloodEndTime);
}); else if (a.hasOwnProperty("dogid")) {
var b = i.getItem(a.dogid, "npc");
c.default.show(n.getText(3231).replace(/\[1\]/, n.getText(b.NpcName)));
} else if (a.hasOwnProperty("hanyusuiTime")) {
M.NonBattleBuffModel.setBufferTotalTime(a.hanyusuiTime);
c.default.show(n.getText(3319));
} else if (a.hasOwnProperty("genGuDan")) Promise.resolve().then(function() {
return t("./RoleOtherInfo");
}).then(function(t) {
t.RoleOtherInfo.gengudanTime = a.genGuDan;
}); else if (a.hasOwnProperty("stealFlag")) {
I.StealModel.canSteal = a.stealFlag;
c.default.show(n.getText(3616));
} else if (a.hasOwnProperty("endMonthCardTime")) {
E.StoreModel.updateMonthCard(a);
var C = i.getItem(a.itemID, "item"), A = n.getText(123) + ":\n";
A = A + n.getText(4007) + "*" + C.Data1;
c.default.show(A);
} else {
if (a.hasOwnProperty("avatarInfo")) {
Promise.resolve().then(function() {
return t("./RoleOtherInfo");
}).then(function(t) {
t.RoleOtherInfo.avatarInfo = a.avatarInfo;
r.MessageCenter.dispatch(s.EvName.UPDATE_PLAYER_EVENT, {
type: 0
});
});
c.default.show(n.getText(7148));
return;
}
if (a.hasOwnProperty("itemRealgarMap")) Promise.resolve().then(function() {
return t("./RoleOtherInfo");
}).then(function(t) {
t.RoleOtherInfo.wineData = a.itemRealgarMap;
}); else if (a.hasOwnProperty("rewardSkillSkin")) {
var k = "";
for (var N in a.rewardSkillSkin) {
l.RoleBaseInfo.skillSkinData.skinData[N] = a.rewardSkillSkin[N];
var P = i.getItem(parseInt(N), "skillskin");
k = n.getText(P.name);
}
c.default.show(n.getText(6003819).replace(/\[1\]/, k));
} else if (a.hasOwnProperty("housekeeper")) {
P = i.getItem(a.housekeeper.helperId, "helper");
Promise.resolve().then(function() {
return t("../../scripts3/model3/DelegateModel");
}).then(function(t) {
t.DelegateModel.helperIdArr.push(a.housekeeper.helperId);
});
var O = {};
O[P.name.toString()] = 1;
v.default.addShowRewardUI1(null, null, {}, O);
} else if (a.hasOwnProperty("wId")) {
var B = a.wId;
if (B > 0) {
F.RoleOtherInfo.wId = B;
F.RoleOtherInfo.wArr = a.wArr;
var w = i.getItem(B, "Cosmetic");
c.default.show(n.getText(w.name), void 0, void 0, n.getText(123));
}
}
}
a.hasOwnProperty("itemSort") && (l.RoleBaseInfo.itemSort = a.itemSort);
p || r.MessageCenter.dispatch(s.EvName.UPDATE_PLAYER_EVENT, {
type: 0
});
r.MessageCenter.dispatch(s.EvName.OPEN_SWEEP_BOX_EVENT, a.itemID);
} else if (2 == a.eRet) ; else if (4 == a.eRet) {
if (e.batchUse) {
e.batchUse = !1;
r.MessageCenter.dispatch(s.EvName.FINISH_BOX_REWARD_EVENT);
return;
}
if (e.curItemId > 0) {
var L = i.getItem(e.curItemId, "item"), U = n.getText("988").replace(/\[1\]/, L.Data3), x = i.getItem(L.Data2, "item");
U = U.replace(/\[2\]/, n.getText(x.Name));
c.default.show(U);
}
} else if (5 == a.eRet) c.default.show(n.getText(1333)); else if (6 == a.eRet) c.default.show(n.getText(1388)); else if (8 == a.eRet) c.default.show(n.getText(3430)); else if (10 == a.eRet) c.default.show(n.getText(3807)); else if (11 == a.eRet) c.default.show(n.getText(3807)); else if (13 == a.eRet) c.default.show(n.getText(5862)); else if (15 == a.eRet) {
var H = a.delItemObj;
H && c.default.showReward(H, 0, {}, {}, null, null, "6000572");
r.MessageCenter.dispatch(s.EvName.USE_NEW_ITEM_EVENT, a);
} else 16 == a.eRet && c.default.show(n.getText(6003628));
}, this);
r.MessageCenter.on(a.HttpConst.ADD_ITEM, function(t, o) {
if (1 == o.eRet) {
if (o.note.hasOwnProperty("ivch") && !e.judgeObjectIsNull(o.note.ivch)) {
var i = o.note.ivch;
v.default.addShowRewardUI1(i, 0);
} else if (o.note.hasOwnProperty("eqch") && !e.judgeObjectIsNull(o.note.eqch)) {
var r = o.note.eqch, a = {};
for (var s in r) a[s] = r[s][1];
v.default.addShowRewardUI1({}, 0, a);
}
} else 2 == o.eRet && c.default.show(n.getText(448));
}, this);
r.MessageCenter.on(a.HttpConst.EQUIP_RESOLVE, function(t, e) {
if (1 == e.eRet) {
v.default.addShowRewardUI1(e.rewardArray, 0);
r.MessageCenter.dispatch(s.EvName.DECOMPOSE_EQUIP_SUCCESS_EVENT, {
itemId: e.itemID
});
} else 6 == e.eRet ? cc.log("服务器获取锁定装备数据出错") : 7 == e.eRet && cc.log("锁定装备不能分解");
}, this);
r.MessageCenter.on(a.HttpConst.EQUIP_BATCH_RESOLVE, function(t, e) {
if (1 == e.eRet) {
v.default.addShowRewardUI1(e.rewardArray, 0);
r.MessageCenter.dispatch(s.EvName.BATCH_DECOMPOSE_SUCCESS_EVENT, e.itemIDs);
} else 6 == e.eRet ? cc.log("服务器获取锁定装备数据出错") : 7 == e.eRet && cc.log("锁定装备不能分解");
}, this);
r.MessageCenter.on(a.HttpConst.GET_USEITEM_AWARD, function(t, o) {
1 == o.eRet && (1 == e.batchType ? p.default.prefabs.load("itemsUI/SelectItemReward", cc.Prefab, function(t, i) {
var n = cc.instantiate(i);
h.PopUpMgr.addPopUp(n, u.LayerMgr.popUpLayer, h.Modal.Translucent, !0);
n.addComponent("SelectItemReward").setData({
itemID: e.curItemId,
items: o.awardObj,
states: o.awardStates
});
}) : 2 == e.batchType && c.default.showBatchSelectDialog([ e.curItemId, o.awardObj, o.awardStates ]));
}, this);
r.MessageCenter.on(a.HttpConst.CHOOSE_USEITEM_AWARD, function(t, e) {
if (1 == e.eRet) {
e.chooseID;
v.default.addShowRewardUI1(e.cData);
var o = [];
for (var i in e.cData) o.push({
itemId: parseInt(i),
numbers: e.cData[i]
});
r.MessageCenter.dispatch(s.EvName.REWARD_ITEM, o);
r.MessageCenter.dispatch(s.EvName.USE_NEW_ITEM_EVENT, e);
} else if (15 == e.eRet) {
var n = e.delItemObj;
if (n && !cc.js.isEmptyObject(n)) {
n && c.default.showReward(n, 0, {}, {}, null, null, "6000572");
r.MessageCenter.dispatch(s.EvName.USE_NEW_ITEM_EVENT, e);
}
}
}, this);
r.MessageCenter.on(a.HttpConst.RECOVER_YOUNG, function(o, a) {
if (1 == a.eRet) {
var l = i.getItem(e.curItemId, "item");
Promise.resolve().then(function() {
return t("./RoleOtherInfo");
}).then(function(t) {
t.RoleOtherInfo.buyAgeTime += a.itemNum * parseInt(l.Data1);
k.playerInfo.entity.numJindan = t.RoleOtherInfo.buyAgeTime;
});
c.default.show(n.getText(1214).replace(/\[1\]/, a.itemNum * l.Data1));
r.MessageCenter.dispatch(s.EvName.USE_NEW_ITEM_EVENT, a);
} else 2 == a.eRet ? c.default.show(n.getText(1181)) : 3 == a.eRet ? c.default.show(n.getText(1173)) : 4 == a.eRet && c.default.show(n.getText(1174));
}, this);
r.MessageCenter.on(a.HttpConst.CHANGE_NAME, function(t, o) {
if (1 == o.eRet) {
l.RoleBaseInfo.userName = e.newName;
r.MessageCenter.dispatch(s.EvName.SET_NEW_NAME_EVENT);
r.MessageCenter.dispatch(s.EvName.USE_NEW_ITEM_EVENT, o);
r.MessageCenter.dispatch(s.EvName.UPDATA_TITLE_NAME);
} else 2 == o.eRet ? c.default.show(n.getText(427)) : 3 == o.eRet ? c.default.show(n.getText(1631)) : 99 == o.eRet && c.default.show(n.getText("480"));
}, this);
r.MessageCenter.on(a.HttpConst.SAN_GONG, function(t, e) {
if (1 == e.eRet) {
r.MessageCenter.dispatch(s.EvName.USE_NEW_ITEM_EVENT, e);
c.default.show(n.getText(123) + e.backpro + n.getText(37));
}
}, this);
r.MessageCenter.on(a.HttpConst.IS_CAN_SHARE, function(t, e) {
1 == e.eRet && r.MessageCenter.dispatch(s.EvName.SHARE_ITEM_REWRAD_EVENT, e);
}, this);
r.MessageCenter.on(a.HttpConst.GETSHARE_PIC_AWARD, function(t, e) {
1 == e.eRet ? v.default.addShowRewardUI1(e.rewardArray, 0) : c.default.show(n.getText(1093));
}, this);
r.MessageCenter.on(a.HttpConst.ADD_SEX_KILL, function(t, e) {
if (1 == e.eRet) {
l.RoleBaseInfo.sexState = 2;
var o = {
str: n.getText("3804")
};
p.default.prefabs.load("comUI/KillDeadUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
h.PopUpMgr.addPopUp(i, u.LayerMgr.popUpLayer);
i.addComponent("KillDeadUI").setData(o);
});
r.MessageCenter.dispatch(s.EvName.CHANGE_PLAYER_EVENT);
}
}, this);
r.MessageCenter.on(a.HttpConst.PUT_ON_EQUIPMENT, function(t, e) {
if (1 == e.eRet) {
r.MessageCenter.dispatch(s.EvName.CHANGE_ROLE_INFO);
r.MessageCenter.dispatch(s.EvName.UPDATE_PLAYER_EVENT);
}
}, this);
r.MessageCenter.on(a.HttpConst.GET_EQUIP_LOCKS, function(t, o) {
1 == o.eRet && (e.lockEquips = o.equipLocks);
});
r.MessageCenter.on(a.HttpConst.ADD_EQUIP_LOCK, function(t, o) {
if (1 == o.eRet) {
e.lockEquips = o.equipLocks;
r.MessageCenter.dispatch(s.EvName.REFRESH_LOCK_ARRAY, o.equipLocks);
}
}, this);
r.MessageCenter.on(a.HttpConst.DELETE_EQUIP_LOCK, function(t, o) {
if (1 == o.eRet) {
e.lockEquips = o.equipLocks;
r.MessageCenter.dispatch(s.EvName.REFRESH_LOCK_ARRAY, o.equipLocks);
}
}, this);
r.MessageCenter.on(a.HttpConst.GET_DROP_AWARD, function(t, e) {
1 == e.eRet && r.MessageCenter.dispatch(s.EvName.RECEIVED_DROP_AWARD, e);
}, this);
};
e.prototype.reqGetEquipLocks = function() {
m.NetMgr.http.sendReqWithMask(a.HttpConst.GET_EQUIP_LOCKS, {});
};
e.prototype.reqAddEquipLock = function(t) {
var e = o.InventoryModel.getEquipmentInfo(t);
m.NetMgr.http.sendReqWithMask(a.HttpConst.ADD_EQUIP_LOCK, {
itemID: e.id
});
};
e.prototype.reqDeleteEquipLock = function(t) {
var e = o.InventoryModel.getEquipmentInfo(t);
m.NetMgr.http.sendReqWithMask(a.HttpConst.DELETE_EQUIP_LOCK, {
itemID: e.id
});
};
e.prototype.reqSetPlayerItemSort = function(t, e) {
void 0 === e && (e = 0);
m.NetMgr.http.sendReqWithMask(a.HttpConst.SET_PLAYER_ITEMSORT, {
itemId: t,
type: e
});
};
e.prototype.reqSetPlayerSkillSort = function(t, e) {
void 0 === e && (e = 0);
m.NetMgr.http.sendReqWithMask(a.HttpConst.SET_PLAYER_SKILLSORT, {
skillId: t,
type: e
});
};
e.prototype.checkEquipLocked = function(t) {
return this.lockEquips.indexOf(parseInt(t)) >= 0;
};
e.prototype.setLockEquips = function(t) {
this.lockEquips = t;
};
e.prototype.parseEqData = function(t) {
for (var e in t) {
var o = t[e], i = this.parseEq(parseInt(e), o);
this.addEq(i);
}
};
e.prototype.updateEq = function(t, e) {
var o = this.parseEq(t, e);
this.equipmentDic.hasOwnProperty(t) || this.signNewItems([ t ], 1);
this.deleteEq(t);
this.addEq(o);
};
e.prototype.deleteEq = function(t) {
if (this.equipmentDic.hasOwnProperty(t)) {
var e = this.equipmentDic[t];
if (this.equipByItemID.hasOwnProperty(e.itemID)) {
var o = this.equipByItemID[e.itemID], i = o.indexOf(e);
i >= 0 && o.splice(i, 1);
}
delete this.equipmentDic[t];
}
y.InhertEquipModel.allInhertEquips.hasOwnProperty(t) && delete y.InhertEquipModel.allInhertEquips[t];
};
e.prototype.addEq = function(t) {
this.equipmentDic[t.id] = t;
if (2 == t.type) {
this.equipByItemID.hasOwnProperty(t.itemID) || (this.equipByItemID[t.itemID] = []);
this.equipByItemID[t.itemID].push(t);
}
};
e.prototype.getPlainEqStrct = function(t, e) {
return {
id: t,
type: 1,
itemID: t,
num: e
};
};
e.prototype.parseEq = function(t, e) {
var o = new f.EqItem();
o.id = t;
o.type = e[0];
if (1 == o.type) {
o.itemID = o.id;
o.num = e[1];
e[2] && (o.weaponSkinId = e[2]);
} else {
o.itemID = e[1];
o.num = 1;
o.attrs = e[2];
var i = 0;
for (var n in o.attrs) ++i;
o.numAttr = i;
e[3] && (o.crystalIds = e[3]);
e[4] && (o.weaponSkinId = e[4]);
}
return o;
};
e.prototype.getEqQuality = function(t) {
var e = "";
switch (t) {
case 1:
e = "D*";
break;

case 2:
e = "C*";
break;

case 3:
e = "B*";
break;

case 4:
e = "A*";
break;

case 5:
e = "S*";
}
return e;
};
e.prototype.getEquipmentInfo = function(t) {
if (this.equipmentDic.hasOwnProperty(t)) return this.equipmentDic[t];
var e = T.TowerModel.getTowerEquips();
return e.hasOwnProperty(t) ? e[t] : null;
};
e.prototype.getSpecEqArrByItemID = function(t) {
return this.equipByItemID.hasOwnProperty(t) ? this.equipByItemID[t] : null;
};
e.prototype.canUseItem = function(t) {
var e = i.getItem(t, "item");
return !d.InventoryDB.useItem(e);
};
e.prototype.setItem = function(t, e) {
var o = l.RoleBaseInfo.getItemObj();
if (e <= 0) {
if (o.hasOwnProperty(t)) {
var n = i.getItem(t, "item");
delete o[t];
l.RoleBaseInfo.type2Items.hasOwnProperty(n.Type) && delete l.RoleBaseInfo.type2Items[n.Type][t];
}
this.setItemChecked([ t ], 0);
} else if (n = i.getItem(t, "item")) {
this.checkPlusItemNum(t, e);
o.hasOwnProperty(t) ? o[t].numbers = e : o[t] = new g.IvItem(t, e, n.quality);
l.RoleBaseInfo.type2Items.hasOwnProperty(n.Type) || (l.RoleBaseInfo.type2Items[n.Type] = {});
l.RoleBaseInfo.type2Items[n.Type][t] = o[t].numbers;
} else cc.log("no such item:" + t);
l.RoleBaseInfo.onItemCh(t);
};
e.prototype.sellItem = function(t) {
for (var e = this.equipmentDic, o = 0, r = !1, s = "", p = 0; p < t.length; p++) {
var h = t[p], u = 0;
if (2 == h[0]) {
u = e[h[1]].itemID;
var f = i.getItem(u, "item");
if (e[h[1]].numAttr >= 3 || parseInt(f.equiplevel) >= 200) {
r = !0;
var d = {
itemId: u,
uID: h[1],
numAttr: e[h[1]].numAttr
};
s += b.PackageModel.getEquipOrItemName(d) + "\n";
}
} else u = h[1];
var g = i.getItem(u, "item");
o += parseInt(g.Price) * h[2];
}
if (r) if (l.RoleBaseInfo.coins + o > 15e8) {
var y = 15e8 - l.RoleBaseInfo.coins;
y < 0 && (y = 0);
var v = n.getText(9154).replace(/\[1\]/, y);
c.default.show(v, [ {
flag: 0,
name: n.getText("120")
}, {
flag: 1,
name: n.getText("333")
} ], function(e) {
0 == e && c.default.showSaleShopItemListDialog({
strName: s,
reqData: {
saleArr: t
}
});
}.bind(this));
} else c.default.showSaleShopItemListDialog({
strName: s,
reqData: {
saleArr: t
}
}); else if (l.RoleBaseInfo.coins + o > 15e8) {
var _ = 15e8 - l.RoleBaseInfo.coins;
_ < 0 && (_ = 0);
v = n.getText(9154).replace(/\[1\]/, _);
c.default.show(v, [ {
flag: 0,
name: n.getText("120")
}, {
flag: 1,
name: n.getText("333")
} ], function(e) {
if (0 == e) {
var o = {
saleArr: t
};
m.NetMgr.http.sendRequest(a.HttpConst.SELL_ITEM, o);
}
}.bind(this));
} else {
var S = {
saleArr: t
};
m.NetMgr.http.sendRequest(a.HttpConst.SELL_ITEM, S);
}
};
e.prototype.buyItem = function(t, e) {
var o = {
itemID: t,
itemNum: e
};
m.NetMgr.http.sendRequest(a.HttpConst.BUY_SHOP_ITEM, o);
};
e.prototype.useItemFunc = function(e, o, r, s) {
var l = this;
void 0 === r && (r = 0);
void 0 === s && (s = !1);
if ((8 == o || 13 == o) && b.PackageModel.judgePackageLimit()) return !0;
if (34 != o && 32 != o || !C.CrossServiceModel.isEnterCrossServer()) {
this.batchUse = !1;
this.curItemId = e;
void 0 === s && (s = !1);
var f = {
itemID: e,
itemNum: r
};
if (2 == o) {
f.curHp = k.playerInfo.entity.hp.remaining;
f.maxhpLimit = k.playerInfo.entity.hp.limit;
} else if (3 == o) {
f.curMp = k.playerInfo.entity.mp.remaining;
f.maxmpLimit = k.playerInfo.entity.mp.limit;
} else if (6 == o) {
f.maxhpLimit = k.playerInfo.entity.hp.limit;
f.hpfinalValue = k.playerInfo.entity.hp.finalValue;
} else if (25 == o) {
f.curHp = k.playerInfo.entity.hp.remaining;
f.maxhpLimit = k.playerInfo.entity.hp.limit;
f.curMp = k.playerInfo.entity.mp.remaining;
f.maxmpLimit = k.playerInfo.entity.mp.limit;
} else if (23 == o) {
f.curHp = k.playerInfo.entity.hp.finalValue;
f.maxhpLimit = f.curHp;
f.curMp = k.playerInfo.entity.mp.finalValue;
f.maxmpLimit = f.curMp;
} else if (33 == o) {
f.curHp = k.playerInfo.entity.hp.remaining;
f.maxhpLimit = k.playerInfo.entity.hp.limit;
f.curMp = k.playerInfo.entity.mp.remaining;
f.maxmpLimit = k.playerInfo.entity.mp.limit;
f.hpfinalValue = k.playerInfo.entity.hp.finalValue;
} else 1 == o && (f.hg = k.playerInfo.entity.hunger.remaining);
if (19 == o) m.NetMgr.http.sendRequest(a.HttpConst.RECOVER_YOUNG, {
itemID: e,
itemNum: r
}); else if (17 == o) {
h.PopUpMgr.removePopUp(this.TreasureMap);
this.TreasureMap = null;
p.default.prefabs.load("treasure/treasureMap", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
h.PopUpMgr.addPopUp(i, u.LayerMgr.popUpLayer);
i.addComponent("TreasureMap").setData({
id: e,
typeid: 1
});
l.TreasureMap = i;
});
} else if (30 == o) {
var d = i.getItem(e, "item"), g = i.getItem(d.Data1, "npc"), y = n.getText(3457).replace(/\[1\]/, n.getText(g.NpcName));
Promise.resolve().then(function() {
return t("./RoleOtherInfo");
}).then(function(t) {
0 == t.RoleOtherInfo.homeFarmId ? c.default.show(n.getText(3716)) : c.default.show(y, [ {
flag: 0,
name: n.getText("634")
}, {
flag: 1,
name: n.getText("333")
} ], function(t) {
0 == t && m.NetMgr.http.sendRequest(a.HttpConst.USE_ITEM, f);
});
});
} else s ? m.NetMgr.http.sendRequest(a.HttpConst.USE_ITEM, f) : m.NetMgr.http.sendReqWithMask(a.HttpConst.USE_ITEM, f);
}
};
e.prototype.reqBatchUseItem = function(t, e) {
void 0 === e && (e = 1);
this.curItemId = t;
this.batchUse = !0;
m.NetMgr.http.sendRequest(a.HttpConst.USE_ITEM, {
itemID: t,
itemNum: 1
}, null, !1);
};
e.prototype.reqUseItems = function(t, e) {
void 0 === e && (e = 1);
this.curItemId = t;
m.NetMgr.http.sendRequest(a.HttpConst.USE_ITEM, {
itemID: t,
itemNum: e
}, null, !1);
};
e.prototype.addItem = function(t, e) {
var o = {
itemID: t,
itemNum: e
};
m.NetMgr.http.sendRequest(a.HttpConst.ADD_ITEM, o);
};
e.prototype.reqPutOnEquipment = function(t, e, o) {
var i = k.playerInfo.entity, n = {
EquipmentType: t,
itemID: e,
hp: i.hp.remaining,
hplmt: i.hp.limit,
gTime: i.totalGameTime.gameTime,
mp: i.mp.remaining
};
l.RoleBaseInfo.putOnEquipment(t, e);
m.NetMgr.http.sendReqWithMask(a.HttpConst.PUT_ON_EQUIPMENT, n);
this.showLoadEquipTip(t, e, o);
};
e.prototype.freshEquipWeap = function(t, e) {
if (1 == t) if (0 == e) r.MessageCenter.dispatch(s.EvName.UPDATE_PLAYER_EVENT, {
type: t,
itemId: 0
}); else {
var o = this.equipmentDic, i = y.InhertEquipModel.allInhertEquips, n = T.TowerModel.getTowerEquips();
i.hasOwnProperty(e) ? r.MessageCenter.dispatch(s.EvName.UPDATE_PLAYER_EVENT, {
type: t,
itemId: i[e]
}) : o.hasOwnProperty(e) ? r.MessageCenter.dispatch(s.EvName.UPDATE_PLAYER_EVENT, {
type: t,
itemId: o[e].itemID
}) : n.hasOwnProperty(e) && r.MessageCenter.dispatch(s.EvName.UPDATE_PLAYER_EVENT, {
type: t,
itemId: n[e].itemID
});
}
};
e.prototype.showLoadEquipTip = function(t, e, o) {
if (1 == t) if (0 == e) c.default.show(n.getText(3642)); else {
var r = this.equipmentDic;
if (r.hasOwnProperty(e)) {
var a = i.getItem(r[e].itemID, "item"), s = n.getText({
1: 397,
2: 396,
3: 398,
4: 399,
5: 400,
6: 16
}[Number(a.WeaponType)]);
if (0 == o) c.default.show(n.getText(3641).replace(/\[1\]/, s)); else {
var l = i.getItem(o, "item");
parseInt(l.WeaponType) != parseInt(a.WeaponType) && c.default.show(n.getText(3641).replace(/\[1\]/, s));
}
}
}
};
e.prototype.reqResolveEquip = function(t) {
this.curItemId = t;
m.NetMgr.http.sendRequest(a.HttpConst.EQUIP_RESOLVE, {
itemID: t
});
};
e.prototype.reqBatchResolveEquip = function(t) {
m.NetMgr.http.sendRequest(a.HttpConst.EQUIP_BATCH_RESOLVE, {
itemIDs: t
});
};
e.prototype.reqGetItemBox = function(t, e) {
void 0 === e && (e = 0);
this.curItemId = t;
this.boxType = e;
m.NetMgr.http.sendRequest(a.HttpConst.GET_USEITEM_AWARD, {
itemID: t
});
};
e.prototype.reqChooseItemAward = function(t, e) {
this.curItemId = t;
m.NetMgr.http.sendRequest(a.HttpConst.CHOOSE_USEITEM_AWARD, {
itemID: t,
cData: e
});
};
e.prototype.reqCanShareItem = function(t) {
this.curItemId = t;
m.NetMgr.http.sendReqWithMask(a.HttpConst.IS_CAN_SHARE, {
propID: t
});
};
e.prototype.reqShareReward = function() {
m.NetMgr.http.sendReqWithMask(a.HttpConst.GETSHARE_PIC_AWARD, {
propID: A.AdModel.isItemShare
});
};
e.prototype.judgeObjectIsNull = function(t) {
var e = !0;
for (var o in t) {
e = !1;
break;
}
return e;
};
e.prototype.reqClientGm = function(t) {
var e = {
gmString: t
};
m.NetMgr.http.sendReqWithMask(a.HttpConst.CLIENTGMCOMMON, e);
};
e.prototype.reqResetNameItem = function(t) {
this.newName = t;
m.NetMgr.http.sendRequest(a.HttpConst.CHANGE_NAME, {
newName: t
});
};
e.prototype.reqSangong = function(t, e) {
m.NetMgr.http.sendRequest(a.HttpConst.SAN_GONG, {
skillID: e,
propID: t
});
};
e.prototype.reqGetDropAward = function(t) {
m.NetMgr.http.sendRequest(a.HttpConst.GET_DROP_AWARD, {
drops: t
});
};
e.prototype.updateEquipItem = function(t, e) {
if (this.equipmentDic.hasOwnProperty(e)) {
this.equipmentDic[e].itemID = t[1];
this.equipmentDic[e].attrs = t[2];
}
};
e.prototype.killRewardEq = function(t, e) {
var o = this.parseEq(t, e);
this.killDeleteEq(t);
this.addEq(o);
};
e.prototype.killDeleteEq = function(t) {
if (this.equipmentDic.hasOwnProperty(t)) {
var e = this.equipmentDic[t];
if (this.equipByItemID.hasOwnProperty(e.itemID)) {
var o = this.equipByItemID[e.itemID], i = o.indexOf(e);
i >= 0 && o.splice(i, 1);
}
delete this.equipmentDic[t];
}
};
e.prototype.itemUsePopLayer = function(e) {
var o = this, r = i.getItem(e.itemId, "item");
if (!d.InventoryDB.useItem(r)) if (1 == r.Effect || 2 == r.Effect || 3 == r.Effect || 4 == r.Effect || 47 == r.Effect || 19 == r.Effect || 32 == r.Effect || 34 == r.Effect) p.default.prefabs.load("comUI/tanchuang/ChooseItemUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
h.PopUpMgr.addPopUp(o, u.LayerMgr.popUpLayer, 1, !0);
o.addComponent("BatchUsedUI").setData(r);
}); else if (9 == r.Effect || 61 == r.Effect) p.default.prefabs.load("noticeboard/LetterUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
h.PopUpMgr.addPopUp(o, u.LayerMgr.popUpLayer, 1, !0);
o.addComponent("LetterUI").setData(r);
}); else if (27 == r.Effect) {
if (C.CrossServiceModel.isEnterCrossServer()) return;
p.default.prefabs.load("itemsUI/rename", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
h.PopUpMgr.addPopUp(o, u.LayerMgr.popUpLayer, 1, !0);
o.addComponent("ResetNewName");
});
} else if (35 == r.Effect) p.default.prefabs.load("itemsUI/Sangong", cc.Prefab, function(t, r) {
var a = cc.instantiate(r);
h.PopUpMgr.addPopUp(a, u.LayerMgr.popUpLayer, 1, !0);
a.addComponent("SanGongNGUI").setData({
cb: function(t) {
var r = i.getItem(t.id, "skill"), a = i.getItem(t.lv, "level"), s = k.playerInfo.entity, l = O.SkillTable.getQualitySkillCoefficient(r, t.id), c = Math.floor(a.allpotential * l * i.getConstByID("127") * N.SkillUpgradeModel.getTrainingCoe(s.perception.getRawValue()));
p.default.prefabs.load("comUI/PromptUI", cc.Prefab, function(i, a) {
var s = cc.instantiate(a);
h.PopUpMgr.addPopUp(s, u.LayerMgr.popUpLayer);
s.addComponent("PromptUI").setDataFunc(n.getText(3446).replace(/\[1\]/, t.lv).replace(/\[2\]/, n.getText(r.Name)).replace(/\[3\]/, c), [ 333, 332 ], null, function() {
o.reqSangong(e.itemId, t.id);
});
});
}
});
}); else if (41 == r.Effect) N.SkillUpgradeModel.useItemUpgradeSkillList(e.itemId); else if (62 == r.Effect) Promise.resolve().then(function() {
return t("../../scripts3/model3/GoodEvilModel");
}).then(function(t) {
t.GoodEvilModel.getCareerRecord(e.itemId);
}); else {
if (16 == r.Effect) {
if (U.UserModel.entity.luckValue >= 100) {
c.default.show(n.getText(957));
return;
}
} else if (33 == r.Effect) {
c.default.show(n.getText(3321).replace(/\[1\]/, n.getText(r.Name)), [ {
flag: 0,
name: n.getText(332)
}, {
flag: 1,
name: n.getText(333)
} ], function(t) {
0 == t && o.useItemFunc(e.itemId, r.Effect, 1);
});
return;
}
this.useItemFunc(e.itemId, r.Effect, 1);
}
};
e.prototype.signNewItems = function(t, e) {
var o;
switch (e) {
case 1:
o = this.newEquips;
break;

case 2:
o = this.tipSkills;
break;

case 3:
o = this.newMaterias;
break;

default:
o = this.newItems;
}
for (var n = [ 0, 1, 4001, 4002, 4003 ], r = parseInt(B.IceBedModel.popingItem), a = 0; a < t.length; a++) if (!(r > 0 && r == t[a])) {
if (1 == e) {
var s = this.getEquipmentInfo(t[a]);
if (s) {
var c = i.getItem(s.itemID, "item");
if (O.SkillTable.getMyRoleArtLv() > 100 && c.equiplevel < 100) continue;
}
}
if (!(0 == e && n.indexOf(parseInt(t[a])) >= 0)) if (2 != e) o.indexOf(parseInt(t[a])) < 0 && o.push(parseInt(t[a])); else for (var p = i.getItem(t[a], "skill_Trick").Trick_use_skill, h = this.getTipSettingChecks()[4], u = h && h[0], f = 0; f < p.length; f++) o.indexOf(p[f]) < 0 && !u && o.push(p[f]);
}
this.updateMarks(!0);
P.LocalStorageMgr.setItem([ "newItems", "newEquips", "newKnack4Skills" ][e] + l.RoleBaseInfo.roleID, o);
};
e.prototype.checkPlusItemNum = function(t, e) {
0 == l.RoleBaseInfo.getItemNum(t) && e > 0 && this.signNewItems([ t ], 0);
};
e.prototype.checkPlusEquipNum = function(t, e, o) {
e.num < o && this.signNewItems([ t ], 1);
};
e.prototype.getNewItemList = function(t) {
void 0 === t && (t = 0);
var e, o = [];
switch (t) {
case 1:
e = this.newEquips;
break;

case 2:
e = this.tipSkills;
break;

case 3:
e = this.newMaterias;
break;

default:
e = this.newItems;
}
for (var i = e.length - 1; i >= 0; i--) o.push(e[i]);
return o;
};
e.prototype.checkNewItems = function(t) {
return (0 == t ? this.homeMark : this.menuMarks[t - 1]) && this.getAllNewBySetting();
};
e.prototype.checkNewItemsState = function() {
this.newItems = [];
this.newEquips = [];
this.tipSkills = [];
this.newMaterias = [];
var t = P.LocalStorageMgr.getItem("newItems" + l.RoleBaseInfo.roleID);
if (t) for (var e = 0; e < t.length; e++) l.RoleBaseInfo.getItemNum(t[e]) > 0 && this.newItems.push(t[e]);
if (t = P.LocalStorageMgr.getItem("newEquips" + l.RoleBaseInfo.roleID)) for (e = 0; e < t.length; e++) {
var o = this.getEquipmentInfo(t[e]);
o && 1 == o.type && this.newEquips.push(t[e]);
}
if (t = P.LocalStorageMgr.getItem("newKnack4Skills" + l.RoleBaseInfo.roleID)) for (e = 0; e < t.length; e++) O.SkillTable.dic.hasOwnProperty(t[e]) && this.tipSkills.push(t[e]);
if (t = P.LocalStorageMgr.getItem("newMaterias" + l.RoleBaseInfo.roleID)) for (e = 0; e < t.length; e++) this.crystalDic.hasOwnProperty(t[e]) && this.newMaterias.push(t[e]);
var i = P.LocalStorageMgr.getItem("newStates" + l.RoleBaseInfo.roleID);
if (i) {
this.homeMark = i.home;
this.menuMarks = i.menu;
}
this.cleanLHTempSigns();
};
e.prototype.setItemChecked = function(t, e) {
if (!(t.length <= 0)) {
var o;
switch (e) {
case 1:
o = this.newEquips;
break;

case 2:
o = this.tipSkills;
break;

case 3:
o = this.newMaterias;
break;

default:
o = this.newItems;
}
for (var i = 0; i < t.length; i++) {
var n = o.indexOf(parseInt(t[i]));
n >= 0 && o.splice(n, 1);
}
P.LocalStorageMgr.setItem([ "newItems", "newEquips", "newKnack4Skills", "newMaterias" ][e] + l.RoleBaseInfo.roleID, o);
this.updateMarks(!1);
}
};
e.prototype.updateMarks = function(t) {
this.homeMark = (t || this.homeMark) && (this.newItems.length > 0 || this.newEquips.length > 0 || this.tipSkills.length > 0 || this.newMaterias.length > 0);
this.menuMarks[0] = (t || this.menuMarks[0]) && (this.newItems.length > 0 || this.newEquips.length > 0 || this.newMaterias.length > 0);
this.menuMarks[1] = (t || this.menuMarks[1]) && this.tipSkills.length > 0;
r.MessageCenter.dispatch(s.EvName.SHOW_NEW_ITEMS);
};
e.prototype.setButtonChecked = function(t) {
0 == t ? this.homeMark = !1 : this.menuMarks[t - 1] = !1;
r.MessageCenter.dispatch(s.EvName.SHOW_NEW_ITEMS);
P.LocalStorageMgr.setItem("newStates" + l.RoleBaseInfo.roleID, {
home: this.homeMark,
menu: this.menuMarks
});
};
e.prototype.cleanLHTempSigns = function() {
for (var t = this.newItems.length - 1; t >= 0; t--) i.getItem(this.newItems[t], "lh_temporary") && this.newItems.splice(t, 1);
for (t = this.newEquips.length - 1; t >= 0; t--) {
var e = this.getEquipmentInfo(this.newEquips[t]);
e && i.getItem(e.itemID, "lh_temporary") && this.newEquips.splice(t, 1);
}
this.updateMarks(!1);
};
e.prototype.getItemSettingCheck = function(t) {
var e = i.getItem(t, "item");
if (null == e) return !1;
var o = this.getTipSettingChecks();
if (1 == e.Type) return null != o[1] && 1 == o[1][e.EquipType];
var n = i.getTable("effectcategory");
for (var r in n) for (var a = n[r].page.split("|"), s = 0; s < a.length; s++) for (var l = a[s].split(","), c = 0; c < l.length; c++) if (e.Effect == l[c]) return null != o[parseInt(r) - 1] && 1 == o[parseInt(r) - 1][s + 1];
return !1;
};
e.prototype.getSkillSettingCheck = function(t) {
var e = i.getItem(t, "skill");
if (e) {
var o = this.getTipSettingChecks();
return !!o[4] && 1 == o[4][e.Type];
}
return !1;
};
e.prototype.isSkillShowTip = function(t) {
return this.tipSkills.indexOf(t) >= 0;
};
e.prototype.getAllNewBySetting = function() {
for (var t = 0; t < this.newItems.length; t++) if (null != i.getItem(this.newItems[t], "item") && !this.getItemSettingCheck(this.newItems[t])) return !0;
for (t = 0; t < this.newEquips.length; t++) {
var e = this.getEquipmentInfo(this.newEquips[t]);
if (e) {
if (null == i.getItem(e.itemID, "item")) continue;
if (!this.getItemSettingCheck(e.itemID)) return !0;
}
}
for (t = 0; t < this.newMaterias.length; t++) {
var o = this.crystalDic[this.newMaterias[t]];
if (o) {
var n = o.itemId;
if (i.getItem(n, "item") && !this.getItemSettingCheck(n)) return !0;
}
}
for (t = 0; t < this.tipSkills.length; t++) return !this.getSkillSettingCheck(this.tipSkills[t]);
return !1;
};
e.prototype.getTipSettingChecks = function() {
var t = cc.sys.localStorage.getItem("TipSetting");
return null != t && "" != t ? JSON.parse(t) : [];
};
e.prototype.getTipSettingCheck = function(t, e) {
var o = this.getTipSettingChecks();
return !!o[t] && (o.length > e + 1 ? o[t][e + 1] : o[t][0]);
};
e.prototype.getCycleNotRemainDes = function(t) {
return 0 == t.remain ? "\n" + n.getText(9683) : "";
};
e.prototype.getItemEndTime = function(t) {
if (0 == t.DeleteDate.length) return "";
var e = t.DeleteDate[0] - L.TimeMgr.getSTimestamp() + L.TimeMgr.getSTByDate();
return "\n" + n.getText("6000573").replace(/\[1\]/, L.TimeMgr.transTStamp3Date(e));
};
e.prototype.getBatchNum = function() {
var t = 0;
for (var e in this.batchNumMap) t += this.batchNumMap[e];
return t;
};
e.prototype.getCanBatchNum = function(t) {
var e = 0;
for (var o in this.batchNumMap) o != t.toString() && (e += this.batchNumMap[o]);
return this.batchItemNum - e;
};
e.prototype.resetBatchData = function() {
this.batchItemNum = 0;
this.batchNumMap = {};
};
e.prototype.getMateriaShowList = function(t, e) {
var o = [];
for (var n in this.crystalDic) {
var r = this.crystalDic[n], a = i.getItem(r.itemId, "item");
if (a && (!t || !t.has(a.quality))) {
var s = i.getItem(a.Data1, "gemgenerate");
if (!s) continue;
for (var l = s.type, c = !1, p = 0; p < l.length; p++) if (!e || e[l[p]]) {
c = !0;
break;
}
if (c) {
var h = r.num - r.inlayEquipIds.length;
if (h > 0) {
var u = parseInt(n), f = {
itemId: r.itemId,
numbers: h,
uID: u,
newTag: this.newMaterias.indexOf(u) + 1
};
o.push(f);
}
}
}
}
return o;
};
e.prototype.checkMateriaLocked = function(t) {
var e = !1, o = this.crystalDic[t];
o && (e = o.locked);
return e;
};
e.prototype.parseCrystalData = function(t, e) {
void 0 === e && (e = !1);
var o = [], i = [];
if (e) {
this.crystalDic = {};
this.cGuarantee.length = 0;
}
for (var n in t) {
var r = t[n];
if (r) if ("bd" == n) this.cGuarantee = r; else {
var a = this.parseCrystalItem(r);
e || this.crystalDic[parseInt(n)] || o.push(parseInt(n));
this.crystalDic[parseInt(n)] = a;
} else if (this.crystalDic[n]) {
i.push(parseInt(n));
delete this.crystalDic[n];
}
}
i.length > 0 && this.setItemChecked(i, 3);
o.length > 0 && this.signNewItems(o, 3);
};
e.prototype.parseCrystalItem = function(t) {
var e = new x.CrystalItem();
e.itemId = t[0];
Object.keys(t[1]).length > 0 && (e.attrMap = t[1]);
t[2] > 0 && (e.skillId = t[2]);
Array.isArray(t[3]) ? e.inlayEquipIds = t[3] : t[3] > 0 && (e.inlayEquipIds = [ t[3] ]);
e.locked = t[4] > 0;
e.num = t[5] ? t[5] : 1;
return e;
};
e.prototype.getFusionGuranteeNum = function(t) {
return t < this.cGuarantee.length ? this.cGuarantee[t] : 0;
};
e.prototype.updateFusionGruanteeArr = function(t) {
this.cGuarantee = t;
};
e.prototype.getEquipCrystalsCopy = function(t) {
if (t.crystalIds) {
var e = [];
t.crystalIds.forEach(function(t) {
e.push(t);
});
return e;
}
return null;
};
e.prototype.getCrystalName = function(t, e) {
e || (e = this.crystalDic);
if (0 != t && e[t]) {
var o = i.getItem(e[t].itemId, "item");
return n.getText(o.Name);
}
return n.getText(6013328);
};
e.prototype.checkSaleIsWeaponSkin = function(t) {
for (var e = this.equipmentDic, o = "", i = 0; i < t.length; i++) {
var n = t[i], r = 0;
if (2 == n[0]) {
r = e[n[1]].itemID;
if (parseInt(e[n[1]].weaponSkinId) > 0) {
var a = {
itemId: r,
uID: n[1],
numAttr: e[n[1]].numAttr
};
o += b.PackageModel.getEquipOrItemName(a) + "\n";
}
}
}
return o;
};
e.prototype.destroy = function() {
this.crystalDic = {};
this.cGuarantee.length = 0;
this.curItemId = 0;
this.equipmentDic = {};
this.equipByItemID = {};
this.batchUse = !1;
this.newName = "";
this.batchType = 1;
};
return e;
}();
o.InventoryModel = new H();
cc._RF.pop();
}, {
"../../scripts3/model3/DelegateModel": void 0,
"../../scripts3/model3/GoodEvilModel": void 0,
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/LocalStorageMgr": "LocalStorageMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../mgrs/TimeMgr": "TimeMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./AchieveModel": "AchieveModel",
"./AdModel": "AdModel",
"./CrossServiceModel": "CrossServiceModel",
"./IceBedModel": "IceBedModel",
"./InhertEquipModel": "InhertEquipModel",
"./InventoryDB": "InventoryDB",
"./NonBattleBuffModel": "NonBattleBuffModel",
"./PackageModel": "PackageModel",
"./PartnerModel": "PartnerModel",
"./RecastModel": "RecastModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./SkillTable": "SkillTable",
"./SkillUpgradeModel": "SkillUpgradeModel",
"./StealModel": "StealModel",
"./StoreModel": "StoreModel",
"./TaskModel": "TaskModel",
"./TaskSystemMgr": "TaskSystemMgr",
"./TowerModel": "TowerModel",
"./UserModel": "UserModel",
"./vos/CrystalItem": "CrystalItem",
"./vos/EqItem": "EqItem",
"./vos/IvItem": "IvItem",
"./vos/PlayerInfo": "PlayerInfo",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],