ExploreEventModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f58dczgZ9lI54IQFgD/xkrc", "ExploreEventModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ExploreEventModel = void 0;
var i = t("../gameconfigs/LangMgr"), n = t("../gameconfigs/CFMgr"), r = t("../core/events/MessageCenter"), a = t("../net/HttpConst"), s = t("../utils/EvName"), l = t("../net/NetMgr"), c = t("./vos/RoleBaseInfo"), p = t("../models/TaskSystemMgr"), h = function() {
function t() {
this.mapHasExploredIds = {};
this.resultData = {};
this.isComplete = {};
this.isExplore = !1;
this.flag = 1;
this.nowMapId = 0;
this.mapExploreId = [];
this.mapHasExploredIds = {};
this.resultData = [];
this.isComplete = {};
}
t.prototype.init = function() {
var t = this, e = this;
r.MessageCenter.on(a.HttpConst.GET_EXPLORE, function(o, i) {
if (1 == i.eRet) {
i.hasOwnProperty("rewardArray") && (e.resultData.rewards = i.rewardArray);
0 == i.eventType ? e.resultData.resultMsg = "7105" : t.getResultMsg(i.eventType, i.eventValue, i.eventId);
} else if (6 == i.eRet) {
t.addMapHasExploredIds(t.resultData.mapId, t.resultData.exploreId);
t.checkMapComplete(t.resultData.mapId) || (e.resultData.resultMsg = "7105");
} else if (7 == i.eRet) {
e.isComplete[e.resultData.mapId] = !0;
if (e.checkMapComplete(e.resultData.mapId)) {
e.resultData.resultMsg = "7106";
e.isExplore = !1;
} else e.resultData.resultMsg = "7105";
}
if (i.hasOwnProperty("fixedEvents")) {
t.flag = 0;
e.mapHasExploredIds[e.resultData.mapId] = i.fixedEvents;
}
r.MessageCenter.dispatch(s.EvName.EXPLORE_POINT, e.resultData);
}, this);
};
t.prototype.getResultMsg = function(t, e, o) {
this.addMapHasExploredIds(this.resultData.mapId, this.resultData.exploreId);
this.resultData.isOpen = !0;
this.resultData.exploreId = o;
if (0 != this.resultData.exploreId) {
var r = n.getItem(this.resultData.exploreId, "mapExplore");
r.tips > 0 && (this.resultData.resultMsg = i.getText(r.tips));
}
switch (t) {
case 2:
p.default.judgeNoNpcTask(e);
break;

case 3:
var a = parseInt(e);
this.resultData.resultMsg = i.getText(a > 0 ? "7107" : "7108").replace(/\[1\]/, Math.abs(a));
}
};
t.prototype.checkMapComplete = function(t) {
return this.isComplete[t] && 0 == this.mapExploreId.length;
};
t.prototype.deleteMapExploreId = function(t) {
for (var e = 0; e < this.mapExploreId.length; ++e) if (this.mapExploreId[e] == t) {
this.mapExploreId.splice(e, 1);
return;
}
};
t.prototype.addMapExploreId = function(t, e) {
this.nowMapId != t && (this.mapExploreId = []);
this.mapExploreId.push(e);
};
t.prototype.addMapHasExploredIds = function(t, e) {
if (!(e <= 0)) {
this.mapHasExploredIds[t] || (this.mapHasExploredIds[t] = []);
this.mapHasExploredIds[t].push(e);
this.deleteMapExploreId(e);
if (this.checkMapComplete(t)) {
this.resultData.resultMsg = "7106";
this.isExplore = !1;
}
}
};
t.prototype.isMapHasExploredIds = function(t, e) {
if (!this.mapHasExploredIds[t]) return !1;
for (var o = 0; o < this.mapHasExploredIds[t].length; o++) if (this.mapHasExploredIds[t][o] == e) return !0;
return !1;
};
t.prototype.reqExplore = function(t, e, o, i) {
this.resultData = {};
this.resultData.mapId = t;
this.resultData.exploreId = e;
this.resultData.exploreX = o;
this.resultData.exploreY = i;
this.resultData.resultMsg = "";
this.resultData.rewards = {};
this.resultData.isOpen = !1;
l.NetMgr.http.sendRequest(a.HttpConst.GET_EXPLORE, {
mapID: t,
eventID: e,
roleID: c.RoleBaseInfo.roleID,
flag: this.flag
});
};
return t;
}();
o.ExploreEventModel = new h();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../models/TaskSystemMgr": "TaskSystemMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],