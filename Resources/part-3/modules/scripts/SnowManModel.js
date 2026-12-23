SnowManModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2bf94r91jVCA69lP+e5VA3j", "SnowManModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SnowManModel = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../gameconfigs/LangMgr"), r = t("../core/events/MessageCenter"), a = t("../gui/uicomponents/Alert"), s = t("../mgrs/StoryDialogMgr"), l = t("../net/HttpConst"), c = t("../net/NetMgr"), p = t("../utils/EvName"), h = t("./vos/RoleBaseInfo"), u = t("./wSocket/WebSocketModel"), f = t("../utils/MadUtilsTS"), d = t("../mgrs/BundleMgr"), g = t("../core/ui/mgrs/PopUpMgr"), m = t("../mgrs/LayerMgr"), y = t("../gamescenes/maputils/MapUtils"), v = t("../gamescenes/helpers/NpcFactory"), _ = t("./RoleOtherInfo"), S = t("./ActiveModel"), M = t("../mgrs/GSceneMgr"), I = function() {
function t() {
this.currentSnowHp = 0;
this.labelText = null;
this.activeState = 0;
this.treatureId = 0;
this.boxNum = 0;
this.activeType = 0;
this.beastState = 0;
this.firecrackerHp = 0;
this.snowActId = 0;
this.acting = !1;
this.activetimeList = [];
this.showActionNpc = function(t, e) {
var o = _.RoleOtherInfo.activityList.includes(S.ActiveIDEnum.ClimbingTower), i = M.GSceneMgr.getCurSceneID();
if (o || 45001 == i) {
var n = v.NpcFactory.createTransferNpc(e.properties), r = y.MapUtils.mapGameCoorConvert(e.x, e.y);
n.setPosition(r);
t.add2Scene(n);
var a = y.MapUtils.gameCoor2Grid(n.x, n.y), s = t._grid.getNode(a.x, a.y);
s && (s.walkable = !1);
}
};
this.currentSnowHp = 0;
this.labelText = null;
this.activeState = 0;
this.treatureId = 0;
this.boxNum = 0;
this.activeType = 0;
this.beastState = 0;
this.firecrackerHp = 0;
this.snowActId = 0;
this.activetimeList = [];
}
t.prototype.init = function() {
var t = this;
r.MessageCenter.on(l.HttpConst.SNOWACTIVE, function(e, o) {
if (0 == o.eRet) 0 == t.activeType ? a.default.show(n.getText(4061)) : a.default.show(n.getText(1093)); else if (2 == o.eRet) if (2 == t.activeType) {
u.WebSocketModel.openSocketNet("active");
t.setBeastState(o.eRet);
t.setSnowManHp(o.hp);
t.boxNum = o.boxnum;
} else a.default.show(n.getText(1098)); else if (1 == o.eRet) {
if (0 == t.activeType) {
o.sTime;
t.setSnowManHp(o.hp);
r.MessageCenter.dispatch(p.EvName.REFRESH_SNOW_EVENT);
} else if (1 == t.activeType) {
t.setFirecrackerHP(o.hp);
r.MessageCenter.dispatch(p.EvName.REFRESH_FIRECRACK_EVENT);
t.getFirecrackerItems().length > 0 ? d.default.prefabs.load("activeUI/StackFirecrackerUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
g.PopUpMgr.addPopUp(o, m.LayerMgr.popUpLayer, 1, !0);
o.addComponent("StackFirecrackerUI");
}) : a.default.show(n.getText(3126));
} else if (2 == t.activeType) {
u.WebSocketModel.openSocketNet("active");
t.setSnowManHp(o.hp);
t.setBeastState(o.eRet);
}
} else if (3 == o.eRet) if (0 == t.activeType) {
t.setSnowManHp(o.hp);
t.boxNum = o.boxnum;
if (0 == t.boxNum) {
a.default.show(n.getText(1094));
return;
}
r.MessageCenter.dispatch(p.EvName.SNOW_BALL_PO_EVENT);
} else if (1 == t.activeType) {
t.setFirecrackerHP(o.hp);
t.boxNum = o.boxnum;
0 == t.boxNum ? a.default.show(n.getText(1094)) : c.NetMgr.http.sendReqWithMask(l.HttpConst.GET_SNOW_REWARD);
} else if (2 == t.activeType) {
u.WebSocketModel.openSocketNet("active");
t.setBeastState(o.eRet);
t.setSnowManHp(o.hp);
t.boxNum = o.boxnum;
}
}, this);
r.MessageCenter.on(l.HttpConst.USE_SNOW_BALL, function(e, o) {
if (1 == o.eRet) {
t.setSnowManHp(o.hp);
r.MessageCenter.dispatch(p.EvName.SNOW_REWRAD_EVENT, o);
} else {
t.activeState = 2;
a.default.show(n.getText(1093));
}
}, this);
r.MessageCenter.on(l.HttpConst.USE_BATCH_SNOW_BALL, function(e, o) {
t.setBeastState(o.eRet);
if (1 == o.eRet) {
t.setSnowManHp(o.hp);
r.MessageCenter.dispatch(p.EvName.SNOW_REWRAD_EVENT, o);
} else if (4 == o.eRet) {
a.default.show(n.getText(6126));
r.MessageCenter.dispatch(p.EvName.REFRESH_ACTIVE_UI);
} else {
t.activeState = 2;
a.default.show(n.getText(1093));
r.MessageCenter.dispatch(p.EvName.REFRESH_ACTIVE_UI);
}
r.MessageCenter.dispatch(p.EvName.REFRESH_BEAST_STATE);
}, this);
r.MessageCenter.on(l.HttpConst.GET_SNOW_REWARD, function(e, o) {
if (1 == o.eRet) {
n.getText(695);
var l = o.rewardArray;
for (var c in l) {
var h = i.getItem(c, "item");
n.getText(h.Name), l[c];
}
s.default.addShowRewardUI1(o.rewardArray, 0, {});
} else 4 == o.eRet ? a.default.show(n.getText(1098)) : 3 == o.eRet ? a.default.show(n.getText(6148)) : 0 == o.eRet ? a.default.show(n.getText(1093)) : 2 == o.eRet && a.default.show(n.getText(6177));
2 == t.activeType && (3 == o.eRet ? t.setBeastState(1) : t.setBeastState(0));
2 == t.activeType && r.MessageCenter.dispatch(p.EvName.REFRESH_BEAST_STATE);
r.MessageCenter.dispatch(p.EvName.REMOVE_SNOWBOX_EVENT, t.treatureId);
}, this);
r.MessageCenter.on(l.HttpConst.USE_ALL_BALL, function(e, o) {
if (1 == o.eRet) {
t.setFirecrackerHP(o.hp);
f.MadUtilsTS.isNullObj(o.rewardArray) || s.default.addShowRewardUI1(o.rewardArray, 0, {});
r.MessageCenter.dispatch(p.EvName.REFRESH_FIRECRACK_EVENT);
} else a.default.show(n.getText(1093));
}, this);
};
t.prototype.getCurBox = function() {
return this.boxNum;
};
t.prototype.reqSnowActive = function(t) {
if (!this.acting) {
void 0 === t && (t = 0);
this.activeType = t;
var e = {
roleID: h.RoleBaseInfo.roleID
};
c.NetMgr.http.sendRequest(l.HttpConst.SNOWACTIVE, e);
}
};
t.prototype.reqAddSnowHp = function(t) {
var e = {
roleID: h.RoleBaseInfo.roleID,
type: t
};
c.NetMgr.http.sendReqWithMask(l.HttpConst.USE_SNOW_BALL, e);
};
t.prototype.reqAddBatchSnowHp = function(t, e) {
var o = {
roleID: h.RoleBaseInfo.roleID,
type: t,
batchType: e
};
c.NetMgr.http.sendReqWithMask(l.HttpConst.USE_BATCH_SNOW_BALL, o);
};
t.prototype.reqSnowReward = function(t) {
this.treatureId = t;
var e = {
roleID: h.RoleBaseInfo.roleID
};
c.NetMgr.http.sendReqWithMask(l.HttpConst.GET_SNOW_REWARD, e);
};
t.prototype.getSnowHp = function() {
return this.currentSnowHp;
};
t.prototype.setSnowManHp = function(t) {
this.currentSnowHp = t;
};
t.prototype.setBeastState = function(t) {
this.beastState = t;
};
t.prototype.getBeastState = function() {
return this.beastState;
};
t.prototype.getSnowInfo = function() {
var t = i.getSnowData(this.activeType), e = this.currentSnowHp, o = 0;
for (var n in t) {
if (e < t[n].hp) {
o = parseInt(n);
break;
}
o = parseInt(n);
}
return t[o];
};
t.prototype.getSnowNpcId = function() {
return this.getSnowInfo().type;
};
t.prototype.clearActiveState = function() {
this.activeState = 0;
};
t.prototype.getFirecrackerInfo = function() {
var t = i.getTable("springfestival"), e = this.firecrackerHp, o = 1;
for (var n in t) {
if (e < t[n].hp) {
o = parseInt(n);
break;
}
o = parseInt(n);
}
return t[o];
};
t.prototype.reqThrowFirecracker = function() {
c.NetMgr.http.sendRequest(l.HttpConst.USE_ALL_BALL, {});
};
t.prototype.setFirecrackerHP = function(t) {
this.firecrackerHp = t;
};
t.prototype.getFirecrackerItems = function() {
for (var t = [], e = i.getItem(2, "activetime").item, o = 0; o < e.length; o++) h.RoleBaseInfo.getItemNum(e[o]) && t.push(e[o]);
return t;
};
t.prototype.playerSpringAction = function() {
var t = i.getItem(2, "activetime");
parseInt(t.position);
r.MessageCenter.dispatch(p.EvName.FIRECRACK_PO_EVENT);
};
t.prototype.setCurrentActionId = function(t) {
this.snowActId = t;
};
t.prototype.destroy = function() {
this.treatureId = 0;
this.boxNum = 0;
this.currentSnowHp = 0;
this.activeType = 0;
this.snowActId = 0;
this.beastState = 0;
this.activetimeList = [];
};
t.prototype.setActiveDataList = function(t) {
this.activetimeList = t;
};
return t;
}();
o.SnowManModel = new I();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gamescenes/helpers/NpcFactory": "NpcFactory",
"../gamescenes/maputils/MapUtils": "MapUtils",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/GSceneMgr": "GSceneMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"../utils/MadUtilsTS": "MadUtilsTS",
"./ActiveModel": "ActiveModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./vos/RoleBaseInfo": "RoleBaseInfo",
"./wSocket/WebSocketModel": "WebSocketModel"
} ],