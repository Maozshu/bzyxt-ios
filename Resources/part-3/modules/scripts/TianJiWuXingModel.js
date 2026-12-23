TianJiWuXingModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "43bf7x4taBEeqWpNyMVRW4B", "TianJiWuXingModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.TianJiWuXingModel = void 0;
var i = t("../gameconfigs/LangMgr"), n = t("../gameconfigs/CFMgr"), r = t("../mgrs/BundleMgr"), a = t("../core/events/MessageCenter"), s = t("../utils/EvName"), l = t("./vos/RoleBaseInfo"), c = t("../gui/uicomponents/Alert"), p = t("../core/ui/mgrs/PopUpMgr"), h = t("../mgrs/LayerMgr"), u = t("../net/HttpConst"), f = t("./CopyFightModel"), d = t("../mgrs/BattleMgr"), g = t("../net/Net"), m = t("../gamescenes/maputils/MapUtils"), y = t("./UserModel"), v = t("../mgrs/GSceneMgr"), _ = t("./SkillTable"), S = function() {
function t() {
this.currentGearId = 0;
this.operatorId = 0;
this.operatorName = "";
this.tianJiLockDatas = {};
this.tianJiLockIds = [];
this.gearOpenId = 0;
this.FiveLinesDiagramOperatorId = 0;
this.wuXingWay = null;
this.wuXingWayIndex = null;
this.ObstacleData = {};
this.gearList = [];
this.ElementWayId = 1;
this.wayIndexId = -1;
this.islock = !1;
this.UploadTime = null;
this.FiveLinesDiagramFinishedBossID = 0;
this.tianJiLockDatas = {};
this.tianJiLockIds = [];
}
t.prototype.init = function() {
this.tianJiLockDatas = {};
this.tianJiLockIds = [];
a.MessageCenter.on(u.HttpConst.CTS_OPEN_TIANJIKEYHOLE_RES, this.OpenTianJiKeyHoleRes, this);
a.MessageCenter.on(u.HttpConst.CTS_TIANJILOCKDATA_UPDATE, this.TianJiLockDataUpdate, this);
a.MessageCenter.on(u.HttpConst.STC_UPDATE_GEARS_STATUS, this.UpdateGearsStatus, this);
a.MessageCenter.on(u.HttpConst.STC_FIVE_LINES_DIAGRAM_FINISH_NOTIFY, this.FiveLinesDiagramFinishNotify, this);
a.MessageCenter.on(u.HttpConst.STC_RESET_OBS_AND_GEAR, this.ResetObsAndGear, this);
a.MessageCenter.on(u.HttpConst.STC_GEAR_STATUS_SET_RES, this.GearStatusSetRes, this);
a.MessageCenter.on(u.HttpConst.CTS_FIVE_LINES_DIAGRAM_OBSTACLE_APPEAR, this.FiveLinesDiagramObstacleAppear, this);
a.MessageCenter.on(u.HttpConst.CTS_FIVE_LINES_DIAGRAM_PATH_GENERATE, this.FiveLinesDiagramPathGenerate, this);
a.MessageCenter.on(u.HttpConst.CTS_OPEN_FIVE_LINES_DIAGRAM_RES, this.OpenFiveLinesDiagramRes, this);
a.MessageCenter.on(u.HttpConst.CTS_UPLOAD_PATH_SEGMENT_RES, this.UploadPathSegmentRes, this);
};
t.prototype.initTeamTianJiLockData = function(t) {
this.tianJiLockDatas = {};
this.tianJiLockIds = [];
t.hasOwnProperty("currentGearId") ? this.currentGearId = t.currentGearId : this.currentGearId = 0;
t.hasOwnProperty("operatorId") ? this.operatorId = t.operatorId : this.operatorId = 0;
t.hasOwnProperty("operatorName") ? this.operatorName = t.operatorName : this.operatorName = "";
if (t.hasOwnProperty("tianJiLock")) for (var e = 0; e < t.tianJiLock.length; e++) {
this.tianJiLockDatas[t.tianJiLock[e].gearId] = t.tianJiLock[e];
this.tianJiLockIds.push(t.tianJiLock[e].gearId);
}
if (0 != this.gearOpenId && 0 != this.operatorId && this.operatorId !== l.RoleBaseInfo.roleID) {
a.MessageCenter.dispatch(s.EvName.ERROR_TIANJI_LOCK);
this.gearOpenId = 0;
}
};
t.prototype.resetTeamTianJiLockData = function(t) {
this.initTeamTianJiLockData(t);
a.MessageCenter.dispatch(s.EvName.CHANGE_TIANJI_LOCK, this.tianJiLockDatas);
};
t.prototype.checkEventType = function(t) {
var e = n.getTable("Tianjilockevent");
for (var o in this.tianJiLockDatas) if (this.tianJiLockDatas[o].hasOwnProperty("eventID") && this.tianJiLockDatas[o].eventID > 0 && e[this.tianJiLockDatas[o].eventID].type == t) return !0;
return !1;
};
t.prototype.showEventNPC = function(t, e) {
var o = n.getTable("elite_npc"), i = [];
for (var r in o) {
var l = o[r];
l.hasOwnProperty("copyconstantID") && 40037 == l.copyconstantID && l.appearstype == t && e == l.appears && i.push(r);
}
i.length > 0 && a.MessageCenter.dispatch(s.EvName.CHANGE_ELITE_NPC, i);
};
t.prototype.TianJiLockDataUpdate = function(t, e) {
e.hasOwnProperty("currentGearId") ? this.currentGearId = e.currentGearId : this.currentGearId = 0;
e.hasOwnProperty("operatorId") ? this.operatorId = e.operatorId : this.operatorId = 0;
if (e.hasOwnProperty("tianJiLock")) {
this.tianJiLockDatas[e.tianJiLock.gearId] = e.tianJiLock;
0 != this.gearOpenId && a.MessageCenter.dispatch(s.EvName.UPDATE_TIANJI_LOCK, e.tianJiLock);
e.tianJiLock.hasOwnProperty("eventID") && 0 != e.tianJiLock.eventID && this.showEventNPC(1, e.tianJiLock.eventID);
if (e.tianJiLock.hasOwnProperty("triggerID") && e.tianJiLock.triggerID > 0) {
f.CopyFightModel.addTanMu(i.getText(e.tianJiLock.triggerID));
d.BattleMgr.inBattle || 0 != this.gearOpenId || this.operatorId == l.RoleBaseInfo.roleID || c.default.popLayer(i.getText(e.tianJiLock.triggerID), function() {
f.CopyFightModel.showOtherRewardItem();
});
}
if (e.tianJiLock.hasOwnProperty("status") && 0 != e.tianJiLock.status) {
0 == this.gearOpenId && this.operatorId != l.RoleBaseInfo.roleID && 1 != e.tianJiLock.status && f.CopyFightModel.addTanMu(i.getText(7850).replace(/\[1\]/, this.operatorName));
this.gearOpenId = 0;
this.currentGearId = 0;
this.operatorId = 0;
this.operatorName = "";
}
}
e.hasOwnProperty("operatorName") ? this.operatorName = e.operatorName : this.operatorName = "";
if (0 != this.gearOpenId && this.operatorId !== l.RoleBaseInfo.roleID) {
var o = i.getText(i.getText(7664).replace(/\[1\]/, this.operatorName));
c.default.show(o);
a.MessageCenter.dispatch(s.EvName.ERROR_TIANJI_LOCK);
this.gearOpenId = 0;
}
};
t.prototype.getTianJiStatus = function(t) {
return this.tianJiLockDatas[t].hasOwnProperty("status") && 1 == this.tianJiLockDatas[t].status;
};
t.prototype.OpenTianJiUI = function(t) {
var e = this, o = this.tianJiLockDatas[t], a = n.getItem(t, "gear"), s = "";
if (1 === o.status) {
s = i.getText(a.tips1);
c.default.show(s);
} else if (2 === o.status) {
s = i.getText(a.error);
c.default.show(s);
} else if (this.checkEventType(2)) {
s = i.getText(7670);
c.default.show(s);
} else if (this.operatorId === l.RoleBaseInfo.roleID && 0 != this.currentGearId && this.currentGearId !== parseInt(t)) {
s = i.getText(7844);
c.default.show(s);
} else if (this.checkEventType(2) || this.checkEventType(4) || this.checkEventType(5) || 0 !== this.currentGearId && this.currentGearId !== parseInt(t) || 0 !== this.operatorId && this.operatorId !== l.RoleBaseInfo.roleID) if (0 !== this.operatorId && this.operatorId !== l.RoleBaseInfo.roleID) {
s = i.getText(i.getText(a.tips).replace(/\[1\]/, this.operatorName));
c.default.show(s);
} else {
s = i.getText(a.error);
c.default.show(s);
} else if (0 == this.gearOpenId) {
r.default.prefabs.load("dragonfubenUI/TianjiLockUI", cc.Prefab, function(o, i) {
var n = cc.instantiate(i);
n.getComponent("TianJiLockUI").setLockData(e.tianJiLockDatas[t]);
var r = e;
p.PopUpMgr.addPopUp(n, h.LayerMgr.popUpLayer, p.Modal.Transparent, !0, 1, function() {
r.gearOpenId = 0;
});
});
this.gearOpenId = parseInt(t);
}
};
t.prototype.OpenTianJiKeyHoleRes = function(t, e) {
if (e.hasOwnProperty("error") && 0 != e.error && 0 != this.gearOpenId) {
a.MessageCenter.dispatch(s.EvName.ERROR_TIANJI_LOCK);
this.gearOpenId = 0;
}
};
t.prototype.OpenTianJiKeyHoleReq = function(t, e) {
g.Net.sendMsg(u.HttpConst.CTS_OPEN_TIANJIKEYHOLE_REQ, {
gearId: t,
keyHole: e
});
};
t.prototype.initFiveLinesDiagramData = function(t) {
t.hasOwnProperty("CheckIndex") ? this.wayIndexId = t.CheckIndex : this.wayIndexId = -1;
t.hasOwnProperty("FiveLinesDiagramOperatorId") ? this.FiveLinesDiagramOperatorId = t.FiveLinesDiagramOperatorId : this.FiveLinesDiagramOperatorId = 0;
t.hasOwnProperty("ElementWayId") ? this.initWay(t.ElementWayId, !1) : this.ElementWayId = 0;
if (t.hasOwnProperty("FiveLinesDiagramFinishedBossID")) {
this.FiveLinesDiagramFinishedBossID = t.FiveLinesDiagramFinishedBossID;
this.FiveLinesDiagramOperatorId = 0;
this.wayIndexId = -1;
this.ElementWayId = 0;
} else this.FiveLinesDiagramFinishedBossID = 0;
t.hasOwnProperty("GearList") ? this.gearList = t.GearList : this.gearList = [];
if (t.hasOwnProperty("ObstacleList")) this.checkObstacleNpc(t.ObstacleList); else {
for (var e in this.ObstacleData) this.ObstacleData[e].active = !1;
this.addObstaclePos(this.ObstacleData);
a.MessageCenter.dispatch(s.EvName.CHANGE_OBSTACLE_NPC, this.ObstacleData);
this.ObstacleData = {};
}
a.MessageCenter.dispatch(s.EvName.CHANGE_SCENE_MASK, !1);
this.islock = !1;
this.wayIndexId = -1;
};
t.prototype.initWay = function(t, e) {
if (0 != t) {
var o = n.getItem(t, "element_way"), r = o.way, a = o.multilangtableID;
e && f.CopyFightModel.addTanMu(i.getText(a));
if (this.FiveLinesDiagramOperatorId === l.RoleBaseInfo.roleID) {
this.ElementWayId = t;
var s = n.getTable("element_map");
this.wuXingWay = [];
this.wuXingWayIndex = [];
for (var p = 0; p < r.length; p++) {
var h = s[r[p].toString()].coordinates;
this.wuXingWay.push(h[0] + "_" + h[1]);
this.wuXingWayIndex.push(r[p]);
}
e && c.default.show(i.getText(a));
}
}
};
t.prototype.addObstacle = function(t) {
this.ObstacleData = {};
for (var e = 0; e < t.length; e++) this.ObstacleData[t[e].Id] = t[e];
};
t.prototype.checkObstacleNpc = function(t) {
for (var e = [], o = {}, i = 0; i < t.length; i++) {
if (!this.ObstacleData.hasOwnProperty(t[i].Id)) {
t[i].active = !0;
e.push(t[i]);
}
o[t[i].Id] = t[i];
}
for (var n in this.ObstacleData) if (!o.hasOwnProperty(n)) {
this.ObstacleData[n].active = !0;
e.push(this.ObstacleData[n]);
}
this.ObstacleData = o;
this.addObstaclePos(this.ObstacleData);
this.addObstaclePos(e);
a.MessageCenter.dispatch(s.EvName.CHANGE_OBSTACLE_NPC, e);
};
t.prototype.getObstaclePos = function(t) {
this.addObstaclePos(this.ObstacleData);
return this.ObstacleData.hasOwnProperty(t) ? this.ObstacleData[t].pos : null;
};
t.prototype.addObstaclePos = function(t) {
var e = n.getTable("element_map");
for (var o in t) {
var i = e[t[o].PosIndex].coordinates;
i = m.MapUtils.grid2GCenterCoor(i[0], i[1]);
t[o].pos = cc.v2(i.x, i.y);
}
};
t.prototype.getWuXingGear = function(t) {
for (var e = 0; e < this.gearList.length; e++) if (this.gearList[e].Id == t) return this.gearList[e].hasOwnProperty("Status") ? this.gearList[e].Status : 0;
return 0;
};
t.prototype.checkGrid = function(t, e, o) {
var i = Math.atan2(o - t.y, e - t.x), n = m.MapUtils.gameCoor2Grid(t.x, t.y), r = m.MapUtils.gameCoor2Grid(e, o);
return n.x == r.x && n.y == r.y ? null : i >= .25 * -Math.PI && i <= .25 * Math.PI ? cc.v2(n.x + 1, n.y) : i >= .25 * Math.PI && i <= .75 * Math.PI ? cc.v2(n.x, n.y - 1) : i >= .75 * -Math.PI && i <= .25 * -Math.PI ? cc.v2(n.x, n.y + 1) : cc.v2(n.x - 1, n.y);
};
t.prototype.checkMapPos = function(t, e) {
if (40042 == v.GSceneMgr.getCurSceneID() && this.FiveLinesDiagramOperatorId === l.RoleBaseInfo.roleID) {
var o = m.MapUtils.gameCoor2Grid(t, e);
console.log("moveX=" + t + "moveY=" + e);
var i = this.wuXingWay.indexOf(o.x + "_" + o.y), n = m.MapUtils.grid2GCenterCoor(o.x, o.y);
if (i >= 0) if (-1 == this.wayIndexId) {
this.wayIndexId = i;
this.UploadPathSegmentReq(this.wuXingWayIndex[i], n.x, n.y);
} else if (i == this.wayIndexId || i == this.wayIndexId + 1) {
i == this.wayIndexId + 1 && this.UploadPathSegmentReq(this.wuXingWayIndex[i], n.x, n.y);
this.wayIndexId = i;
} else {
this.wayIndexId = -1;
this.UploadPathSegmentReq(0, n.x, n.y);
} else {
this.wayIndexId = -1;
this.UploadPathSegmentReq(0, n.x, n.y);
}
}
};
t.prototype.UploadPathSegmentReq = function(t, e, o) {
if (!this.islock) {
this.islock = !0;
this.UploadTime = Date.now();
var i = y.UserModel.entity.speed.finalValue;
y.UserModel.moveMode > 0 && (i *= 1 + .01 * this.getHasteModeBonus());
g.Net.sendMsg(u.HttpConst.CTS_UPLOAD_PATH_SEGMENT_REQ, {
index: t,
ToPosX: e,
ToPosY: o,
MoveSpeed: y.UserModel.moveMode,
PassBackValue: parseInt(i)
});
}
};
t.prototype.getHasteModeBonus = function() {
if (y.UserModel.entity.mp.remaining <= 0) return 0;
var t = y.UserModel.entity.getEquippedSkill(_.SkillTable.QINGONG), e = _.SkillTable.getSkillLevel(t), o = n.getConstByID("56") * (1 + .01 * e);
o > 200 && (o = 200);
return o;
};
t.prototype.FiveLinesDiagramFinishNotify = function(t, e) {
if (e.hasOwnProperty("FinishedBossId")) {
this.FiveLinesDiagramFinishedBossID = e.FinishedBossId;
this.FiveLinesDiagramOperatorId === l.RoleBaseInfo.roleID ? c.default.show(i.getText(7848)) : f.CopyFightModel.addTanMu(i.getText(7848));
a.MessageCenter.dispatch(s.EvName.CHANGE_ELITE_NPC, [ this.FiveLinesDiagramFinishedBossID ]);
this.FiveLinesDiagramOperatorId = 0;
this.wayIndexId = -1;
this.ElementWayId = 0;
}
};
t.prototype.ResetObsAndGear = function(t, e) {
if (1 != e.ResetType) {
this.FiveLinesDiagramOperatorId = 0;
this.wayIndexId = -1;
this.ElementWayId = 0;
}
for (var o = 0; o < this.gearList.length; o++) this.gearList[o].Status = 0;
for (var i in this.ObstacleData) this.ObstacleData[i].active = !1;
this.addObstaclePos(this.ObstacleData);
a.MessageCenter.dispatch(s.EvName.CHANGE_OBSTACLE_NPC, this.ObstacleData);
this.ObstacleData = {};
};
t.prototype.GearStatusSetRes = function(t, e) {
if (e.hasOwnProperty("error") && 0 != e.error) ; else for (var o = 0; o < this.gearList.length; o++) if (this.gearList[o].Id == e.Id) {
this.gearList[o].TypeId = e.TypeId;
this.gearList[o].Status = e.Status;
break;
}
};
t.prototype.UpdateGearsStatus = function(t, e) {
for (var o = e.GearList, i = 0; i < o.length; i++) for (var n = 0; n < this.gearList.length; n++) if (o[i].Id == this.gearList[n].Id) {
this.gearList[n].TypeId = o[i].TypeId;
this.gearList[n].Status = o[i].Status;
}
};
t.prototype.isWuXing = function() {
return 40042 == v.GSceneMgr.getCurSceneID() && this.FiveLinesDiagramOperatorId === l.RoleBaseInfo.roleID;
};
t.prototype.FiveLinesDiagramObstacleAppear = function(t, e) {
this.checkObstacleNpc(e.ObstacleList);
};
t.prototype.FiveLinesDiagramPathGenerate = function(t, e) {
this.wayIndexId = -1;
e.hasOwnProperty("FiveLinesDiagramOperatorId") ? this.FiveLinesDiagramOperatorId = e.FiveLinesDiagramOperatorId : this.FiveLinesDiagramOperatorId = 0;
e.hasOwnProperty("ElementWayId") ? this.initWay(e.ElementWayId, !0) : this.ElementWayId = 0;
};
t.prototype.OpenFiveLinesDiagramRes = function(t, e) {
this.islock = !1;
e.hasOwnProperty("error") && 0 != e.error && (this.FiveLinesDiagramOperatorId = 0);
};
t.prototype.UploadPathSegmentRes = function(t, e) {
if (this.UploadTime) {
console.log("lasttime" + (Date.now() - this.UploadTime));
if (Date.now() - this.UploadTime > 400) {
this.islock = !1;
a.MessageCenter.dispatch(s.EvName.CHANGE_SCENE_MASK, !1);
} else var o = this, n = setTimeout(function() {
clearTimeout(n);
a.MessageCenter.dispatch(s.EvName.CHANGE_SCENE_MASK, !1);
o.islock = !1;
}, 400 - (Date.now() - this.UploadTime));
}
if (e.hasOwnProperty("error") && 0 != e.error) {
c.default.show(i.getText(7851));
this.FiveLinesDiagramOperatorId = 0;
}
};
t.prototype.openFiveLinesDiagramReq = function() {
0 === this.FiveLinesDiagramOperatorId && 0 === this.FiveLinesDiagramFinishedBossID ? g.Net.sendMsg(u.HttpConst.CTS_OPEN_FIVE_LINES_DIAGRAM_REQ, {}) : 0 != this.FiveLinesDiagramFinishedBossID ? c.default.show(i.getText(7852)) : c.default.show(i.getText(7849));
};
t.prototype.GearStatusSetReq = function(t, e) {
if (this.UploadTime) if (Date.now() - this.UploadTime > 550) {
this.UploadTime = Date.now();
g.Net.sendMsg(u.HttpConst.STC_GEAR_STATUS_SET_REQ, {
Id: t,
TypeId: t,
Status: e
});
} else var o = this, i = setTimeout(function() {
clearTimeout(i);
o.UploadTime = Date.now();
g.Net.sendMsg(u.HttpConst.STC_GEAR_STATUS_SET_REQ, {
Id: t,
TypeId: t,
Status: e
});
}, 550 - (Date.now() - this.UploadTime)); else {
this.UploadTime = Date.now();
g.Net.sendMsg(u.HttpConst.STC_GEAR_STATUS_SET_REQ, {
Id: t,
TypeId: t,
Status: e
});
}
};
t.prototype.destroy = function() {
this.tianJiLockDatas = {};
this.tianJiLockIds = [];
this.gearOpenId = 0;
o.TianJiWuXingModel.destroy();
};
return t;
}();
o.TianJiWuXingModel = new S();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gamescenes/maputils/MapUtils": "MapUtils",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BattleMgr": "BattleMgr",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/GSceneMgr": "GSceneMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../net/HttpConst": "HttpConst",
"../net/Net": "Net",
"../utils/EvName": "EvName",
"./CopyFightModel": "CopyFightModel",
"./SkillTable": "SkillTable",
"./UserModel": "UserModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],