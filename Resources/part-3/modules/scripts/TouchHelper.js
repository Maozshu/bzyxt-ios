TouchHelper: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ec173oRE/ZBqIWiaGm4HTSi", "TouchHelper");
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
o.TouchHelper = void 0;
var a = t("../../gameconfigs/CFMgr"), s = t("../../core/pathfinding/AStar"), l = t("../../core/pathfinding/PathUtils"), c = t("../../mgrs/GSceneMgr"), p = t("../../models/MultiPlayerModel"), h = t("../../models/UserModel"), u = t("../../utils/EvName"), f = t("../maputils/MapUtils"), d = t("../objects/TouchableObj"), g = t("../../gui/guidUI/GuideMgr"), m = t("../../models/DriverModel"), y = t("../../models/RoleOtherInfo"), v = t("../../models/vos/PlayerInfo"), _ = t("../GSceneMap"), S = t("../../mgrs/LayerMgr"), M = t("../../models/TreasureModel"), I = t("../../models/vos/RoleBaseInfo"), E = t("../../models/SchoolSquareModel"), T = t("../../core/events/MessageCenter"), b = t("../../models/ExploreEventModel"), C = t("../objects/components/Runner"), A = t("../objects/components/PathDrawer"), k = t("../../models/TianJiWuXingModel"), N = t("../objects/components/DirectionIndicator"), R = t("../../models/TaskModel"), D = t("./BFSHelper"), P = t("../objects/components/TrackPathDrawer"), O = cc._decorator, B = O.ccclass, w = O.property, L = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.aimAtSceneObj = !1;
e.out = cc.v3();
e.out2 = cc.v3();
e.out3 = cc.v3();
e._curP = cc.v3();
e._astar = new s.AStar();
e.camera = null;
e.touchLayer = null;
e.scene = null;
e.target = null;
e._desSceneObj = null;
e._tiyunzhEnabled = !1;
e.tendTs = 0;
e.trackPos = null;
e._eventTriggers = {};
e._freezeState = 0;
e.touchStartListener = function(t) {
t.stopPropagation();
T.MessageCenter.dispatch(u.EvName.CLOSE_FIGHT_BTN);
e.scene.player;
e.target = null;
var o = t.getLocation();
e.out2.x = o.x;
e.out2.y = o.y;
e.out2.z = 0;
for (var i = e.getWorldPt(e.out2, e.out), n = e.scene.displayList, r = n.length - 1; r >= 0; --r) {
var a = n[r].getComponent(d.TouchableObj);
if (a && a.hitTest(i) && a.onTouchBegin()) {
e.target = a;
break;
}
}
};
e.touchMoveListener = function(t) {
var o = t.getLocation(), i = cc.v3(0, 0, 0);
i.x = o.x;
i.y = o.y;
i.z = 0;
if (E.SchoolSquareModel.isLGIng) {
var n = e.out2.x - o.x, r = e.out2.y - o.y, a = 0, s = 0;
if (n > 0) {
a -= 6;
r > 0 ? s -= 6 : r < 0 && (s += 6);
} else if (n < 0) {
a += 6;
r > 0 ? s -= 6 : r < 0 && (s += 6);
} else r > 0 ? s -= 6 : r < 0 && (s += 6);
e.scene.cameraBall = cc.v2(-a, -s);
}
};
e.touchEndListener = function(t) {
t.stopPropagation();
if (!(e._freezeState > 0)) {
var o = e.scene.player;
T.MessageCenter.dispatch(u.EvName.CLOSE_FIGHT_BTN);
if ((o || cc.isValid(o, !0)) && o.active) {
T.MessageCenter.dispatch(u.EvName.CLOSE_SPECIAL_BTN);
var i = t.getLocation();
e.out2.x = i.x;
e.out2.y = i.y;
e.out2.z = 0;
var n = e.getWorldPt(e.out2, e.out), r = e.tendTs;
e.tendTs = Date.now();
var a = o.getComponent(N.DirectionIndicator);
if (e.tendTs - r <= 200 && !k.TianJiWuXingModel.isWuXing()) {
var s = e.scene.sceneContainer.convertToNodeSpaceAR(n, e.out), l = f.MapUtils.gameCoor2Grid(o.position.x, o.position.y, e.out2), c = f.MapUtils.gameCoor2Grid(s.x, s.y, e.out3);
if (l.x === c.x && l.y === c.y) return;
e.findEdge(l, c, e._curP);
e._curP.x = Math.floor(e._curP.x);
e._curP.y = Math.floor(e._curP.y);
if (E.SchoolSquareModel.isLGIng) {
e.scene.cameraBall = cc.v2(0, 0);
return;
}
e.movePlayer(e._curP, !1);
e.getComponent(A.PathDrawer).stop();
a.direct(s.x, s.y);
} else {
a.stopDirecting();
e.tackleTouchPoint(n);
}
}
}
};
e.sceneobjTappedListener = function(t) {
t.stopPropagation();
if (!E.SchoolSquareModel.isGetter) {
var o = e.scene.sceneObjDic.get(t.data), i = o.getPosition(e.out2);
if (E.SchoolSquareModel.isLGIng) e.scene.cameraBall = cc.v2(0, 0); else {
var n = e.scene.player;
if (n || cc.isValid(n, !0)) {
n.getComponent(N.DirectionIndicator).stopDirecting();
var r = f.MapUtils.gameCoor2Grid(i.x, i.y, e.out), a = e.scene.grid, s = a.getNode(r.x, r.y), h = s.walkable;
s.walkable = !0;
a.setEndNode(r.x, r.y);
n.getPosition(i);
var g = f.MapUtils.gameCoor2Grid(i.x, i.y, e.out);
a.setStartNode(g.x, g.y);
var m = e.checkIsJumpPath();
if (e._astar.findPath(a, m)) {
e.aimAtSceneObj = !0;
e._desSceneObj = o;
var y = e._astar.path;
if (y) {
if (y.length >= 2) {
y.pop();
y = l.PathUtils.beautifyPath(y, a, m);
}
var v = f.MapUtils.grid2GCenterCoor(y[y.length - 1].x, y[y.length - 1].y, e.out);
7 == c.GSceneMgr.mode && p.MultiPlayerModel.reqMoveMap(v);
var _ = e.getPathPoints(y, v.x, v.y);
if (_) {
var S = n.getComponent(C.Runner), M = n.getComponent(N.DirectionIndicator), I = e._desSceneObj.getComponent(d.TouchableObj);
e.getComponent(P.TrackPathDrawer).stop();
var k = e;
S.headTo(v.x, v.y, _).then(function() {
M.stopDirecting();
if (e.aimAtSceneObj) {
e.aimAtSceneObj = !1;
var t = e._desSceneObj.getPosition(e.out);
S.orientTo(t.x, t.y);
I && I.reaction();
}
b.ExploreEventModel.isExplore && T.MessageCenter.dispatch(u.EvName.SHOW_EXPLORE_BTN);
k.drawTrackPath();
});
var R = e.getComponent(A.PathDrawer);
R.stop();
R.drawPath(_, n);
e.partnersMove({
x: v.x,
y: v.y
});
e.followerMove({
x: v.x,
y: v.y
});
}
}
}
s.walkable = h;
}
}
}
};
return e;
}
e.prototype.findEdge = function(t, e, o) {
var i = f.MapUtils.mapWidth - 1, n = f.MapUtils.mapHeight - 1, r = (e.y - t.y) / (e.x - t.x), a = ((e.x > t.x ? i : 0) - t.x) * r + t.y;
if (a >= 0 && a <= n) {
o.x = e.x > t.x ? i : 0;
o.y = a;
} else {
var s = ((e.y > t.y ? n : 0) - t.y) / r + t.x;
o.x = s;
o.y = e.y > t.y ? n : 0;
}
};
e.prototype.onLoad = function() {
this.camera = S.LayerMgr.camera;
g.GuideMgr.addGuidePage(this);
try {
if (cc.sys.localStorage.getItem(I.RoleBaseInfo.roleID + "trmapID")) {
var t = parseInt(JSON.parse(cc.sys.localStorage.getItem(I.RoleBaseInfo.roleID + "trmapID")));
M.TreasureModel.trmapID = t;
} else M.TreasureModel.trmapID = 0;
} catch (t) {
M.TreasureModel.trmapID = 0;
}
};
e.prototype.enableTouch = function() {
this.touchLayer.on(cc.Node.EventType.TOUCH_START, this.touchStartListener, this);
this.touchLayer.on(cc.Node.EventType.TOUCH_MOVE, this.touchMoveListener, this);
this.touchLayer.on(cc.Node.EventType.TOUCH_END, this.touchEndListener, this);
};
e.prototype.disableTouch = function() {
this.touchLayer.off(cc.Node.EventType.TOUCH_START, this.touchStartListener, this);
this.touchLayer.off(cc.Node.EventType.TOUCH_MOVE, this.touchMoveListener, this);
this.touchLayer.off(cc.Node.EventType.TOUCH_END, this.touchEndListener, this);
};
e.prototype.enablesceneobjTapped = function() {
this.scene.sceneContainer.on(u.EvName.SCENEOBJ_TAPPED, this.sceneobjTappedListener, this);
};
e.prototype.disableSceneobjTapped = function() {
this.scene.sceneContainer.off(u.EvName.SCENEOBJ_TAPPED, this.sceneobjTappedListener, this);
};
e.prototype.setMovable = function(t) {
if (t) {
this._freezeState--;
this._freezeState < 0 && (this._freezeState = 0);
} else this._freezeState++;
};
e.prototype.start = function() {
var t = this;
this.scene.sceneContainer.on(u.EvName.SCENEOBJ_TAPPED, this.sceneobjTappedListener, this);
this.scene.sceneContainer.on(u.EvName.PARTNER_RANDOMMOVE, function(e) {
e.stopPropagation();
var o = t.getComponent("PartnerScene");
if (o) {
var i = e.data, n = 0, r = i.x, a = i.y, s = i.pId, l = i.free > 0;
i.id && (n = i.id);
o.partnerRandomMove(r, a, s, n, l);
}
}, this);
this.scene.sceneContainer.on(u.EvName.CALL_BUTlER_FOLLOW, function(e) {
e.stopPropagation();
var o = e.data, i = 0, n = o.x, r = o.y, a = t.getComponent("DelegateScene");
o.m && (i = o.m);
a.moveFollower2(n, r, i);
}, this);
this.trackTask();
};
e.prototype.getWorldPt = function(t, e) {
return this.camera.getScreenToWorldPoint(t, e);
};
e.prototype.movePlayer = function(t, e) {
void 0 === e && (e = !0);
T.MessageCenter.dispatch(u.EvName.CLOSE_FIGHT_BTN);
if (!E.SchoolSquareModel.isGetter) {
var o = this.scene.player, i = o.getPosition(this.out2), n = f.MapUtils.gameCoor2Grid(i.x, i.y, this.out2), r = this.scene.grid, a = r.getNode(t.x, t.y), s = a, d = r.getNode(n.x, n.y);
if (a && d != s && (a.walkable || (s = l.PathUtils.findFirstWalkableNode(a, d, r)))) {
if (k.TianJiWuXingModel.isWuXing()) {
var m = f.MapUtils.grid2GCenterCoor(t.x, t.y, this.out), y = k.TianJiWuXingModel.checkGrid(o.getPosition(), m.x, m.y);
if (y) {
i = y;
(s = r.getNode(i.x, i.y)) && s.walkable;
}
}
r.setEndNode(s.x, s.y);
r.setStartNode(n.x, n.y);
if (!g.GuideMgr.checkGuidingState()) {
var v = this.checkIsJumpPath();
if (this._astar.findPath(r, v)) {
if (!a.walkable) {
for (var _ = 0; _ < 2; ++_) this._astar.path.pop();
if (this._astar.path.length <= 0) return;
s = this._astar.path[this._astar.path.length - 1];
}
var S = o.getComponent(C.Runner);
S.runState = this._astar.path.length > 4;
var M = l.PathUtils.beautifyPath(this._astar.path, r, v), I = f.MapUtils.grid2GCenterCoor(s.x, s.y, this.out), R = this.getPathPoints(M, I.x, I.y), D = this;
if (R && R.length > 0) {
this.getComponent(P.TrackPathDrawer).stop();
var O = o.getComponent(N.DirectionIndicator);
k.TianJiWuXingModel.isWuXing() && T.MessageCenter.dispatch(u.EvName.CHANGE_SCENE_MASK, !0);
S.headTo(I.x, I.y, R).then(function() {
O.stopDirecting();
b.ExploreEventModel.isExplore && T.MessageCenter.dispatch(u.EvName.SHOW_EXPLORE_BTN);
k.TianJiWuXingModel.checkMapPos(I.x, I.y);
D.drawTrackPath();
});
e && !k.TianJiWuXingModel.isWuXing() && this.getComponent(A.PathDrawer).drawPath(R, o);
}
this.partnersMove({
x: I.x,
y: I.y
});
this.followerMove({
x: I.x,
y: I.y
});
4 != c.GSceneMgr.mode && 5 != c.GSceneMgr.mode && 7 != c.GSceneMgr.mode && 9 != c.GSceneMgr.mode || k.TianJiWuXingModel.isWuXing() || p.MultiPlayerModel.reqMoveMap(I);
h.UserModel.setPlayerPos(I);
}
}
}
}
};
e.prototype.getPathPoints = function(t, e, o) {
t.length > 1 && t.shift();
if (t.length > 0) {
for (var i = [], n = 0; n < t.length; ++n) {
var r = t[n], a = n == t.length - 1 ? cc.v2(e, o) : f.MapUtils.grid2GCenterCoor(r.x, r.y);
i.push(a);
}
return i;
}
return null;
};
e.prototype.moveMountPlayer = function(t) {
var e = f.MapUtils.gameCoor2Grid(t.x, t.y, this.out), o = this.scene.grid;
if (o) {
var i = this.scene._mountNpc, n = null, r = this.scene.player.getComponent(C.Runner);
if (r.getEndPos()) {
for (var a = f.MapUtils.gameCoor2Grid(r.getEndPos().x, r.getEndPos().y), s = this.checkRunRoute(r.getEndPos(), e, i.x, i.y), c = this.getTriggerAllDotArr(), p = !1, h = !1, u = 0; u < s.length; u++) if ((n = o.getNode(s[u][0], s[u][1])) && n.walkable) {
for (var d = 0; d < c.length; d++) n.x == c[d][0] && n.y == c[d][1] && (p = !0);
n.x == a.x && n.y == a.y && (h = !0);
if (!p && !h) break;
}
if (!n || !n.walkable || !i.active) return;
o.setEndNode(n.x, n.y);
var g = i.getPosition(this.out), y = f.MapUtils.gameCoor2Grid(g.x, g.y, this.out);
o.setStartNode(y.x, y.y);
var v = this.checkIsJumpPath();
if (this._astar.findPath(o, v) && this._astar.path) {
var _ = l.PathUtils.beautifyPath(this._astar.path, o, v), S = f.MapUtils.grid2GCenterCoor(n.x, n.y, this.out), M = this.getPathPoints(_, S.x, S.y);
if (M && M.length > 0) {
i.getComponent(C.Runner).headTo(S.x, S.y, M);
m.DriverModel.setDestPos(n.x, n.y);
this.checkMount();
}
}
}
}
};
e.prototype.checkRunRoute = function(t, e, o, i) {
return Math.abs(t.x - o) > Math.abs(t.y - i) ? t.x - o > 0 ? [ [ e.x - 1, e.y ], [ e.x - 1, e.y + 1 ], [ e.x - 1, e.y - 1 ], [ e.x, e.y + 1 ], [ e.x, e.y + 1 ], [ e.x + 1, e.y ] ] : [ [ e.x + 1, e.y ], [ e.x + 1, e.y + 1 ], [ e.x + 1, e.y - 1 ], [ e.x, e.y + 1 ], [ e.x, e.y + 1 ], [ e.x - 1, e.y ] ] : t.y - i > 0 ? t.x > o ? [ [ e.x, e.y + 1 ], [ e.x - 1, e.y + 1 ], [ e.x - 1, e.y ], [ e.x + 1, e.y + 1 ], [ e.x + 1, e.y ], [ e.x, e.y - 1 ] ] : [ [ e.x, e.y + 1 ], [ e.x + 1, e.y + 1 ], [ e.x + 1, e.y ], [ e.x - 1, e.y + 1 ], [ e.x - 1, e.y ], [ e.x, e.y - 1 ] ] : t.x > o ? [ [ e.x, e.y - 1 ], [ e.x + 1, e.y - 1 ], [ e.x + 1, e.y ], [ e.x - 1, e.y - 1 ], [ e.x - 1, e.y ], [ e.x, e.y + 1 ] ] : [ [ e.x, e.y - 1 ], [ e.x - 1, e.y - 1 ], [ e.x - 1, e.y ], [ e.x - 1, e.y - 1 ], [ e.x - 1, e.y ], [ e.x, e.y + 1 ] ];
};
e.prototype.getTriggerAllDotArr = function() {
for (var t = this.scene.getProtalTriggers(), e = [], o = cc.v2(0, 0), i = 0; i < t.length; i++) {
t[i].getPos(o);
f.MapUtils.gameCoor2Grid(o.x, o.y, o);
e.push([ o.x, o.y ]);
}
return e;
};
e.prototype.partnersMove = function(t) {
var e = this.getComponent("PartnerScene");
e && e.setPartnerEndPos(t);
};
e.prototype.followerMove = function(t) {
var e = this.getComponent("DelegateScene");
e && e.follower && e.follower.setDest(t);
};
e.prototype.checkMount = function() {
var t = this.getComponent("DelegateScene");
t && t.follower && t.follower.checkSetDest();
};
e.prototype.tackleTouchPoint = function(t) {
for (var e = this.target, o = this.scene.displayList, i = o.length - 1; i >= 0; --i) {
var n = o[i].getComponent(d.TouchableObj);
if (n && n.hitTest(t) && n.onTouchEnd()) {
e && e !== n && e.touchCancel();
return;
}
}
if (E.SchoolSquareModel.isLGIng) this.scene.cameraBall = cc.v2(0, 0); else if (E.SchoolSquareModel.sitDown) E.SchoolSquareModel.reqRoleSeatOp(!1, E.SchoolSquareModel.standNpcId); else {
this.aimAtSceneObj = !1;
var r = this.scene.sceneContainer.convertToNodeSpaceAR(t, this.out), a = f.MapUtils.gameCoor2Grid(r.x, r.y, this.out);
this.movePlayer(a);
}
};
e.prototype.checkIsJumpPath = function() {
this._tiyunzhEnabled = this.scene._tiyunzhEnabled;
var t = this._tiyunzhEnabled && v.playerInfo.entity.isFlying;
if (m.DriverModel.getLocationMountState() && m.DriverModel.isMapShowMount()) {
var e = y.RoleOtherInfo.mountObj.e, o = a.getItem(e, "mount");
t = parseInt(o.special) > 0;
}
return t;
};
e.prototype.update = function() {
if (cc.isValid(this.scene.node, !0) && this.scene.player) {
var t = this.scene.player, e = t.getComponent(C.Runner);
if (this.scene._mountNpc) {
this.scene._mountNpc.getComponent(C.Runner).runState = e.runState;
h.UserModel.setPlayerPos(cc.v2(t.position.x, t.position.y));
var o = (this.scene._mountNpc.position.x - t.position.x) * (this.scene._mountNpc.position.x - t.position.x), i = (this.scene._mountNpc.position.y - t.position.y) * (this.scene._mountNpc.position.y - t.position.y);
Math.floor(Math.sqrt(o + i)) >= 240 && this.moveMountPlayer(cc.v3(t.position.x, t.position.y));
}
for (var n in this.scene.elitSceneNpc) {
var r = a.getItem(n, "npc");
if (r && 64 == r.Type) {
var s = this.scene.elitSceneNpc[n], l = (s.position.x - t.position.x) * (s.position.x - t.position.x), c = (s.position.y - t.position.y) * (s.position.y - t.position.y), p = s.getComponent("NPC64");
p || (p = s.getComponent("AreaMaster64"));
var u = !1;
Math.floor(Math.sqrt(l + c)) < 160 && (u = !0);
p.setShowTipState(u);
}
}
}
};
e.prototype.stopDrawTrackPath = function() {
this.getComponent(P.TrackPathDrawer).stop();
this.trackPos = null;
};
e.prototype.trackTask = function() {
this.trackPos = null;
if (!R.TaskModel.pauseTrack) {
"" != R.TaskModel.trackMapId && D.BFSHelper.SearchPath("" + this.scene.id, R.TaskModel.trackMapId) && D.BFSHelper.path.length > 0 ? R.TaskModel.taskMapPath = D.BFSHelper.path : R.TaskModel.taskMapPath = null;
if (0 != R.TaskModel.trackNpcId && this.scene.id == parseInt(R.TaskModel.trackMapId)) {
if (i = this.scene.getAllNPCById(R.TaskModel.trackNpcId)) {
this.trackPos = i.getPosition();
this.drawTrackPath();
return;
}
} else if (R.TaskModel.taskMapPath && R.TaskModel.taskMapPath.length > 0) {
var t = R.TaskModel.taskMapPath[0];
(n = this.scene.getTriggerByMapId(t)) && (this.trackPos = n.getPos());
} else if ("" != R.TaskModel.trackMapId && 0 == D.BFSHelper.path.length) {
var e = a.getItem(R.TaskModel.trackTaskId, "tasknew");
if (0 != e.Fake_FinishNpc && e.Fake_FinishNpc != R.TaskModel.trackNpcId) {
var o = a.getItem(e.Fake_FinishNpc, "npc");
if (o && o.Map > 0) {
D.BFSHelper.SearchPath("" + this.scene.id, o.Map) && D.BFSHelper.path.length > 0 ? R.TaskModel.taskMapPath = D.BFSHelper.path : R.TaskModel.taskMapPath = null;
if (this.scene.id == o.Map) {
var i;
if (i = this.scene.getAllNPCById(e.Fake_FinishNpc)) {
this.trackPos = i.getPosition();
this.drawTrackPath();
return;
}
} else if (R.TaskModel.taskMapPath && R.TaskModel.taskMapPath.length > 0) {
var n;
t = R.TaskModel.taskMapPath[0];
(n = this.scene.getTriggerByMapId(t)) && (this.trackPos = n.getPos());
}
}
}
}
this.drawTrackPath();
}
};
e.prototype.drawTrackPath = function() {
if (this.trackPos) {
var t = this.getComponent(P.TrackPathDrawer), e = this.scene.player, o = f.MapUtils.gameCoor2Grid(this.trackPos.x, this.trackPos.y, this.out), i = this.scene.grid, n = i.getNode(o.x, o.y);
if (n && null != e && e.active && !e.getComponent(C.Runner).isMoving) {
var r = n.walkable;
n.walkable = !0;
i.setEndNode(o.x, o.y);
var a = e.getPosition(this.out), s = f.MapUtils.gameCoor2Grid(a.x, a.y, this.out);
i.setEndNode(n.x, n.y);
i.setStartNode(s.x, s.y);
if (this._astar.findPath(i, !1)) {
var c = this._astar.path;
if (c) {
if (c.length >= 2) {
c.pop();
c = l.PathUtils.beautifyPath(c, i, !1);
}
var p = this.getPathPoints(c, this.trackPos.x, this.trackPos.y);
p && p.length > 0 && t.drawPath(p, e);
}
}
n.walkable = r;
}
}
};
e.prototype.onDestroy = function() {
cc.isValid(this.touchLayer, !0) && this.touchLayer.targetOff(this);
this.node.targetOff(this);
this.stopDrawTrackPath();
T.MessageCenter.removeAll(this);
};
r([ w(cc.Node) ], e.prototype, "touchLayer", void 0);
r([ w(_.GSceneMap) ], e.prototype, "scene", void 0);
return r([ B ], e);
}(cc.Component);
o.TouchHelper = L;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../core/pathfinding/AStar": "AStar",
"../../core/pathfinding/PathUtils": "PathUtils",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gui/guidUI/GuideMgr": "GuideMgr",
"../../mgrs/GSceneMgr": "GSceneMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"../../models/DriverModel": "DriverModel",
"../../models/ExploreEventModel": "ExploreEventModel",
"../../models/MultiPlayerModel": "MultiPlayerModel",
"../../models/RoleOtherInfo": "RoleOtherInfo",
"../../models/SchoolSquareModel": "SchoolSquareModel",
"../../models/TaskModel": "TaskModel",
"../../models/TianJiWuXingModel": "TianJiWuXingModel",
"../../models/TreasureModel": "TreasureModel",
"../../models/UserModel": "UserModel",
"../../models/vos/PlayerInfo": "PlayerInfo",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../utils/EvName": "EvName",
"../GSceneMap": "GSceneMap",
"../maputils/MapUtils": "MapUtils",
"../objects/TouchableObj": "TouchableObj",
"../objects/components/DirectionIndicator": "DirectionIndicator",
"../objects/components/PathDrawer": "PathDrawer",
"../objects/components/Runner": "Runner",
"../objects/components/TrackPathDrawer": "TrackPathDrawer",
"./BFSHelper": "BFSHelper"
} ],