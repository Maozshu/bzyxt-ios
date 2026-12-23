DelegateMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5497e0AMYNCA79xCYq6Lzur", "DelegateMgr");
var i = this && this.__read || function(t, e) {
var o = "function" == typeof Symbol && t[Symbol.iterator];
if (!o) return t;
var i, s, n = o.call(t), r = [];
try {
for (;(void 0 === e || e-- > 0) && !(i = n.next()).done; ) r.push(i.value);
} catch (t) {
s = {
error: t
};
} finally {
try {
i && !i.done && (o = n.return) && o.call(n);
} finally {
if (s) throw s.error;
}
}
return r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.DelegateMgr = o.ButlerState = void 0;
var s, n = t("../../scripts/core/events/MessageCenter"), r = t("../../scripts/gameconfigs/CFMgr"), a = t("../../scripts/gameconfigs/LangMgr"), c = t("../../scripts/gamescenes/helpers/BFSHelper"), p = t("../../scripts/mgrs/GSceneMgr"), l = t("../../scripts/mgrs/StoryDialogMgr"), h = t("../../scripts/mgrs/TimeMgr"), u = t("../../scripts/models/MarryHouseModel"), d = t("../../scripts/models/TaskSystemMgr"), g = t("../../scripts/models/UserModel"), m = t("../../scripts/models/vos/RoleBaseInfo"), f = t("../../scripts/utils/EvName"), y = t("../gamescenes3/objects3/Butler"), v = t("../gamescenes3/objects3/FollowButler"), _ = t("../model3/DelegateModel");
(function(t) {
t[t.IDLE = 0] = "IDLE";
t[t.MOVE = 1] = "MOVE";
t[t.WORK = 2] = "WORK";
t[t.FINISH = 3] = "FINISH";
t[t.ACT = 4] = "ACT";
t[t.BACK = 5] = "BACK";
t[t.REWARD = 6] = "REWARD";
})(s = o.ButlerState || (o.ButlerState = {}));
var M = function() {
function t() {
this.endT = 0;
this.butlerNode = null;
this.followerNode = null;
this.npcFormerId = null;
this.evilData = null;
this.path = null;
this.pathArr = [];
this.taskAllTime = [];
this.allTimeArr = [];
this.curTaskType = 0;
this.taskIndex = 0;
this.curTarget = 0;
this.startT = 0;
this.curTaskIndex = 0;
this.butlerScene = null;
this.RouteType = !1;
this.dotPos = [];
this.butlerStartPos = cc.v2(0, 0);
this.butlerState = s.IDLE;
this.isStart = !0;
this.isBack = !1;
this.isAward = !1;
this.isBackPot = !0;
this.targetNpc = null;
this.strLabel = null;
this.noticeA = [ 2030, 2031 ];
this.uiScaleParam = 1.6;
}
t.prototype.startDelegate = function() {
this.taskIndex = 0;
var t = h.TimeMgr.getSTimestamp();
this.isBackPot = !1;
this.isStart = !0;
var e = i(_.DelegateModel.getTaskByTime(t), 3), o = e[0], s = e[1], r = e[2];
if (0 != o) {
this.taskIndex = s;
this.startT = 0 == this.curTaskType ? r : t;
this.curTaskIndex = _.DelegateModel.getTaskIndex(t);
var a = i(this.curTarget > 0 ? [ this.curTaskType, this.curTarget ] : _.DelegateModel.getFormer(o, s), 2), c = a[0], p = a[1];
this.curTaskType = c;
this.checkBefore(c, p);
if (5 == o) {
this.curTarget = 0;
this.createRoute3(s, p);
} else {
this.curTarget = _.DelegateModel.getNpcId(o, s);
4 == c && (p = this.noticeA[1]);
this.createRoute(o, this.curTarget, p);
}
n.MessageCenter.dispatch(f.EvName.REFRESH_DISPATCH_BUTTON, !0);
this.endT = this.startT;
for (var l = 0; l < this.taskAllTime.length; l++) this.endT += 1e3 * this.taskAllTime[l];
}
};
t.prototype.doNextTask = function() {
var t = h.TimeMgr.getSTimestamp();
this.isStart = !0;
this.startT = t;
this.taskIndex++;
var e = i(this.curTarget > 0 ? [ this.curTaskType, this.curTarget ] : _.DelegateModel.getFormer(this.curTaskType, this.taskIndex), 2), o = e[0], s = e[1];
this.checkBefore(o, s);
if (5 == this.curTaskType) {
this.curTarget = 0;
this.createRoute3(this.taskIndex);
} else {
this.curTarget = _.DelegateModel.getNpcId(this.curTaskType, this.taskIndex);
this.RouteType = !1;
4 == o && (s = this.noticeA[1]);
this.createRoute(this.curTaskType, this.curTarget, s);
}
this.endT = this.startT;
for (var n = 0; n < this.taskAllTime.length; n++) this.endT += 1e3 * this.taskAllTime[n];
};
t.prototype.getButlerBirthPos = function() {
if (_.DelegateModel.curSceneID > 0) {
var t = _.DelegateModel.helperId, e = r.getItem(t, "helper").locate.split("|");
n.MessageCenter.dispatch(f.EvName.DELEGATE_CHECK_AUTO_DISPATCH);
for (var o = 0; o < e.length; o++) {
var i = e[o].split(",");
if (i[0] == _.DelegateModel.curSceneID) return i;
}
}
return null;
};
t.prototype.getFollowerPos = function() {
if (_.DelegateModel.isCurButlerFollowing()) return [ p.GSceneMgr.curSceneID, this.followerNode.x, this.followerNode.y ];
};
t.prototype.getAutoButlerBirthPos = function() {
var t = u.MarryHouseModel.getCurHouseId();
if (t > 0) for (var e = _.DelegateModel.helperId, o = r.getItem(e, "helper").locate.split("|"), i = 0; i < o.length; i++) {
var s = o[i].split(",");
if (s[0] == t) return s;
}
return null;
};
t.prototype.createRoute = function(t, e, o) {
void 0 === e && (e = 0);
void 0 === o && (o = 0);
this.targetNpc = null;
var i, s, a, p = 0, l = cc.v2();
this.dotPos = [];
this.pathArr = [];
this.allTimeArr = [];
e && (this.npcFormerId = e);
if (o) if (2 == this.curTaskType) {
var h = m.RoleBaseInfo.visitorTaskData;
for (var u in h) {
o = "E" + u;
s = this.getNpcPos(o);
}
} else s = this.getNpcPos(o); else s = 5 == this.curTaskType ? _.DelegateModel.getLastTreasureMapPos() : this.getButlerBirthPos();
i = s[0];
l.x = s[1];
l.y = s[2];
this.clearEvilData();
this.curTaskType = t;
switch (t) {
case 1:
a = 1023;
break;

case 3:
a = 1043;
break;

case 2:
a = 310005;
this.generateEvilObj(Number(e), i);
n.MessageCenter.dispatch(f.EvName.ADD_EVIL_NPC_TO_SCENE);
break;

default:
a = this.noticeA[1];
this.npcFormerId = a;
}
var d = r.getItem(a, "npc").Map;
("0" == i || i <= 0) && cc.log("Error, fromid became zero!!! --Akasaka");
var g = [ "" + i ].concat(c.BFSHelpers.searchPath(i, d));
this.path = g;
var y = r.getItem(a, "npcPos").split(",");
y[2] -= 60;
var v = cc.v2(y[1], y[2].toString());
this.dotPos.push({
x: l.x,
y: l.y
});
var M = r.getConstByID(426);
this.taskAllTime = this.calPathTime(g, l, a, M);
if (4 != t) {
this.taskAllTime.push(2);
p = 2;
this.path.push(d.toString());
this.dotPos.push({
x: v.x,
y: v.y
});
this.dotPos.push({
x: v.x,
y: v.y
});
var C = void 0;
if (2 == t) {
var I = m.RoleBaseInfo.visitorTaskData;
this.evilData = I;
for (var u in I) {
e = "E" + u;
C = u;
}
} else C = r.getItem(e, "npc").Map;
(d <= 0 || "0" == d) && cc.log("Error, fromid became zero!!! --Akasaka");
var b = [ "" + d ].concat(c.BFSHelpers.searchPath(d, C));
this.path = this.path.concat(b);
var N = this.calPathTime(b, v, e, M);
if (e) {
var T = r.getItem(e, "npcPos").split(","), R = cc.v2(T[1], T[2].toString());
this.dotPos.push({
x: R.x,
y: R.y
});
}
this.taskAllTime = this.taskAllTime.concat(N);
this.taskAllTime[this.taskAllTime.length - 1] = this.taskAllTime[this.taskAllTime.length - 1] + 2;
} else {
for (var P = 120, S = 0; S < this.taskAllTime.length; S++) P -= this.taskAllTime[S];
this.taskAllTime.push(P);
p = P + 2;
this.path.push(d.toString());
this.dotPos.push({
x: v.x,
y: v.y
});
this.dotPos.push({
x: v.x,
y: v.y
});
}
this.allTimeArr = [ this.taskAllTime, g.length - 1, p ];
this.pathArr = [ this.path, g.length - 1 ];
console.log("任务途径地图列表：" + this.path, g.length - 1);
return this.path;
};
t.prototype.getNpcPos = function(t) {
var e = 0, o = 0, i = 0, s = r.getItem(t, "npcPos");
if (s) {
var n = s.split(",");
e = n[0];
o = n[1];
i = n[2];
}
return [ e, o, i ];
};
t.prototype.createRoute3 = function(t, e) {
this.npcFormerId = 0;
this.dotPos.length = 0;
this.pathArr.length = 0;
this.allTimeArr.length = 0;
var o = 0, i = cc.v2();
if (t > 0) {
var s = _.DelegateModel.getTreasureMapPos(t - 1);
o = 1e3;
i.x = s[0];
i.y = s[1];
} else {
var n = void 0;
if (e) if (2 == this.curTaskType) {
var r = m.RoleBaseInfo.visitorTaskData;
for (var a in r) {
e = "E" + a;
n = this.getNpcPos(e);
}
} else n = this.getNpcPos(e); else n = this.getButlerBirthPos();
o = n[0];
i.x = n[1];
i.y = n[2];
}
this.clearEvilData();
this.curTaskType = 5;
var p = _.DelegateModel.getTreasureMapPos(t), l = cc.v2(p[0], p[1]), h = c.BFSHelpers.searchPath(o, 1e3);
h.unshift(o);
this.path = h;
this.dotPos.push({
x: i.x,
y: i.y
});
this.taskAllTime = this.calPathTime3(h, i, l);
this.path.push("1000");
this.dotPos.push({
x: l.x,
y: l.y
});
this.dotPos.push({
x: l.x,
y: l.y
});
for (var u = (_.DelegateModel.getTreasureEndT(t) - this.startT) / 1e3 + 3, d = 0; d < this.taskAllTime.length; d++) u -= this.taskAllTime[d];
u < 5 && (u = 5);
this.taskAllTime.push(u);
this.allTimeArr = [ this.taskAllTime, h.length - 1, u ];
this.pathArr = [ this.path, h.length - 1 ];
return this.path;
};
t.prototype.calPathTime3 = function(t, e, o) {
for (var s = r.getConstByID(426), n = cc.v2(e.x, e.y), a = [], c = t[0], p = 1; p < t.length; p++) {
var l = t[p];
if (l == c) break;
for (var h = r.getItem(c, "map_path"), u = 0; u < h.length; u++) {
var d = i(h[u].split(","), 3), g = d[0], m = d[1], f = d[2];
if (g == l) {
n.x -= m;
n.y -= f;
var y = Math.floor(1e3 * n.len() / s) / 1e3;
y -= 1;
a.push(y);
break;
}
}
h = r.getItem(l, "map_path");
for (u = 0; u < h.length; u++) {
var v = i(h[u].split(","), 3);
g = v[0], m = v[1], f = v[2];
if (g == c) {
this.dotPos.push({
x: m,
y: f
});
n.x = m;
n.y = f;
break;
}
}
c = l;
}
n.x -= o.x;
n.y -= o.y;
var _ = Math.floor(1e3 * n.len() / s) / 1e3;
a.push(_);
return a;
};
t.prototype.calPathTime = function(t, e, o, s) {
var n, a;
void 0 === o && (o = 0);
var c = i([], 3), p = c[0], l = c[1], h = c[2];
if (o) {
var u = r.getItem(o, "npcPos");
u || cc.log("Error, " + o + " config doesn't exist! --Akasaka");
p = (n = i(u.split(","), 3))[0], l = n[1], h = n[2];
} else p = (a = i(this.getButlerBirthPos(), 3))[0], l = a[1], h = a[2];
if (t[t.length - 1] != p) {
cc.log("目标 NPC 所在地图与路径不符");
return [];
}
for (var d = t[0], g = 0, m = cc.v2(e.x, e.y), f = [], y = 1; y < t.length; y++) {
g = t[y];
for (var v = r.getItem(d, "map_path"), _ = 0; _ < v.length; _++) {
var M = i(v[_].split(","), 3), C = M[0], I = M[1], b = M[2];
if (C == g) {
m.x -= I;
m.y -= b;
var N = Math.floor(1e3 * m.len() / s) / 1e3;
N -= .75;
f.push(N);
break;
}
}
v = r.getItem(g, "map_path");
for (_ = 0; _ < v.length; _++) {
var T = i(v[_].split(","), 3), R = (C = T[0], T[1]), P = T[2];
if (C == d) {
this.dotPos.push({
x: R,
y: P
});
m.x = R;
m.y = P;
break;
}
}
d = g;
}
m.x -= l;
m.y -= h;
var S = Math.floor(1e3 * m.len() / s) / 1e3;
f.push(S);
S -= .75;
return f;
};
t.prototype.createBackRoute = function() {
var t, e = h.TimeMgr.getSTimestamp();
this.startT = e;
this.isBack = !0;
this.isStart = !0;
this.dotPos = [];
this.pathArr = [];
var i = cc.v2(), n = cc.v2();
this.strLabel = a.getText("6000367");
this.butlerState = s.BACK;
if (2 == this.curTaskType) {
var p = m.RoleBaseInfo.visitorTaskData;
for (var l in p) {
var u = "E" + l, d = r.getItem(u, "npcPos").split(",");
t = d[0];
i.x = d[1];
i.y = d[2];
}
} else if (this.npcFormerId) {
t = (g = r.getItem(this.npcFormerId, "npcPos").split(","))[0];
i.x = g[1];
i.y = g[2] - 60;
} else if (4 == this.curTaskType) {
if (this.npcFormerId) {
var g;
t = (g = r.getItem(this.npcFormerId, "npcPos").split(","))[0];
i.x = g[1];
i.y = g[2] - 60;
}
o.DelegateMgr.strLabel = a.getText("6000364").replace(/\[1\]/, a.getText("6000325"));
cc.log("Board part is not finished! --Akasaka");
} else if (5 == this.curTaskType) {
var f = _.DelegateModel.getTreasureMapPos(this.taskIndex);
t = 1e3;
i.x = f[0];
i.y = f[1];
}
if (this.targetNpc) {
i.x = this.targetNpc.x;
i.y = this.targetNpc.y;
this.targetNpc = null;
}
var y = this.getButlerBirthPos(), v = y[0];
n.x = y[1];
n.y = y[2];
var M = [ "" + t ].concat(c.BFSHelpers.searchPath(t, v));
this.path = M;
this.pathArr = [ M, M.length ];
var C = r.getConstByID(426);
this.dotPos.push({
x: i.x,
y: i.y
});
this.taskAllTime = this.calPathTime(M, i, 0, C);
this.dotPos.push({
x: n.x,
y: n.y
});
this.allTimeArr = [ this.taskAllTime, M.length - 1, 0 ];
this.npcFormerId = null;
cc.log("回家路径" + M + M.length);
return M;
};
t.prototype.getButlerNode = function() {
if (!this.butlerNode || !cc.isValid(this.butlerNode, !0)) {
var t = g.UserModel.getButlerAvatar();
t.name = "Butler";
this.butlerNode = t;
}
this.butlerNode.getComponent("Butler").reuse();
return this.butlerNode;
};
t.prototype.getFollowerNode = function(t) {
if (!this.followerNode || !cc.isValid(this.followerNode, !0)) {
var e = g.UserModel.getFollowerAvatar();
e.name = "follower";
this.followerNode = e;
}
this.followerNode && this.followerNode.getComponent("FollowButler").reuse(t);
return this.followerNode;
};
t.prototype.getCurScene = function() {
var t = this.getMapIdx();
cc.log("地图索引idx" + t);
return t < 0 ? 0 : this.path[t < this.path.length ? Math.floor(t) : this.path.length - 1];
};
t.prototype.getMapIdx = function() {
for (var t = -1, e = h.TimeMgr.getSTimestamp() - this.startT, o = this.taskAllTime, i = 0; i < o.length; i++) {
if (e - 1e3 * o[i] < 0) {
t = i;
t += e / (1e3 * o[i]);
break;
}
e -= 1e3 * o[i];
}
t < 0 && e > 0 && (t = o.length - 1);
return t;
};
t.prototype.getTaskAllTime = function() {
return this.taskAllTime;
};
t.prototype.hideButler = function() {
this.butlerNode && cc.isValid(this.butlerNode) && this.butlerNode.parent && (this.butlerNode.active = !1);
};
t.prototype.showButler = function() {
this.butlerNode && cc.isValid(this.butlerNode) && this.butlerNode.parent && (this.butlerNode.active = !0);
};
t.prototype.removeButlerFromScene = function(t) {
var e;
void 0 === t && (t = !1);
this.isStart = !1;
if (this.butlerNode && cc.isValid(this.butlerNode, !0)) {
this.butlerNode.getComponent(y.Butler).unuse();
null === (e = p.GSceneMgr.scene) || void 0 === e || e.removeFromScene(this.butlerNode, !1);
t && this.butlerNode.destroy();
}
t && (this.butlerNode = null);
};
t.prototype.removeFollowerFromScene = function(t) {
var e;
void 0 === t && (t = !1);
if (this.followerNode && cc.isValid(this.followerNode)) {
this.followerNode.getComponent(v.FollowButler).unuse();
null === (e = p.GSceneMgr.scene) || void 0 === e || e.removeFromScene(this.followerNode, !1);
t && this.followerNode.destroy();
}
t && (this.followerNode = null);
};
t.prototype.clearButler = function() {
this.butlerNode && this.butlerNode.destroy();
this.butlerNode = null;
this.followerNode && this.followerNode.destroy();
this.followerNode = null;
};
t.prototype.getAllTime = function() {
for (var t = 0, e = 0; e < this.taskAllTime.length; e++) t += this.taskAllTime[e];
return t;
};
t.prototype.endDelegate = function(t) {
void 0 === t && (t = !1);
if (t) {
this.curTaskType = 0;
this.curTarget = 0;
}
this.isBackPot = !0;
this.targetNpc = null;
this.strLabel = null;
this.taskIndex = 0;
this.startT = 0;
this.endT = 0;
this.path = null;
this.npcFormerId = null;
this.evilData = null;
this.pathArr = [];
this.taskAllTime = [];
this.curTaskIndex = 0;
this.butlerScene = null;
this.RouteType = !1;
this.dotPos = [];
this.isStart = !0;
this.isBack = !1;
this.isAward = !1;
this.butlerStartPos = cc.v2(0, 0);
this.butlerState = s.IDLE;
};
t.prototype.generateEvilObj = function(t, e) {
void 0 === e && (e = 0);
var o = d.default.newCircleKillEvil(t, e);
m.RoleBaseInfo.visitorTaskData[o.sceneId] = o;
};
t.prototype.clearEvilData = function() {
var t = m.RoleBaseInfo.visitorTaskData, e = p.GSceneMgr.scene;
for (var o in t) {
var i = null == e ? void 0 : e.getNpcById(t[o].npcId);
if (i) {
cc.log("delete npc -- weiqing");
e.removeFromScene(i);
}
delete t[o];
}
};
t.prototype.checkBefore = function(t, e) {
if (2 == t) {
var o = m.RoleBaseInfo.visitorTaskData;
!this.evilData && cc.js.isEmptyObject(o) ? this.generateEvilObj(e) : cc.log("There is no need to fix evil data. --Akasaka");
}
};
Object.defineProperty(t.prototype, "isWorking", {
get: function() {
var t = h.TimeMgr.getSTimestamp(), e = !0;
if (t < this.startT) return !1;
t > this.endT && (e = _.DelegateModel.getTaskTypeByTime(t) > 0 || !(!this.npcFormerId || this.isBack));
return e;
},
enumerable: !1,
configurable: !0
});
t.prototype.updateWorkData = function(t) {
void 0 === t && (t = !0);
var e = h.TimeMgr.getSTimestamp();
if (!(e < this.startT) && e > this.endT) {
var o = _.DelegateModel.getTaskTypeByTime(e);
if (o > 0) {
cc.log("============================================");
if (o != this.curTaskType) {
cc.log(0 == this.curTaskType ? "内挂系统初始化" : "转至下个任务类型");
this.endDelegate();
this.startDelegate();
} else {
cc.log("即将转到下个任务");
this.doNextTask();
}
cc.log("途经地图：" + JSON.stringify(this.path) + "\n时间：" + JSON.stringify(this.taskAllTime) + "\n坐标：" + JSON.stringify(this.dotPos));
var i = (this.endT - this.startT) / 1e3;
cc.log("此趟任务预计花费时间为:" + i + "秒");
cc.log("============================================");
t && n.MessageCenter.dispatch(f.EvName.START_DELEGATE_EVENT);
} else if (!this.npcFormerId && 5 != this.curTaskType || this.isBack) _.DelegateModel.isAward() && !this.isAward ? this.butlerState = s.REWARD : !this.isBack && this.path && this.path.length > 0 && this.endDelegate(); else {
this.createBackRoute();
this.curTaskType = 0;
t && n.MessageCenter.dispatch(f.EvName.START_DELEGATE_EVENT);
}
}
};
t.prototype.backHomeSetState = function() {
this.isBack = !1;
this.isBackPot = !0;
};
t.prototype.showChangeLayer = function(t) {
var e = {
str: a.getText(t)
};
l.default.KillDialogUI(e);
};
return t;
}();
o.DelegateMgr = new M();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gamescenes/helpers/BFSHelper": void 0,
"../../scripts/mgrs/GSceneMgr": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/mgrs/TimeMgr": void 0,
"../../scripts/models/MarryHouseModel": void 0,
"../../scripts/models/TaskSystemMgr": void 0,
"../../scripts/models/UserModel": void 0,
"../../scripts/models/vos/RoleBaseInfo": void 0,
"../../scripts/utils/EvName": void 0,
"../gamescenes3/objects3/Butler": "Butler",
"../gamescenes3/objects3/FollowButler": "FollowButler",
"../model3/DelegateModel": "DelegateModel"
} ],