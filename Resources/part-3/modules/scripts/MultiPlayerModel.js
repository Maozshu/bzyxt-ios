MultiPlayerModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b9e68XlQPlHtbWrQXmebk4e", "MultiPlayerModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MultiPlayerModel = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../gameconfigs/LangMgr"), r = t("../battlesystem/SkillTypes"), a = t("../core/events/MessageCenter"), s = t("../net/HttpConst"), l = t("../net/NetMgr"), c = t("../utils/EvName"), p = t("../gui/uicomponents/Alert"), h = t("../mgrs/TimeMgr"), u = t("../net/Net"), f = t("./vos/RoleBaseInfo"), d = t("./UserModel"), g = t("./SkillTable"), m = t("./RumorModel"), y = t("./CopyFightModel"), v = t("./wSocket/WebSocketFactory"), _ = t("./WorldChatModel"), S = t("../mgrs/BundleMgr"), M = t("../core/ui/mgrs/PopUpMgr"), I = t("../mgrs/LayerMgr"), E = t("../mgrs/GSceneMgr"), T = t("./CrossServiceModel"), b = t("./CopyTeamModel"), C = t("./SServerFightModel"), A = t("../mgrs/BattleMgr"), k = t("./SchoolSquareModel"), N = t("./LoginModel"), R = t("./ChatVSFightModel"), D = t("./DriverModel"), P = t("./RoleOtherInfo"), O = t("../mgrs/UIMgr"), B = t("./ColorVerModel"), w = t("./NewYearActiveModel"), L = function() {
function e() {
this.curMapId = 0;
this.entrPox = 0;
this.entrPoy = 0;
this.mapOfRoleData = {};
this.studyMapId = 0;
this.selectChannelId = 0;
this.pvpStartTime = 0;
this.openPlace = 0;
this.chatPvpTime = 0;
this.pvpBattleType = 0;
this.flagSceneId = 0;
this.teamWidgetNode = null;
this.pvpFightValue = 10;
this.crossFightValue = 10;
this.tempPower = 0;
this.playerRoleScene = 0;
this.isCheckPKState = !1;
this.isOpenTeam = !1;
this.curFightID = 0;
this.teamPeopleMap = {};
this.fightingPair = [];
this.tempRoleData = {};
this.wulinMgr = null;
}
Object.defineProperty(e.prototype, "fightValue", {
get: function() {
return v.WebSocketFactory.isCrossChat() ? this.crossFightValue : this.pvpFightValue;
},
set: function(t) {
v.WebSocketFactory.isCrossChat() ? this.crossFightValue = t : this.pvpFightValue = t;
},
enumerable: !1,
configurable: !0
});
e.prototype.init = function() {
var e = this;
this.curMapId = 0;
this.entrPox = 0;
this.entrPoy = 0;
this.mapOfRoleData = {};
this.studyMapId = 0;
this.selectChannelId = 0;
this.pvpStartTime = 0;
this.openPlace = 0;
this.chatPvpTime = 0;
this.pvpBattleType = 0;
this.flagSceneId = 0;
this.teamWidgetNode = null;
this.pvpFightValue = 10;
this.crossFightValue = 10;
this.tempPower = 0;
this.playerRoleScene = 0;
this.isCheckPKState = !1;
Promise.resolve().then(function() {
return t("../../scripts3/mgrs3/WuLinAssemblyMgr");
}).then(function(t) {
e.wulinMgr = t.WuLinAssemblyMgr;
});
var o = this;
a.MessageCenter.on(s.HttpConst.STC_FLY_ROLE, function(t, o) {
if (o.MapPosX < 5e4 && o.MapPosY < 5e4) {
if (e.mapOfRoleData.hasOwnProperty(o.RoleId)) {
e.mapOfRoleData[o.RoleId].mapPosX = o.MapPosX;
e.mapOfRoleData[o.RoleId].mapPosY = o.MapPosY;
}
a.MessageCenter.dispatch(c.EvName.STC_FLY_MAP_NOTIFY, o);
}
}, this);
a.MessageCenter.on(s.HttpConst.STC_MAPROLENOTIFY, function(t, o) {
for (var i = e.getCurCopyOritionXY(), n = 0; n < o.mapRoleInfo.length; n++) {
var r = o.mapRoleInfo[n];
e.mapOfRoleData.hasOwnProperty(r.sceneRoleInfo.roleID) && (r.wulinTemp = e.mapOfRoleData[r.sceneRoleInfo.roleID].wulinTemp);
e.mapOfRoleData[r.sceneRoleInfo.roleID] = r;
if (!r.hasOwnProperty("mapPosX")) {
e.mapOfRoleData[r.sceneRoleInfo.roleID].mapPosX = i.x;
e.mapOfRoleData[r.sceneRoleInfo.roleID].mapPosY = i.y;
}
}
a.MessageCenter.dispatch(c.EvName.STC_MAP_ROLE_NOTIFY);
}, this);
a.MessageCenter.on(s.HttpConst.STC_MOVE_ROLE, function(t, e) {
a.MessageCenter.dispatch(c.EvName.STC_ROLE_MOVE_NOTIFY, e);
}, this);
a.MessageCenter.on(s.HttpConst.STC_LEAVE_MAP, function(t, o) {
if (e.playerRoleScene > 0 && e.playerRoleScene == o.sceneId) {
delete e.mapOfRoleData[o.roleId];
a.MessageCenter.dispatch(c.EvName.STC_LEAVE_SCENE, o);
}
}, this);
a.MessageCenter.on(s.HttpConst.STC_STUDY_REQ, function(t, o) {
if (0 == o.ret) {
p.default.show(n.getText(1461));
0 == e.pvpBattleType ? e.pvpStartTime = h.TimeMgr.getSTimestamp() : e.chatPvpTime = h.TimeMgr.getSTimestamp();
}
}, this);
a.MessageCenter.on(s.HttpConst.STC_STUDY_NOTIFY, function(t, e) {
if (!A.BattleMgr.inBattle && !o.isCheckPKState && v.WebSocketFactory.socketMgr) {
var n = !1;
if (v.WebSocketFactory.socketMgr && _.WorldChatModel.curChatType > 0) for (var r = _.WorldChatModel.roleAchieve, a = 0; a < r.length; a++) if (Math.floor(r[a]) > 0) {
var s = i.getItem(r[a], "fight_score");
if (1 == Math.floor(s.refuse)) {
n = !0;
var l = u.Net.getMessageEnumValue("Answer");
R.ChatVSFightModel.inBattle || o.isCheckPKState ? o.reqIsAcceptPk(2, e.sRoleId, e.type) : o.reqIsAcceptPk(l.Agree, e.sRoleId, e.type);
o.reqIsAcceptPk(l.Agree, e.sRoleId, e.type);
break;
}
}
if (!n) {
if (R.ChatVSFightModel.inBattle || o.isCheckPKState) return;
k.SchoolSquareModel.intoSchool ? S.default.prefabs.load("menpai/MenpaiSquaireFight", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
M.PopUpMgr.addPopUp(i, I.LayerMgr.topLayer);
i.addComponent("SchoolCompareUI").setData(e);
}) : S.default.prefabs.load("huashan/challenge", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
M.PopUpMgr.addPopUp(i, I.LayerMgr.topLayer, 1, !1);
i.addComponent("MultiPlayerTip").setData(e);
});
}
}
}, this);
a.MessageCenter.on(s.HttpConst.STC_STUDY_NOTIFYRESPOND, function(t, e) {
if (v.WebSocketFactory.socketMgr) {
var o = u.Net.getMessageEnumValue("Answer");
e.answer == o.Refuse ? p.default.show(n.getText(1463)) : 2 == e.answer && p.default.show(n.getText(5932));
}
}, this);
a.MessageCenter.on(s.HttpConst.STC_MAPJAMSTATUS_RES, function(t, e) {
0 == e.ret && a.MessageCenter.dispatch(c.EvName.STC_SUCCESS_ENTER_MAP, e);
}, this);
a.MessageCenter.on(s.HttpConst.STC_ENTER_MAPNOTIFY, this.setEnterToScene, this);
a.MessageCenter.on(s.HttpConst.STC_CHAT_BATTLE_RES, this.setPowerValueCallBack, this);
a.MessageCenter.on(s.HttpConst.CHANGE_POWER, function(t, o) {
if (1 == o.eRet) {
e.fightValue = o.power;
p.default.show(n.getText(3876));
} else 2 == o.eRet ? p.default.show(n.getText(3879)) : p.default.show(n.getText(3877));
}, this);
a.MessageCenter.on(s.HttpConst.STC_ELIMINATE_INFO, function(t, o) {
if (o.EliminatePKPair && o.EliminatePKPair.length > 0) {
if (o.EliminatePKPair.length > 0) {
var i = o.EliminatePKPair[0];
e.curFightID = i.BattleId;
var n = i.SceneRoleInfoA.roleID, r = i.SceneRoleInfoB.roleID;
e.addTempRole2Scene(i.SceneRoleInfoA, 1);
e.addTempRole2Scene(i.SceneRoleInfoB, 2);
e.fightingPair = [ n, r ];
a.MessageCenter.dispatch(c.EvName.SHOW_WULIN_FIGHTING_PAIR);
}
} else if (e.fightingPair.length > 0) {
a.MessageCenter.dispatch(c.EvName.CLEAN_WULIN_TEMP_ROLE);
e.fightingPair = [];
}
}, this);
a.MessageCenter.on(s.HttpConst.STC_WULIN_TEAM_ELIMINATE_INFO, function(t, o) {
if (o.hasOwnProperty("TeamEliminatePKPair") && o.TeamEliminatePKPair.length > 0) {
var i = o.TeamEliminatePKPair[0];
e.curFightID = i.BattleId;
var n = i.TeamEliminateA, r = i.TeamEliminateB;
e.fightingPair = [];
for (var s = n.TeamMembers, l = r.TeamMembers, p = 0; p < s.length; p++) {
var h = s[p];
e.addTempRole2Scene(h, 1 + 2 * p);
e.fightingPair.push(h.roleID);
h = l[p];
e.addTempRole2Scene(h, 2 + 2 * p);
e.fightingPair.push(h.roleID);
}
a.MessageCenter.dispatch(c.EvName.SHOW_WULIN_FIGHTING_PAIR);
} else if (e.fightingPair.length > 0) {
a.MessageCenter.dispatch(c.EvName.CLEAN_WULIN_TEMP_ROLE);
e.fightingPair = [];
}
}, this);
a.MessageCenter.on(s.HttpConst.STC_BATTLE_END_NOTIFY, function(t, o) {
o.BattleId == e.curFightID && e.fightingPair.indexOf(f.RoleBaseInfo.roleID) >= 0 && a.MessageCenter.dispatch(c.EvName.CLEAN_WULIN_TEMP_ROLE);
7 == o.MatchType && a.MessageCenter.dispatch(c.EvName.WULIN_GEN_FINAL_WINNER, o.WinnerName);
}, this);
a.MessageCenter.on(s.HttpConst.STC_HOUSE_KEEPCH_NOTIFY, function(t, e) {
a.MessageCenter.dispatch(c.EvName.OTHER_CHANGE_FOLLOWER, e);
}, this);
Promise.resolve().then(function() {
return t("../../scripts3/net3/HttpConst3");
}).then(function(o) {
Promise.resolve().then(function() {
return t("../../scripts3/utils3/EvName3");
}).then(function(t) {
a.MessageCenter.on(o.HttpConst3.STC_PARTNERS_CHANGED_NOTIFY, function(e, o) {
a.MessageCenter.dispatch(t.EvName3.OTHER_CHANGE_PARTNERS, o);
}, e);
});
});
};
e.prototype.getTempRoleDatas = function() {
var t = this.tempRoleData;
this.tempRoleData = {};
return t;
};
e.prototype.addTempRole2Scene = function(t, e) {
var o = t.roleID;
this.mapOfRoleData.hasOwnProperty(o) ? this.mapOfRoleData[o].wulinTemp = e : parseInt(o) != f.RoleBaseInfo.roleID && (this.tempRoleData[o] = {
sceneRoleInfo: t,
mapPosX: -1,
mapPosY: -1,
wulinTemp: e
});
};
e.prototype.setMultiPullState = function(t) {
if (1 == y.CopyFightModel.copyType || 2 == y.CopyFightModel.copyType || 4 == y.CopyFightModel.copyType || y.CopyFightModel.copyType == y.CopyFightModel.copyTypeMap.shadowValley) {
var e = i.getTable("copyconstant"), o = !1;
for (var n in e) if (e[n].type == y.CopyFightModel.copyType && t == n) {
.001 * h.TimeMgr.getSTimestamp() <= P.RoleOtherInfo.serverOpenTime ? B.ColorVerModel.setPullInCopyState(0) : B.ColorVerModel.setPullInCopyState(1);
o = !0;
break;
}
o || B.ColorVerModel.setPullInCopyState(1);
}
};
e.prototype.setMultiColorState = function(t) {
if (1 == B.ColorVerModel.colorState) {
B.ColorVerModel.saveEnterState();
B.ColorVerModel.setColorState(0);
B.ColorVerModel.changeColor(t);
} else t && t();
};
e.prototype.setEnterToScene = function(t, e) {
var o = this;
if (0 == u.Net.connectType) {
this.playerRoleScene = e.sceneId;
this.flagSceneId = e.mapId;
this.studyMapId = e.mapId;
this.mapOfRoleData = {};
var i = E.GSceneMgr.getCurSceneID();
y.CopyFightModel.sceneSetCopyType(e.mapId);
if (i != this.studyMapId) {
_.WorldChatModel.reqCloseAllChat();
var n = e.scenePosX > 0 ? e.scenePosX : 750, r = e.scenePosY > 0 ? e.scenePosY : 250;
if (k.SchoolSquareModel.intoSchool > 0) {
if (7 == E.GSceneMgr.mode) return;
E.GSceneMgr.mode = 7;
} else if (99 == y.CopyFightModel.copyType) {
this.wulinMgr.onEnterScene();
if (9 == E.GSceneMgr.mode) return;
E.GSceneMgr.mode = 9;
M.PopUpMgr.cleanup(!0);
} else {
0 == T.CrossServiceModel.crossServerState ? E.GSceneMgr.mode = 4 : E.GSceneMgr.mode = 5;
M.PopUpMgr.cleanup(!0);
}
a.MessageCenter.dispatch(c.EvName.MAIN_MENU_EVENT, 0);
this.setMultiColorState(function() {
var t;
null === (t = E.GSceneMgr.go2Scene(o.studyMapId, cc.v3(n, r))) || void 0 === t || t.then(function() {
a.MessageCenter.dispatch(c.EvName.MAIN_MENU_EVENT, 1);
k.SchoolSquareModel.intoSchool > 0 && N.loginModel.idleData && N.loginModel.onHookScene();
});
});
if (e.hasOwnProperty("sceneId")) {
v.WebSocketFactory.setNetSceneID(e.sceneId);
v.WebSocketFactory.setConnectStateValue(1);
}
}
this.setMultiPullState(e.mapId);
}
};
e.prototype.setPowerValueCallBack = function(t, e) {
0 == e.Ret && (0 == e.Type ? this.reqSetPowerNum(e.Token, e.Type, e.Sign) : this.fightValue > this.tempPower ? this.reqSetPowerNum(e.Token, e.Type, e.Sign) : p.default.show(n.getText(3879)));
};
e.prototype.reqEnterMapScene = function(t, e) {
this.curMapId = E.GSceneMgr.getCurSceneID();
this.entrPox = d.UserModel.getPlayerPos().x;
this.entrPoy = d.UserModel.getPlayerPos().y;
this.selectChannelId = e;
this.reqJoinMap(t);
O.uiMgr.hideNetworkUI();
};
e.prototype.reqJoinMap = function(t) {
var e = v.WebSocketFactory.socketMgr.getName();
if ("team" == e || "crossSTeam" == e || "active" == e || "wulinAssembly" == e) {
var o = i.getCopyConstData(y.CopyFightModel.copyType);
u.Net.sendMsg(s.HttpConst.CTS_JOIN_TO_MAP, {
sceneId: t,
mapPosX: o.point[0],
mapPosY: o.point[1]
});
} else u.Net.sendMsg(s.HttpConst.CTS_JOIN_TO_MAP, {
sceneId: t,
mapPosX: 520,
mapPosY: 40
});
};
e.prototype.reqMoveMap = function(t) {
var e = d.UserModel.entity.speed.finalValue, o = d.UserModel.moveMode;
D.DriverModel.isCanUseMount() && D.DriverModel.getLocationMountState() ? e *= i.getItem(P.RoleOtherInfo.mountObj.e, "mount").speed : o > 0 && (e *= 1 + .01 * this.getHasteModeBonus());
u.Net.sendMsg(s.HttpConst.CTS_MOVE_MAP, {
roleId: f.RoleBaseInfo.roleID,
toPosX: t.x,
toPosY: t.y,
moveSpeed: o,
passBackValue: parseInt(e)
});
};
e.prototype.getHasteModeBonus = function() {
if (d.UserModel.entity.mp.remaining <= 0) return 0;
var t = d.UserModel.entity.getEquippedSkill(r.QINGONG), e = g.SkillTable.getSkillLevel(t), o = i.getConstByID("56") * (1 + .01 * e);
o > 200 && (o = 200);
return o;
};
e.prototype.reqLeaveMultipleScene = function() {
var e = this, o = v.WebSocketFactory.socketMgr.getName();
a.MessageCenter.dispatch(c.EvName.STOP_PLAYER);
if ("active" != o) if ("mount" == o) {
var r = n.getText(1485), l = this;
p.default.show(r, [ {
flag: 0,
name: n.getText("579")
}, {
flag: 1,
name: n.getText("580")
} ], function(t) {
if (0 == t) {
u.Net.sendMsg(s.HttpConst.CTS_LEAVE_MAP, {
roleId: f.RoleBaseInfo.roleID
});
l.leaveMount();
}
});
} else "wulinAssembly" == o ? Promise.resolve().then(function() {
return t("../../scripts3/mgrs3/WuLinAssemblyMgr");
}).then(function(o) {
var r = 9013, a = o.WuLinAssemblyMgr.getCurStateData();
if (a) {
var l = 1e3 * a.OpMatchttime, c = o.WuLinAssemblyMgr.getSTimestamp();
e.wulinMgr.getCurStateData().MatchType > 2 && c > l - i.getConstByID(386) && c < l && e.wulinMgr.isPlayer() && (r = 6000988);
}
p.default.show(n.getText(r), [ {
flag: 0,
name: n.getText("579")
}, {
flag: 1,
name: n.getText("580")
} ], function(e) {
if (0 == e) {
I.LayerMgr.bulletTitleLayer.destroyAllChildren();
u.Net.sendMsg(s.HttpConst.CTS_LEAVE_MAP, {
roleId: f.RoleBaseInfo.roleID
});
B.ColorVerModel.changeColorBeforeOut(function() {
Promise.resolve().then(function() {
return t("../../scripts3/model3/WuLinAssemblyModel");
}).then(function(t) {
t.WuLinAssemblyModel.reqLeaveWulinScene();
});
});
}
});
}) : this.reqLeaveScene(); else {
u.Net.sendMsg(s.HttpConst.CTS_LEAVE_MAP, {
roleId: f.RoleBaseInfo.roleID
});
this.leaveMount();
w.NewYearActiveModel.destroy();
}
};
e.prototype.leaveMount = function() {
if (0 == this.curMapId) {
this.curMapId = 1090;
this.entrPox = 680;
this.entrPoy = 40;
}
E.GSceneMgr.mode = 0;
E.GSceneMgr.go2Scene(this.curMapId, cc.v3(680, 40));
this.destroy();
v.WebSocketFactory.closeSocket();
};
e.prototype.reqLeaveScene = function() {
var e = this;
if (!T.CrossServiceModel.setCrossServerClose(2)) {
a.MessageCenter.dispatch(c.EvName.STOP_PLAYER);
var o = E.GSceneMgr.getCurSceneID();
if (this.getCopyMap(o)) p.default.show(n.getText(4576), [ {
flag: 0,
name: n.getText("579")
}, {
flag: 1,
name: n.getText("580")
} ], function(t) {
if (0 == t) if (b.CopyTeamModel.teamBrief.hasOwnProperty("TeamId") && parseInt(b.CopyTeamModel.teamBrief.TeamId) > 0) u.Net.sendMsg(s.HttpConst.CTS_QUIT_COPY_REQ, {}); else {
u.Net.sendMsg(s.HttpConst.CTS_LEAVE_MAP, {
roleId: f.RoleBaseInfo.roleID
});
e.leaveMultiMap();
}
}); else if (4 == T.CrossServiceModel.crossServerState) {
var i = 3435;
99 == y.CopyFightModel.copyType && (i = 9013);
p.default.show(n.getText(i), [ {
flag: 0,
name: n.getText("579")
}, {
flag: 1,
name: n.getText("580")
} ], function(e) {
if (0 == e) {
I.LayerMgr.bulletTitleLayer.destroyAllChildren();
u.Net.sendMsg(s.HttpConst.CTS_LEAVE_MAP, {
roleId: f.RoleBaseInfo.roleID
});
B.ColorVerModel.changeColorBeforeOut(function() {
99 == y.CopyFightModel.copyType ? Promise.resolve().then(function() {
return t("../../scripts3/model3/WuLinAssemblyModel");
}).then(function(t) {
t.WuLinAssemblyModel.reqLeaveWulinScene();
}) : C.SServerFightModel.reqBackSelfServer();
});
}
});
} else {
var r = v.WebSocketFactory.socketMgr.getName(), l = n.getText(1485);
"team" == r && (l = n.getText(3435));
p.default.show(l, [ {
flag: 0,
name: n.getText("579")
}, {
flag: 1,
name: n.getText("580")
} ], function(t) {
0 == t && B.ColorVerModel.changeColorBeforeOut(function() {
u.Net.sendMsg(s.HttpConst.CTS_LEAVE_MAP, {
roleId: f.RoleBaseInfo.roleID
});
e.leaveMultiMap();
});
});
}
}
};
e.prototype.reqRolePvp = function(t) {
if (A.BattleMgr.inBattle) p.default.show(n.getText(3143)); else {
var e = h.TimeMgr.getSTimestamp(), o = this.pvpStartTime, r = i.getConstByID(105), a = o + 1e3 * parseInt(r);
if (a > e) {
var l = m.RumorModel.showActiveTime(a - e);
p.default.show(n.getText(1464).replace(/\[1\]/, l));
} else {
this.pvpStartTime = 0;
this.pvpBattleType = 0;
var c = u.Net.getMessageEnumValue("BattleType");
u.Net.sendMsg(s.HttpConst.CTS_STUDY_RES, {
dRoleId: t,
type: c.SceneBattle
});
}
}
};
e.prototype.reqChatBattlePk = function(t) {
if (A.BattleMgr.inBattle) p.default.show(n.getText(3143)); else {
var e = h.TimeMgr.getSTimestamp(), o = this.chatPvpTime, r = i.getConstByID(105), a = o + 1e3 * parseInt(r);
if (a > e) {
var l = m.RumorModel.showActiveTime(a - e);
p.default.show(n.getText(1464).replace(/\[1\]/, l));
} else {
this.chatPvpTime = 0;
this.pvpBattleType = 1;
var c = u.Net.getMessageEnumValue("BattleType");
u.Net.sendMsg(s.HttpConst.CTS_STUDY_RES, {
dRoleId: t,
type: c.ChatBattle
});
}
}
};
e.prototype.reqIsAcceptPk = function(t, e, o) {
u.Net.sendMsg(s.HttpConst.CTS_STUDYRESPONSE, {
answer: t,
sRoleId: e,
type: o
});
};
e.prototype.reqFindNearPlayer = function() {
if (S.default.prefabs.get("Player", cc.Prefab) && v.WebSocketFactory.socketMgr) {
var t = v.WebSocketFactory.socketMgr.getName();
if ("team" == t || "crossSTeam" == t) {
if (!this.isOpenTeam) {
this.isOpenTeam = !0;
var e = this;
S.default.loadFrom(S.default.prefabs, "comUI/ComBgUI", cc.Prefab).then(function(t) {
var o = cc.instantiate(t);
if (o) {
M.PopUpMgr.addPopUp(o, I.LayerMgr.popUpLayer);
o.addComponent("CreatTeamBg").setData();
} else e.isOpenTeam = !1;
});
}
} else S.default.prefabs.load("huashan/NearBy", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
M.PopUpMgr.addPopUp(o, I.LayerMgr.popUpLayer, 1, !0);
o.addComponent("NearPlayerUI");
});
}
};
e.prototype.leaveMultiMap = function() {
if (0 == this.curMapId) {
var t = y.CopyFightModel.copyType, e = i.getCopyConstData(t);
this.curMapId = parseInt(e.out[0]);
this.entrPox = parseInt(e.out[1]);
this.entrPoy = parseInt(e.out[2]);
}
E.GSceneMgr.mode = 0;
I.LayerMgr.bulletTitleLayer.destroyAllChildren();
E.GSceneMgr.go2Scene(this.curMapId, cc.v3(this.entrPox, this.entrPoy));
this.destroy();
y.CopyFightModel.destroy();
b.CopyTeamModel.destroy();
v.WebSocketFactory.closeSocket();
};
e.prototype.exitCopyScene = function() {
T.CrossServiceModel.crossServerState = 0;
C.SServerFightModel.curType = 0;
var t = y.CopyFightModel.copyType, e = i.getCopyConstData(t), o = parseInt(e.out[0]), n = parseInt(e.out[1]), r = parseInt(e.out[2]);
E.GSceneMgr.mode = 0;
E.GSceneMgr.go2Scene(o, cc.v3(n, r));
y.CopyFightModel.setSelectCopyModel(1);
};
e.prototype.getMultiPlayerList = function(t) {
var e = [];
for (var o in this.mapOfRoleData) {
this.mapOfRoleData[o].isFriend = t.hasOwnProperty(o) ? 1 : 0;
e.push(this.mapOfRoleData[o]);
}
e.sort(function(t, e) {
return e.isFriend - t.isFriend;
});
for (var n = [], r = i.getConstByID(101), a = 0; a < e.length && !(n.length > r); a++) n.push(e[a]);
return n;
};
e.prototype.getCopyNearPlayer = function() {
var t = [], e = this.mapOfRoleData;
for (var o in e) t.push(e[o]);
return t;
};
e.prototype.reqEnterMapJam = function() {
var t = v.WebSocketFactory.socketMgr;
if (t) {
var e = t.getName();
"team" == e ? u.Net.sendMsg(s.HttpConst.CTS_MAPSUTDYSTATE, {
mapId: y.CopyFightModel.getCurCopySceneId()
}) : "mount" == e || "crossServer" == e ? u.Net.sendMsg(s.HttpConst.CTS_MAPSUTDYSTATE, {
mapId: 40001
}) : "active" == e && u.Net.sendMsg(s.HttpConst.CTS_MAPSUTDYSTATE, {
mapId: 40036
});
}
};
e.prototype.reqEnterCopyMap = function(t, e, o) {
u.Net.sendMsg(s.HttpConst.CTS_ENTER_TEAM_MAP_REQ, {
mapId: t,
mapPosX: e,
mapPosY: o
});
};
e.prototype.reqFightPower = function(t) {
if (this.fightValue != t) {
this.tempPower = t;
u.Net.sendMsg(s.HttpConst.CTS_CHAT_BATTLE_TOKEN_REQ, {});
}
};
e.prototype.reqSetPowerNum = function(t, e, o) {
l.NetMgr.http.sendRequest(s.HttpConst.CHANGE_POWER, {
power: this.tempPower,
token: t,
type: e,
sign: o
});
};
e.prototype.getCopyMap = function(t) {
var e = i.getTable("dynamicmap"), o = [];
for (var n in e) 3 == e[n].MapType && o.push(e[n]);
for (var r = !1, a = 0; a < o.length; a++) if (parseInt(o[a].id) == t) {
r = !0;
break;
}
return r;
};
e.prototype.getCurCopyOritionXY = function() {
var t = {
x: 520,
y: 40
};
if (v.WebSocketFactory.socketMgr) {
var e = v.WebSocketFactory.socketMgr.getName();
if ("team" == e || "crossSTeam" == e) {
var o = i.getCopyConstData(y.CopyFightModel.copyType);
t.x = o.point[0];
t.y = o.point[1];
}
}
return t;
};
e.prototype.getRandomName = function(t) {
var e = "";
if (this.existOthers()) {
var o = [];
for (var i in this.mapOfRoleData) o.push(parseInt(i));
t > 0 && o.push(f.RoleBaseInfo.roleID);
var n = o.indexOf(t > 0 ? t : f.RoleBaseInfo.roleID);
n >= 0 && o.splice(n, 1);
if (o.length <= 0) return "";
var r = o[Math.floor(Math.random() * o.length)];
e = r == f.RoleBaseInfo.roleID ? f.RoleBaseInfo.userName : this.mapOfRoleData[r].sceneRoleInfo.roleName;
}
return e;
};
e.prototype.existOthers = function() {
return !(!this.mapOfRoleData || cc.js.isEmptyObject(this.mapOfRoleData));
};
e.prototype.checkMapState = function() {
return 40036 != this.flagSceneId;
};
e.prototype.destroy = function() {
this.curMapId = 0;
this.entrPox = 0;
this.entrPoy = 0;
this.mapOfRoleData = {};
this.studyMapId = 0;
this.selectChannelId = 0;
this.pvpStartTime = 0;
this.chatPvpTime = 0;
this.pvpBattleType = 0;
this.flagSceneId = 0;
this.teamWidgetNode = null;
this.tempPower = 0;
this.fightingPair = [];
};
return e;
}();
o.MultiPlayerModel = new L();
cc._RF.pop();
}, {
"../../scripts3/mgrs3/WuLinAssemblyMgr": void 0,
"../../scripts3/model3/WuLinAssemblyModel": void 0,
"../../scripts3/net3/HttpConst3": void 0,
"../../scripts3/utils3/EvName3": void 0,
"../battlesystem/SkillTypes": "SkillTypes",
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BattleMgr": "BattleMgr",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/GSceneMgr": "GSceneMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/TimeMgr": "TimeMgr",
"../mgrs/UIMgr": "UIMgr",
"../net/HttpConst": "HttpConst",
"../net/Net": "Net",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./ChatVSFightModel": "ChatVSFightModel",
"./ColorVerModel": "ColorVerModel",
"./CopyFightModel": "CopyFightModel",
"./CopyTeamModel": "CopyTeamModel",
"./CrossServiceModel": "CrossServiceModel",
"./DriverModel": "DriverModel",
"./LoginModel": "LoginModel",
"./NewYearActiveModel": "NewYearActiveModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./RumorModel": "RumorModel",
"./SServerFightModel": "SServerFightModel",
"./SchoolSquareModel": "SchoolSquareModel",
"./SkillTable": "SkillTable",
"./UserModel": "UserModel",
"./WorldChatModel": "WorldChatModel",
"./vos/RoleBaseInfo": "RoleBaseInfo",
"./wSocket/WebSocketFactory": "WebSocketFactory"
} ],