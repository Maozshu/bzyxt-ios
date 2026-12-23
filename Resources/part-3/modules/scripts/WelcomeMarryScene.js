WelcomeMarryScene: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "374bbU8oUREuYfj7mSHSEvh", "WelcomeMarryScene");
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
o.WelcomeMarryScene = void 0;
var a = t("../../gameconfigs/CFMgr"), s = t("../../core/events/MessageCenter"), l = t("../../models/TeamModel"), c = t("../../core/pathfinding/PathUtils"), p = t("../../utils/EvName"), h = t("../maputils/MapUtils"), u = t("../helpers/NpcFactory"), f = t("../../models/WedHouseModel"), d = cc._decorator.ccclass, g = function(t) {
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
e.robberNpc = null;
e.robberManAy = [ 2201, 2202, 2203, 2204, 2205, 2206, 2207, 2208, 2209 ];
e.wifeNpc = null;
e.wifePartnerID = 0;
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
l.TeamModel.setCurrentPath(0);
this.addEventListeners();
};
e.prototype.addEventListeners = function() {
s.MessageCenter.on(p.EvName.ROBBER_MAN_EVENT, this.addRobberMan, this);
s.MessageCenter.on(p.EvName.DELETE_ROBBER_EVENT, this.deleteRobberNpc, this);
s.MessageCenter.on(p.EvName.MOVE_WELCOME_TEAM, this.moveWelcomeNpc, this);
s.MessageCenter.on(p.EvName.CLEAR_TEAM_EVENT, this.cleanTeamNpc, this);
s.MessageCenter.on(p.EvName.DELETE_WIFE_EVENT, this.deleteWifeNpc, this);
s.MessageCenter.on(p.EvName.CHANGE_MARRY_WIFE, this.changeMarryWife, this);
};
e.prototype.removeEventListeners = function() {
s.MessageCenter.off(p.EvName.ROBBER_MAN_EVENT, this.addRobberMan, this);
s.MessageCenter.off(p.EvName.DELETE_ROBBER_EVENT, this.deleteRobberNpc, this);
s.MessageCenter.off(p.EvName.MOVE_WELCOME_TEAM, this.moveWelcomeNpc, this);
s.MessageCenter.off(p.EvName.CLEAR_TEAM_EVENT, this.cleanTeamNpc, this);
s.MessageCenter.off(p.EvName.DELETE_WIFE_EVENT, this.deleteWifeNpc, this);
s.MessageCenter.off(p.EvName.CHANGE_MARRY_WIFE, this.changeMarryWife, this);
};
e.prototype.addRobberMan = function(t, e) {
var o = l.TeamModel.getWelcomeMarryId();
if (o > 0) {
var i = this.getRobberNpcId(o, e), n = l.TeamModel.getMovePosition(), r = u.NpcFactory.createSceneObj({
id: i
});
r.setPosition(cc.v3(parseInt(n.x) + 50, parseInt(n.y) - 50));
this.scene.add2Scene(r);
this.robberNpc = r;
}
};
e.prototype.getRobberNpcId = function(t, e) {
var o = a.getItem(t, "npc").jineng, i = 0;
o[1] <= 100 ? i = 0 : o[1] > 100 && o[1] <= 200 ? i = 1 : o[1] > 200 && (i = 2);
return this.robberManAy[3 * i + e];
};
e.prototype.deleteRobberNpc = function() {
if (this.robberNpc) {
this.scene.removeFromScene(this.robberNpc);
this.robberNpc = null;
}
};
e.prototype.setMarryWife = function(t) {
this.wifeNpc = t;
};
e.prototype.deleteWifeNpc = function() {
if (f.WedHouseModel.wifeNpc && cc.isValid(f.WedHouseModel.wifeNpc)) {
var t = h.MapUtils.gameCoor2Grid(f.WedHouseModel.wifeNpc.position.x, f.WedHouseModel.wifeNpc.position.y), e = this.scene._grid.getNode(t.x, t.y);
e && (e.walkable = !0);
this.scene.removeFromScene(f.WedHouseModel.wifeNpc);
f.WedHouseModel.wifeNpc = null;
}
this.wifePartnerID > 0 && (this.wifePartnerID = 0);
};
e.prototype.cleanTeamNpc = function() {
if (this.scene.welcomeTeam) {
this.scene.removeFromScene(this.scene.welcomeTeam);
this.scene.welcomeTeam = null;
}
this.scene.player.active = !0;
};
e.prototype.moveWelcomeNpc = function() {
var t = l.TeamModel.getMoveNextPosition();
this.moveWelcomeTeam(t);
};
e.prototype.moveWelcomeTeam = function(t) {
var e = h.MapUtils.gameCoor2Grid(t.x, t.y), o = this._grid.getNode(e.x, e.y);
if (o && o.walkable && this.scene.welcomeTeam) {
this._grid.setEndNode(e.x, e.y);
var i = h.MapUtils.gameCoor2Grid(this.scene.welcomeTeam.position.x, this.scene.welcomeTeam.position.y);
this._grid.setStartNode(i.x, i.y);
if (this._astar.findPath(this._grid, !0)) {
var n = c.PathUtils.beautifyPath(this._astar.path, this._grid, !0), r = h.MapUtils.grid2GCenterCoor(o.x, o.y), a = this.touchHelper.getPathPoints(n, r.x, r.y);
a && a.length > 0 && this.scene.welcomeTeam.getComponent("Runner").headTo(r.x, r.y, a);
}
}
};
e.prototype.changeMarryWife = function(t, e) {
var o = f.WedHouseModel.wifeNpc, i = {
x: 0,
y: 0
};
if (o) {
i.x = o.position.x;
i.y = o.position.y;
var n = h.MapUtils.gameCoor2Grid(o.position.x, o.position.y), r = this.scene._grid.getNode(n.x, n.y);
r && (r.walkable = !0);
this.scene.removeFromScene(o);
f.WedHouseModel.wifeNpc = null;
this.wifePartnerID = e.partnerID;
this.addNewWifeRole(this.wifePartnerID, i);
}
};
e.prototype.addNewWifeRole = function(t, e) {
var o = this.scene.getComponent("PartnerScene");
return o ? o.addPartnerNpc(t, e.x, e.y) : Promise.resolve();
};
e.prototype.onDestroy = function() {
f.WedHouseModel.wifeNpc = null;
this.removeEventListeners();
};
return r([ d ], e);
}(cc.Component);
o.WelcomeMarryScene = g;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../core/pathfinding/PathUtils": "PathUtils",
"../../gameconfigs/CFMgr": "CFMgr",
"../../models/TeamModel": "TeamModel",
"../../models/WedHouseModel": "WedHouseModel",
"../../utils/EvName": "EvName",
"../helpers/NpcFactory": "NpcFactory",
"../maputils/MapUtils": "MapUtils"
} ],