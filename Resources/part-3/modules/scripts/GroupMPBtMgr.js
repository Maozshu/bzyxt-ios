GroupMPBtMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c00adOmLBZHC6ZpH45Ubnej", "GroupMPBtMgr");
var i, n = this && this.__extends || (i = function(t, e) {
return (i = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
})(t, e);
}, function(t, e) {
i(t, e);
function o() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (o.prototype = e.prototype, new o());
});
Object.defineProperty(o, "__esModule", {
value: !0
});
o.GroupMPBtMgr = void 0;
var r = t("../../core/events/MessageCenter"), a = t("../../net/HttpConst"), s = t("../../net/Net"), l = t("../../net/NetMgr"), c = t("./MpMgrBase"), p = t("../../gui/mpbattle/RTMPBattleUI"), h = t("../../utils/EvName"), u = t("../BundleMgr"), f = t("../../core/ui/mgrs/PopUpMgr"), d = t("../LayerMgr"), g = t("../LogOutMgr"), m = t("../../models/CopyFightModel"), y = t("../../models/QTEBattleModel"), v = t("../../gui/uicomponents/Alert"), _ = t("../../gameconfigs/LangMgr"), S = t("../../gui/mpbattle/QTEBattleUI"), M = t("../../models/vos/RoleBaseInfo"), I = t("../../models/vos/PlayerInfo"), E = t("../../gui/mpbattle/MPUIMediator"), T = t("../SoundMgr"), b = function(t) {
n(e, t);
function e() {
var e = t.call(this) || this;
e.roomID = 0;
e.round = 0;
e.cache = [];
e.qteInitData = null;
e.qtePanel = null;
r.MessageCenter.on("ActionRes", function(t, o) {
var i = JSON.parse(String.fromCharCode.apply(null, o.JsonData));
cc.log("jsondata>>>>>>>>>>>>" + JSON.stringify(i));
if (e.state.qte) {
if (l = i.battleData) {
e.state.gameOver = l.gameOver;
if (e.state.gameOver) {
e.state.winID = l.winID;
l.endInfo && (e.state.endInfo = l.endInfo);
if (l.hasOwnProperty("roleArr")) for (var n = l.roleArr, r = 0; r < n.length; ++r) {
var a = n[r];
if (M.RoleBaseInfo.roleID == parseInt(a[0])) {
var s = I.playerInfo.entity;
s.hp.limit = a[3];
s.hp.remaining = a[1];
s.mp.remaining = a[2];
}
}
}
}
} else {
e.round = o.BattleNetRound;
if (i.qte) {
e.state.qte = !0;
e.round = 0;
e.qteInitData = i.competition_init_data;
}
var l = i.battleData;
e.btUI ? e.playWithData(l) : e.cache.push(l);
}
}, e);
r.MessageCenter.on(a.HttpConst.GET_TEAM_ULTSKILLS, function(t, o) {
var i;
if (1 == o.eRet) {
if (!e.btUI) return;
var n = e.btUI.getComponent("MPUIMediator");
if (n) {
if (o.dataArr && o.dataArr.length >= 1) {
n.attackMpCost = o.dataArr.pop();
for (var r = [], a = 0; a < o.dataArr.length; ++a) {
var s = o.dataArr[a];
[ 1921, 1922, 1923, 1992, 1988, 2082, 2124, 2165 ].indexOf(s.id) >= 0 || r.push(s);
}
null === (i = e.btUI) || void 0 === i || i.emit(h.EvName.ON_GET_MP_ULTSKILLS, r);
}
o.hasOwnProperty("atkSkillID") && (n.atkSkillID = o.atkSkillID);
}
}
}, e);
r.MessageCenter.on(a.HttpConst.GET_TEAM_FIGHTER_INFO, function(t, o) {
var i;
1 == o.eRet && o.info && (null === (i = e.btUI) || void 0 === i || i.emit(h.EvName.SHOW_MP_PLAYER_INFO, {
id: o.battleID,
info: o.info
}));
}, e);
r.MessageCenter.on(a.HttpConst.STC_QTE_ACTIVE_NOTIFY, e.onQTEActiveNotify, e);
r.MessageCenter.on(a.HttpConst.STC_INNER_FORCE_VALUE_CHANGE_NOTIFY, e.onInnerForceValueChangeNotify, e);
r.MessageCenter.on(a.HttpConst.STC_QTE_RESULT_NOTIFY, e.onQTEResultNotify, e);
return e;
}
e.prototype.onInnerForceValueChangeNotify = function(t, e) {
e.hasOwnProperty("InnerForceValueChangeList");
};
e.prototype.onQTEResultNotify = function(t, e) {
e.hasOwnProperty("Turn") && (this.round = e.Turn);
};
e.prototype.onQTEActiveNotify = function(t, e) {
e.hasOwnProperty("Turn") && (this.round = e.Turn);
};
e.prototype.QTEInitStart = function() {
var t = cc.instantiate(u.default.prefabs.get("mpbattleui/QteBattle")), e = t.getComponent(S.default);
e.btState = this.state;
var o = this.btUI.getComponent(p.RTMPBattleUI), i = o.getActorDic(), n = {};
for (var r in i) {
var a = i[r].node, s = a.parent.convertToWorldSpaceAR(a.position);
n[r] = s;
a.removeFromParent(!1);
}
var l = this.btUI.getComponent(E.MPUIMediator).bg;
l.removeFromParent(!1);
e.setBg(l);
e.data = o.data;
this.removeBattlePanel();
e.setData(o.getActorDic(), n, this.qteInitData.qteTarget, this.qteInitData.nine_sun_role_id_list, this.qteInitData.north_underworld_role_id_list, this.qteInitData.inner_force_value_pair);
t.on(h.EvName.GAME_COMPLETE, this.onComplete, this);
t.on(h.EvName.BATTLE_ACTION, this.listen4Action, this);
f.PopUpMgr.addPopUp(t, d.LayerMgr.popUpLayer);
this.qtePanel = t;
};
e.prototype.postProcess = function(t) {
var e = this;
t.on(h.EvName.QTE_START, function() {
e.QTEInitStart();
});
};
e.prototype.listen4Action = function(t) {
s.Net.sendMsg(a.HttpConst.CTS_PVE_ACTION_REQ, {
Action: t.action,
param: t.param1,
param2: t.param2,
turn: this.round
});
};
e.prototype.getPlayerInfo = function(t) {
l.NetMgr.http.sendRequest(a.HttpConst.GET_TEAM_FIGHTER_INFO, {
battleID: t,
roomID: this.roomID
});
};
e.prototype.ultClick = function(t) {
l.NetMgr.http.sendRequest(a.HttpConst.GET_TEAM_ULTSKILLS, {
roomID: this.roomID,
battleID: t
});
};
e.prototype.getPanelScript = function() {
return p.RTMPBattleUI;
};
e.prototype.initBattle = function(t, e) {
var o = this;
void 0 === e && (e = null);
this.roomID = t.roomID;
this.round = t.r ? t.r : 0;
this.state.mainNpc = Number(t.npcID);
this.state.NpcId = Number(t.npcID);
m.CopyFightModel.initHurtData();
this.initBattlePanel(t.formationId, t.objMap).then(function() {
var i, n = null === (i = o.btUI) || void 0 === i ? void 0 : i.getComponent(p.RTMPBattleUI);
t.r && n.setRound(t.r);
if (t.itemCds) {
var r = t.itemCds;
for (var a in r) {
var s = r[a];
n.itemID2R[Number(a)] = {
r: o.round,
cd: s
};
}
}
t.commonNItemLimitDic && (n.commonNItemLimitDic = t.commonNItemLimitDic);
t.battleData && o.playWithData(t.battleData);
for (var l = 0; l < o.cache.length; ++l) o.playWithData(o.cache[l]);
o.btUI.getComponent(E.MPUIMediator).setRoomId(o.roomID);
if (t.hasOwnProperty("competition_init_data") && 0 != t.competition_init_data.qteTarget) {
o.state.qte = !0;
y.QTEBattleModel.reInit(e);
o.qteInitData = t.competition_init_data;
o.QTEInitStart();
}
});
};
e.prototype.doTransLoad = function() {
var e = this, o = this.nextFightData, i = this.btUI.getComponent(p.RTMPBattleUI).commonNItemLimitDic;
this.state.mainNpc = Number(o.oldnpcId);
this.state.NpcId = Number(o.npcID);
return t.prototype.doTransLoad.call(this).then(function() {
var t, n = null === (t = e.btUI) || void 0 === t ? void 0 : t.getComponent(p.RTMPBattleUI);
o.r && n.setRound(o.r);
n.commonNItemLimitDic = i;
e.playWithData(e.nextFightData.battleData);
e.playWithData(e.nextFightData.nextBattleData);
for (var r = 0; r < e.cache.length; ++r) e.playWithData(e.cache[r]);
e.btUI.getComponent(E.MPUIMediator).setRoomId(e.roomID);
});
};
e.prototype.playWithData = function(e) {
t.prototype.playWithData.call(this, e);
e.stats && this.btUI && (this.state.stats = e.stats);
if (e && e.hasOwnProperty("playerSkills") && this.btUI) {
var o = this.btUI.getComponent("MPUIMediator");
if (o) {
var i = e.playerSkills[o.battleID];
if (i && i.dataArr) {
o.attackMpCost = i.mpCost;
o.dataArr = i.dataArr;
i.hasOwnProperty("atkSkillID") && (o.atkSkillID = i.atkSkillID);
}
}
}
};
e.prototype.tackleResult = function(t) {
var e = this;
t.mainNpc = this.state.mainNpc;
t.npcID = this.state.NpcId;
g.default.log("---------精英副本战斗-------");
T.SoundMgr.resumeLastMusic();
return new Promise(function(o) {
r.MessageCenter.dispatch(h.EvName.MUlTIPLE_BATTLE_FINISH);
if (t.isSingle) u.default.prefabs.load("BattleResultUI/normalBattle", cc.Prefab, function(i, n) {
var r = cc.instantiate(n);
f.PopUpMgr.addPopUp(r, d.LayerMgr.popUpLayer);
var a = r.getComponent("BattleResultMediator");
a.setElitSingleResult(t);
a.resolve = e.fightEndCb;
o(r);
}); else {
var i = "jingyingBattleLose", n = "BossResultFailUI";
if (t.win) {
if (0 == m.CopyFightModel.rewardItem.length) {
v.default.show(_.getText(3587), null, null, "", !0, null, function() {
e.fightEndCb({
win: t.win,
npcID: t.mainNpc
});
});
return;
}
i = 0 == Math.floor(t.roll) ? "diyuBattleWin" : "jingyingBattleWin";
n = 0 == Math.floor(t.roll) ? "TeamCopyResultUI" : "BossSelfResultUI";
}
u.default.prefabs.load("BattleResultUI/" + i, cc.Prefab, function(i, r) {
var a = cc.instantiate(r);
f.PopUpMgr.addPopUp(a, d.LayerMgr.popUpLayer);
var s = a.getComponent(n);
s.setResultData(t);
s.resolve = e.fightEndCb;
o(a);
});
}
});
};
e.prototype.processEnd = function(t, e) {
var o = {};
if (1 == t.isSingle) {
null == e || e.addComponent("ElitRewards");
for (var i = m.CopyFightModel.rewardItem, n = e.getComponent("BattleResultMediator"), r = {}, a = 0; a < i.length; a++) r[i[a].ItemID] = i[a].ItemCount;
o.rewards = r;
o.equips = {};
o.rewards || o.equips || (n.noRwdNode.active = !0);
n.setRewards(o);
} else t.win && (0 == Math.floor(t.roll) ? (n = e.getComponent("TeamCopyResultUI")).setResult(m.CopyFightModel.rewardItem) : e.getComponent("BossSelfResultUI").showRewardUI(m.CopyFightModel.rewardItem));
};
e.prototype.dispose = function() {
if (this.qtePanel) {
this.qtePanel.targetOff(this);
f.PopUpMgr.removePopUp(this.qtePanel);
this.qtePanel = null;
}
t.prototype.dispose.call(this);
m.CopyFightModel.setHurtData(this.state.stats);
};
return e;
}(c.MpMgrBase);
o.GroupMPBtMgr = b;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/mpbattle/MPUIMediator": "MPUIMediator",
"../../gui/mpbattle/QTEBattleUI": "QTEBattleUI",
"../../gui/mpbattle/RTMPBattleUI": "RTMPBattleUI",
"../../gui/uicomponents/Alert": "Alert",
"../../models/CopyFightModel": "CopyFightModel",
"../../models/QTEBattleModel": "QTEBattleModel",
"../../models/vos/PlayerInfo": "PlayerInfo",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../net/HttpConst": "HttpConst",
"../../net/Net": "Net",
"../../net/NetMgr": "NetMgr",
"../../utils/EvName": "EvName",
"../BundleMgr": "BundleMgr",
"../LayerMgr": "LayerMgr",
"../LogOutMgr": "LogOutMgr",
"../SoundMgr": "SoundMgr",
"./MpMgrBase": "MpMgrBase"
} ],