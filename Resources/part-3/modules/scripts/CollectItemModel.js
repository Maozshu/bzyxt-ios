CollectItemModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a0d72Z9CatL7akNXpNm5pV7", "CollectItemModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.CollectItemModel = void 0;
var i = t("../gameconfigs/LangMgr"), n = t("../gameconfigs/CFMgr"), r = t("../core/events/MessageCenter"), a = t("../net/HttpConst"), s = t("../mgrs/TimeMgr"), l = t("./RumorModel"), c = t("../gui/uicomponents/Alert"), p = t("./InventoryModel"), h = t("../mgrs/GSceneMgr"), u = t("../utils/EvName"), f = t("../net/NetMgr"), d = t("../utils/MadUtilsTS"), g = t("../mgrs/StoryDialogMgr"), m = t("./CopyFightModel"), y = t("../mgrs/BattleMgr"), v = function() {
function t() {
this.collectData = {};
this.collectTime = 0;
this.copyCollectItem = {};
this.copyRewardIdx = 0;
this.collectData = {};
this.collectTime = 0;
this.copyCollectItem = {};
this.copyRewardIdx = 0;
}
t.prototype.init = function() {
var t = this;
r.MessageCenter.on(a.HttpConst.COLLECT, function(e, o) {
if (1 == o.eRet) {
if (o.hasOwnProperty("rewardArray") && !d.MadUtilsTS.isNullObj(o.rewardArray)) {
var a = n.getConstByID(96), f = s.TimeMgr.getSTimestamp(), g = t.collectTime + 1e3 * parseInt(a), m = l.RumorModel.showActiveTime(g - f), y = i.getText(1436) + m;
c.default.show(y);
var v = 0;
for (var _ in o.rewardArray) v = _;
if (parseInt(v) > 0) {
var S = n.getItem(v, "item");
p.InventoryModel.useItemFunc(S.ID, S.Effect, 1);
}
}
} else 4 == o.eRet && c.default.show(i.getText(1454));
var M = h.GSceneMgr.getCurSceneID();
t.collectData.hasOwnProperty(M) && delete t.collectData[M];
r.MessageCenter.dispatch(u.EvName.DELETE_COLLECT_NPC_EVENT);
}, this);
};
t.prototype.reqCollectItem = function() {
var t = this, e = h.GSceneMgr.getCurSceneID();
if (this.collectData.hasOwnProperty(e)) {
var o = this.collectData[e];
if (0 == o[1]) {
var i = {
itemID: o[0],
mapID: e,
bTime: this.collectTime
};
f.NetMgr.http.sendRequest(a.HttpConst.COLLECT, i);
} else {
var n = d.MadUtilsTS.getRandomNpcData(o[1]);
g.default.addDialogEvent(1500202, o[1], function() {
var i = {
npcSceneID: 1,
npcID: o[1],
npcData: n,
showbubble: !1
};
y.BattleMgr.startNpcFight(i).then(function(i) {
g.default.addDialogEvent(1500203, o[1], function() {
var n = i.win ? 1 : 0;
f.NetMgr.http.sendRequest(a.HttpConst.COLLECT, {
itemID: o[0],
mapID: e,
bTime: t.collectTime,
flag: n
});
});
});
});
}
}
};
t.prototype.setCollectArrData = function(t, e) {
this.collectTime = e;
for (var o = 0; o < t.length; o++) this.collectData[t[o][2]] = t[o];
};
t.prototype.getCollectDataMap = function() {
return this.collectData;
};
t.prototype.reqCopyCollectItem = function() {
f.NetMgr.http.sendRequest(a.HttpConst.GET_CAST_COLLECT, {
copy: m.CopyFightModel.copyType
}, null, !1);
};
return t;
}();
o.CollectItemModel = new v();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BattleMgr": "BattleMgr",
"../mgrs/GSceneMgr": "GSceneMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../mgrs/TimeMgr": "TimeMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"../utils/MadUtilsTS": "MadUtilsTS",
"./CopyFightModel": "CopyFightModel",
"./InventoryModel": "InventoryModel",
"./RumorModel": "RumorModel"
} ],