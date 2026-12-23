FishingModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f9f14sCDz1JjaGmflW9UK5H", "FishingModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.FishingModel = o.FishingModels = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../gameconfigs/LangMgr"), r = t("../core/events/MessageCenter"), a = t("../gui/uicomponents/Alert"), s = t("../net/HttpConst"), l = t("../utils/EvName"), c = t("../mgrs/BundleMgr"), p = t("../core/ui/mgrs/PopUpMgr"), h = t("../mgrs/LayerMgr"), u = t("./vos/RoleBaseInfo"), f = t("./MuzhuangModel"), d = t("./InventoryDB"), g = t("../net/NetMgr"), m = t("./InventoryModel"), y = t("./vos/PlayerInfo"), v = t("../mgrs/TimeMgr"), _ = function() {
function e() {
this.timeRemaining = 0;
this.timeElapsed = 0;
this.pondID = 0;
this.numAdChances = 0;
this.checkSiteID = 0;
this.maxTime = 0;
this.limitHungProcess = 0;
this.limitHungState = !1;
this.hungManNum = 0;
this.autoMuzhuangData = {};
this.fishOrMining = 0;
}
e.prototype.init = function() {
var t = this;
r.MessageCenter.on(s.HttpConst.START_FISHING, this.onStartFishing, this);
r.MessageCenter.on(s.HttpConst.END_FISHING, this.onEndFishing, this);
r.MessageCenter.on(s.HttpConst.CHECK_FISHING_REWARDS, this.onCheckFishingRewards, this);
r.MessageCenter.on(s.HttpConst.HIRE_NPC, function(t, e) {
if (1 == e.eRet) {
a.default.show(n.getText("1267"));
r.MessageCenter.dispatch(l.EvName.ON_HIRE_SUCCESS);
r.MessageCenter.dispatch(l.EvName.LIMIT_HIRE_SUCCESS, 1);
} else if (6 == e.eRet) {
var o, s = i.getItem(e.siteID, "fishpond");
switch (s.type) {
case 2:
o = 1300;
break;

case 3:
o = 1301;
break;

default:
o = 1299;
}
var c = n.getText(1298).replace(/\[2\]/, n.getText(o)).replace(/\[1\]/, n.getText(s.Name));
a.default.show(c);
}
}, this);
r.MessageCenter.on(s.HttpConst.CHECK_HIRE, function(e, o) {
var s = i.getItem(t.checkSiteID, "fishpond");
o.hasOwnProperty("maxTime") && (t.maxTime = o.maxTime);
if (1 == o.eRet) {
if (3 == s.type) t.openLimitHungUI(); else if (2 == s.type) {
var u = {
id: t.checkSiteID
};
c.default.prefabs.load("comUI/MiningBeginUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
p.PopUpMgr.addPopUp(o, h.LayerMgr.popUpLayer);
o.addComponent("MiningBeginUI").setData(u);
});
} else if (1 == s.type) {
var f = {
id: t.checkSiteID
};
c.default.prefabs.load("comUI/FishingBeginUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
p.PopUpMgr.addPopUp(o, h.LayerMgr.popUpLayer);
o.addComponent("FishingBeginUI").setData(f);
});
}
} else if (2 != o.eRet) if (i.getItem(o.siteID, "fishpond").type != s.type) {
if (3 == s.type) t.openLimitHungUI(); else if (2 == s.type) {
var d = {
id: t.checkSiteID
};
c.default.prefabs.load("comUI/MiningBeginUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
p.PopUpMgr.addPopUp(o, h.LayerMgr.popUpLayer);
o.addComponent("MiningBeginUI").setData(d);
});
} else if (1 == s.type) {
var g = {
id: t.checkSiteID
};
c.default.prefabs.load("comUI/FishingBeginUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
p.PopUpMgr.addPopUp(o, h.LayerMgr.popUpLayer);
o.addComponent("FishingBeginUI").setData(g);
});
}
} else if (t.checkSiteID != o.siteID) {
var m;
s = i.getItem(o.siteID, "fishpond");
switch (o.eRet) {
case 4:
m = 1300;
break;

case 5:
m = 1301;
break;

case 6:
m = 1302;
break;

default:
m = 1299;
}
var y = n.getText(1331).replace(/\[2\]/, n.getText(m)).replace(/\[1\]/, n.getText(s.Name));
a.default.show(y);
} else {
t.timeElapsed = .001 * (o.serverTime - o.beginTime);
if (3 == s.type) r.MessageCenter.dispatch(l.EvName.START_BUILD_HUNG_EVENT, !1); else if (2 == s.type) {
var v = {
id: t.checkSiteID,
employment: 1
};
c.default.prefabs.load("comUI/MiningIngUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
p.PopUpMgr.addPopUp(o, h.LayerMgr.popUpLayer);
var i = o.addComponent("MiningIngUI");
i.setData(v);
i.setLabelTitle(n.getText(263));
});
} else if (1 == s.type) {
var _ = {
id: t.checkSiteID,
employment: 1
};
c.default.prefabs.load("comUI/FishingIngUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
p.PopUpMgr.addPopUp(o, h.LayerMgr.popUpLayer);
var i = o.addComponent("FishingIngUI");
i.setData(_);
i.setLabelTitle(n.getText(263));
});
}
}
}, this);
};
e.prototype.onCheckFishingRewards = function(t, e) {
var o = e.awardArr, r = 0, s = "";
for (var l in o) {
var c = i.getItem(l, "item");
r % 2 == 0 && 0 != r && (s += "\n");
r % 2 != 0 && (s += "     ");
s += n.getText(c.Name) + "x" + o[l];
++r;
}
0 == r ? a.default.show(n.getText(770)) : a.default.show(s);
this.hungActionState(e, !1);
};
e.prototype.onStartFishing = function(e, o) {
if (1 == o.eRet || 2 == o.eRet) {
this.setLastWatchTs(v.TimeMgr.getSTimestamp());
this.timeElapsed = .001 * (o.serverTime - o.beginTime);
this.numAdChances = o.advertisementNum;
o.hasOwnProperty("maxTime") && (this.maxTime = o.maxTime);
if (3 == i.getItem(this.pondID, "fishpond").type) r.MessageCenter.dispatch(l.EvName.START_BUILD_HUNG_EVENT, !1); else {
r.MessageCenter.dispatch(l.EvName.ON_HOOK_BG_CLOSE);
r.MessageCenter.dispatch(l.EvName.REQ_FISHING_RET, {
npcId: this.pondID
});
Promise.resolve().then(function() {
return t("../../scripts3/model3/PopGiftModel");
}).then(function(t) {
t.PopGiftModel.setHomeDataUI(o);
});
}
} else 7 == o.eRet ? a.default.show("不在活动时间内") : a.default.show("Action failed!");
};
e.prototype.onEndFishing = function(t, e) {
if (1 == e.eRet) {
this.setAutoStartHung(e);
this.hungActionState(e, !1);
var o = .001 * (e.serverTime - e.beginTime);
o > this.getTotalTime() && (o = this.getTotalTime());
var a = y.playerInfo.entity;
a.totalGameTime.gameTime = e.gTime;
a.hunger.remaining = e.hg;
a.numStuffed = e.hgtimes;
for (var s in e.awardArr) d.InventoryDB.addItem(parseInt(s), e.awardArr[s]);
for (var u = [], f = 0; f < e.extraArr.length; f++) {
var g = e.extraArr[f];
d.InventoryDB.addItem(g[0], g[1]);
u.push(g[2]);
}
var m = {
te: o,
rwd: e.awardArr,
extr: u,
id: this.pondID
}, v = i.getItem(this.pondID, "fishpond");
if (3 == v.type) {
r.MessageCenter.dispatch(l.EvName.ON_HOOK_BG_CLOSE);
var _ = {
data: m
};
c.default.prefabs.load("comUI/MiningEndUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
p.PopUpMgr.addPopUp(o, h.LayerMgr.popUpLayer);
var i = o.addComponent("MiningEndUI");
i.setData(_);
i.setLabelTitle(n.getText(1277));
});
r.MessageCenter.dispatch(l.EvName.MAIN_MENU_EVENT, 2);
r.MessageCenter.dispatch(l.EvName.START_BUILD_HUNG_EVENT, !0);
} else {
r.MessageCenter.dispatch(l.EvName.ON_HOOK_BG_CLOSE);
if (1 == v.type) {
var S = {
data: m
};
c.default.prefabs.load("comUI/FishingEndUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
p.PopUpMgr.addPopUp(o, h.LayerMgr.popUpLayer);
var i = o.addComponent("FishingEndUI");
i.setData(S);
i.setLabelTitle(n.getText(1277));
});
} else if (2 == v.type) {
var M = {
data: m
};
c.default.prefabs.load("comUI/MiningEndUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
p.PopUpMgr.addPopUp(o, h.LayerMgr.popUpLayer);
var i = o.addComponent("MiningEndUI");
i.setData(M);
i.setLabelTitle(n.getText(1277));
});
}
}
}
};
e.prototype.reqHireNpc = function(t) {
var e = {
siteID: t
};
g.NetMgr.http.sendRequest(s.HttpConst.HIRE_NPC, e);
};
e.prototype.reqCheckHire = function(t) {
this.checkSiteID = t;
var e = {
siteID: t
};
g.NetMgr.http.sendRequest(s.HttpConst.CHECK_HIRE, e);
};
e.prototype.reqFishing = function(t) {
this.pondID = t;
for (var e = i.getItem(t, "fishpond"), o = 0, n = 0; n < e.needitem.length; ++n) {
var r = e.needitem[n];
if (d.InventoryDB.getItemQuantity(r) > 0) {
o = m.InventoryModel.getEquipmentInfo(r) ? r : m.InventoryModel.getSpecEqArrByItemID(r)[0].id;
break;
}
}
var a = y.playerInfo.entity, l = {
fishpondID: t,
equipID: o,
hg: a.hunger.remaining,
gTime: a.totalGameTime.gameTime,
hgtimes: a.numStuffed
};
g.NetMgr.http.sendRequest(s.HttpConst.START_FISHING, l);
};
e.prototype.reqFinish = function(t) {
this.pondID = t;
var e = y.playerInfo.entity, o = {
fishpondID: t,
hglmt: e.hunger.limit,
speed: e.hungerConsumingSpeed.finalValue
};
g.NetMgr.http.sendRequest(s.HttpConst.END_FISHING, o);
};
e.prototype.reqCheckRwds = function(t) {
var e = {
fishpondID: t
};
g.NetMgr.http.sendRequest(s.HttpConst.CHECK_FISHING_REWARDS, e);
};
e.prototype.setLastWatchTs = function() {};
e.prototype.getLastWatchTs = function() {
cc.sys.localStorage.getItem(u.RoleBaseInfo.roleID + "_fishAd");
return 0;
};
e.prototype.getTotalTime = function() {
return this.maxTime;
};
e.prototype.hungActionState = function(t, e) {
if (t.hasOwnProperty("progress")) {
this.setHungProgress(t.progress);
this.limitHungState = e;
}
t.hasOwnProperty("NumActive") && (this.hungManNum = t.NumActive);
};
e.prototype.openLimitHungUI = function() {
var t = this;
a.default.show(n.getText(4311), [ {
name: n.getText("4312"),
flag: 0
}, {
name: n.getText(4313),
flag: 1
} ], function(e) {
0 == e && t.reqFishing(t.checkSiteID);
});
};
e.prototype.judgeCostItemHire = function(t) {
var e = this, o = i.getItem(t, "fishpond"), r = i.getConstByID(99);
u.RoleBaseInfo.isvip && (r = i.getConstByID(87));
for (var s = o.hire, l = 0, c = 0; c < s.length; c++) if (u.RoleBaseInfo.getItemNum(s[c]) >= r) {
l = s[c];
break;
}
if (0 == l) a.default.show(n.getText(1455)); else {
var p = i.getItem(l, "item"), h = n.getText("1266").replace(/\[1\]/, r);
h = h.replace(/\[2\]/, n.getText(p.Name));
a.default.show(h, [ {
flag: 0,
name: n.getText("332")
}, {
flag: 1,
name: n.getText("333")
} ], function(o) {
0 == o && e.reqHireNpc(t);
});
}
};
e.prototype.getBuildPeopelData = function() {
var t = i.getTable("builder"), e = this.hungManNum;
this.limitHungState && (e += 1);
var o = {};
for (var n in t) if (t[n].people_d <= e && e < t[n].people_u) {
o = t[n];
break;
}
for (var r = o.builder, a = this.getWayArray(), s = [], l = 0; l < r; l++) {
var c = Math.floor(Math.random() * a.length);
s.push(a[c]);
a.splice(c, 1);
}
return s;
};
e.prototype.getWayArray = function() {
var t = [], e = i.getTable("builder_way");
for (var o in e) t.push(o);
return t;
};
e.prototype.getCurrBuildData = function(t) {
return i.getItem(t, "builder_way");
};
e.prototype.setLimitHungData = function(t) {
var e = t.hasOwnProperty("progressActive") ? t.progressActive : 0;
this.setHungProgress(e);
this.hungManNum = t.hasOwnProperty("NumActive") ? t.NumActive : 0;
};
e.prototype.setHungProgress = function(t) {
this.limitHungProcess = t;
this.limitHungProcess > 1 && (this.limitHungProcess = 1);
};
e.prototype.getBuildSpeed = function() {
var t = i.builder, e = this.hungManNum;
this.limitHungState && (e += 1);
var o = 1;
for (var n in t) if (t[n].people_d <= e && e < t[n].people_u) {
o = t[n].move;
break;
}
return o;
};
e.prototype.setAutoStartHung = function(t) {
this.autoMuzhuangData = {};
t.hasOwnProperty("AutoWooks") && (this.autoMuzhuangData = t.AutoWooks);
};
e.prototype.getAutoHungData = function() {
cc.log("========getAutoHungData=======");
if (this.autoMuzhuangData.hasOwnProperty("operate")) {
var t = i.getItem(u.RoleBaseInfo.isvip ? 2 : 1, "wood");
f.MuzhuangModel.beginTime = this.autoMuzhuangData.beginTime;
f.MuzhuangModel.serverTime = this.autoMuzhuangData.serverTime;
this.autoMuzhuangData.hasOwnProperty("maxTime") && (f.MuzhuangModel.maxTime = this.autoMuzhuangData.maxTime);
var e = Math.floor(t.Hp - 5e-4 * (this.autoMuzhuangData.serverTime - this.autoMuzhuangData.beginTime));
e < 0 && (e = 0);
f.MuzhuangModel.setRemainingFatigue(e);
f.MuzhuangModel.isPracticing = !0;
c.default.prefabs.load("comUI/MZONHookUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
p.PopUpMgr.addPopUp(o, h.LayerMgr.popUpLayer);
o.addComponent("MuzhuangIngUI").setLabelTitle(n.getText(263));
});
return !0;
}
return !1;
};
e.prototype.destroy = function() {
this.timeRemaining = 0;
this.timeElapsed = 0;
this.pondID = 0;
this.numAdChances = 0;
this.checkSiteID = 0;
this.maxTime = 0;
this.limitHungProcess = 0;
this.limitHungState = !1;
this.hungManNum = 0;
this.autoMuzhuangData = {};
};
return e;
}();
o.FishingModels = _;
o.FishingModel = new _();
cc._RF.pop();
}, {
"../../scripts3/model3/PopGiftModel": void 0,
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/TimeMgr": "TimeMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./InventoryDB": "InventoryDB",
"./InventoryModel": "InventoryModel",
"./MuzhuangModel": "MuzhuangModel",
"./vos/PlayerInfo": "PlayerInfo",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],