RankMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ecf82HzfoBE64QOMgaKmDJf", "RankMgr");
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
o.RankMgr = void 0;
var r = t("../../core/events/MessageCenter"), a = t("../../net/HttpConst"), s = t("../../net/NetMgr"), l = t("../../utils/BtActionType"), c = t("../../utils/EvName"), p = t("./B1v1Base"), h = t("../../utils/MadUtils"), u = t("../../gameconfigs/CFMgr"), f = t("../GSceneMgr"), d = t("../../models/ChiefDiscipleModel"), g = t("../../gameconfigs/LangMgr"), m = t("../../gui/uicomponents/Alert"), y = t("../../models/vos/PlayerInfo"), v = t("../BundleMgr"), _ = t("../../core/ui/mgrs/PopUpMgr"), S = t("../LayerMgr"), M = t("../../gui/battle/resultscripts/BattleResultMediator"), I = function(t) {
n(e, t);
function e() {
var e = t.call(this) || this;
e.isFriendPk = 0;
e.isGoodEvilPk = !1;
e.actionArr = [];
e.pvpType = 2;
e.isFriendPk = 0;
r.MessageCenter.on(a.HttpConst.USER_PVP, function(t, o) {
if (1 === o.eRet) {
e.isGoodEvilPk && (o.AttckData.getargetType = 1);
h.parsePlayerData(o.EnemyData);
h.parsePlayerData(o.AttckData);
var i = h.createPlayerBattleEntity(o.AttckData), n = h.createPlayerBattleEntity(o.EnemyData);
n.hp.init();
n.mp.init();
n.initialHp = n.hp.remaining;
n.initialHpLimit = n.hp.limit;
n.auto = !0;
e.initBattleSystem(i, n, Date.now());
} else if (3 === o.eRet) {
m.default.show(g.getText(1399));
e.dispose();
} else e.dispose();
}, e);
return e;
}
e.prototype.startBattle = function(t) {
var e = y.playerInfo.entity;
t.hasOwnProperty("isGoodEvilPk") ? this.isGoodEvilPk = t.isGoodEvilPk : this.isGoodEvilPk = !1;
var o = {
otherRoleID: t.rid,
mp: e.mp.remaining,
gTime: e.totalGameTime.gameTime,
hgtimes: e.numStuffed
};
t.hasOwnProperty("flag") && (o.flag = t.flag);
s.NetMgr.http.sendRequest(a.HttpConst.USER_PVP, o);
t.hasOwnProperty("isFriendPk") && t.isFriendPk ? this.isFriendPk = t.isFriendPk : this.isFriendPk = 0;
};
e.prototype.getPanelScript = function() {
return "RankPanel";
};
e.prototype.listen4Action = function(t) {
if (this.bs) {
switch (t.t) {
case l.BtActionType.SKILL:
this.bs.castSkill(t.id, t.skillID, 0, t.useMp);
break;

case l.BtActionType.ITEM:
return;

case l.BtActionType.BREATHE:
this.bs.breathe(t.id);
break;

case l.BtActionType.CONCEDE:
this.bs.concede(t.id);
break;

case l.BtActionType.SWITCH:
this.bs.switchPlayer(t.id, t.newId);
break;

default:
this.bs.escape(t.id);
}
this.actionArr.push(t);
this.btPanel.emit(c.EvName.PLAY_BATTLE_ITEM);
}
};
e.prototype.endBattle = function(t, e) {
var o = t.data[0], i = t.esc, n = y.playerInfo.entity, r = {
mplimit: n.mp.limit,
mp: t.mp,
hp: t.hp,
hplimit: t.hplmt,
loss: 0 == o && 0 == i,
hg: n.hungerConsumingSpeed.finalValue,
hgtimes: n.numStuffed,
gTime: n.totalGameTime.gameTime,
hpmax: n.hp.finalValue,
win: o,
actionArr: this.actionArr,
seed: t.seed,
aDmgReceived: t.data[4],
bDmgReceived: t.data[5]
};
if (0 == this.isFriendPk) {
s.NetMgr.http.sendRequest(a.HttpConst.USER_PVP_OVER, r);
n.hp.setLimit(t.hplmt);
n.mp.setRemaining(t.mp);
n.hp.setRemaining(t.hp <= 0 ? 1 : t.hp);
}
if (this.isGoodEvilPk) {
r.getargetType = 1;
s.NetMgr.http.sendRequest(a.HttpConst.GOOD_AND_EVIL_BATTLE_RESULT, r);
n.hp.setLimit(t.hplmt);
n.mp.setRemaining(t.mp);
n.hp.setRemaining(t.hp <= 0 ? 1 : t.hp);
}
if (e) {
var l = e.getComponent("BattleResultMediator");
this.judgeFightToKill(t, l);
if (l) {
l.winNodeBtn.active = l.winNodeBtn2.active = !1;
o || 2 == f.GSceneMgr.mode && (l.failNodeBtn1.active = !1);
}
}
};
e.prototype.judgeFightToKill = function(t, e) {
if (t.data[0]) {
var o = u.getItem(t.npcID, "npc");
1189 == t.npcID || 1190 == t.npcID || 1191 == t.npcID || 1192 == t.npcID || o && 1 == o.nokill || d.ChiefDiscipleModel.firstRoleData.hasOwnProperty("id") && t.bID == d.ChiefDiscipleModel.firstRoleData.id ? e.winNodeBtn.active = e.winNodeBtn2.active = !1 : e.winNodeBtn.active = e.winNodeBtn2.active = !0;
}
};
e.prototype.processNormalResult = function(t) {
var e = this, o = this;
return new Promise(function(i) {
e.isGoodEvilPk ? i(null) : v.default.prefabs.load("BattleResultUI/normalBattle", cc.Prefab, function(e, n) {
var r = cc.instantiate(n);
_.PopUpMgr.addPopUp(r, S.LayerMgr.popUpLayer);
var a = r.getComponent(M.BattleResultMediator);
a.setResult(t);
a.resolve = o.fightEndCb;
o.fightEndCb = null;
i(r);
});
});
};
return e;
}(p.B1v1Base);
o.RankMgr = I;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/battle/resultscripts/BattleResultMediator": "BattleResultMediator",
"../../gui/uicomponents/Alert": "Alert",
"../../models/ChiefDiscipleModel": "ChiefDiscipleModel",
"../../models/vos/PlayerInfo": "PlayerInfo",
"../../net/HttpConst": "HttpConst",
"../../net/NetMgr": "NetMgr",
"../../utils/BtActionType": "BtActionType",
"../../utils/EvName": "EvName",
"../../utils/MadUtils": "MadUtils",
"../BundleMgr": "BundleMgr",
"../GSceneMgr": "GSceneMgr",
"../LayerMgr": "LayerMgr",
"./B1v1Base": "B1v1Base"
} ],