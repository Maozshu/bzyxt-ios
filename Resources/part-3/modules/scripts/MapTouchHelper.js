MapTouchHelper: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8ffeekFgSxIz4Von19q83hB", "MapTouchHelper");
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
o.MapTouchHelper = void 0;
var a = t("../../gameconfigs/CFMgr"), s = t("../../core/events/MessageCenter"), l = t("../../core/pathfinding/AStar"), c = t("../../core/pathfinding/PathUtils"), p = t("../../gamescenes/objects/TouchableObj"), h = t("../../mgrs/GSceneMgr"), u = t("../../models/DriverModel"), f = t("../../models/MultiPlayerModel"), d = t("../../models/RoleOtherInfo"), g = t("../../models/UserModel"), m = t("../../utils/EvName"), y = t("../guidUI/GuideMgr"), v = t("./MiniMapScene"), _ = t("../../mgrs/LayerMgr"), S = t("../../gamescenes/objects/components/PathDrawer"), M = t("../../utils/LayerMask"), I = cc._decorator, E = I.ccclass, T = I.property, b = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.scene = null;
e.aimAtSceneObj = !1;
e.out = cc.v3();
e._astar = new l.AStar();
e.touchLayer = null;
e._startP = cc.v2();
e.out2 = cc.v3();
e.target = null;
e._desSceneObj = null;
e._tiyunzhEnabled = !1;
e.camera = null;
return e;
}
e.prototype.movePlayer = function(t, e) {
var o = this.scene.gameCoor2Grid(t, e), i = this.scene.grid, n = this.scene.player;
if (n) {
var r = n.getPosition(this.out), a = i.getNode(o.x, o.y), l = a, p = this.scene.gameCoor2Grid(r.x, r.y, this.out), u = i.getNode(p.x, p.y);
if (l && (l.walkable || (l = c.PathUtils.findFirstWalkableNode(l, u, i)))) {
i.setEndNode(o.x, o.y);
i.setStartNode(p.x, p.y);
if (!y.GuideMgr.checkGuidingState()) {
var d = this.checkIsJumpPath();
if (this._astar.findPath(i, d)) {
if (!a.walkable) {
for (var g = 0; g < 2; ++g) this._astar.path.pop();
if (this._astar.path.length <= 0) return;
l = this._astar.path[this._astar.path.length - 1];
}
var v = c.PathUtils.beautifyPath(this._astar.path, i, d), _ = this.scene.grid2GCenterCoor(l.x, l.y, this.out), I = this.getPathPoints(v, _.x, _.y), E = n.getComponent("Runner");
if (I && I.length > 0) {
E.headTo(_.x, _.y, I);
this.getComponent(S.PathDrawer).drawPath(I, n, M.LayerMask.default);
}
s.MessageCenter.dispatch(m.EvName.MOVE_ON_BIG_MAP, o);
4 != h.GSceneMgr.mode && 5 != h.GSceneMgr.mode && 7 != h.GSceneMgr.mode || f.MultiPlayerModel.reqMoveMap(_);
}
}
}
}
};
e.prototype.touchStartListener = function(t) {
this._startP = t.getLocation();
this.out2.x = this._startP.x;
this.out2.y = this._startP.y;
this.out2.z = 0;
var e = this.camera.getScreenToWorldPoint(this.out2);
this.out = cc.v3(e.x, e.y);
var o = this.scene._displayList, i = o.length;
this.target = null;
for (var n = i - 1; n >= 0; --n) {
var r = o[n].getComponent(p.TouchableObj);
if (r && r.hitTest(this.out2) && r.onTouchBegin()) {
this.target = r;
break;
}
}
};
e.prototype.touchEndListener = function(t) {
var e = this.target;
this.target && (this.target = null);
var o = t.getLocation();
if (Math.abs(o.y - this._startP.y) <= 1) {
this.out2.x = o.x;
this.out2.y = o.y;
this.out2.z = 0;
var i = this.getMapPt(this.out2), n = this.scene._displayList, r = n.length;
this.target = null;
for (var a = r - 1; a >= 0; --a) {
var s = n[a].getComponent(p.TouchableObj);
if (s && s.hitTest(this.out2) && s.onTouchEnd()) {
e && e !== s && e.touchCancel();
return;
}
}
this.aimAtSceneObj = !1;
this.movePlayer(i.x, i.y);
}
};
e.prototype.sceneobjTappedListener = function(t) {
t.stopPropagation();
var e = this.scene.player;
if (e) {
var o = this.scene.sceneObjDic.get(t.data), i = o.getPosition(this.out2), n = this.scene.gameCoor2Grid(i.x, i.y, this.out), r = this.scene.grid, a = r.getNode(n.x, n.y), s = a.walkable;
a.walkable = !0;
r.setEndNode(n.x, n.y);
e.getPosition(i);
var l = this.scene.gameCoor2Grid(i.x, i.y, this.out), p = g.UserModel.player;
r.setStartNode(l.x, l.y);
var h = this.checkIsJumpPath();
if (this._astar.findPath(r)) {
this.aimAtSceneObj = !0;
this._desSceneObj = o;
var u = this._astar.path;
if (u) {
if (u.length >= 2) {
u.pop();
u = c.PathUtils.beautifyPath(u, r, h);
}
var f = this.scene.grid2GCenterCoor(u[u.length - 1].x, u[u.length - 1].y, this.out), d = this.getPathPoints(u, f.x, f.y);
e.getComponent("Runner").headTo(f.x, f.y, d);
d && d.length && this.getComponent(S.PathDrawer).drawPath(d, e, M.LayerMask.default);
var m = u.slice(0), y = this.getPathPoints(m, f.x, f.y);
p.getComponent("Runner").headTo(f.x, f.y, y);
}
}
a.walkable = s;
}
};
e.prototype.onLoad = function() {
y.GuideMgr.addGuidePage(this, this.name);
this.camera = _.LayerMgr.camera;
this.touchLayer = this.scene.touchLayer;
this.touchLayer.on(cc.Node.EventType.TOUCH_START, this.touchStartListener, this);
this.touchLayer.on(cc.Node.EventType.TOUCH_END, this.touchEndListener, this);
this.scene.sceneContainer.on(m.EvName.SCENEOBJ_TAPPED, this.sceneobjTappedListener, this);
};
e.prototype.getMapPt = function(t) {
var e = cc.view.getVisibleSize(), o = this.scene.surfacelayer, i = this.scene.endScale;
return cc.v3((t.x - this.scene.node.position.x - (e.width / 2 + o.position.x)) / i, (t.y - (e.height / 2 - .06 * e.height + o.position.y)) / i);
};
e.prototype.checkIsJumpPath = function() {
this._tiyunzhEnabled = this.scene._tiyunzhEnabled;
var t = this._tiyunzhEnabled && g.UserModel.entity.isFlying;
if (u.DriverModel.getLocationMountState() && u.DriverModel.isMapShowMount()) {
var e = d.RoleOtherInfo.mountObj.e, o = a.getItem(e, "mount");
t = parseInt(o.special) > 0;
}
return t;
};
e.prototype.getPathPoints = function(t, e, o) {
t.length > 1 && t.shift();
if (t.length > 0) {
for (var i = [], n = 0; n < t.length; ++n) {
var r = t[n], a = n == t.length - 1 ? cc.v2(e, o) : this.scene.grid2GCenterCoor(r.x, r.y, cc.v2());
i.push(a);
}
return i;
}
return null;
};
e.prototype.onDestroy = function() {
cc.isValid(this.touchLayer) && this.touchLayer.targetOff(this);
this.node.targetOff(this);
y.GuideMgr.deleteGuidePage(this.name);
};
r([ T(v.MiniMapScene) ], e.prototype, "scene", void 0);
return r([ E ], e);
}(cc.Component);
o.MapTouchHelper = b;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../core/pathfinding/AStar": "AStar",
"../../core/pathfinding/PathUtils": "PathUtils",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gamescenes/objects/TouchableObj": "TouchableObj",
"../../gamescenes/objects/components/PathDrawer": "PathDrawer",
"../../mgrs/GSceneMgr": "GSceneMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"../../models/DriverModel": "DriverModel",
"../../models/MultiPlayerModel": "MultiPlayerModel",
"../../models/RoleOtherInfo": "RoleOtherInfo",
"../../models/UserModel": "UserModel",
"../../utils/EvName": "EvName",
"../../utils/LayerMask": "LayerMask",
"../guidUI/GuideMgr": "GuideMgr",
"./MiniMapScene": "MiniMapScene"
} ],