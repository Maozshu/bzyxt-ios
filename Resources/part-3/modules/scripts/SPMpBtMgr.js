SPMpBtMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3df73fa0NhEnLCFINfWxocs", "SPMpBtMgr");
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
o.SPMpBtMgr = void 0;
var r = t("../../core/events/MessageCenter"), a = t("../../core/ui/mgrs/PopUpMgr"), s = t("../../gui/battle/resultscripts/BattleResultMediator"), l = t("../../gui/mpbattle/SPMPBattleUI"), c = t("../../net/HttpConst"), p = t("../../net/NetMgr"), h = t("../../utils/EvName"), u = t("../BundleMgr"), f = t("../LayerMgr"), d = t("../SoundMgr"), g = function(t) {
n(e, t);
function e() {
var e = t.call(this) || this;
r.MessageCenter.on(c.HttpConst.INIT_MPPVE_BATTLE, function(t, o) {
e.state.mainNpc = Number(o.npcID);
e.state.NpcId = Number(o.npcID);
e.state.reviveCost = Number(o.gold);
o.linepID && o.linepID.length > 0 && (o.linepID = o.linepID[0]);
e.initBattlePanel(o.linepID, o.objMap).then(function() {
o.battleData && e.playWithData(o.battleData);
});
}, e);
r.MessageCenter.on(c.HttpConst.START_MPPVE_BATTLE, function(t, o) {
1 == o.eRet && e.playWithData(o);
}, e);
r.MessageCenter.on(c.HttpConst.MPPVE_ACTION, function(t, o) {
1 == o.eRet && e.playWithData(o);
}, e);
r.MessageCenter.on(c.HttpConst.GET_MP_ULTSKILLS, function(t, o) {
var i;
if (1 == o.eRet) {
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
r.MessageCenter.on(c.HttpConst.REQ_MPPVE_FIGHTER_INFO, function(t, o) {
var i;
1 == o.eRet && o.info && (null === (i = e.btUI) || void 0 === i || i.emit(h.EvName.SHOW_MP_PLAYER_INFO, {
id: o.battleID,
info: o.info
}));
}, e);
return e;
}
e.prototype.playWithData = function(e) {
t.prototype.playWithData.call(this, e);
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
e.prototype.doTransLoad = function() {
var e = this;
return t.prototype.doTransLoad.call(this).then(function() {
e.playWithData(e.nextFightData.battleData);
e.playWithData(e.nextFightData.nextBattleData);
});
};
e.prototype.postProcess = function(t) {
t.on(h.EvName.START_BATTLE, function() {
p.NetMgr.http.sendRequest(c.HttpConst.START_MPPVE_BATTLE);
});
};
e.prototype.listen4Action = function(t) {
p.NetMgr.http.sendRequest(c.HttpConst.MPPVE_ACTION, {
action: t.action,
battleID: t.param2,
attackID: t.param3,
paramID: t.param1
});
};
e.prototype.getPlayerInfo = function(t) {
p.NetMgr.http.sendRequest(c.HttpConst.REQ_MPPVE_FIGHTER_INFO, {
battleID: t
});
};
e.prototype.ultClick = function(t) {
p.NetMgr.http.sendRequest(c.HttpConst.GET_MP_ULTSKILLS, {
battleID: t
});
};
e.prototype.getPanelScript = function() {
return l.SPMPBattleUI;
};
e.prototype.tackleResult = function(t) {
var e = this;
t.mainNpc = this.state.mainNpc;
t.npcID = this.state.NpcId;
d.SoundMgr.resumeLastMusic();
return new Promise(function(o) {
u.default.prefabs.load("BattleResultUI/normalBattle", cc.Prefab, function(i, n) {
var r = cc.instantiate(n);
a.PopUpMgr.addPopUp(r, f.LayerMgr.topLayer);
var l = r.getComponent(s.BattleResultMediator);
l.setResult(t);
l.resolve = e.fightEndCb;
o(r);
});
});
};
return e;
}(t("./MpMgrBase").MpMgrBase);
o.SPMpBtMgr = g;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gui/battle/resultscripts/BattleResultMediator": "BattleResultMediator",
"../../gui/mpbattle/SPMPBattleUI": "SPMPBattleUI",
"../../net/HttpConst": "HttpConst",
"../../net/NetMgr": "NetMgr",
"../../utils/EvName": "EvName",
"../BundleMgr": "BundleMgr",
"../LayerMgr": "LayerMgr",
"../SoundMgr": "SoundMgr",
"./MpMgrBase": "MpMgrBase"
} ],