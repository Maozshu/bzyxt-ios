AlchemyModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "eaeabpIA8pCMbI8kFaI430n", "AlchemyModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.AlchemyType = o.AlchemyModel = void 0;
var i, s = t("../../scripts/core/events/MessageCenter"), n = t("../../scripts/core/ui/mgrs/PopUpMgr"), r = t("../../scripts/gui/uicomponents/Alert"), a = t("../../scripts/mgrs/BundleMgr"), c = t("../../scripts/mgrs/LayerMgr"), p = t("../../scripts/net/HttpConst"), l = t("../../scripts/net/NetMgr"), h = t("../../scripts/utils/EvName"), u = t("../../scripts/gameconfigs/LangMgr"), d = function() {
function t() {
this.timeNum = 0;
this.alchemyDataList = {};
this.gearConfigList = {};
this.configMap = {};
this.curType = 0;
this.alchemyPrice = 10;
this.openState = !1;
}
t.prototype.init = function() {
s.MessageCenter.on(p.HttpConst.GET_ALCHEMY_DATA, this.onGetAlchemyData, this);
s.MessageCenter.on(p.HttpConst.BUY_FORMULA_DATA, this.onBuyFormulaData, this);
s.MessageCenter.on(p.HttpConst.ALCHEMY_ALCHEMYFORMULA, this.onAlchemyFormula, this);
s.MessageCenter.on(p.HttpConst.ALCHEMY_REWARD, this.onAlchemyReward, this);
s.MessageCenter.on(p.HttpConst.UPGRAADE_ALCHEMY, this.onUpgradeAlchemy, this);
};
t.prototype.onUpgradeAlchemy = function(t, e) {
if (1 == e.eRet) {
var o = e.data, i = o.type;
this.alchemyDataList[i].id = o.id;
this.alchemyDataList[i].price = o.price;
s.MessageCenter.dispatch(h.EvName.START_GOING_GEAR);
}
};
t.prototype.onGetAlchemyData = function(t, e) {
this.alchemyDataList = {};
this.configMap = {};
if (1 == e.eRet) {
e.hasOwnProperty("activityData") && (this.alchemyDataList[i.SevenDay] = e.activityData);
1 != e.data.state && (this.alchemyDataList[i.Common] = e.data);
this.gearConfigList = e.alchemyGearConfig;
for (var o in this.gearConfigList) {
var r = this.gearConfigList[o].type;
this.configMap.hasOwnProperty(r) || (this.configMap[r] = []);
this.configMap[r].push(o);
}
for (var o in this.configMap) this.configMap[o].sort(function(t, e) {
return t > e ? 1 : t < e ? -1 : 0;
});
this.openState ? a.default.prefabs.load("storeUI/AlchemyFurnace", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
n.PopUpMgr.addPopUp(o, c.LayerMgr.popUpLayer);
o.addComponent("AlchemyFurnace").setData();
}) : s.MessageCenter.dispatch(h.EvName.SHOW_ALCHEMY_UI);
}
};
t.prototype.onBuyFormulaData = function(t, e) {
if (1 == e.eRet) {
var o = e.data, i = o.type;
this.alchemyDataList[i].state = o.state;
this.alchemyDataList[i].id = o.id;
this.alchemyDataList[i].freeNum = o.freeNum;
this.alchemyDataList[i].id = o.id;
this.alchemyDataList[i].endTime = o.endTime;
this.alchemyDataList[i].curNum = 0;
this.alchemyDataList[i].gear = o.gear;
s.MessageCenter.dispatch(h.EvName.START_GOING_GEAR);
s.MessageCenter.dispatch(h.EvName.ALCHEMY_PLAY_ACTION_EVENT, {
state: "burning"
});
} else 2 == e.eRet && r.default.show(u.getText(1014));
};
t.prototype.onAlchemyFormula = function(t, e) {
if (1 == e.eRet) {
var o = e.data, i = o.type;
this.alchemyDataList[i].state = o.state;
this.alchemyDataList[i].freeNum = o.freeNum;
this.alchemyDataList[i].curNum = o.curNum;
this.alchemyDataList[i].gear = o.gear;
this.alchemyDataList[i].mendNum = o.mendNum;
this.alchemyDataList[i].price = o.price;
s.MessageCenter.dispatch(h.EvName.START_GOING_GEAR);
s.MessageCenter.dispatch(h.EvName.ALCHEMY_PLAY_ACTION_EVENT, {
state: "FireSeed"
});
}
};
t.prototype.onAlchemyReward = function(t, e) {
if (1 == e.eRet) {
var o = e.data, i = o.type;
this.alchemyDataList[i].state = o.state;
this.alchemyDataList[i].id = o.id;
s.MessageCenter.dispatch(h.EvName.START_GOING_GEAR);
s.MessageCenter.dispatch(h.EvName.ALCHEMY_GET_REWARD, o);
} else cc.log("-----");
};
t.prototype.reqAlchemyMsg = function(t) {
void 0 === t && (t = !1);
this.openState = t;
l.NetMgr.http.sendRequest(p.HttpConst.GET_ALCHEMY_DATA);
};
t.prototype.reqBuyFormulaMsg = function(t, e) {
this.curType = e;
l.NetMgr.http.sendRequest(p.HttpConst.BUY_FORMULA_DATA, {
id: t,
type: e
});
};
t.prototype.reqAddAlchemyFormula = function(t) {
this.alchemyDataList[t].freeNum > 0 && l.NetMgr.http.sendRequest(p.HttpConst.ALCHEMY_ALCHEMYFORMULA, {
type: t
});
};
t.prototype.reqGetReward = function(t, e) {
void 0 === e && (e = 2);
l.NetMgr.http.sendRequest(p.HttpConst.ALCHEMY_REWARD, {
type: t,
isMend: e
});
};
t.prototype.reqUpgradeAlchemy = function(t) {
l.NetMgr.http.sendRequest(p.HttpConst.UPGRAADE_ALCHEMY, {
type: t
});
};
t.prototype.getPfMaxNum = function(t) {
var e = this.gearConfigList[t].GoldGear, o = e.length;
return Number(e[o - 1][0]);
};
t.prototype.getNextProNum = function(t, e) {
var o = this.alchemyDataList[t].curNum, i = this.alchemyDataList[t].gear, s = this.gearConfigList[e].GoldGear;
i > 2 && (i = 2);
var n = Number(s[i + 1][0]);
return Math.ceil(n - o);
};
t.prototype.getGoldNum = function(t, e) {
var o = this.alchemyDataList[t].gear, i = this.gearConfigList[e].GoldGear;
return Number(i[o][1]);
};
t.prototype.needYuanBaoNum = function(t) {
var e = o.AlchemyModel.gearConfigList, i = e[t], s = e[t + 1];
return Math.ceil(s.GetYuanbao - i.GetYuanbao);
};
t.prototype.idx2Key = function(t, e) {
return this.configMap[t][e];
};
return t;
}();
o.AlchemyModel = new d();
(function(t) {
t[t.None = 0] = "None";
t[t.SevenDay = 1] = "SevenDay";
t[t.Common = 2] = "Common";
})(i = o.AlchemyType || (o.AlchemyType = {}));
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/BundleMgr": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0
} ],