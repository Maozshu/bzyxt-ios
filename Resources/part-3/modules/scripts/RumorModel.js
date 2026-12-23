RumorModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ae698EXZBZG57qNDbdyWTMS", "RumorModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.RumorModel = void 0;
var i = t("../gameconfigs/LangMgr"), n = t("../gameconfigs/CFMgr"), r = t("../core/events/MessageCenter"), a = t("../gui/uicomponents/Alert"), s = t("../net/HttpConst"), l = t("../net/NetMgr"), c = t("../utils/EvName"), p = t("./SkillTable"), h = t("./DartModel"), u = t("./ActiveModel"), f = t("./WMapAdvModel"), d = t("./WorldBossModel"), g = t("./CollectItemModel"), m = function() {
function e() {
this.hasSpecialEvent = !1;
this.eventID = 0;
this.spType = 0;
this.eventDes1 = [ 784, 785, 786, 787 ];
this.locations = [ [ 7, 10 ], [ 8, 16 ], [ 16, 2 ], [ 14, 15 ], [ 23, 15 ], [ 22, 33 ], [ 40, 22 ], [ 46, 20 ], [ 45, 6 ], [ 27, 19 ], [ 38, 15 ] ];
this.evLoc = null;
this.selectedDesID = -1;
this.treasureSceneID = 0;
this.activeCdTime = 0;
this.curCount = 0;
this.maxCount = 0;
this.activeEventID = 0;
this.activeTypeID = 0;
this.currentRewardId = 0;
this.fightLevel = 1;
this.randEventArray = [];
this.boxObj = null;
this.hasSpecialEvent = !1;
this.eventID = 0;
this.spType = 0;
this.eventDes1 = [ 784, 785, 786, 787 ];
this.locations = [ [ 7, 10 ], [ 8, 16 ], [ 16, 2 ], [ 14, 15 ], [ 23, 15 ], [ 22, 33 ], [ 40, 22 ], [ 46, 20 ], [ 45, 6 ], [ 27, 19 ], [ 38, 15 ] ];
this.evLoc = null;
this.selectedDesID = -1;
this.treasureSceneID = 0;
this.activeCdTime = 0;
this.curCount = 0;
this.maxCount = 0;
this.activeEventID = 0;
this.activeTypeID = 0;
this.currentRewardId = 0;
this.fightLevel = 1;
this.randEventArray = [];
this.boxObj = null;
}
e.prototype.reqSpecialEvents = function() {
l.NetMgr.http.sendRequest(s.HttpConst.SPECIAL_EVENTS, {});
};
e.prototype.init = function() {
var t = this;
r.MessageCenter.on(s.HttpConst.SPECIAL_EVENTS, this.onSpecialEvents, this);
r.MessageCenter.on(s.HttpConst.REFRESHNOTICE, function(e, o) {
t.onPrivateEvents(o);
1 == o.eRet && parseInt(t.activeTypeID) > 0 ? a.default.show(i.getText("1114")) : 6 == o.eRet && a.default.show(i.getText("6000320"));
}, this);
r.MessageCenter.on(s.HttpConst.GETNOTICE_REWARD, function(e, o) {
if (1 == o.eRet) {
var s = "";
for (var l in o.rewardArray) {
var p = parseInt(l), h = n.getItem(p, "item");
s.length > 0 && (s += "\n");
s += i.getText(h.Name) + " x" + o.rewardArray[l];
}
if (o.liveness) {
s.length > 0 && (s += "\n");
s += i.getText(6010809) + "x" + o.liveness;
}
a.default.show(s, void 0, void 0, i.getText(123));
t.refreshDispatch();
}
r.MessageCenter.dispatch(c.EvName.FINISH_TREASURE_EVENT, t.currentRewardId);
}, this);
r.MessageCenter.on(s.HttpConst.GET_SPECIALEVTS, function(t, e) {
1 == e.eRet && r.MessageCenter.dispatch(c.EvName.NOTICE_BOOK_EVENT, e);
}, this);
};
e.prototype.refreshDispatch = function() {
Promise.resolve().then(function() {
return t("../../scripts3/model3/DelegateModel");
}).then(function(t) {
-1 != t.DelegateModel.noticeIndex && (t.DelegateModel.noticeIndex = -1);
if (1 == t.DelegateModel.noticeArr.length) {
t.DelegateModel.noticeArr = [];
r.MessageCenter.dispatch(c.EvName.REFRESH_DISPATCH_NOTICE_BUTTON, !1);
}
});
};
e.prototype.reqActiveNotice = function(t) {
var e = {
type: t
};
l.NetMgr.http.sendRequest(s.HttpConst.REFRESHNOTICE, e);
};
e.prototype.reqActiveGetReward = function(t) {
this.currentRewardId = t;
var e = {
typeID: t,
eventID: this.activeEventID
};
l.NetMgr.http.sendRequest(s.HttpConst.GETNOTICE_REWARD, e);
};
e.prototype.reqAdventureState = function() {
l.NetMgr.http.sendRequest(s.HttpConst.GET_SPECIALEVTS, {});
};
e.prototype.onPrivateEvents = function(t) {
this.resetCleanActiveEvent();
this.activeEventID = t.eventID;
this.activeCdTime = t.cdTime;
if (1 == t.eRet) {
this.activeTypeID = t.eventType;
this.curCount = t.count;
switch (this.activeTypeID) {
case 1:
this.hasSpecialEvent = !0;
this.selectedDesID = this.eventDes1[Math.floor(Math.random() * this.eventDes1.length)];
var e = this.locations[Math.floor(Math.random() * this.locations.length)];
this.evLoc = {
x: e[0],
y: e[1]
};
break;

case 3:
this.fightLevel = p.SkillTable.minSkillLevel();
t.hasOwnProperty("idArr") && (this.randEventArray = t.idArr);
h.DartModel.setOpenDart(t.eventID);
break;

case 5:
this.fightLevel = p.SkillTable.minSkillLevel();
u.ActiveModel.setKillActiveEvent(this.activeTypeID, t.eventID, t.beginTime);
break;

case 6:
this.fightLevel = p.SkillTable.minSkillLevel();
t.hasOwnProperty("idArr") && (this.randEventArray = t.idArr);
f.WMapAdvModel.start();
}
} else 5 == t.eRet && a.default.show(i.getText("1104"));
r.MessageCenter.dispatch(c.EvName.ON_ACTIVE_EVENT);
if (t.hasOwnProperty("collectArr") && t.collectArr.length) {
g.CollectItemModel.setCollectArrData(t.collectArr, t.bTime);
r.MessageCenter.dispatch(c.EvName.ADD_COLLECT_NPC_EVENT, 0);
}
};
e.prototype.onSpecialEvents = function(t, e) {
this.onGetSpecialEvents(e);
};
e.prototype.onGetSpecialEvents = function(t) {
this.activeCdTime = t.cdTime;
this.curCount = t.count;
this.maxCount = t.maxCount;
if (this.eventID != t.eventID) {
this.cleanUpPrevEvents();
u.ActiveModel.oldManState = !1;
t.hasOwnProperty("type") && (this.spType = parseInt(t.type));
this.eventID = t.eventID;
if (1 == t.eRet) switch (this.spType) {
case 2:
d.WorldBossModel.start(t.eventID, t.npcID, t.mapArr, t.beginTime, t.bossCurHP, t.bossMaxHP);
break;

case 4:
case 7:
case 9:
u.ActiveModel.setActiveState(this.spType, t.eventID, t.beginTime);
}
}
0 == t.eRet && this.cleanUpPrevEvents();
r.MessageCenter.dispatch(c.EvName.SHOW_SPECIAL_EVENTS);
};
e.prototype.cleanUpPrevEvents = function() {
this.eventID = 0;
this.spType = 0;
d.WorldBossModel.end();
u.ActiveModel.destroy();
};
e.prototype.resetCleanActiveEvent = function() {
this.activeEventID = 0;
this.hasSpecialEvent = !1;
this.selectedDesID = 0;
this.evLoc = null;
this.fightLevel = 1;
this.randEventArray = [];
h.DartModel.destroy();
f.WMapAdvModel.end();
u.ActiveModel.resetVillageState();
r.MessageCenter.dispatch(c.EvName.SAVE_VILLAGE_END);
};
e.prototype.getCurrentTypeId = function() {
return this.spType;
};
e.prototype.finishEvent = function() {
this.hasSpecialEvent = !1;
};
e.prototype.getEventCount = function() {
return this.curCount;
};
e.prototype.getUpdateTime = function() {
return this.activeCdTime;
};
e.prototype.showActiveTime = function(t) {
var e = parseInt(t) / 1e3, o = (Math.floor(e), Math.floor(e % 3600 / 60)), i = Math.floor(e % 3600 % 60);
return " " + (o > 9 ? o : "0" + o.toString()) + ":" + (i > 9 ? i : "0" + i.toString());
};
e.prototype.showMinuSecond = function(t) {
var e = t / 1e3, o = Math.floor(e / 60), i = Math.floor(e % 3600 % 60);
return (o > 9 ? o : "0" + o.toString()) + ":" + (i > 9 ? i : "0" + i.toString());
};
e.prototype.showSecondTime = function(t) {
var e = t, o = Math.floor(e / 3600), i = Math.floor(e % 3600 / 60), n = Math.floor(e % 3600 % 60);
return (o > 9 ? o : "0" + o.toString()) + ":" + (i > 9 ? i : "0" + i.toString()) + ":" + (n > 9 ? n : "0" + n.toString());
};
e.prototype.showSecond2DayTime = function(t, e) {
void 0 === e && (e = !0);
var o = t, n = Math.floor(o / 86400), r = Math.floor(o % 86400 / 3600), a = Math.floor(o % 3600 / 60), s = Math.floor(o % 3600 % 60), l = r > 9 ? r : "0" + r.toString(), c = a > 9 ? a : "0" + a.toString(), p = s > 9 ? s : "0" + s.toString();
return (e || n > 0 ? n + i.getText(3784) + " " : "") + l + ":" + c + ":" + p;
};
e.prototype.showSecond2YearTime = function(t) {
var e = new Date(t), o = e.getFullYear(), n = e.getMonth() + 1, r = e.getDate(), a = e.getHours(), s = e.getMinutes(), l = e.getSeconds(), c = (a > 9 ? "" : "0") + a, p = (s > 9 ? "" : "0") + s, h = (l > 9 ? "" : "0") + l;
return o + i.getText(3609) + n + i.getText(3610) + r + i.getText(3611) + " " + c + ":" + p + ":" + h;
};
e.prototype.showMinute2YearTime = function(t) {
var e = new Date(t), o = e.getFullYear(), n = e.getMonth() + 1, r = e.getDate(), a = e.getHours(), s = e.getMinutes(), l = (a > 9 ? "" : "0") + a, c = (s > 9 ? "" : "0") + s;
return o + i.getText(3609) + n + i.getText(3610) + r + i.getText(3611) + " " + l + ":" + c;
};
e.prototype.getRandomEventID = function(t) {
return this.randEventArray.length > t ? this.randEventArray[t] : -1;
};
e.prototype.destroy = function() {
this.eventID = 0;
this.hasSpecialEvent = !1;
this.selectedDesID = 0;
this.evLoc = null;
this.spType = 0;
this.resetCleanActiveEvent();
};
return e;
}();
o.RumorModel = new m();
cc._RF.pop();
}, {
"../../scripts3/model3/DelegateModel": void 0,
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./ActiveModel": "ActiveModel",
"./CollectItemModel": "CollectItemModel",
"./DartModel": "DartModel",
"./SkillTable": "SkillTable",
"./WMapAdvModel": "WMapAdvModel",
"./WorldBossModel": "WorldBossModel"
} ],