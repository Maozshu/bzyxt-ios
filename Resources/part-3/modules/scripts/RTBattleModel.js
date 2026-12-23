RTBattleModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9729cNh/Y9LgIlR/J0ccINI", "RTBattleModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.rtBattleModel = void 0;
var i = t("../utils/MadUtils"), n = t("../gameconfigs/LangMgr"), r = t("../core/events/MessageCenter"), a = t("../utils/SvrBattleTypes"), s = t("./ChatVSFightModel"), l = t("./vos/RoleBaseInfo"), c = t("./wSocket/WebSocketFactory"), p = t("../mgrs/battlemodes/ChatFightMgr"), h = t("../gui/uicomponents/Alert"), u = t("../mgrs/battlemodes/CrossSvrFightMgr"), f = t("../core/ui/mgrs/PopUpMgr"), d = t("./TeamLvFightModel"), g = t("../mgrs/BattleMgr"), m = t("../utils/BattleTypes"), y = t("../mgrs/battlemodes/WulinAssemblyFightMgr"), v = t("../mgrs/battlemodes/Pvp3V3Mgr"), _ = function() {
function e() {
this.battleType = a.SvrBattleTypes.NONE;
this.mgr = null;
this.nextBattleDatas = [];
this.teamIds = null;
}
e.prototype.init = function() {
var e = this;
r.MessageCenter.on("CreateBattleRoomNotify", function(t, o) {
if (0 == o.Ret) try {
var i = String.fromCharCode.apply(null, o.JsonData);
cc.log("createbattleroom>>>>>>>>>>>>" + i);
var n = JSON.parse(i), r = o.type;
e.battleType = r;
switch (r) {
case a.SvrBattleTypes.ELITE:
d.TeamLvFightModel.cleanup();
f.PopUpMgr.cleanup();
d.TeamLvFightModel.initBattle(n);
break;

case a.SvrBattleTypes.WULIN_TSC:
case a.SvrBattleTypes.WULIN_TEL:
if (!c.WebSocketFactory.socketMgr) return;
g.BattleMgr.mode = m.BattleTypes.THREE_PK_THREE;
e.init3VS3Fight(n).then(function() {
e.mgr.flushCache();
});
break;

default:
if (!c.WebSocketFactory.socketMgr) return;
var s = r === a.SvrBattleTypes.WORLD_PK || r === a.SvrBattleTypes.ROBOT_PK, l = r === a.SvrBattleTypes.WULIN_SC || r === a.SvrBattleTypes.WULIN_EL;
g.BattleMgr.mode = s ? m.BattleTypes.PK : l ? m.BattleTypes.WULIN : m.BattleTypes.PVP;
e.initFight(n).then(function() {
e.mgr.flushCache();
});
}
} catch (t) {
cc.log(t.stack);
}
}, this);
r.MessageCenter.on("PV1VPV1BattleDataReInit", function(t, o) {
if (!(o.P1VP1ActionRecordItem.length <= 0)) {
s.ChatVSFightModel.destroy();
var i = o.type, n = i === a.SvrBattleTypes.WULIN_SC || i === a.SvrBattleTypes.WULIN_EL;
g.BattleMgr.mode = n ? m.BattleTypes.WULIN : m.BattleTypes.PVP;
e.reconnect2Battle(o.P1VP1ActionRecordItem, o.JsonData);
}
}, this);
r.MessageCenter.on("WorldPV1VPV1BattleDataReInit", function(t, o) {
if (!(o.WorldP1VP1ActionRecordItem.length <= 0)) {
g.BattleMgr.mode = m.BattleTypes.PK;
s.ChatVSFightModel.destroy();
e.reconnect2Battle(o.WorldP1VP1ActionRecordItem, o.JsonData);
}
}, this);
r.MessageCenter.on("WuLinAssemblyP1VP1BattleDataReInit", function(t, o) {
if (!cc.js.isEmptyObject(o.JsonData) && o.WuLinAssemblyP1VP1ActionRecordItem.length >= 0) {
g.BattleMgr.mode = m.BattleTypes.WULIN;
o.IsWatchMode && (l.RoleBaseInfo.watching = !0);
e.reconnect2Battle(o.WuLinAssemblyP1VP1ActionRecordItem, o.JsonData);
}
}, this);
r.MessageCenter.on("WuLinTeamAssemblyP1VP1BattleDataReInit", function(o, i) {
if (!cc.js.isEmptyObject(i.JsonData) && i.WuLinAssemblyP1VP1ActionRecordItem.length >= 0) {
g.BattleMgr.mode = m.BattleTypes.THREE_PK_THREE;
i.IsWatchMode && (l.RoleBaseInfo.watching = !0);
i.TeamIds && Promise.resolve().then(function() {
return t("../../scripts3/model3/ArenaTeamModel");
}).then(function(t) {
e.teamIds = t.ArenaTeamModel.setFightingPair(i.TeamMemberIdsList, i.TeamNames);
e.reconnect3V3Battle(i.WuLinAssemblyP1VP1ActionRecordItem, i.JsonData);
});
}
}, this);
};
e.prototype.reconnect3V3Battle = function(t, e) {
var o = this;
if (e) {
var i = [];
if (this.mgr && this.mgr.steps > 0) {
var r = this.mgr.steps;
if (t.length > r) {
for (var a = r; a < t.length; ++a) i.push(t[a]);
this.mgr.catchUp(i);
this.mgr.flushCache();
}
} else {
var s = JSON.parse(String.fromCharCode.apply(null, e));
this.init3VS3Fight(s, !0).then(function() {
for (var e = 0; e < t.length; e++) i.push(t[e]);
o.mgr.catchUp(i);
o.mgr.flushCache();
});
}
} else if (this.mgr && this.mgr instanceof v.Pvp3v3Mgr) {
this.mgr.dispose();
h.default.show(n.getText(1515));
}
};
e.prototype.reconnect2Battle = function(t, e) {
var o = this;
if (e) if (this.mgr && this.mgr.steps > 0) {
var i = this.mgr.steps;
if (t.length > i) {
for (var r = [], a = i; a < t.length; ++a) r.push(t[a]);
this.mgr.catchUp(r);
}
} else {
var s = JSON.parse(String.fromCharCode.apply(null, e));
this.initFight(s).then(function() {
o.mgr.catchUp(t);
o.mgr.flushCache();
});
} else {
var l = g.BattleMgr.mode === m.BattleTypes.PK ? u.CrossSvrFightMgr : g.BattleMgr.mode === m.BattleTypes.WULIN ? y.WulinAssemblyFightMgr : p.ChatFightMgr;
if (this.mgr && this.mgr instanceof l) {
this.mgr.dispose();
h.default.show(n.getText(1515));
}
}
};
e.prototype.initFight = function(t) {
f.PopUpMgr.cleanup();
i.parsePlayerData(t.EnemyData);
i.parsePlayerData(t.AttckData);
var e = l.RoleBaseInfo.roleID, o = g.BattleMgr.mode === m.BattleTypes.PK;
o && (e = s.ChatVSFightModel.roleUniqueId);
var n = g.BattleMgr.mode === m.BattleTypes.WULIN;
t.AttckData.pvpType = 1;
t.EnemyData.pvpType = 1;
var r = t.AttckData, a = t.EnemyData, c = !1;
this.teamIds && this.teamIds.indexOf(r.roleID) >= 0 && (c = !0);
if (r.roleID != e && !c) {
r = t.EnemyData;
a = t.AttckData;
}
var h = i.createPlayerBattleEntity(r), d = i.createPlayerBattleEntity(a);
if (l.RoleBaseInfo.watching) {
var _ = t.AttckData;
h = i.createPlayerBattleEntity(_);
_ = t.EnemyData;
d = i.createPlayerBattleEntity(_);
}
if (g.BattleMgr.mode === m.BattleTypes.THREE_PK_THREE) {
this.mgr = new v.Pvp3v3Mgr();
this.mgr.battleDataList = this.nextBattleDatas;
} else this.mgr = o ? new u.CrossSvrFightMgr() : n ? new y.WulinAssemblyFightMgr() : new p.ChatFightMgr();
this.mgr.parent = this;
this.mgr.myID = "" + e;
return this.mgr.initBattleSystem(h, d, t.RandSeed);
};
e.prototype.cleanup = function() {
this.nextBattleDatas = [];
this.teamIds = null;
if (this.mgr) {
this.mgr.dispose();
this.mgr = null;
}
};
e.prototype.init3VS3Fight = function(t, e) {
void 0 === e && (e = !1);
!t.hasOwnProperty("PlayersDatas") || t.PlayersDatas.length;
this.nextBattleDatas = [];
for (var o = t.PlayersDatas, i = null, n = [ [], [] ], r = 0; r < o.length; r++) {
var a = JSON.parse(o[r]);
0 == r ? i = a : this.nextBattleDatas.push(a);
var s = a.AttckData.roleID;
n[0].push(s);
s = a.EnemyData.roleID;
n[1].push(s);
}
e || (n[1].indexOf(l.RoleBaseInfo.roleID) < 0 ? this.teamIds = n[0] : this.teamIds = n[1]);
return this.initFight(i);
};
e.prototype.initNextFight = function(t) {
cc.log("-----------进入下一场战斗--------------");
i.parsePlayerData(t.EnemyData);
i.parsePlayerData(t.AttckData);
var e = l.RoleBaseInfo.roleID;
t.AttckData.pvpType = 1;
t.EnemyData.pvpType = 1;
var o = t.AttckData, n = t.EnemyData;
if (o.roleID != e && this.teamIds && this.teamIds.indexOf(o.roleID) < 0) {
o = t.EnemyData;
n = t.AttckData;
}
var r = i.createPlayerBattleEntity(o), a = i.createPlayerBattleEntity(n);
this.mgr.initNextBattleSystem(r, a, t.RandSeed);
};
return e;
}();
o.rtBattleModel = new _();
cc._RF.pop();
}, {
"../../scripts3/model3/ArenaTeamModel": void 0,
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BattleMgr": "BattleMgr",
"../mgrs/battlemodes/ChatFightMgr": "ChatFightMgr",
"../mgrs/battlemodes/CrossSvrFightMgr": "CrossSvrFightMgr",
"../mgrs/battlemodes/Pvp3V3Mgr": "Pvp3V3Mgr",
"../mgrs/battlemodes/WulinAssemblyFightMgr": "WulinAssemblyFightMgr",
"../utils/BattleTypes": "BattleTypes",
"../utils/MadUtils": "MadUtils",
"../utils/SvrBattleTypes": "SvrBattleTypes",
"./ChatVSFightModel": "ChatVSFightModel",
"./TeamLvFightModel": "TeamLvFightModel",
"./vos/RoleBaseInfo": "RoleBaseInfo",
"./wSocket/WebSocketFactory": "WebSocketFactory"
} ],