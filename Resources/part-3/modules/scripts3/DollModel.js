DollModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "73f7dAPQv5IxaXKDSLoVHho", "DollModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.DollModel = void 0;
var i = t("../../scripts/gameconfigs/LangMgr"), s = t("../../scripts/gameconfigs/CFMgr"), n = t("../../scripts/utils/CryptoMgr"), r = t("../../scripts/core/events/MessageCenter"), a = t("../../scripts/net/HttpConst"), c = t("../../scripts/utils/EvName"), p = t("../../scripts/mgrs/StoryDialogMgr"), l = t("../../scripts/models/ActiveModel"), h = t("../../scripts/gui/uicomponents/Alert"), u = t("../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../scripts/mgrs/LayerMgr"), g = t("../../scripts/net/NetMgr"), m = t("../../scripts/models/TowerModel"), f = t("../../scripts/models/vos/RoleBaseInfo"), y = function() {
function t() {
this.items = null;
this.catchIndexIds = null;
this.refreshTimes = 0;
this.freeRefreshTimes = 0;
this.buyRefreshTimes = 0;
this.buyCoinCount = 0;
this.rewardLimitDaily = 0;
this.signId = 0;
this.npcID = null;
}
t.prototype.init = function() {
var t = this;
r.MessageCenter.on(a.HttpConst.REWARD_UFO_CATCHER_TASK, function(e, o) {
if (1 == o.eRet) {
o.hasOwnProperty("rewardLimitDaily") && (t.rewardLimitDaily = o.rewardLimitDaily);
o.hasOwnProperty("coinDailyList") && r.MessageCenter.on(c.EvName.UPDATE_DOLL_TASK, o.coinDailyList);
o.hasOwnProperty("rewardArray") && p.default.addShowRewardUI1(o.rewardArray, 0, {});
} else if (3 == o.eRet) {
l.ActiveModel.outTimeActive(37);
h.default.show(i.getText(1093));
}
}, this);
r.MessageCenter.on(a.HttpConst.GET_UFO_CATCHER_TASK, function(e, o) {
if (1 == o.eRet) {
o.hasOwnProperty("rewardLimitDaily") && (t.rewardLimitDaily = o.rewardLimitDaily);
o.hasOwnProperty("coinDailyList") && r.MessageCenter.dispatch(c.EvName.UPDATE_DOLL_TASK, o.coinDailyList);
o.hasOwnProperty("rewardArray") && p.default.addShowRewardUI1(o.rewardArray, 0, {});
} else if (3 == o.eRet) {
l.ActiveModel.outTimeActive(37);
h.default.show(i.getText(1093));
}
}, this);
r.MessageCenter.on(a.HttpConst.BUY_UFO_GAME_COIN, function(e, o) {
if (1 == o.eRet) {
o.hasOwnProperty("buyCoinCount") && (t.buyCoinCount = o.buyCoinCount);
o.hasOwnProperty("rewardArray") && p.default.addShowRewardUI1(o.rewardArray, 0, {});
}
r.MessageCenter.dispatch(c.EvName.UPDATE_DOLL_VALUE);
}, this);
r.MessageCenter.on(a.HttpConst.REWARD_UFO, function(e, o) {
o.hasOwnProperty("signId") && (t.signId = o.signId);
if (1 == o.eRet) {
o.hasOwnProperty("rewardArray") && p.default.addShowRewardUI1(o.rewardArray, 0, {});
r.MessageCenter.dispatch(c.EvName.CATCH_DOLL_EVENT, t.catchIndexIds);
t.catchIndexIds = null;
if (o.hasOwnProperty("autoRefresh")) {
t.initItems(o.rewardPool);
r.MessageCenter.dispatch(c.EvName.UPDATE_DOLL_EVENT);
}
} else {
15 == o.eRet && h.default.show(i.getText(8060));
r.MessageCenter.dispatch(c.EvName.CATCH_DOLL_EVENT, null);
}
}, this);
r.MessageCenter.on(a.HttpConst.USE_UFO_REFRESH, function(e, o) {
if (1 == o.eRet) {
o.hasOwnProperty("rewardPool") && t.initItems(o.rewardPool);
o.hasOwnProperty("refreshTimes") && (t.refreshTimes = o.refreshTimes);
o.hasOwnProperty("freeRefreshTimes") && (t.freeRefreshTimes = o.freeRefreshTimes);
o.hasOwnProperty("buyRefreshTimes") && (t.buyRefreshTimes = o.buyRefreshTimes);
o.hasOwnProperty("signId") && (t.signId = o.signId);
r.MessageCenter.dispatch(c.EvName.UPDATE_DOLL_EVENT);
} else if (3 == o.eRet) {
l.ActiveModel.outTimeActive(37);
h.default.show(i.getText(1093));
} else 6 == o.eRet && h.default.show(i.getText(8060));
}, this);
r.MessageCenter.on(a.HttpConst.GET_UFO_CATCHER_DATA, function(e, o) {
if (1 == o.eRet) {
o.hasOwnProperty("rewardPool") && t.initItems(o.rewardPool);
o.hasOwnProperty("refreshTimes") && (t.refreshTimes = o.refreshTimes);
o.hasOwnProperty("freeRefreshTimes") && (t.freeRefreshTimes = o.freeRefreshTimes);
o.hasOwnProperty("buyRefreshTimes") && (t.buyRefreshTimes = o.buyRefreshTimes);
o.hasOwnProperty("buyCoinCount") && (t.buyCoinCount = o.buyCoinCount);
o.hasOwnProperty("signId") && (t.signId = o.signId);
cc.assetManager.getBundle("dollBundle").load("prefabs/dollUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
u.PopUpMgr.addPopUp(i, d.LayerMgr.popUpLayer);
i.addComponent("DollUI").setData(o);
});
}
if (3 == o.eRet) {
l.ActiveModel.outTimeActive(37);
h.default.show(i.getText(1093));
}
}, this);
r.MessageCenter.on(a.HttpConst.BUY_UFO_REFRESH_TIMES, function(e, o) {
if (1 == o.eRet) {
o.hasOwnProperty("refreshTimes") && (t.refreshTimes = o.refreshTimes);
o.hasOwnProperty("freeRefreshTimes") && (t.freeRefreshTimes = o.freeRefreshTimes);
o.hasOwnProperty("buyRefreshTimes") && (t.buyRefreshTimes = o.buyRefreshTimes);
r.MessageCenter.dispatch(c.EvName.UPDATE_DOLL_VALUE);
}
if (7 == o.eRet) h.default.show(i.getText(8060)); else if (5 == o.eRet) {
var s = i.getText(3633);
h.default.show(s);
} else if (6 == o.eRet) {
s = i.getText(3633);
h.default.show(s);
} else if (3 == o.eRet) {
l.ActiveModel.outTimeActive(37);
h.default.show(i.getText(1093));
}
}, this);
};
t.prototype.getTimes = function() {
return this.freeRefreshTimes + this.refreshTimes;
};
t.prototype.initItems = function(t) {
this.items = [];
var e = t, o = {}, i = s.getTable("package_difficulty");
for (var n in i) if (!o[n]) {
o[n] = [];
for (var r = i[n].location.split("|"), a = 0; a < r.length; a++) {
var c = r[a].split(",");
o[n].push(cc.v2(parseInt(c[0]), parseInt(c[1])));
}
}
for (var n in e) for (var p = 0; p < e[n]; p++) {
var l = {
itemId: n
}, h = Math.floor(Math.random() * o[l.itemId].length);
l.pos = o[l.itemId][h];
o[l.itemId].splice(h, 1);
var u = i[l.itemId].speed;
l.quality = i[n].quality;
l.radius = i[n].radi;
l.scale = i[n].suofang;
l.speed = u[Math.floor(Math.random() * u.length)];
this.items.push(l);
}
};
t.prototype.reqBuyUFORefreshTimes = function() {
g.NetMgr.http.sendRequest(a.HttpConst.BUY_UFO_REFRESH_TIMES, {
num: 1
});
};
t.prototype.reqBuyUFOGameCoin = function(t) {
g.NetMgr.http.sendRequest(a.HttpConst.BUY_UFO_GAME_COIN, {
num: t
});
};
t.prototype.reqRewardUFO = function(t, e, o) {
var i = 0;
0 == o ? i = 8117 : 1 == o ? i = 8119 : 2 == o && (i = 8120);
this.catchIndexIds = e;
g.NetMgr.http.sendRequest(a.HttpConst.REWARD_UFO, {
packages: t,
itemId: i,
signCode: n.md5((2 * this.signId + 37).toString())
});
};
t.prototype.reqGetUFOCatcherTask = function() {
g.NetMgr.http.sendRequest(a.HttpConst.GET_UFO_CATCHER_TASK);
};
t.prototype.reqRewardUFOCatcherTask = function(t) {
g.NetMgr.http.sendRequest(a.HttpConst.REWARD_UFO_CATCHER_TASK, {
coinDailyId: t
});
};
t.prototype.useUFOrefresh = function() {
g.NetMgr.http.sendRequest(a.HttpConst.USE_UFO_REFRESH);
};
t.prototype.getUFOCatcherData = function() {
g.NetMgr.http.sendRequest(a.HttpConst.GET_UFO_CATCHER_DATA);
};
t.prototype.getCurItemNum = function(t) {
return s.getItem(t, "lh_temporary") ? m.TowerModel.getTowerItemNum(t) : f.RoleBaseInfo.getItemNum(t);
};
return t;
}();
o.DollModel = new y();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/models/ActiveModel": void 0,
"../../scripts/models/TowerModel": void 0,
"../../scripts/models/vos/RoleBaseInfo": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/CryptoMgr": void 0,
"../../scripts/utils/EvName": void 0
} ],