ReplayPanelMediator: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b6b12T/FQtOx7Od4Fvyyg6W", "ReplayPanelMediator");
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ReplayPanelMediator = void 0;
var a = t("../../../gameconfigs/LangMgr"), s = t("../../../gameconfigs/CFMgr"), l = t("../../../gameconfigs/AppData"), c = t("../../../battlesystem/Flags"), p = t("../../../core/ui/mgrs/PopUpMgr"), h = t("../../../mgrs/BundleMgr"), u = t("../../../mgrs/TimeMgr"), f = t("../../../models/RoleOtherInfo"), d = t("../../../models/UserModel"), g = t("../../../models/WorldChatModel"), m = t("../../uicomponents/Alert"), y = t("../BattlePlayerPanel"), v = t("../btcomps/BtInfoRecorder"), _ = t("../../../core/events/MessageCenter"), S = t("../../../utils/EvName"), M = t("../../../mgrs/BattleMgr"), I = t("../../uicomponents/UIComponent"), E = cc._decorator, T = E.ccclass, b = E.property, C = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.playPauseBtn = null;
e.barrageBtn = null;
e.timeTxt = null;
e.loadBar = null;
e.chatText = null;
e.theaterContainer = null;
e.battleDisplayPrefab = null;
e.battleDisplay = null;
e.battleResLoader = null;
e.infoRecorder = new v.BtInfoRecorder();
e.fightSceneID = "";
e.speed = 1;
e.totalRound = 0;
e.timeValue = 0;
e.chatLogMap = {};
e.barrageLayer = null;
e.curRound = 0;
e.battleType = 0;
e.maxLength = 15;
e.passedRs = 0;
e.battleIdx = 0;
return e;
}
e.prototype.setBattleSystem = function(t) {
this.bs = t;
this.infoRecorder.setBs(t);
this.battleDisplay.setBattleSystem(t);
};
e.prototype.setFightSceneID = function(t) {
this.fightSceneID = t;
};
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
c.videoEnabled = !0;
var o = cc.instantiate(this.battleDisplayPrefab);
this.theaterContainer.addChild(o);
this.battleDisplay = o.getComponent(y.BattlePlayerPanel);
if (l.lang == l.L_EN) {
this.maxLength = 20;
this.chatText.maxLength = this.maxLength;
}
this.battleDisplay.sceneID = this.fightSceneID;
this.timeTxt.string = "";
var i = this;
this.node.on(S.EvName.ROUND_CHANGED, function(t) {
var e = t.data;
i.curRound = e;
}, this);
this.node.on(S.EvName.GAME_COMPLETE, function() {
e.bs.end();
11 != e.battleType && 12 != e.battleType || g.WorldChatModel.initNextVideo().then(function(t) {
t || e.scheduleOnce(function() {
e.battleIdx++;
e.bs.start();
var t;
t = 11 == e.battleType || 12 == e.battleType ? e.data[e.battleIdx + 1] : e.data.data.logs;
for (var o = 0; o < t.length; o++) 11 == e.battleType || 12 == e.battleType ? e.processData(t[o]) : e.processData(t[o].JsonData.battleData);
var i = e.infoRecorder.flush();
e.passedRs += e.totalRound;
e.totalRound = i.length;
e.curRound = 0;
e.battleDisplay.addPlayItems(i, e.bs.flush());
}, 1);
});
});
};
e.prototype.addEventListeners = function() {
_.MessageCenter.on(S.EvName.WULIN_FIGHT_REPLAY, this.onNextFight, this);
};
e.prototype.removeEventListeners = function() {
_.MessageCenter.off(S.EvName.WULIN_FIGHT_REPLAY, this.onNextFight, this);
};
e.prototype.start = function() {
var t = this;
c.videoEnabled = !0;
this.bs.start();
var e;
e = 11 == this.battleType || 12 == this.battleType ? this.data[this.battleIdx + 1] : this.data.data.logs;
for (var o = 0; o < e.length; o++) 11 == this.battleType || 12 == this.battleType ? this.processData(e[o]) : this.processData(e[o].JsonData.battleData);
var i = this.infoRecorder.flush();
this.totalRound = i.length;
this.scheduleOnce(function() {
t.battleDisplay.addPlayItems(i, t.bs.flush());
}, 1);
M.BattleMgr.inBattle = !0;
};
e.prototype.setReplayData = function(t, e) {
void 0 === e && (e = 0);
this.data = t;
this.battleType = e;
11 != this.battleType && 12 != this.battleType && t.data.hasOwnProperty("chats") && this.setBarrageUI(t.data.chats ? t.data.chats : {});
};
e.prototype.processData = function(t) {
var e = t.RoleID + "";
t.hasOwnProperty("ParamID2") && (e = t.ParamID2);
switch (t.Action) {
case 1:
this.bs.castSkill(e, t.ParamID, 0, t.ParamID1);
break;

case 2:
this.bs.usePotion(e, t.ParamID);
break;

case 3:
this.bs.breathe(e);
break;

case 4:
this.bs.attacker.action();
break;

case 6:
this.bs.switchPlayer(t.ParamID, t.ParamID1);
break;

case 13:
this.bs.concede(e);
break;

default:
this.bs.escape(e);
}
};
e.prototype.onPlayPauseClick = function() {
this.playPauseBtn.isChecked ? this.battleDisplay.resume() : this.battleDisplay.pause();
};
e.prototype.onBarrageClick = function() {
_.MessageCenter.dispatch(S.EvName.SET_DANMU_STATE_EVENT, !this.barrageBtn.isChecked);
};
e.prototype.onClose = function() {
p.PopUpMgr.removePopUp(this.node);
if (this.battleResLoader) {
this.battleResLoader.dispose();
this.battleResLoader = null;
}
M.BattleMgr.inBattle = !1;
};
e.prototype.setFightTime = function() {
this.loadBar.totalLength = this.loadBar.node.width;
this.loadBar.progress = 0;
};
e.prototype.update = function() {
if (this.playPauseBtn.isChecked || 0 != this.totalRound) {
if (this.curRound + 1 < this.totalRound) {
var t = Number(this.curRound + 1) / this.totalRound;
this.timeTxt.string = (this.curRound + 1).toString() + "/" + this.totalRound.toString();
this.loadBar.progress = t;
} else {
this.loadBar.progress = 1;
this.timeTxt.string = this.totalRound.toString() + "/" + this.totalRound.toString();
}
this.addChatBarrage();
}
};
e.prototype.addChatBarrage = function() {
var t = this.curRound + this.passedRs;
if (this.barrageLayer && this.chatLogMap.hasOwnProperty(t)) {
this.barrageLayer.getComponent("VideoBarrageUI").addContent(this.chatLogMap[t]);
delete this.chatLogMap[t];
}
};
e.prototype.setBarrageUI = function(t) {
this.adBarrageUI();
if (t.hasOwnProperty("ItemsMap")) for (var e in t.ItemsMap) this.chatLogMap[e] = t.ItemsMap[e];
};
e.prototype.adBarrageUI = function() {
var t = this;
t.barrageLayer || h.default.prefabs.load("comUI/BulletUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.addComponent("VideoBarrageUI");
t.node.addChild(i);
t.barrageLayer = i;
});
};
e.prototype.sendClickEvent = function() {
var t = this.chatText.string, e = Math.floor(u.TimeMgr.getSTimestamp()) - f.RoleOtherInfo.curGameT;
if (d.UserModel.entity.exp < 2e4) m.default.show(a.getText(3137)); else if (e < 5e3) m.default.show(a.getText("924")); else if (0 != t.length) if (t.length > this.maxLength) m.default.show(a.getText("4235")); else {
f.RoleOtherInfo.curGameT = u.TimeMgr.getSTimestamp();
var o = s.filterWords(t);
o = f.RoleOtherInfo.changeInputWordStr(o);
9 == this.battleType || 10 == this.battleType || 11 == this.battleType || 12 == this.battleType ? _.MessageCenter.dispatch(S.EvName.BARRAGE_MESSAGE_EVENT, o) : g.WorldChatModel.reqGetAddSubtitle(g.WorldChatModel.battleId, Math.floor(this.curRound) + this.passedRs, o);
this.chatText.string = "";
} else m.default.show(a.getText(879));
};
e.prototype.onNextFight = function() {
if ((11 == this.battleType || 12 == this.battleType) && g.WorldChatModel.battle3v3Data.battleData.length > 0) {
p.PopUpMgr.removePopUp(this.node);
if (this.battleResLoader) {
this.battleResLoader.dispose();
this.battleResLoader = null;
}
g.WorldChatModel.pvp3v3BattleLookVideo();
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.node.targetOff(this);
c.videoEnabled = !1;
};
r([ b(cc.Toggle) ], e.prototype, "playPauseBtn", void 0);
r([ b(cc.Toggle) ], e.prototype, "barrageBtn", void 0);
r([ b(cc.Label) ], e.prototype, "timeTxt", void 0);
r([ b(cc.ProgressBar) ], e.prototype, "loadBar", void 0);
r([ b(cc.EditBox) ], e.prototype, "chatText", void 0);
r([ b(cc.Node) ], e.prototype, "theaterContainer", void 0);
r([ b(cc.Prefab) ], e.prototype, "battleDisplayPrefab", void 0);
return r([ T ], e);
}(I.UIComponent);
o.ReplayPanelMediator = C;
cc._RF.pop();
}, {
"../../../battlesystem/Flags": "Flags",
"../../../core/events/MessageCenter": "MessageCenter",
"../../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../../gameconfigs/AppData": "AppData",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../mgrs/BattleMgr": "BattleMgr",
"../../../mgrs/BundleMgr": "BundleMgr",
"../../../mgrs/TimeMgr": "TimeMgr",
"../../../models/RoleOtherInfo": "RoleOtherInfo",
"../../../models/UserModel": "UserModel",
"../../../models/WorldChatModel": "WorldChatModel",
"../../../utils/EvName": "EvName",
"../../uicomponents/Alert": "Alert",
"../../uicomponents/UIComponent": "UIComponent",
"../BattlePlayerPanel": "BattlePlayerPanel",
"../btcomps/BtInfoRecorder": "BtInfoRecorder"
} ],