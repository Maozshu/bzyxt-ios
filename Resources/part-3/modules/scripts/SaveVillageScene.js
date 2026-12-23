SaveVillageScene: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "56e1f5qlfJO1IV5HMhqd4Mp", "SaveVillageScene");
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
o.SaveVillageScene = void 0;
var a = t("../../core/events/MessageCenter"), s = t("../../utils/EvName"), l = t("../helpers/NpcFactory"), c = t("../maputils/MapUtils"), p = t("../../gameconfigs/CFMgr"), h = t("../../models/vos/RoleBaseInfo"), u = t("../../models/ActiveModel"), f = t("../../models/ColorVerModel"), d = t("../../utils/MadUtilsTS"), g = cc._decorator.ccclass, m = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._girlMap = {};
e.scene = null;
e._grid = null;
e.mapOfPlayers = {};
e.multiPlayerMap = {};
e.touchHelper = null;
e._astar = null;
e.player = null;
e.curNpcMap = {};
e.saveVillageNpc = {};
return e;
}
e.prototype.onLoad = function() {
this.scene = this.getComponent("GSceneMap");
this.touchHelper = this.getComponent("TouchHelper");
if (this.scene) {
this.player = this.scene.player;
this._grid = this.scene._grid;
this._astar = this.touchHelper._astar;
}
this.curNpcMap = {};
this.saveVillageNpc = {};
u.ActiveModel.showOldBeggarNpc(this.scene);
this.addEventListeners();
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(s.EvName.START_VILLAGE_EVENT, this.onStartVillageEvent, this);
a.MessageCenter.on(s.EvName.KILL_MONSTER_EVENT, this.onKillMonsterEvent, this);
a.MessageCenter.on(s.EvName.SAVE_VILLAGE_END, this.onSaveVillageEnd, this);
a.MessageCenter.on(s.EvName.SHOW_OLDBEGGAR_EVENT, this.onShowOldbeggarEvent, this);
a.MessageCenter.on(s.EvName.DELETE_OLDBEGGAR_EVENT, this.onDelectOldbeggarEvent, this);
a.MessageCenter.on(s.EvName.SAVE_FOUR_OPENER_EVENT, this.onSaveFourOpenerEvent, this);
a.MessageCenter.on(s.EvName.SHOW_FOUTPEOPLE_EVENT, this.onShowFoutpeopleEvent, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(s.EvName.START_VILLAGE_EVENT, this.onStartVillageEvent, this);
a.MessageCenter.off(s.EvName.KILL_MONSTER_EVENT, this.onKillMonsterEvent, this);
a.MessageCenter.off(s.EvName.SAVE_VILLAGE_END, this.onSaveVillageEnd, this);
a.MessageCenter.off(s.EvName.SHOW_OLDBEGGAR_EVENT, this.onShowOldbeggarEvent, this);
a.MessageCenter.off(s.EvName.DELETE_OLDBEGGAR_EVENT, this.onDelectOldbeggarEvent, this);
a.MessageCenter.off(s.EvName.SAVE_FOUR_OPENER_EVENT, this.onSaveFourOpenerEvent, this);
a.MessageCenter.off(s.EvName.SHOW_FOUTPEOPLE_EVENT, this.onShowFoutpeopleEvent, this);
};
e.prototype.onStartVillageEvent = function() {
h.RoleBaseInfo.isMaster = !0;
this.hideNpcMonster(!1);
this.createAllMonster(this.saveVillageNpc);
};
e.prototype.onKillMonsterEvent = function(t, e) {
this.killDeadNpc(e);
};
e.prototype.onSaveVillageEnd = function() {
this.hideNpcMonster(!0);
this.cleanUpAllMonster();
h.RoleBaseInfo.isMaster = !1;
};
e.prototype.onShowOldbeggarEvent = function() {
u.ActiveModel.showOldBeggarNpc(this.scene);
};
e.prototype.onDelectOldbeggarEvent = function() {
u.ActiveModel.deleteOldManNpc(this.scene);
};
e.prototype.onSaveFourOpenerEvent = function() {
if (u.ActiveModel.getSaveVillageState()) {
f.ColorVerModel.changeSaveTempData.map = this.saveVillageNpc;
f.ColorVerModel.changeSaveTempData.curMaster = this.curNpcMap;
}
};
e.prototype.onShowFoutpeopleEvent = function() {
if (u.ActiveModel.getSaveVillageState()) {
this.saveVillageNpc = f.ColorVerModel.changeSaveTempData.map;
this.curNpcMap = f.ColorVerModel.changeSaveTempData.curMaster;
h.RoleBaseInfo.isMaster = !0;
this.hideNpcMonster(!1);
this.createAllMonster(this.saveVillageNpc);
f.ColorVerModel.changeSaveTempData = {};
}
};
e.prototype.hideNpcMonster = function(t) {
var e = p.getTable("destroy_town");
this.saveVillageNpc = e;
for (var o in e) if (this.scene._currentSceneNpc.hasOwnProperty(o) && (5 == e[o].type || 6 == e[o].type)) {
var i = this.scene._currentSceneNpc[o];
i.active = t;
var n = c.MapUtils.gameCoor2Grid(i.position.x, i.position.y), r = this._grid.getNode(n.x, n.y);
r && (r.walkable = !t);
}
};
e.prototype.createAllMonster = function(t) {
var e = t;
for (var o in e) if (1 == e[o].type || 2 == e[o].type || 3 == e[o].type || 4 == e[o].type) {
var i = e[o], n = l.NpcFactory.createSceneObj({
id: o
});
if (3 == e[o].type) {
var r = d.MadUtilsTS.createRandomNpcData(o);
u.ActiveModel.setFourBadMan(r);
n.getComponent("HumanNpc").updateNpcData(r);
}
n.setPosition(cc.v3(i.stplace[0], i.stplace[1]));
this.curNpcMap[o] = n;
u.ActiveModel.getNpcDeadState(o) && this.curNpcMap.hasOwnProperty(o) && this.curNpcMap[o].getComponent("HumanNpc").changeNpcModel();
this.scene.add2Scene(n);
var a = c.MapUtils.gameCoor2Grid(n.position.x, n.position.y), s = this._grid.getNode(a.x, a.y);
s && (s.walkable = !1);
}
};
e.prototype.killDeadNpc = function(t) {
for (var e = 0; e < t.length; e++) if (this.curNpcMap.hasOwnProperty(t[e])) {
this.curNpcMap[t[e]].getComponent("HumanNpc").changeNpcModel();
u.ActiveModel.saveKillNpc(t[e]);
}
};
e.prototype.cleanUpAllMonster = function() {
for (var t in this.curNpcMap) {
var e = this.curNpcMap[t], o = c.MapUtils.gameCoor2Grid(e.position.x, e.position.y), i = this._grid.getNode(o.x, o.y);
i && (i.walkable = !0);
this.scene.removeFromScene(this.curNpcMap[t]);
}
this.curNpcMap = {};
};
e.prototype.onDestroy = function() {
this.removeEventListeners();
};
return r([ g ], e);
}(cc.Component);
o.SaveVillageScene = m;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../gameconfigs/CFMgr": "CFMgr",
"../../models/ActiveModel": "ActiveModel",
"../../models/ColorVerModel": "ColorVerModel",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../utils/EvName": "EvName",
"../../utils/MadUtilsTS": "MadUtilsTS",
"../helpers/NpcFactory": "NpcFactory",
"../maputils/MapUtils": "MapUtils"
} ],