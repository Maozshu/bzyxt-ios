InnScene: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9e096TX/E5DkJNzFWBCv4XZ", "InnScene");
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
}, a = this && this.__generator || function(t, e) {
var o, i, n, r, a = {
label: 0,
sent: function() {
if (1 & n[0]) throw n[1];
return n[1];
},
trys: [],
ops: []
};
return r = {
next: s(0),
throw: s(1),
return: s(2)
}, "function" == typeof Symbol && (r[Symbol.iterator] = function() {
return this;
}), r;
function s(t) {
return function(e) {
return l([ t, e ]);
};
}
function l(r) {
if (o) throw new TypeError("Generator is already executing.");
for (;a; ) try {
if (o = 1, i && (n = 2 & r[0] ? i.return : r[0] ? i.throw || ((n = i.return) && n.call(i), 
0) : i.next) && !(n = n.call(i, r[1])).done) return n;
(i = 0, n) && (r = [ 2 & r[0], n.value ]);
switch (r[0]) {
case 0:
case 1:
n = r;
break;

case 4:
a.label++;
return {
value: r[1],
done: !1
};

case 5:
a.label++;
i = r[1];
r = [ 0 ];
continue;

case 7:
r = a.ops.pop();
a.trys.pop();
continue;

default:
if (!(n = a.trys, n = n.length > 0 && n[n.length - 1]) && (6 === r[0] || 2 === r[0])) {
a = 0;
continue;
}
if (3 === r[0] && (!n || r[1] > n[0] && r[1] < n[3])) {
a.label = r[1];
break;
}
if (6 === r[0] && a.label < n[1]) {
a.label = n[1];
n = r;
break;
}
if (n && a.label < n[2]) {
a.label = n[2];
a.ops.push(r);
break;
}
n[2] && a.ops.pop();
a.trys.pop();
continue;
}
r = e.call(t, a);
} catch (t) {
r = [ 6, t ];
i = 0;
} finally {
o = n = 0;
}
if (5 & r[0]) throw r[1];
return {
value: r[0] ? r[1] : void 0,
done: !0
};
}
};
Object.defineProperty(o, "__esModule", {
value: !0
});
var s = t("../../core/ui/mgrs/PopUpMgr"), l = t("../../mgrs/BundleMgr"), c = t("../../mgrs/LayerMgr"), p = t("../GSceneMap"), h = t("../../gameconfigs/CFMgr"), u = t("../maputils/MapUtils"), f = t("../../utils/LayerMask"), d = t("../objects/InnTable"), g = t("../../models/InnManageModel"), m = t("../../core/events/MessageCenter"), y = t("../../utils/EvName"), v = t("../../utils/MadUtilsTS"), _ = t("../../core/pathfinding/PathUtils"), S = t("../objects/roles/InnGuest"), M = t("../../mgrs/TimeMgr"), I = t("../helpers/NpcFactory"), E = t("../objects/components/PlayerBubble"), T = t("../../gui/uicomponents/Alert"), b = t("../../gameconfigs/LangMgr"), C = t("../../models/vos/RoleBaseInfo"), A = cc._decorator, k = A.ccclass, N = (A.property, 
function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.baseMenu = null;
e.camera = null;
e.t = [ 0, 0 ];
e.tables = {};
e.hotLvData = null;
e.timeToNext = 0;
e.orderCD = 0;
e.lastFinishT = 0;
e.takeFrames = 0;
e.pool = null;
e.out = cc.v3();
e.touchHelper = null;
e._astar = null;
e.prefab = null;
e.guests = {};
e.orderNpc = null;
e.ordered = !1;
e.talkCf = null;
e.popList = [];
e.scene = null;
e._grid = null;
e.stArr = [];
e.curIndex = 0;
e.inOpenTime = !1;
e.isReady = !0;
e.cd_1 = 1;
e.cd_2 = 2;
e.cd_3 = 1;
e.speed = 80;
return e;
}
e.prototype.onLoad = function() {
this.isReady = !0;
this.scene = this.getComponent(p.GSceneMap);
var t = g.InnManageModel.openTime;
this.t = [ t[0], t[1] ];
this.talkCf = h.getTable("sim_talk");
this.prefab = l.default.prefabs.get("Player", cc.Prefab);
if (this.scene) {
this.touchHelper = this.getComponent("TouchHelper");
this._astar = this.touchHelper._astar;
this._grid = this.scene.grid;
this.camera = c.LayerMgr.camera.node;
}
var e = l.default.prefabs.get("homeSim/InnManage/InnMainMenu", cc.Prefab), o = cc.instantiate(e), i = o.addComponent("InnMainMenu");
s.PopUpMgr.addPopUp(o, c.LayerMgr.popUpLayer, 0);
this.baseMenu = o;
g.InnManageModel.mainmenu = i;
this.createPlayers(20);
this.createTables();
this.addEventListeners();
};
e.prototype.addEventListeners = function() {
m.MessageCenter.on(y.EvName.INN_CLEAN_TABLE, this.updateTableState, this);
m.MessageCenter.on(y.EvName.INN_HOT_VAL_CHANGED, this.onHotValueChange, this);
m.MessageCenter.on(y.EvName.INN_QUIT, this.onQuitEvent, this);
m.MessageCenter.on(y.EvName.INN_START_EAT, this.onStartEat, this);
m.MessageCenter.on(y.EvName.INN_ORDER_CREATE, this.onOrderCreated, this);
m.MessageCenter.on(y.EvName.INN_ORDER_FINISH, this.onOrderFinish, this);
m.MessageCenter.on(y.EvName.INN_RECEIVE_TABLE, this.onReceiveTable, this);
m.MessageCenter.on(y.EvName.INN_UNLOCK_TABLE, this.onTableUnlock, this);
m.MessageCenter.on(y.EvName.INN_REDEEMED_TABLE, this.onRedeemed, this);
m.MessageCenter.on(y.EvName.INN_POP_LABEL, this.onPopTextEvent, this);
m.MessageCenter.on(y.EvName.INN_CHECK_CLEAN, this.checkClean, this);
};
e.prototype.removeEventListeners = function() {
m.MessageCenter.off(y.EvName.INN_CLEAN_TABLE, this.updateTableState, this);
m.MessageCenter.off(y.EvName.INN_HOT_VAL_CHANGED, this.onHotValueChange, this);
m.MessageCenter.off(y.EvName.INN_QUIT, this.onQuitEvent, this);
m.MessageCenter.off(y.EvName.INN_START_EAT, this.onStartEat, this);
m.MessageCenter.off(y.EvName.INN_ORDER_CREATE, this.onOrderCreated, this);
m.MessageCenter.off(y.EvName.INN_ORDER_FINISH, this.onOrderFinish, this);
m.MessageCenter.off(y.EvName.INN_RECEIVE_TABLE, this.onReceiveTable, this);
m.MessageCenter.off(y.EvName.INN_UNLOCK_TABLE, this.onTableUnlock, this);
m.MessageCenter.off(y.EvName.INN_REDEEMED_TABLE, this.onRedeemed, this);
m.MessageCenter.off(y.EvName.INN_POP_LABEL, this.onPopTextEvent, this);
m.MessageCenter.off(y.EvName.INN_CHECK_CLEAN, this.checkClean, this);
};
e.prototype.onOrderFinish = function() {
this.scene.removeFromScene(this.orderNpc, !0);
this.orderNpc = null;
};
e.prototype.onOrderCreated = function(t, e) {
var o = e.orderId;
this.addOrder2Scene(o);
};
e.prototype.onStateChanged = function() {};
e.prototype.onStartEat = function(t, e) {
var o = g.InnManageModel.tablesData;
if (e.length > 0) for (var i = 0; i < e.length; i++) this.tables[e[i]].getComponent(d.InnTable).updateTable(o[e[i]]);
};
e.prototype.updateTableState = function(t, e) {
var o = g.InnManageModel.tablesData, i = {};
for (var n in e) {
var r = {};
for (var a in e[n]) r[a] = e[n][a];
i[n] = r;
}
for (var a in this.tables) {
var s = this.tables[a].getComponent(d.InnTable);
if (0 == o[a].state && !s.getOrdered()) {
s.updateTable(o[a]);
var l = this.guests[s.guestId];
if (l) {
s.setFree();
this.guestOut(l, i[a]);
} else cc.log("Guest doesn't exist, table " + a + " can't be cleaned");
}
}
};
e.prototype.onReceiveTable = function(t, e) {
if (e.length > 0) for (var o = g.InnManageModel.tablesData, i = 0; i < e.length; i++) {
var n = this.tables[e[i]].getComponent(d.InnTable);
n.updateTable(o[e[i]]);
var r = this.camera.getComponent(cc.Camera).getWorldToScreenPoint(n.coinSpr.convertToWorldSpaceAR(cc.v2(0, 0))), a = g.InnManageModel.getTitleIcon(2), s = cc.v3();
a && a.convertToWorldSpaceAR(cc.v3(0, 0), s);
var c = new cc.Node();
c.addComponent(cc.Sprite).spriteFrame = l.default.common.get("ui/sim/dice_xxb", cc.SpriteFrame);
g.InnManageModel.rewardAnim(c, cc.v3(r.x, r.y), s, function() {
g.InnManageModel.updateMainMenu();
});
}
};
e.prototype.onTableUnlock = function(t, e) {
if (e.length > 0) for (var o = g.InnManageModel.tablesData, i = 0; i < e.length; i++) this.tables[e[i]].getComponent(d.InnTable).updateTable(o[e[i]]);
};
e.prototype.onRedeemed = function(t, e) {
if (this.guests.hasOwnProperty(e)) {
var o = this.guests[e];
o && o.calmDown();
}
};
e.prototype.onHotValueChange = function() {
for (var t in this.tables) this.tables[t].getComponent(d.InnTable).checkLockState();
};
e.prototype.onQuitEvent = function() {
var t = {}, e = {};
for (var o in this.guests) {
var i = this.guests[o];
if (i) {
var n = {};
n.state = i.state;
n.toID = i.tableID > 0 ? i.tableID : i.index;
n.pos = i.node.getPosition();
e[o] = n;
}
}
t.guests = e;
t.leftT = this.timeToNext;
t.orderT = this.orderCD;
t.leaveT = Date.now();
t.id = C.RoleBaseInfo.roleID;
g.InnManageModel.saveData = t;
};
e.prototype.restoreScene = function() {
var t, e, o = this, i = g.InnManageModel.saveData.guests, n = function(n) {
var a = i[n], s = r.pool.get();
s || (s = r.loadPlayer());
s.setPosition(a.pos);
var l = s.getComponent(S.InnGuest);
l.speed = r.speed;
l.state = a.state;
var c = 0;
switch (a.state) {
case g.InnGuestState.TO_TABLE:
r.tables[a.toID].getComponent(d.InnTable).setOrdered(l.sceneID);
c = 1;
break;

case g.InnGuestState.TO_OUT:
c = 2;
break;

case g.InnGuestState.EATING:
t = g.InnManageModel.tablesData[a.toID];
var p = (e = t.tableTaskInfo).dishList;
if (p) {
var h = g.InnManageModel.calculateEndTime(p);
if (!(M.TimeMgr.getSTimestamp() - 1e3 * e.beginTime > h)) {
r.pool.put(s);
return "continue";
}
c = 2;
}
}
l.refreshLook(g.InnManageModel.generateFakeData(), !0, "stand_F", function() {
o.firstInCheckMove(l, c, a.toID);
});
r.scene.add2Scene(s);
r.guests[l.sceneID] = l;
a.state == g.InnGuestState.EATING && r.tables[a.toID].getComponent(d.InnTable).setData(t, a.toID, l.sceneID);
}, r = this;
for (var a in i) n(a);
};
e.prototype.start = function() {
var t = this;
if (0 == g.InnManageModel.innData.newbieId) {
this.isReady = !1;
T.default.show(b.getText(202201004), [ {
name: b.getText(202201003),
flag: 0
} ], function() {
t.isReady = !0;
}, b.getText(202201001));
}
var e = g.InnManageModel.showRewardPrice;
if (e > 0) {
var o = g.InnManageModel.offlineHot, i = b.getText(202201281).replace(/\[1\]/, String(e)).replace(/\[2\]/, String(o)), n = g.InnManageModel.costItems, r = [];
for (var a in n) {
var s = h.getItem(a, "dishconfig"), l = b.getText(s.name);
r.push({
des: l + " x" + n[a]
});
}
g.InnManageModel.showAlert(i, r, [], null, null, !0).then(function(t) {
t.desLabel.horizontalAlign = cc.Label.HorizontalAlign.LEFT;
});
}
var c = this.scene.player, p = this.scene._mountNpc;
c && (c.active = !1);
p && (p.active = !1);
this.scene.setCameraCenter();
this.hotLvData = h.getItem(g.InnManageModel.hotLv, "hotlevelconfig");
this.timeToNext = 0;
var u = g.InnManageModel.saveData;
if (Date.now() - u.leaveT <= 6e4 && C.RoleBaseInfo.roleID == u.id) {
this.timeToNext = u.leftT;
this.restoreScene();
}
var f = g.InnManageModel.innData;
if (f.orderId > 0 && f.orderDailyTims <= 6) {
this.ordered = !0;
this.addOrder2Scene(f.orderId);
}
};
e.prototype.update = function(t) {
var e = M.TimeMgr.getSTimestamp();
this.inOpenTime = e > this.t[0] && this.t[1] > e;
var o = h.getItem(g.InnManageModel.maxLv, "hotlevelconfig"), i = g.InnManageModel.guestNum;
if (this.inOpenTime && this.isReady && i < o.guest) {
this.timeToNext -= 1e3 * t;
if (!g.InnManageModel.checkDishEmpty() && this.timeToNext <= 0) {
this.hotLvData = h.getItem(g.InnManageModel.hotLv, "hotlevelconfig");
this.timeToNext = 1e3 * this.hotLvData.guestcd;
this.addGuest2Scene(g.InnManageModel.getGuestCreatePos());
}
}
for (var n in this.tables) this.tables[n].getComponent(d.InnTable).sceneCall();
g.InnManageModel.reqEndEat();
};
e.prototype.checkClean = function() {
for (var t in this.guests) {
var e = this.guests[t];
if ((null == e ? void 0 : e.tableID) && e.state == g.InnGuestState.EATING) {
var o = this.tables[e.tableID].getComponent(d.InnTable);
if (o.checkFinished()) {
this.guestOut(e);
o.setFree();
e.showPop(9);
}
}
}
};
e.prototype.addOrder2Scene = function(t) {
this.orderNpc = I.NpcFactory.createInnOrderGuest(t);
var e = g.InnManageModel.orderP;
this.orderNpc.setPosition(e);
this.scene.add2Scene(this.orderNpc);
};
e.prototype.checkNullObj = function(t) {
var e = !0;
for (var o in t) e = !1;
return e;
};
e.prototype.createEatingPlayers = function(t) {
var e = this, o = this.loadPlayer(), i = g.InnManageModel.getEatPos(t);
o.x = i.x;
o.y = i.y;
this.scene.add2Scene(o);
var n = o.getComponent(S.InnGuest);
this.guests[n.sceneID] = n;
n.startEat(t);
n.refreshLook(g.InnManageModel.generateFakeData(), !0, "stand_F", function() {
e.firstInCheckMove(n, 3, t);
});
return o;
};
e.prototype.createTables = function() {
var t = g.InnManageModel.tablesData, e = g.InnManageModel.getTableCreatePos();
for (var o in e) {
var i = l.default.prefabs.get("homeSim/InnManage/InnTable", cc.Prefab), n = cc.instantiate(i);
n.groupIndex = f.LayerMask.map;
var r = n.addComponent(d.InnTable);
n.setPosition(cc.v3(e[o].x, e[o].y));
var a = t[o].tableTaskInfo, s = a.dishList, c = 0;
if (s) {
var p = g.InnManageModel.calculateEndTime(s);
if (M.TimeMgr.getSTimestamp() - 1e3 * a.beginTime > p) {
t[o].state = 0;
g.InnManageModel.recordFinishTables(parseInt(o));
} else c = this.createEatingPlayers(parseInt(o)).getComponent(S.InnGuest).sceneID;
}
r.setData(t[o], o, c);
this.tables[o] = n;
this.scene.add2Scene(n);
}
};
e.prototype.createPlayers = function(t) {
var e = this;
this.pool = new cc.NodePool("InnGuest");
return new Promise(function(o) {
var i = h.getTable("dishconfig"), n = [];
for (var r in i) i[r].type == e.curIndex + 1 && n.push(i[r]);
var a = e.loadPlayers(t);
e.takeFrames = 0;
var s = function() {
e.takeFrames++;
for (var t = Date.now(), i = a.next(); ;i = a.next()) {
if (null == i || i.done) {
cc.log("加载假人用时" + e.takeFrames);
o();
return;
}
if (Date.now() - t > 2) {
e.scheduleOnce(function() {
s();
});
return;
}
}
};
s();
});
};
e.prototype.loadPlayers = function(t) {
return a(this, function(e) {
switch (e.label) {
case 0:
e.label = 1;

case 1:
return this.pool.size() < t ? [ 4, this.pool.put(this.loadPlayer()) ] : [ 3, 4 ];

case 2:
e.sent();
e.label = 3;

case 3:
return [ 3, 1 ];

case 4:
return [ 2 ];
}
});
};
e.prototype.loadPlayer = function() {
var t = cc.instantiate(this.prefab);
v.MadUtilsTS.changeLayerFor(t, f.LayerMask.map);
var e = t.addComponent(S.InnGuest);
t.addComponent(E.PlayerBubble);
e.initGuest();
return t;
};
e.prototype.movePlayer = function(t, e) {
var o = u.MapUtils.gameCoor2Grid(e.x, e.y, this.out), i = this._grid, n = i.getNode(o.x, o.y);
if (!n || !n.walkable) return !1;
i.setEndNode(o.x, o.y);
var r = u.MapUtils.gameCoor2Grid(t.node.position.x, t.node.position.y, this.out);
i.setStartNode(r.x, r.y);
if (this._astar.findPath(i)) {
var a = _.PathUtils.beautifyPath(this._astar.path, i, !1), s = u.MapUtils.grid2GCenterCoor(n.x, n.y, this.out), l = this.touchHelper.getPathPoints(a, s.x, s.y);
return t.move(s, l);
}
return !1;
};
e.prototype.addGuest2Scene = function(t) {
var e = this, o = this.pool.get();
o || (o = this.loadPlayer());
o.x = t.x;
o.y = t.y;
var i = o.getComponent(S.InnGuest);
i.speed = this.speed;
i.refreshLook(g.InnManageModel.generateFakeData(), !0, "stand_F", function() {
var t = setTimeout(function() {
var o = e.stArr.indexOf(t);
e.stArr.splice(o, 1);
clearTimeout(t);
e.firstInCheckMove(i);
}, 1e3 * e.cd_1);
e.stArr.push(t);
i.showPop(1);
});
this.scene.add2Scene(o);
this.guests[i.sceneID] = i;
return o;
};
e.prototype.firstInCheckMove = function(t, e, o) {
void 0 === e && (e = 0);
void 0 === o && (o = 0);
switch (e) {
case 0:
this.movePlayerToTrans(t, Math.floor(3 * Math.random() + 2));
break;

case 1:
this.movePlayerToTable(t, o);
break;

case 2:
this.guestOut(t);
break;

default:
cc.log("Guest is eating.");
}
};
e.prototype.movePlayerToTrans = function(t, e) {
var o = this;
t.index = e;
var i = g.InnManageModel.getTransPos(e), n = this.movePlayer(t, i);
if (n) {
t.state = g.InnGuestState.TO_TRANS;
n.then(function() {
t.showPop(2);
var e = setTimeout(function() {
var i = o.stArr.indexOf(e);
o.stArr.splice(i, 1);
clearTimeout(e);
var n = o.checkFreeTable();
n >= 0 ? o.movePlayerToTable(t, n) : o.guestOut(t, null, !0);
}, 1e3 * o.cd_2);
o.stArr.push(e);
});
}
};
e.prototype.checkFreeTable = function() {
var t = -1;
for (var e in this.tables) if (this.tables[e].getComponent(d.InnTable).checkFree()) {
t = parseInt(e);
break;
}
return t;
};
e.prototype.movePlayerToTable = function(t, e) {
var o = this, i = this.tables[e].getComponent(d.InnTable);
i.setOrdered(t.sceneID);
t.tableID = e;
var n = g.InnManageModel.getEatPos(e);
if (n) {
var r = this.movePlayer(t, n);
if (r) {
t.state = g.InnGuestState.TO_TABLE;
r.then(function() {
o.checkClean();
var n = h.getItem(g.InnManageModel.maxLv, "hotlevelconfig"), r = g.InnManageModel.guestNum;
if (g.InnManageModel.checkDishEmpty() || !o.inOpenTime) {
i.setFree();
o.guestOut(t, null, !0);
} else if (r >= n.guest) {
i.setFree();
o.guestOut(t);
t.showPop(9);
} else {
g.InnManageModel.reqStartEat(e);
t.startEat(e);
t.showPop(3);
}
});
}
}
};
e.prototype.guestOut = function(t, e, o) {
var i = this;
void 0 === e && (e = null);
void 0 === o && (o = !1);
var n = g.InnManageModel.getGuestCreatePos();
if (n) {
t.state = g.InnGuestState.TO_OUT;
if (o) t.showPop(6); else {
var r = !1;
if (e) {
1 != e.eventId && (r = !0);
t.showPopularChange(e);
}
t.showPop(r ? 7 : 4);
}
var a = setTimeout(function() {
var e = i.stArr.indexOf(a);
i.stArr.splice(e, 1);
clearTimeout(a);
var o = i.movePlayer(t, n);
o && o.then(function() {
i.scheduleOnce(function() {
i.guests[t.sceneID] = null;
delete i.guests[t.sceneID];
i.scene.removeFromScene(t.node, !1);
i.pool.put(t.node);
});
});
}, 1e3 * this.cd_3);
this.stArr.push(a);
}
};
e.prototype.stopGuest = function(t) {
t.state = g.InnGuestState.IDLE;
t.stop();
};
e.prototype.onPopTextEvent = function() {};
e.prototype.playSound = function(t) {
var e = this.talkCf[t];
if (e) {
Math.floor(100 * Math.random());
e.name;
}
};
e.prototype.onDestroy = function() {
g.InnManageModel.clearTextPop();
this.pool.clear();
for (var t = 0; t < this.stArr.length; t++) clearTimeout(this.stArr[t]);
s.PopUpMgr.removePopUp(this.baseMenu);
g.InnManageModel.mainmenu = null;
this.removeEventListeners();
};
return r([ k ], e);
}(cc.Component));
o.default = N;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../core/pathfinding/PathUtils": "PathUtils",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/uicomponents/Alert": "Alert",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"../../mgrs/TimeMgr": "TimeMgr",
"../../models/InnManageModel": "InnManageModel",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../utils/EvName": "EvName",
"../../utils/LayerMask": "LayerMask",
"../../utils/MadUtilsTS": "MadUtilsTS",
"../GSceneMap": "GSceneMap",
"../helpers/NpcFactory": "NpcFactory",
"../maputils/MapUtils": "MapUtils",
"../objects/InnTable": "InnTable",
"../objects/components/PlayerBubble": "PlayerBubble",
"../objects/roles/InnGuest": "InnGuest"
} ],