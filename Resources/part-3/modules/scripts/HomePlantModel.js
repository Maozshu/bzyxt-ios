HomePlantModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "91f957faJZKPrC8TXEOxwHx", "HomePlantModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.HomePlantModel = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../gameconfigs/LangMgr"), r = t("../core/events/MessageCenter"), a = t("../gui/uicomponents/Alert"), s = t("../net/HttpConst"), l = t("./RoleOtherInfo"), c = t("../utils/EvName"), p = t("./GameStates"), h = t("./UserModel"), u = t("./MarryModel"), f = t("../mgrs/BundleMgr"), d = t("../core/ui/mgrs/PopUpMgr"), g = t("../mgrs/LayerMgr"), m = t("../mgrs/StoryDialogMgr"), y = t("../mgrs/PlantSystemMgr"), v = t("../net/NetMgr"), _ = t("./vos/RoleBaseInfo"), S = t("./NpcDeadModel"), M = t("../mgrs/TimeMgr"), I = t("../mgrs/BattleMgr"), E = t("../utils/MadUtilsTS"), T = function() {
function e() {
this.curMapId = 0;
this.enterX = 0;
this.enterY = 0;
this.plantSeedData = {};
this.buildScene = 0;
this.soilArr = [];
this.cropControlState = 0;
this.homeShop = 0;
this.typeId = 0;
this.curFriendId = 0;
this.dogData = {};
this.isFriend = 0;
this.curHomeScene = 0;
this.homeType = 1;
this.searchType = 0;
this.shopSaleLimit = 0;
this.isUpdateData = null;
this.plantHomeUI = null;
this.homeShopBgUI = null;
this.homeLogUI = null;
this.searchHomeUI = null;
this.homeGeMap = {};
this.recentSs = [];
this.curMapId = 0;
this.enterX = 0;
this.enterY = 0;
this.plantSeedData = {
curMapId: 0,
plantExp: 0
};
this.buildScene = 0;
this.soilArr = [];
this.cropControlState = 0;
this.homeShop = 0;
this.typeId = 0;
this.curFriendId = 0;
this.dogData = {};
this.isFriend = 0;
this.curHomeScene = 0;
this.homeType = 1;
this.shopSaleLimit = 0;
this.searchType = 0;
this.homeGeMap = {};
}
e.prototype.init = function() {
var e = this;
r.MessageCenter.on(s.HttpConst.BUILD_HOMEFRARM, function(t, o) {
if (1 == o.eRet) {
l.RoleOtherInfo.homeFarmId = e.buildScene;
a.default.show(n.getText(3230));
} else 2 == o.eRet && a.default.show(n.getText(3226));
}, this);
r.MessageCenter.on(s.HttpConst.MOVE_HOME_FRAM, function(t, o) {
if (1 == o.eRet) {
l.RoleOtherInfo.homeFarmId = e.buildScene;
a.default.show(n.getText(3229));
} else 2 == o.eRet ? a.default.show(n.getText(3227)) : 3 == o.eRet ? a.default.show(n.getText(3243)) : 4 == o.eRet && a.default.show(n.getText(288));
}, this);
r.MessageCenter.on(s.HttpConst.GETHOME_LIST, function(o, i) {
if (1 == i.eRet) {
e.cropControlState = 0;
e.soilArr = [];
e.typeId = 0;
e.curFriendId = 0;
e.isFriend = 0;
i.recentSeeds ? e.recentSs = i.recentSeeds : e.recentSs.length = 0;
if (i.hasOwnProperty("soilArr")) {
e.plantSeedData.plantExp = i.exp;
i.hasOwnProperty("dog") && (e.dogData = i.dog);
e.soilArr = i.soilArr;
i.hasOwnProperty("bShop") && (e.homeShop = i.bShop);
if (e.isUpdateData) r.MessageCenter.dispatch(c.EvName.ALL_CROP_DATA_EVENT); else {
var n = l.RoleOtherInfo.homeFarmId;
e.curMapId = p.GameStates.getLastMapID();
if (null != h.UserModel.player) {
e.enterX = h.UserModel.player.x;
e.enterY = h.UserModel.player.y;
}
var a = u.MarryModel.marryHouseMap;
if (e.plantHomeUI) {
r.MessageCenter.dispatch(c.EvName.UPTATE_PLANT_HOME_UI, {
farmId: n,
type: a[n],
homeState: 0
});
e.reqHomeSpecialEvent();
} else f.default.prefabs.load("cultivationUI/PlantHomeUI", cc.Prefab, function(o, r) {
var s = cc.instantiate(r);
d.PopUpMgr.addPopUp(s, g.LayerMgr.popUpLayer);
s.addComponent("PlantHomeUI").setData({
farmId: n,
type: a[n],
homeState: 0
});
Promise.resolve().then(function() {
return t("../../scripts3/model3/PopGiftModel");
}).then(function(t) {
t.PopGiftModel.setHomeDataUI(i);
});
e.plantHomeUI = s;
e.reqHomeSpecialEvent();
});
}
}
}
}, this);
r.MessageCenter.on(s.HttpConst.SEED_CROP, function(t, o) {
if (1 == o.eRet) {
var i = o.sIdx, n = {
m: {},
s: 1
};
o.crop.hasOwnProperty("m") && (n.m = o.crop.m);
e.soilArr[i] = n;
var a = {
m: {},
s: 1,
landId: 0
};
a.m = n.m;
a.landId = i;
r.MessageCenter.dispatch(c.EvName.SEED_CROP_EVENT, a);
}
}, this);
r.MessageCenter.on(s.HttpConst.BATCH_SEED_CROP, function(t, o) {
if (1 == o.eRet) {
var i = [];
for (var n in o.crops) {
var a = parseInt(n), s = o.crops[n], l = {
m: {},
s: 1
};
s.m && Object.assign(l.m, s.m);
e.soilArr[a] = l;
var p = {
m: s.m,
s: 1,
landId: 0
};
p.landId = a;
i.push(p);
}
e.recentSs = o.recentSeeds;
r.MessageCenter.dispatch(c.EvName.BATCH_SEED_CROP_EVENT, i);
}
});
r.MessageCenter.on(s.HttpConst.CROP_CHANGE_STATE, function(t, o) {
if (1 == o.eRet || 3 == o.eRet) {
var i = {
m: {},
s: 1,
b: {}
};
o.crop.hasOwnProperty("m") && (i.m = o.crop.m);
o.crop.hasOwnProperty("b") && (i.b = o.crop.b);
e.soilArr[o.sIdx] = i;
var s = {
m: {},
s: 1,
landId: 0,
b: {}
};
s.m = i.m;
s.b = i.b;
s.landId = o.sIdx;
r.MessageCenter.dispatch(c.EvName.SEED_CROP_EVENT, s);
} else -1 == o.eRet && a.default.show(n.getText(3320));
}, this);
r.MessageCenter.on(s.HttpConst.OBTAINCROP, function(t, o) {
if (1 == o.eRet) {
e.soilArr[o.sIdx] = {
s: 1
};
var i = {
s: 1,
landId: 0
};
i.landId = o.sIdx;
r.MessageCenter.dispatch(c.EvName.SEED_CROP_EVENT, i);
var n = {};
o.hasOwnProperty("exp") && (e.plantSeedData.plantExp = o.exp);
o.hasOwnProperty("aExp") && (n[7] = o.aExp);
if (o.hasOwnProperty("rewardArray")) for (var a in o.rewardArray) n[a] = o.rewardArray[a];
E.MadUtilsTS.isNullObj(n) || m.default.addShowRewardUI1(n, 0);
} else if (3 == o.eRet) {
e.soilArr[o.sIdx].m.s = 0;
var s = {
s: 0,
landId: 0,
m: {}
};
s.landId = o.sIdx;
s.m.s = 0;
r.MessageCenter.dispatch(c.EvName.SEED_CROP_EVENT, s);
}
}, this);
r.MessageCenter.on(s.HttpConst.ONE_KEY_OBTAIN_CROP, function(o, i) {
if (1 == i.eRet) {
i.hasOwnProperty("matureArr") && Promise.resolve().then(function() {
return t("../../scripts3/model3/DelegateModel");
}).then(function(t) {
t.DelegateModel.matureArr = i.matureArr;
});
r.MessageCenter.dispatch(c.EvName.REMOVE_PLANT_FITLER_UI);
var s = [];
if (i.obtainLands.length <= 0) {
a.default.show(n.getText(69193));
return;
}
for (var l = 0; l < i.obtainLands.length; l++) {
e.soilArr[i.obtainLands[l]] = {
s: 1
};
var p = {
s: 1,
landId: 0
};
p.landId = i.obtainLands[l];
s.push(p);
}
r.MessageCenter.dispatch(c.EvName.MULTIP_SEED_CROP, s);
var h = {};
i.hasOwnProperty("exp") && (e.plantSeedData.plantExp = i.exp);
i.hasOwnProperty("aExp") && i.aExp > 0 && (h[7] = i.aExp);
if (i.hasOwnProperty("rewardArray")) for (var u in i.rewardArray) h[u] = i.rewardArray[u];
E.MadUtilsTS.isNullObj(h) || m.default.addShowRewardUI1(h, 0);
} else 2 == i.eRet ? a.default.show(n.getText(6000449)) : i.eRet;
}, this);
r.MessageCenter.on(s.HttpConst.ONE_KEY_DISPOSS_HOME_EVENT, function(t, o) {
if (1 == o.eRet) {
var i = !1, s = [], l = o.cropMap;
if (cc.js.isEmptyObject(l)) {
a.default.show(n.getText(6000404));
return;
}
for (var p in l) if (cc.js.isEmptyObject(l[p])) {
i = !0;
e.soilArr[parseInt(p)] = {
s: 1
};
(h = {
s: 1,
landId: 0
}).landId = parseInt(p);
s.push(h);
} else {
var h, u = {
m: {},
s: 1,
b: {}
};
l[p].hasOwnProperty("m") && (u.m = l[p].m);
l[p].hasOwnProperty("b") && (u.b = l[p].b);
e.soilArr[parseInt(p)] = u;
(h = {
m: {},
s: 1,
landId: 0,
b: {}
}).m = u.m;
h.b = u.b;
h.landId = parseInt(p);
s.push(h);
}
r.MessageCenter.dispatch(c.EvName.MULTIP_SEED_CROP, s);
var f = {};
o.hasOwnProperty("exp") && o.exp > 0 && (e.plantSeedData.plantExp = o.exp);
o.hasOwnProperty("aExp") && o.aExp > 0 && (f[7] = o.aExp);
if (o.hasOwnProperty("rewardArray")) for (var d in o.rewardArray) f[d] = o.rewardArray[d];
E.MadUtilsTS.isNullObj(f) ? 0 != o.flag || i ? i && a.default.show(n.getText(3171)) : a.default.show(n.getText(3268)) : m.default.addShowRewardUI1(f, 0);
}
}, this);
r.MessageCenter.on(s.HttpConst.RECLAIM_LAND, function(t, o) {
if (1 == o.eRet) {
e.soilArr[o.sIdx] = {
s: 1
};
r.MessageCenter.dispatch(c.EvName.HOME_LAND_EVENT, o.sIdx);
a.default.show(n.getText(3316));
}
}, this);
r.MessageCenter.on(s.HttpConst.CLEAN_DEAD_CROP, function(t, o) {
if (1 == o.eRet) {
e.soilArr[o.sIdx] = {
s: 1
};
var i = {
s: 1,
landId: 0
};
i.landId = o.sIdx;
r.MessageCenter.dispatch(c.EvName.SEED_CROP_EVENT, i);
a.default.show(n.getText(3171));
}
}, this);
r.MessageCenter.on(s.HttpConst.EXPEDITE_CROP, function(t, o) {
if (1 == o.eRet) {
var i = {
m: {},
s: 1,
b: {}
};
o.crop.hasOwnProperty("m") && (i.m = o.crop.m);
o.crop.hasOwnProperty("b") && (i.b = o.crop.b);
e.soilArr[o.sIdx] = i;
var s = {
m: {},
s: 1,
landId: 0,
b: {}
};
s.m = i.m;
s.b = i.b;
s.landId = o.sIdx;
r.MessageCenter.dispatch(c.EvName.SEED_CROP_EVENT, s);
} else 2 == o.eRet ? a.default.show(n.getText(1455)) : 3 == o.eRet ? a.default.show(n.getText(1455)) : -1 == o.eRet ? a.default.show(n.getText(3320)) : 6 == o.eRet && a.default.show(n.getText(3248));
}, this);
r.MessageCenter.on(s.HttpConst.GET_BACK_SHOP, function(t, o) {
if (1 == o.eRet) if (o.hasOwnProperty("shopArr")) {
o.hasOwnProperty("limit") && (e.shopSaleLimit = o.limit);
null == e.homeShopBgUI && f.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(t, i) {
var n = cc.instantiate(i);
d.PopUpMgr.addPopUp(n, g.LayerMgr.popUpLayer);
n.addComponent("HomeShopBgUI").setData(o.shopArr);
e.homeShopBgUI = n;
});
} else a.default.show(n.getText(3325)); else a.default.show(n.getText(3325));
}, this);
r.MessageCenter.on(s.HttpConst.BUY_HOME_CROP, function(t, o) {
if (1 == o.eRet) {
E.MadUtilsTS.isNullObj(o.rewardArray) || m.default.addShowRewardUI1(o.rewardArray, 0);
o.hasOwnProperty("limit") && (e.shopSaleLimit = o.limit);
r.MessageCenter.dispatch(c.EvName.CROP_SALE_SHOP, o);
}
}, this);
r.MessageCenter.on(s.HttpConst.HOME_SPECIAL_AWARD, function(t, e) {
r.MessageCenter.dispatch(c.EvName.REMOVE_SEARCH_HOME_UI);
if (1 == e.eRet && e.hasOwnProperty("eid") && e.hasOwnProperty("rewardArray")) {
var o = {
itemId: 0,
num: 0
};
for (var i in e.rewardArray) {
o.itemId = i;
o.num = e.rewardArray[i];
}
y.PlantSystemMgr.productHomeEvent(e.eid, o);
}
}, this);
r.MessageCenter.on(s.HttpConst.RECOMMEND_ONESELF_HOME, function(t, o) {
if (1 == o.eRet) {
o.hasOwnProperty("homeGeMap") && (e.homeGeMap = o.homeGeMap);
if (o.hasOwnProperty("homeArr")) {
e.searchType = 0;
var i = o.homeArr;
i.sort(function(t, e) {
return e[5] - t[5];
});
r.MessageCenter.dispatch(c.EvName.RECOMMEND_LIST_EVENT, i);
}
var n = [], a = [];
if (o.hasOwnProperty("friendHome")) for (var s = 0; s < o.friendHome.length; s++) if (o.friendHome[s][5] > 0) {
n.push(o.friendHome[s]);
n.sort(function(t, e) {
return e[5] - t[5];
});
}
var l = n.length;
if (o.hasOwnProperty("homeArr")) {
for (s = 0; s < o.homeArr.length; s++) if (o.homeArr[s][5] > 0) {
a.push(o.homeArr[s]);
a.sort(function(t, e) {
return e[5] - t[5];
});
}
for (var p = 0; p < a.length; p++) n.push(a[p]);
}
r.MessageCenter.dispatch(c.EvName.UPDATE_PLANT_ALL_HOME_DATA, {
data: n,
dataNum: l
});
}
}, this);
r.MessageCenter.on(s.HttpConst.OTHER_PLAYER_HOME, function(t, o) {
if (1 == o.eRet) {
o.hasOwnProperty("homeGeMap") && (e.homeGeMap = o.homeGeMap);
e.searchType = 1;
var i = [];
if (o.hasOwnProperty("homeArr")) {
for (var n = 0; n < o.homeArr.length; n++) parseInt(o.homeArr[n][6]) > 0 && i.push(o.homeArr[n]);
i.sort(function(t, e) {
return e[5] - e[5];
});
}
r.MessageCenter.dispatch(c.EvName.RECOMMEND_LIST_EVENT, i);
var a = [], s = [];
if (o.hasOwnProperty("homeArr")) for (var l = 0; l < o.homeArr.length; l++) if (o.homeArr[l][5] > 0) {
a.push(o.homeArr[l]);
a.sort(function(t, e) {
return e[5] - t[5];
});
}
var p = a.length;
if (o.hasOwnProperty("recommendHomeArr")) {
for (var h = 0; h < o.recommendHomeArr.length; h++) if (o.recommendHomeArr[h][5] > 0) {
s.push(o.recommendHomeArr[h]);
s.sort(function(t, e) {
return e[5] - t[5];
});
}
for (var u = 0; u < s.length; u++) a.push(s[u]);
}
r.MessageCenter.dispatch(c.EvName.UPDATE_PLANT_ALL_HOME_DATA, {
data: a,
dataNum: p
});
}
}, this);
r.MessageCenter.on(s.HttpConst.FIND_OTHER_HOME, function(t, o) {
1 == o.eRet ? o.hasOwnProperty("findArr") && (o.findArr[0] == _.RoleBaseInfo.roleID ? a.default.show(n.getText(3253)) : e.openFriendHome(o.findArr[0], o.findArr[6], o.findArr[4])) : a.default.show(n.getText(3253));
}, this);
r.MessageCenter.on(s.HttpConst.ENTER_OTHER_HOME, function(t, o) {
if (1 == o.eRet) {
if (o.hasOwnProperty("soilArr")) {
e.typeId = 1;
e.soilArr = [];
e.cropControlState = 0;
o.hasOwnProperty("dog") && (e.dogData = o.dog);
e.plantSeedData.plantExp = o.exp;
e.soilArr = o.soilArr;
e.isFriend = o.flag;
e.homeShop = 0;
if (e.isUpdateData) r.MessageCenter.dispatch(c.EvName.ALL_CROP_DATA_EVENT); else {
var i = e.curHomeScene;
r.MessageCenter.dispatch(c.EvName.UPTATE_PLANT_HOME_UI, {
farmId: i,
type: e.homeType,
homeState: 1
});
r.MessageCenter.dispatch(c.EvName.REMOVE_SEARCH_HOME_UI);
}
}
} else -1 == o.eRet && a.default.show(n.getText(3320));
}, this);
r.MessageCenter.on(s.HttpConst.DISPOSS_HOME_EVENT, function(t, o) {
if (o.hasOwnProperty("crop")) {
var i = {
m: {},
s: 1,
b: {}
};
o.crop.hasOwnProperty("m") && (i.m = o.crop.m);
o.crop.hasOwnProperty("b") && (i.b = o.crop.b);
e.soilArr[o.idx] = i;
var s = {
m: {},
s: 1,
landId: 0,
b: {}
};
s.m = i.m;
s.b = i.b;
s.landId = o.idx;
r.MessageCenter.dispatch(c.EvName.SEED_CROP_EVENT, s);
var l = {};
o.hasOwnProperty("exp") && o.exp > 0 && (e.plantSeedData.plantExp = o.exp);
o.hasOwnProperty("aExp") && (l[7] = o.aExp);
if (o.hasOwnProperty("rewardArray")) for (var p in o.rewardArray) l[p] = o.rewardArray[p];
E.MadUtilsTS.isNullObj(l) ? 0 == o.flag && a.default.show(n.getText(3268)) : m.default.addShowRewardUI1(l, 0);
}
2 == o.eRet ? a.default.show(n.getText(3268)) : 3 == o.eRet ? a.default.show(n.getText(3317)) : -1 == o.eRet && a.default.show(n.getText(3320));
}, this);
r.MessageCenter.on(s.HttpConst.STEAL_CROP_EVENT, function(t, o) {
if (1 == o.eRet || 3 == o.eRet || 4 == o.eRet) {
var s = {
m: {},
s: 1,
b: {}
};
o.crop.hasOwnProperty("m") && (s.m = o.crop.m);
o.crop.hasOwnProperty("b") ? s.b = o.crop.b : delete s.b;
e.soilArr[o.idx] = s;
var l = {
m: {},
s: 1,
landId: 0
};
l.m = s.m;
s.hasOwnProperty("b") && (l.b = s.b);
l.landId = o.idx;
r.MessageCenter.dispatch(c.EvName.SEED_CROP_EVENT, l);
var p = {};
o.hasOwnProperty("exp") && (e.plantSeedData.plantExp = o.exp);
o.hasOwnProperty("aExp") && (p[7] = o.aExp);
if (o.hasOwnProperty("rewardArray")) for (var h in o.rewardArray) p[h] = o.rewardArray[h];
E.MadUtilsTS.isNullObj(p) || m.default.addShowRewardUI1(p, 0);
} else if (2 == o.eRet) {
e.soilArr[o.idx] = {
s: 1
};
var u = {
s: 1,
landId: 0
};
u.landId = o.idx;
r.MessageCenter.dispatch(c.EvName.SEED_CROP_EVENT, u);
a.default.show(n.getText(3317));
} else if (5 == o.eRet) {
var f = i.getItem(7, "home_plant_details").num;
a.default.show(n.getText(3176).replace(/\[1\]/, f));
} else -1 == o.eRet && a.default.show(n.getText(3320));
}, this);
r.MessageCenter.on(s.HttpConst.LOOK_DOG_LOG, function(t, e) {
1 == e.eRet && e.hasOwnProperty("log") && r.MessageCenter.dispatch(c.EvName.HOME_LOG_EVENT, e.log);
}, this);
r.MessageCenter.on(s.HttpConst.DOG_BATTLE_RESULT, function(t, o) {
1 == o.eRet && o.win && e.setDogCurState(0, o.endTime);
}, this);
r.MessageCenter.on(s.HttpConst.FEED_DOG, function(t, o) {
if (1 == o.eRet) {
o.hasOwnProperty("progress") && (e.dogData.p = o.progress);
o.hasOwnProperty("bigDog") && (e.dogData.id = o.bigDog);
r.MessageCenter.dispatch(c.EvName.FEED_DOG_EVENT, {});
} else o.eRet;
}, this);
};
e.prototype.reqBuildFarm = function(t, e) {
var o = "";
if (l.RoleOtherInfo.homeFarmId > 0) {
var r = i.getItem(28, "home_plant_details");
o = n.getText(3228).replace(/\[1\]/, r.num);
var s = this;
f.default.prefabs.load("comUI/PromptUI", cc.Prefab, function(e, i) {
var n = cc.instantiate(i);
d.PopUpMgr.addPopUp(n, g.LayerMgr.topLayer);
n.addComponent("PromptUI").setData(o, !0, null, function() {
s.reqMoveHomeFarmMsg(t);
});
});
} else {
var c = this, p = i.getItem(e, "map");
o = n.getText(3233).replace(/\[1\]/, n.getText(p.Name));
a.default.show(o, [ {
flag: 0,
name: n.getText("332")
}, {
flag: 1,
name: n.getText("333")
} ], function(e) {
0 == e && c.reqMoveHomeFarmMsg(t);
});
}
};
e.prototype.reqMoveHomeFarmMsg = function(t) {
this.buildScene = t;
var e = l.RoleOtherInfo.homeFarmId;
if (e > 0) {
var o = u.MarryModel.marryHouseMap, i = o[e];
o[t] > i ? a.default.show(n.getText(3243)) : v.NetMgr.http.sendRequest(s.HttpConst.MOVE_HOME_FRAM, {
houseID: t
});
} else v.NetMgr.http.sendRequest(s.HttpConst.BUILD_HOMEFRARM, {
houseID: t
});
};
e.prototype.reqOpenHomeEvent = function() {
this.curHomeScene = l.RoleOtherInfo.homeFarmId;
v.NetMgr.http.sendReqWithMask(s.HttpConst.GETHOME_LIST, {});
};
e.prototype.reqHomeAllData = function() {
this.isUpdateData = !0;
v.NetMgr.http.sendRequest(s.HttpConst.GETHOME_LIST, {});
};
e.prototype.reqPlantingMsg = function(t, e) {
var o = {};
o[t] = e;
v.NetMgr.http.sendRequest(s.HttpConst.BATCH_SEED_CROP, {
seedCrops: o
});
};
e.prototype.reqMultiPlanting = function(t, e) {
for (var o = {}, i = 0, n = 0; n < this.soilArr.length; n++) if (!this.soilArr[n].m && this.soilArr[n].s > 0) {
o[n] = t;
if (++i >= e) break;
}
i < e && cc.error("数量不匹配？");
v.NetMgr.http.sendRequest(s.HttpConst.BATCH_SEED_CROP, {
seedCrops: o
});
};
e.prototype.reqRefrashSoild = function(t) {
this.curFriendId > 0 ? v.NetMgr.http.sendRequest(s.HttpConst.CROP_CHANGE_STATE, {
sIdx: t,
fid: this.curFriendId
}, null, !1) : v.NetMgr.http.sendRequest(s.HttpConst.CROP_CHANGE_STATE, {
sIdx: t
}, null, !1);
};
e.prototype.reqReclaimLand = function(t) {
v.NetMgr.http.sendRequest(s.HttpConst.RECLAIM_LAND, {
sIdx: t
});
};
e.prototype.reqCleanCrop = function(t) {
v.NetMgr.http.sendRequest(s.HttpConst.CLEAN_DEAD_CROP, {
sIdx: t
});
};
e.prototype.reqAccelarteCrop = function(t) {
v.NetMgr.http.sendRequest(s.HttpConst.EXPEDITE_CROP, {
sIdx: t,
num: 1
});
};
e.prototype.reqGetSaleShop = function() {
v.NetMgr.http.sendRequest(s.HttpConst.GET_BACK_SHOP, {});
};
e.prototype.reqBuyHomeCrop = function(t, e) {
v.NetMgr.http.sendRequest(s.HttpConst.BUY_HOME_CROP, {
itemID: t,
itemNum: e
});
};
e.prototype.reqCropGainReward = function(t) {
v.NetMgr.http.sendRequest(s.HttpConst.OBTAINCROP, {
sIdx: t
});
};
e.prototype.reqHomeSpecialEvent = function() {
v.NetMgr.http.sendRequest(s.HttpConst.HOME_SPECIAL_AWARD, {});
};
e.prototype.reqRecommenList = function() {
this.homeGeMap = {};
v.NetMgr.http.sendRequest(s.HttpConst.RECOMMEND_ONESELF_HOME, {});
};
e.prototype.reqHomeFriendList = function() {
this.homeGeMap = {};
v.NetMgr.http.sendRequest(s.HttpConst.OTHER_PLAYER_HOME, {});
};
e.prototype.reqObtainAllCrop = function(t) {
var e = {
matureArr: t
};
v.NetMgr.http.sendRequest(s.HttpConst.ONE_KEY_OBTAIN_CROP, e);
};
e.prototype.reqDispossAllEvent = function() {
v.NetMgr.http.sendRequest(s.HttpConst.ONE_KEY_DISPOSS_HOME_EVENT, {});
};
e.prototype.reqFindPlayerHome = function(t) {
t != _.RoleBaseInfo.userName ? v.NetMgr.http.sendRequest(s.HttpConst.FIND_OTHER_HOME, {
fName: t
}) : a.default.show(n.getText(4396));
};
e.prototype.openFriendHome = function(t, e, o) {
var i = 3;
9 == o ? i = 2 : 15 == o && (i = 1);
this.homeType = i;
this.curHomeScene = e;
this.reqEnterFriendHome(t);
};
e.prototype.reqEnterFriendHome = function(t) {
this.isUpdateData = !1;
this.curFriendId = t;
t > 0 && v.NetMgr.http.sendRequest(s.HttpConst.ENTER_OTHER_HOME, {
fid: t
});
};
e.prototype.reqUpdateFriendHome = function(t) {
this.isUpdateData = !0;
this.curFriendId = t;
t > 0 && v.NetMgr.http.sendRequest(s.HttpConst.ENTER_OTHER_HOME, {
fid: t
});
};
e.prototype.reqDispossHomeEvent = function(t) {
var e = {
fid: 0,
idx: t
};
this.curFriendId > 0 ? e.fid = this.curFriendId : delete e.fid;
v.NetMgr.http.sendRequest(s.HttpConst.DISPOSS_HOME_EVENT, e);
};
e.prototype.reqStealCrop = function(t) {
v.NetMgr.http.sendRequest(s.HttpConst.STEAL_CROP_EVENT, {
fid: this.curFriendId,
idx: t
});
};
e.prototype.reqLookDogLog = function(t) {
v.NetMgr.http.sendRequest(s.HttpConst.LOOK_DOG_LOG, {
type: t
});
};
e.prototype.reqFeedDog = function(t, e) {
v.NetMgr.http.sendRequest(s.HttpConst.FEED_DOG, {
propID: t,
propnum: e
});
};
e.prototype.reqResultFight = function(t) {
var e = h.UserModel.entity, o = {
fID: this.curFriendId,
dogID: this.dogData.id,
gTime: e.totalGameTime.gameTime,
hg: e.hunger.remaining,
hgtimes: e.numStuffed,
win: t
};
v.NetMgr.http.sendRequest(s.HttpConst.DOG_BATTLE_RESULT, o);
};
e.prototype.updateHomeNewData = function() {
this.typeId > 0 ? this.reqUpdateFriendHome(this.curFriendId) : this.reqHomeAllData();
};
e.prototype.openPlantEvent = function(t) {
var e = this, o = this.soilArr[t], r = this;
if (0 == this.typeId) {
if (o.hasOwnProperty("m") && o.m.hasOwnProperty("s")) {
var s = o.m;
switch (s.s) {
case 0:
1 == this.cropControlState ? a.default.show(n.getText(3285)) : 2 == this.cropControlState ? a.default.show(n.getText(3177)) : this.reqCleanCrop(t);
break;

case 1:
case 2:
case 3:
1 == this.cropControlState ? s.hasOwnProperty("eid") && s.eid > 0 ? a.default.show(n.getText(3322)) : this.addSpeed(t, s) : 2 == this.cropControlState && a.default.show(n.getText(3177));
break;

default:
1 == this.cropControlState ? s.hasOwnProperty("eid") && s.eid > 0 ? a.default.show(n.getText(3322)) : this.addSpeed(t, s) : 2 == this.cropControlState && a.default.show(n.getText(3283), [ {
flag: 0,
name: n.getText("332")
}, {
flag: 1,
name: n.getText("333")
} ], function(e) {
0 == e && r.reqCropGainReward(t);
}, "", !1);
}
0 == this.cropControlState && s.hasOwnProperty("eid") && s.eid > 0 && this.reqDispossHomeEvent(t);
return;
}
if (o.hasOwnProperty("s") && 1 == o.s) cc.director.once(cc.Director.EVENT_AFTER_DRAW, function() {
f.default.prefabs.load("cultivationUI/SowingUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
d.PopUpMgr.addPopUp(i, g.LayerMgr.popUpLayer, 1, !0);
i.addComponent("SowingUI").setData({
id: t
});
});
}); else {
var l = i.getItem(t + 1, "home_plant_exp");
this.plantSeedData.plantExp >= l.exp ? this.reqReclaimLand(t) : a.default.show(n.getText(3179).replace(/\[1\]/, l.exp));
}
} else {
if (!o.hasOwnProperty("m")) return;
var c = o.m;
if (0 == this.isFriend) c.s > 0 && c.hasOwnProperty("b") && c.b && (0 == this.dogData.s ? this.reqStealCrop(t) : this.getDogCurState() && I.BattleMgr.startDogFight(this.dogData.id, this.curFriendId).then(function(t) {
e.reqResultFight(t);
})); else if (c.hasOwnProperty("eid") && c.eid > 0) {
var p = c.eid;
1 == i.getItem(p, "home_plant_cropevent").type ? this.reqDispossHomeEvent(t) : c.s > 0 && c.hasOwnProperty("b") && c.b && this.reqStealCrop(t);
} else c.s > 0 && c.hasOwnProperty("b") && c.b && this.reqStealCrop(t);
}
};
e.prototype.addSpeed = function(t, e) {
var o = this;
if (0 == y.PlantSystemMgr.getCurStateNeedTime(e.id, e.s, e)) a.default.show(n.getText(3249)); else {
var r = i.getItem(31, "home_plant_details").num, s = i.getItem(2, "home_plant_details").num, l = i.getItem(r, "item"), c = n.getText(3247).replace(/\[1\]/, n.getText(l.Name));
c = c.replace(/\[2\]/, s / 3600);
a.default.show(c, [ {
flag: 0,
name: n.getText("332")
}, {
flag: 1,
name: n.getText("333")
} ], function(e) {
0 == e && o.reqAccelarteCrop(t);
});
}
};
e.prototype.openDogStateUI = function() {
var t = this;
this.typeId > 0 || (this.getDogCurState() ? null == this.homeLogUI && f.default.prefabs.load("cultivationUI/HomeLogUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
d.PopUpMgr.addPopUp(i, g.LayerMgr.popUpLayer);
t.homeLogUI = i;
}) : S.NpcDeadModel.dogHealUI(this.dogData.id, this.dogData.t, this.dogData.n));
};
e.prototype.showSearchHomeUI = function(t) {
void 0 === t && (t = 0);
0 != t && 1 != t || f.default.prefabs.load("cultivationUI/SearchHomeUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
d.PopUpMgr.addPopUp(i, g.LayerMgr.popUpLayer);
i.getComponent("SearchHomeUI").setData(t);
});
};
e.prototype.getHomeLands = function() {
var t = 4;
this.soilArr.length > 0 && (t = this.soilArr.length);
return t;
};
e.prototype.getCanUseLand = function() {
for (var t = 0, e = 0; e < this.soilArr.length; e++) 1 == this.soilArr[e].s && t++;
return t;
};
e.prototype.getEmptyLand = function() {
for (var t = 0, e = 0; e < this.soilArr.length; e++) 1 != this.soilArr[e].s || this.soilArr[e].hasOwnProperty("m") || t++;
return t;
};
e.prototype.buildHomeTip = function() {
this.isUpdateData = !1;
this.reqOpenHomeEvent();
};
e.prototype.exitOwnHome = function() {
this.typeId > 0 ? this.showSearchHomeUI(this.searchType) : r.MessageCenter.dispatch(c.EvName.REMOVE_PLANT_HOME_UI);
};
e.prototype.setCropControlState = function(t) {
this.cropControlState = t;
};
e.prototype.setDogCurState = function(t, e) {
this.dogData.s = t;
this.dogData.t = e;
r.MessageCenter.dispatch(c.EvName.HOME_RANDOM_EVENT, {});
};
e.prototype.setDogCurTime = function(t) {
this.dogData.t = t;
};
e.prototype.getDogCurState = function() {
var t = M.TimeMgr.getSTimestamp();
return 1 == this.dogData.s || 0 == this.dogData.s && parseInt(this.dogData.t) < t;
};
e.prototype.getDogDeadValue = function() {
var t = M.TimeMgr.getSTimestamp();
return 1 == this.dogData.s || 0 == this.dogData.s && parseInt(this.dogData.t) < t ? 1 : 0;
};
e.prototype.destroy = function() {
this.curMapId = 0;
this.enterX = 0;
this.enterY = 0;
this.plantSeedData = {
curMapId: 0,
plantExp: 0
};
this.buildScene = 0;
this.soilArr = [];
this.cropControlState = 0;
this.homeShop = 0;
this.typeId = 0;
this.curFriendId = 0;
this.dogData = {};
this.isFriend = 0;
this.curHomeScene = 0;
this.homeType = 1;
this.shopSaleLimit = 0;
this.searchType = 0;
};
e.prototype.clear = function() {
cc.sys.localStorage.removeItem(_.RoleBaseInfo.roleID + "homeCrop");
};
return e;
}();
o.HomePlantModel = new T();
cc._RF.pop();
}, {
"../../scripts3/model3/DelegateModel": void 0,
"../../scripts3/model3/PopGiftModel": void 0,
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BattleMgr": "BattleMgr",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/PlantSystemMgr": "PlantSystemMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../mgrs/TimeMgr": "TimeMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"../utils/MadUtilsTS": "MadUtilsTS",
"./GameStates": "GameStates",
"./MarryModel": "MarryModel",
"./NpcDeadModel": "NpcDeadModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./UserModel": "UserModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],