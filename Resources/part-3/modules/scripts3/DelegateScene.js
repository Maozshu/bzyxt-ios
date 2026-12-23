DelegateScene: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "99cc3dq9Z5FLbMMQ9u7MOx9", "DelegateScene");
var i, s = this && this.__extends || (i = function(t, e) {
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
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/pathfinding/PathUtils"), c = t("../../../scripts/gamescenes/maputils/MapUtils"), p = t("../../../scripts/gamescenes/objects/components/Runner"), l = t("../../../scripts/utils/EvName"), h = t("../../mgrs3/DelegateMgr"), u = t("../objects3/Butler"), d = t("../../../scripts/mgrs/GSceneMgr"), g = t("../../../scripts/mgrs/TimeMgr"), m = t("../../../scripts/gameconfigs/LangMgr"), f = t("../../../scripts/gameconfigs/CFMgr"), y = t("../../model3/DelegateModel"), v = t("../../../scripts/models/MarryModel"), _ = t("../../../scripts/models/DartModel"), M = t("../../../scripts/gamescenes/helpers/ObjParseHelper"), C = t("../objects3/FollowButler"), I = t("../../../scripts/models/DriverModel"), b = t("../../../scripts/models/UserModel"), N = cc._decorator.ccclass, T = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.scene = null;
e.butler = null;
e.butlerNode = null;
e.butlerStartPos = cc.v2(0, 0);
e.trackPos = null;
e._astar = null;
e._grid = null;
e.touchHelper = null;
e.addRepeat = !1;
e.isComAct = !1;
e.mapIndex = -1;
e.ratio = 0;
e.targetNpcPos = !0;
e.pathArr = [];
e.timeArr = [];
e.dotPosArr = [];
e.backTime = 0;
e.createTime = 0;
e.counter = 0;
e.out = cc.v2();
e.follower = null;
e.followerNode = null;
e.multiFollowerMap = {};
e.mapHeight = 38;
e.tileHeight = 70;
return e;
}
e.prototype.onLoad = function() {
this.scene = this.getComponent("GSceneMap");
this.touchHelper = this.getComponent("TouchHelper");
if (this.scene) {
this._grid = this.scene.grid;
this._astar = this.touchHelper._astar;
}
1e3 == this.scene.id && y.DelegateModel.bigMapDataUpdate(c.MapUtils.mapHeight, c.MapUtils.tileHeight);
this.addEventListener();
};
e.prototype.start = function() {
this.addFollower();
1008 == this.scene.id && y.DelegateModel.noticeEvilData && y.DelegateModel.createEvilActive();
1008 == this.scene.id && _.DartModel.dartData && _.DartModel.setOpenDart(_.DartModel.dartData);
if (y.DelegateModel.isLogin) y.DelegateModel.isLogin = !1; else {
var t = y.DelegateModel.taskArr;
if (t && !(t.length <= 0)) {
if (h.DelegateMgr.isWorking) {
h.DelegateMgr.isStart = !1;
this.checkSceneId();
} else {
if (h.DelegateMgr.isAward) return;
this.checkSceneId();
}
this.addRepeat = !1;
this.unschedule(this.changeRepeat);
}
}
};
e.prototype.addEventListener = function() {
r.MessageCenter.on(l.EvName.START_DELEGATE_EVENT, this.onStartDelegate, this);
r.MessageCenter.on(l.EvName.ADD_BUTLER_NPC_TO_SCENE, this.onAddButlerNpc2Scene, this);
r.MessageCenter.on(l.EvName.DELEGATE_CHECK_AUTO_DISPATCH, this.onCheckAutoDispatch, this);
r.MessageCenter.on(l.EvName.CALL_HELPER_EVENT, this.onCallHelperFollow, this);
r.MessageCenter.on(l.EvName.STOP_PLAYER, this.onStopPlayer, this);
r.MessageCenter.on(l.EvName.FORCE_DISPATCH, this.onForceDispatch, this);
};
e.prototype.removeEventListener = function() {
r.MessageCenter.off(l.EvName.START_DELEGATE_EVENT, this.onStartDelegate, this);
r.MessageCenter.off(l.EvName.ADD_BUTLER_NPC_TO_SCENE, this.onAddButlerNpc2Scene, this);
r.MessageCenter.off(l.EvName.DELEGATE_CHECK_AUTO_DISPATCH, this.onCheckAutoDispatch, this);
r.MessageCenter.off(l.EvName.CALL_HELPER_EVENT, this.onCallHelperFollow, this);
r.MessageCenter.off(l.EvName.STOP_PLAYER, this.onStopPlayer, this);
r.MessageCenter.off(l.EvName.FORCE_DISPATCH, this.onForceDispatch, this);
};
e.prototype.onForceDispatch = function() {
this.updateData();
var t = d.GSceneMgr.getCurSceneID();
if (0 != this.pathArr.length && t == this.pathArr[0][0]) {
this.mapIndex = 0;
this.addBultertoScene(0);
}
};
e.prototype.onStopPlayer = function() {
if (this.follower) {
var t = this.scene.player;
if (t) {
var e = t.getPosition(this.out);
this.follower.setDest({
x: e.x,
y: e.y
});
}
}
};
e.prototype.onStartDelegate = function() {
y.DelegateModel.isCurButlerFollowing() && this.removeFollower();
this.checkSceneId();
};
e.prototype.onCallHelperFollow = function() {
var t;
if (y.DelegateModel.followId > 0 && y.DelegateModel.canShowFollower()) {
t = 6003144;
this.addFollower();
} else {
t = 6002411;
this.removeFollower();
}
h.DelegateMgr.showChangeLayer(t);
};
e.prototype.onCheckAutoDispatch = function() {
if (this.scene.objectlayer.getChildByName("Butler")) {
for (var t = !1, e = y.DelegateModel.helperId, o = f.getItem(e, "helper").locate.split("|"), i = 0; i < o.length; i++) {
var s = o[i].split(",");
if (this.scene.id != y.DelegateModel.curSceneID && this.scene.id == s[0]) {
t = !0;
break;
}
}
t && h.DelegateMgr.removeButlerFromScene();
var n = this.checkText(h.DelegateMgr.curTaskType), r = m.getText("6000364").replace(/\[1\]/, m.getText(n));
h.DelegateMgr.strLabel = r;
}
};
e.prototype.updateData = function() {
this.pathArr = h.DelegateMgr.pathArr;
this.timeArr = h.DelegateMgr.allTimeArr;
this.dotPosArr = h.DelegateMgr.dotPos;
this.backTime = h.DelegateMgr.getAllTime();
};
e.prototype.changeRepeat = function() {
this.addRepeat = !1;
};
e.prototype.onAddButlerNpc2Scene = function() {
h.DelegateMgr.removeButlerFromScene();
if (v.MarryModel.houseMap.hasOwnProperty(this.scene.id)) for (var t = y.DelegateModel.helperId, e = f.getItem(t, "helper").locate.split("|"), o = 0; o < e.length; o++) {
var i = e[o].split(",");
if (i[0] == this.scene.id) {
var s = h.DelegateMgr.getButlerNode();
s.setPosition(i[1], i[2]);
var n = s.getComponent("Butler");
n.getComponent(p.Runner).pause();
h.DelegateMgr.butlerStartPos = s.getPosition();
this.scene.objectlayer && (this.scene.objectlayer.getChildByName("Butler") || this.scene.add2Scene(s));
n.changeState("stand");
break;
}
}
};
e.prototype.checkSceneId = function() {
var t = this, e = (g.TimeMgr.getSTimestamp() - h.DelegateMgr.startT) / 1e3, o = e, i = 0, s = d.GSceneMgr.getCurSceneID();
this.updateData();
if (0 == this.pathArr.length) return this.checkBackPot();
this.addRepeat && this.scheduleOnce(function() {
t.changeRepeat();
}, 1);
for (var n = 0; n < this.timeArr[0].length; n++) {
if (e - this.timeArr[0][n] < 0) {
i = this.pathArr[0][n];
this.mapIndex = n;
break;
}
this.mapIndex == this.pathArr[1] && (this.timeArr[2] -= e);
e -= this.timeArr[0][n];
}
i == s ? this.addBultertoScene(e) : this.checkBulterToSceneTimeFunc(e);
this.backHomeCreateButler(o);
};
e.prototype.backHomeCreateButler = function(t) {
if (h.DelegateMgr.isBack && t > this.backTime) {
this.checkBackPot();
var e = this.scene.objectlayer.getChildByName("Butler"), o = h.DelegateMgr.getButlerBirthPos();
if (this.scene.id == o[0] && !e) {
var i = c.MapUtils.mapGameCoorConvert(o[1], o[2]);
M.ObjParseHelper.checkButlerNpc(this.scene, i);
}
}
};
e.prototype.addBultertoScene = function(t) {
this.ratio = t / this.timeArr[0][this.mapIndex];
this.ratio > 1 && (this.ratio = .999);
this.createButlerNode();
};
e.prototype.checkBulterToSceneTimeFunc = function(t) {
var e = d.GSceneMgr.getCurSceneID();
this.createTime = 0;
for (var o = 0, i = 0; i < this.pathArr[0].length; i++) if (this.pathArr[0][i] == e && i > this.mapIndex) {
o = i;
break;
}
if (o > 0) {
var s = 0;
for (i = this.mapIndex; i < o; i++) s += this.timeArr[0][i];
s >= t && (this.counter = s - t);
cc.log("管家还要" + this.counter + "抵达当前地图");
}
};
e.prototype.checkBackPot = function() {
h.DelegateMgr.backHomeSetState();
this.setTitleLabel();
};
e.prototype.update = function(t) {
h.DelegateMgr.updateWorkData();
(h.DelegateMgr.isWorking || h.DelegateMgr.isBack && !h.DelegateMgr.isWorking) && this.updateAddBulerNode(t);
var e = g.TimeMgr.getSTimestamp();
if (y.DelegateModel.templateInitTime) {
var o = y.DelegateModel.curTime, i = y.DelegateModel.dispatchTime;
if (e >= o && !i && y.DelegateModel.template) {
y.DelegateModel.task = y.DelegateModel.templateTask;
y.DelegateModel.taskArr = y.DelegateModel.template;
y.DelegateModel.dispatchTime = y.DelegateModel.dispatchAutoTime;
y.DelegateModel.dispatchEndTime = y.DelegateModel.dispatchAutoEndTime;
r.MessageCenter.dispatch(l.EvName.DELEGATE_AUTO_CLEAN_UI);
}
}
};
e.prototype.updateAddBulerNode = function(t) {
var e;
this.createTime += t;
if (this.counter > 0 && this.createTime > this.counter) {
this.mapIndex = Math.floor(h.DelegateMgr.getMapIdx());
if (d.GSceneMgr.curSceneID == this.pathArr[0][this.mapIndex]) {
this.createTime = 0;
this.counter = 0;
this.createButlerNode();
this.butler && this.butler.dialogJS && (null === (e = this.butler.dialogJS) || void 0 === e || e.openTextStr());
}
}
};
e.prototype.setTitleLabel = function() {
var t = this.checkText(h.DelegateMgr.curTaskType), e = "";
h.DelegateMgr.isBack ? e = m.getText("6000367") : h.DelegateMgr.isBackPot && !h.DelegateMgr.isWorking ? e = m.getText("6000366") : this.pathArr && (e = 4 == h.DelegateMgr.curTaskType ? m.getText("6000364").replace(/\[1\]/, m.getText(t)) : 5 == h.DelegateMgr.curTaskType ? this.mapIndex <= this.pathArr[1] - 1 ? m.getText(6016250) : m.getText(6016251) : this.mapIndex < this.pathArr[1] - 1 ? m.getText("6000364").replace(/\[1\]/, m.getText(t)) : m.getText("6000365").replace(/\[1\]/, m.getText(t)));
h.DelegateMgr.strLabel = e;
};
e.prototype.moveButler = function(t) {
var e = this;
if (this.butler.enabledInHierarchy) {
var o = this.butler.getComponent(p.Runner);
o.speed = this.butler._speed;
var i = c.MapUtils.gameCoor2Grid(t.x, t.y), s = this._grid.getNode(i.x, i.y);
s.walkable = !0;
this._grid.setEndNode(i.x, i.y);
var n = this.butlerNode.getPosition(), r = c.MapUtils.gameCoor2Grid(n.x, n.y);
this._grid.getNode(r.x, r.y).walkable = !0;
this._grid.setEndNode(s.x, s.y);
this._grid.setStartNode(r.x, r.y);
if (this.butler.changeState("move") && this._astar.findPath(this._grid, !1)) {
var l = this._astar.path, u = !1, d = !1;
if (!this.isComAct) {
u = this.mapIndex == this.pathArr[1] - 1;
d = this.mapIndex == this.pathArr[0].length - 1;
}
var g = void 0;
if (d) {
this.targetNpcPos = !0;
if (l.length >= 2 && !h.DelegateMgr.isBack) {
l.pop();
l = a.PathUtils.beautifyPath(l, this._grid, !1);
g = c.MapUtils.grid2GCenterCoor(l[l.length - 1].x, l[l.length - 1].y);
h.DelegateMgr.targetNpc = cc.v3(g.x, g.y);
} else {
l = a.PathUtils.beautifyPath(l, this._grid, !1);
g = c.MapUtils.grid2GCenterCoor(s.x, s.y);
}
} else {
this.targetNpcPos = u;
l = a.PathUtils.beautifyPath(l, this._grid, !1);
g = c.MapUtils.grid2GCenterCoor(s.x, s.y);
}
h.DelegateMgr.butlerState != h.ButlerState.MOVE && (h.DelegateMgr.butlerState = h.ButlerState.MOVE);
var m = this.touchHelper.getPathPoints(l, g.x, g.y);
m = this.initButlerPos(m);
cc.log("管家将要移动到坐标 x:" + g.x + " y:" + g.y);
o.headTo(g.x, g.y, m).then(function() {
e.onWalkOver(u, d);
});
}
}
};
e.prototype.onWalkOver = function(t, e) {
var o, i, s = this;
if (h.DelegateMgr.isBack) if (this.targetNpcPos) {
if (e) {
h.DelegateMgr.butlerState = h.ButlerState.IDLE;
h.DelegateMgr.backHomeSetState();
h.DelegateMgr.npcFormerId = null;
h.DelegateMgr.strLabel = m.getText("6000366");
this.butler.changeState("end");
null === (o = this.butler.dialogJS) || void 0 === o || o.openTextStr();
}
} else {
h.DelegateMgr.removeButlerFromScene();
this.addRepeat = !0;
this.checkSceneId();
} else if (this.targetNpcPos) {
this.addRepeat = !0;
this.mapIndex++;
var n = [ this.dotPosArr[this.mapIndex].x, this.dotPosArr[this.mapIndex].y ];
this.butlerStartPos.x = n[0];
this.butlerStartPos.y = n[1];
var r = this.checkText(h.DelegateMgr.curTaskType);
if (5 == h.DelegateMgr.curTaskType) {
this.ratio = 0;
this.trackPos = cc.v2(this.dotPosArr[this.mapIndex].x, this.dotPosArr[this.mapIndex].y);
h.DelegateMgr.butlerState = h.ButlerState.WORK;
h.DelegateMgr.isStart = !0;
cc.log("管家开始挖宝藏，用时：" + this.timeArr[2]);
this.setTitleLabel();
null === (i = this.butler.dialogJS) || void 0 === i || i.openTextStr();
this.butler.changeState("finish", this.timeArr[2], function() {});
} else if (e) {
this.ratio = 0;
this.trackPos = cc.v2(this.dotPosArr[this.mapIndex].x, this.dotPosArr[this.mapIndex].y);
h.DelegateMgr.butlerState = h.ButlerState.FINISH;
h.DelegateMgr.isStart = !0;
this.butler.changeState("finish", this.timeArr[2], function() {
var t;
h.DelegateMgr.strLabel = m.getText("6000364").replace(/\[1\]/, m.getText(r));
null === (t = s.butler.dialogJS) || void 0 === t || t.openTextStr();
s.isComAct = !0;
s.updateData();
s.butler && s.butler.changeState("move");
});
} else if (t) {
h.DelegateMgr.butlerState = h.ButlerState.WORK;
var a = this.timeArr[2];
this.butler.changeState("work", this.timeArr[2], function() {
var t;
s.mapIndex++;
s.ratio = 0;
if (a >= 30) s.mapIndex = 0; else {
s.createButlerNode();
s.setTitleLabel();
null === (t = s.butler.dialogJS) || void 0 === t || t.openTextStr();
}
});
}
} else {
h.DelegateMgr.removeButlerFromScene();
this.addRepeat = !0;
this.checkSceneId();
this.isComAct = !1;
}
};
e.prototype.createButlerNode = function() {
var t, e = this, o = this.scene.getTriggerByMapId(this.pathArr[0][this.mapIndex + 1]), i = h.DelegateMgr.curTaskType, s = this.scene.objectlayer.getChildByName("Butler");
o && (this.trackPos = o.getPos());
this.mapIndex == this.pathArr[1] + 1 && 4 != i && s && this.moveButler(this.trackPos);
if (this.mapIndex == this.pathArr[0].length - 1 || this.mapIndex == this.pathArr[1] - 1) {
this.butlerStartPos = cc.v2(this.dotPosArr[this.mapIndex].x, this.dotPosArr[this.mapIndex].y);
this.trackPos = cc.v2(this.dotPosArr[this.mapIndex + 1].x, this.dotPosArr[this.mapIndex + 1].y);
}
this.bulterTogo(s);
if (!this.addRepeat && !s) {
this.addRepeat = !0;
var n = Number(this.dotPosArr[this.mapIndex].x), r = Number(this.dotPosArr[this.mapIndex].y);
if (this.butlerNode) this.butler.reuse(); else {
this.butlerNode = h.DelegateMgr.getButlerNode();
this.butler = this.butlerNode.getComponent(u.Butler);
this.butlerNode.x = n;
this.butlerNode.y = r;
cc.log("坐标更新：" + n + ", " + r);
}
this.butlerStartPos.x = n;
this.butlerStartPos.y = r;
this.butlerNode.active = !0;
this.scene.add2Scene(this.butlerNode);
this.setTitleLabel();
this.butler.dialogJS && (null === (t = this.butler.dialogJS) || void 0 === t || t.openTextStr());
if (this.mapIndex != this.pathArr[1]) this.moveButler(this.trackPos); else {
h.DelegateMgr.butlerState = h.ButlerState.WORK;
var a = this.timeArr[2] * (1 - this.ratio), c = this.timeArr[2], p = 5 == h.DelegateMgr.curTaskType ? "finish" : "work";
this.butler.changeState(p, a, function() {
var t, o;
if (5 == h.DelegateMgr.curTaskType) {
e.mapIndex = 0;
e.setTitleLabel();
null === (t = e.butler.dialogJS) || void 0 === t || t.openTextStr();
} else {
e.mapIndex++;
e.ratio = 0;
c >= 30 && (e.mapIndex = 0);
e.createButlerNode();
null === (o = e.butler.dialogJS) || void 0 === o || o.openTextStr();
}
});
}
}
};
e.prototype.bulterTogo = function(t) {
var e, o = h.DelegateMgr.isStart;
if (t && o && 0 == this.mapIndex) {
this.butlerNode = t;
this.butler = this.butlerNode.getComponent("Butler");
this.butlerStartPos.x = Number(this.dotPosArr[this.mapIndex].x);
this.butlerStartPos.y = Number(this.dotPosArr[this.mapIndex].y);
this.moveButler(this.trackPos);
this.setTitleLabel();
null === (e = this.butler.dialogJS) || void 0 === e || e.openTextStr();
}
};
e.prototype.initButlerPos = function(t) {
for (var e = 0, o = [], i = this.ratio, s = 0, n = 0; n < t.length; n++) {
var r = 0;
if (0 == n) {
this.out.x = this.butlerStartPos.x - t[n].x;
this.out.y = this.butlerStartPos.y - t[n].y;
e = r = this.out.len();
} else {
this.out.x = t[n].x - t[n - 1].x;
this.out.y = t[n].y - t[n - 1].y;
e += r = this.out.len();
}
o.push(r);
}
if (1 == o.length) {
this.butlerNode.x = Number(this.butlerStartPos.x) + (t[0].x - Number(this.butlerStartPos.x)) * this.ratio;
this.butlerNode.y = Number(this.butlerStartPos.y) + (t[0].y - Number(this.butlerStartPos.y)) * this.ratio;
} else for (var a = 0; a < o.length; a++) {
var c = o[a] / e;
s = a;
if ((i -= c) < 0) {
var p = (c + i) / c;
if (0 == a) {
this.butlerNode.x = Number(this.butlerStartPos.x) + (t[a].x - Number(this.butlerStartPos.x)) * p;
this.butlerNode.y = Number(this.butlerStartPos.y) + (t[a].y - Number(this.butlerStartPos.y)) * p;
} else {
this.butlerNode.x = t[a - 1].x + (t[a].x - t[a - 1].x) * p;
this.butlerNode.y = t[a - 1].y + (t[a].y - t[a - 1].y) * p;
t.splice(0, s);
}
break;
}
}
return t;
};
e.prototype.restore = function(t) {
var e = this._grid.getNode(t.x, t.y);
e && (e.walkable = !0);
};
e.prototype.checkText = function(t) {
return 1 == t ? "6000326" : 2 == t ? "6000328" : 3 == t ? "6000327" : 4 == t ? "6000325" : 5 == t ? "6016248" : "6000325";
};
e.prototype.updateFollower = function(t) {
this.follower && this.follower.changePlayer(t);
};
e.prototype.createFollowerNode = function(t, e) {
var o = this.getRandomEndNode(t, e), i = cc.v3();
if (o) c.MapUtils.grid2GCenterCoor(o.x, o.y, i); else {
i.x = t;
i.y = e;
}
if (this.scene.grid) {
var s = h.DelegateMgr.getFollowerNode(this.scene.player);
s.setPosition(i);
this.scene.add2Scene(s);
this.followerNode = s;
this.follower = s.getComponent(C.FollowButler);
}
};
e.prototype.removeFollower = function() {
if (this.followerNode) {
h.DelegateMgr.removeFollowerFromScene(!0);
this.followerNode = null;
this.follower = null;
y.DelegateModel.followId = 0;
}
};
e.prototype.moveFollower2 = function(t, e, o) {
var i, s = this.scene.grid;
0 == o ? i = this.followerNode : this.multiFollowerMap.hasOwnProperty(o) && (i = this.multiFollowerMap[o]);
var n = this.getRandomEndNode(t, e, i);
if (n) {
s.setEndNode(n.x, n.y);
var r = i.getPosition(this.out), l = c.MapUtils.gameCoor2Grid(r.x, r.y, this.out);
s.setStartNode(l.x, l.y);
if (this._astar.findPath(s, !1) && this._astar.path) {
i.getComponent(p.Runner).runState = this._astar.path.length > 4;
var h = a.PathUtils.beautifyPath(this._astar.path, s, !1), u = c.MapUtils.grid2GCenterCoor(n.x, n.y, this.out), d = this.touchHelper.getPathPoints(h, u.x, u.y);
if (d && d.length > 0) {
i.getComponent(p.Runner).headTo(u.x, u.y, d);
i.getComponent("FollowButler").setCurDest(n);
}
}
}
};
e.prototype.addFollower = function() {
if (y.DelegateModel.followId > 0 && y.DelegateModel.canShowFollower()) {
var t = this.scene.player;
this.followerNode ? this.follower.setPlayer() : this.createFollowerNode(t.position.x, t.position.y);
}
};
e.prototype.addMultiFollower = function(t, e, o, i) {
var s = t.HouseKeep;
if (s) {
var n = t.roleID, r = b.UserModel.getFollowerAvatar(), a = r.getComponent("FollowButler"), p = this.getRandomEndNode(o, i), l = cc.v3();
if (p) c.MapUtils.grid2GCenterCoor(p.x, p.y, l); else {
l.x = o;
l.y = i;
}
a.setMaster(n, s, t.roleName, t.RoleMount);
a.reuse(e);
r.setPosition(l);
this.scene.add2Scene(r);
this.multiFollowerMap[n] = r;
}
};
e.prototype.removeMultiFollower = function(t) {
if (this.multiFollowerMap.hasOwnProperty(t)) {
this.scene.removeFromScene(this.multiFollowerMap[t]);
this.multiFollowerMap[t].destroy();
delete this.multiFollowerMap[t];
}
};
e.prototype.getFollowerById = function(t) {
return this.multiFollowerMap.hasOwnProperty(t) ? this.multiFollowerMap[t] : null;
};
e.prototype.getRandomEndNode = function(t, e, o) {
var i, s = this.scene.grid, n = c.MapUtils.gameCoor2Grid(t, e);
if (o) {
var r = c.MapUtils.gameCoor2Grid(o.x, o.y);
i = this.getGrids(cc.v2(n.x - r.x, n.y - r.y));
} else i = this.getGrids();
for (var a = this.touchHelper.getTriggerAllDotArr(), p = i.length - 1; p >= 0; p--) {
var l = s.getNode(n.x + i[p][0], n.y + i[p][1]);
if (l && l.walkable) {
for (var h = !1, u = 0; u < a.length; u++) if (l.x == a[u][0] && l.y == a[u][1]) {
h = !0;
break;
}
(h || I.DriverModel.isMountDest(l)) && i.splice(p, 1);
} else i.splice(p, 1);
}
var d = i[Math.floor(Math.random() * i.length)];
return d ? s.getNode(n.x + d[0], n.y + d[1]) : null;
};
e.prototype.getGrids = function(t) {
for (var e = [], o = 1, i = 0; i < 3; i++) for (var s = 0; s < 3; s++) if (1 != i || 1 != s) {
if (!t) {
e.push([ i - 1, s - 1 ]);
continue;
}
this.out.x = i - 1;
this.out.y = s - 1;
var n = t.angle(this.out), r = 3 * Math.PI / 8;
if (n > r) e.push([ i - 1, s - 1 ]); else if (n == r && o > 0) {
o = 0;
e.push([ i - 1, s - 1 ]);
}
}
return e;
};
e.prototype.posConvertFake = function(t, e, o) {
o || (o = cc.v3());
o.x = t;
o.y = this.mapHeight * this.tileHeight - e;
return o;
};
e.prototype.bigMapDataUpdate = function() {};
e.prototype.cleanScene = function() {
h.DelegateMgr.removeButlerFromScene(!0);
h.DelegateMgr.removeFollowerFromScene(!0);
};
e.prototype.onDestroy = function() {
this.removeEventListener();
};
return n([ N ], e);
}(cc.Component);
o.default = T;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/pathfinding/PathUtils": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gamescenes/helpers/ObjParseHelper": void 0,
"../../../scripts/gamescenes/maputils/MapUtils": void 0,
"../../../scripts/gamescenes/objects/components/Runner": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/DartModel": void 0,
"../../../scripts/models/DriverModel": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/utils/EvName": void 0,
"../../mgrs3/DelegateMgr": "DelegateMgr",
"../../model3/DelegateModel": "DelegateModel",
"../objects3/Butler": "Butler",
"../objects3/FollowButler": "FollowButler"
} ],