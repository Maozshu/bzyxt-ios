DartCarScene: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "044aa3MVHRJxYtwnLOLhfL/", "DartCarScene");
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
o.DartCarScene = void 0;
var a = t("../../core/events/MessageCenter"), s = t("../../core/pathfinding/PathUtils"), l = t("../../models/DartModel"), c = t("../../models/NewAdventureModel"), p = t("../../utils/EvName"), h = t("../helpers/NpcFactory"), u = t("../maputils/MapUtils"), f = cc._decorator.ccclass, d = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.scene = null;
e.touchHelper = null;
e._astar = null;
e._grid = null;
return e;
}
e.prototype.onLoad = function() {
this.scene = this.getComponent("GSceneMap");
this.touchHelper = this.getComponent("TouchHelper");
if (this.scene) {
this._grid = this.scene.grid;
this._astar = this.touchHelper._astar;
}
this.addEventListeners();
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(p.EvName.START_DART_EVENT, this.judgeOrDartCarEvent, this);
a.MessageCenter.on(p.EvName.REMOVE_CLEAR_MONSTER, this.removeClearMonster, this);
a.MessageCenter.on(p.EvName.OVER_DARTCARD_TASK, this.overDartCardTask, this);
a.MessageCenter.on(p.EvName.NEW_ADVTURE_EVENT, this.clearMasterNpc, this);
a.MessageCenter.on(p.EvName.DART_CARD_END_FINISH, this.dartCardEndFinish, this);
a.MessageCenter.on(p.EvName.DELETE_DART_CARD_NPC, this.delectDartCartNpc, this);
a.MessageCenter.on(p.EvName.DART_MOVE_EVENT, this.onDartMoveEvent, this);
a.MessageCenter.on(p.EvName.PRODUCE_MONSTER_EVENT, this.onProduceMonsterEvent, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(p.EvName.START_DART_EVENT, this.judgeOrDartCarEvent, this);
a.MessageCenter.off(p.EvName.REMOVE_CLEAR_MONSTER, this.removeClearMonster, this);
a.MessageCenter.off(p.EvName.OVER_DARTCARD_TASK, this.overDartCardTask, this);
a.MessageCenter.off(p.EvName.NEW_ADVTURE_EVENT, this.clearMasterNpc, this);
a.MessageCenter.off(p.EvName.DART_CARD_END_FINISH, this.dartCardEndFinish, this);
a.MessageCenter.off(p.EvName.DELETE_DART_CARD_NPC, this.delectDartCartNpc, this);
a.MessageCenter.off(p.EvName.DART_MOVE_EVENT, this.onDartMoveEvent, this);
a.MessageCenter.off(p.EvName.PRODUCE_MONSTER_EVENT, this.onProduceMonsterEvent, this);
};
e.prototype.start = function() {};
e.prototype.createEndDart = function() {
var t = h.NpcFactory.createSceneObj({
id: 3002
});
t.setPosition(cc.v3(l.DartModel.getCurrentMonsterPox().x - 230, l.DartModel.getCurrentMonsterPox().y));
this.scene.add2Scene(t);
l.DartModel.masterMap[3002] = t;
};
e.prototype.judgeOrDartCarEvent = function() {
if (l.DartModel.getDartState()) for (var t in l.DartModel.dartCardPos) {
var e = h.NpcFactory.createSceneObj({
id: t
});
e.setPosition(cc.v3(l.DartModel.dartCardPos[t].x, l.DartModel.dartCardPos[t].y));
this.scene.add2Scene(e);
var o = u.MapUtils.gameCoor2Grid(l.DartModel.dartCardPos[t].x, l.DartModel.dartCardPos[t].y), i = this.scene._grid.getNode(o.x, o.y);
i && (i.walkable = !1);
l.DartModel.dartCardNpc.push(e);
}
};
e.prototype.onDartMoveEvent = function() {
var t = l.DartModel.getDartCardPathPox();
this.moveDartCard(t);
};
e.prototype.onProduceMonsterEvent = function() {
l.DartModel.currentIdx < l.DartModel.getPathPosition().length - 1 ? l.DartModel.enterDartEvent() : this.createEndDart();
};
e.prototype.moveDartCard = function(t) {
var e = u.MapUtils.gameCoor2Grid(t.x, t.y), o = this._grid.getNode(e.x, e.y);
if (o && o.walkable && this.scene.dartCard) {
this._grid.setEndNode(e.x, e.y);
var i = u.MapUtils.gameCoor2Grid(this.scene.dartCard.position.x, this.scene.dartCard.position.y);
this._grid.setStartNode(i.x, i.y);
if (this._astar.findPath(this._grid, !0)) {
var n = s.PathUtils.beautifyPath(this._astar.path, this._grid, !0), r = u.MapUtils.grid2GCenterCoor(o.x, o.y), a = this.scene.dartCard.getComponent("Runner"), l = this.touchHelper.getPathPoints(n, r.x, r.y);
a.headTo(r.x, r.y, l);
}
}
};
e.prototype.removeClearMonster = function() {
this.deleteMonster();
};
e.prototype.overDartCardTask = function() {
this.deleteMonster();
this.deleteDartCard();
this.clearDartCard();
l.DartModel.destroy();
c.NewAdventureModel.reqAwards(1007);
};
e.prototype.clearDartCard = function() {
this.scene.dartCard && this.scene.removeFromScene(this.scene.dartCard);
this.scene.dartCard = null;
};
e.prototype.clearMasterNpc = function() {
this.deleteMonster();
this.deleteDartCard();
this.clearDartCard();
l.DartModel.destroy();
};
e.prototype.dartCardEndFinish = function() {
this.deleteMonster();
this.deleteDartCard();
this.clearDartCard();
l.DartModel.destroy();
c.NewAdventureModel.reqAwards(1008);
};
e.prototype.delectDartCartNpc = function() {
this.deleteDartCard();
};
e.prototype.deleteDartCard = function() {
if (l.DartModel.dartCardNpc) for (var t = 0; t < l.DartModel.dartCardNpc.length; t++) l.DartModel.dartCardNpc[t] && this.scene.removeFromScene(l.DartModel.dartCardNpc[t]);
l.DartModel.dartCardNpc = [];
};
e.prototype.deleteMonster = function() {
var t = [], e = c.NewAdventureModel.adventureMap;
e.hasOwnProperty("remain") && (t = e.remain);
for (var o in l.DartModel.masterMap) if (t.indexOf(parseInt(o)) < 0 && l.DartModel.masterMap[o]) {
this.scene.removeFromScene(l.DartModel.masterMap[o]);
delete l.DartModel.masterMap[o];
}
l.DartModel.masterMap = {};
};
e.prototype.onDestroy = function() {
l.DartModel.dartCardNpc = [];
this.removeEventListeners();
};
return r([ f ], e);
}(cc.Component);
o.DartCarScene = d;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../core/pathfinding/PathUtils": "PathUtils",
"../../models/DartModel": "DartModel",
"../../models/NewAdventureModel": "NewAdventureModel",
"../../utils/EvName": "EvName",
"../helpers/NpcFactory": "NpcFactory",
"../maputils/MapUtils": "MapUtils"
} ],