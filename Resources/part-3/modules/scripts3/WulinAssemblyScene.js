WulinAssemblyScene: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bd6e0qhhC9G+aJtb/2/LI4T", "WulinAssemblyScene");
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
o.WulinAssemblyScene = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/pathfinding/PathUtils"), c = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/gamescenes/maputils/MapUtils"), l = t("../../../scripts/gamescenes/objects/components/Runner"), h = t("../../../scripts/mgrs/BattleMgr"), u = t("../../../scripts/mgrs/GSceneMgr"), d = t("../../../scripts/mgrs/LayerMgr"), g = t("../../../scripts/models/MultiPlayerModel"), m = t("../../../scripts/models/RoleOtherInfo"), f = t("../../../scripts/models/UserModel"), y = t("../../../scripts/models/vos/RoleBaseInfo"), v = t("../../../scripts/utils/EvName"), _ = t("../../../scripts/mgrs/BundleMgr"), M = t("../../../scripts/core/ui/mgrs/PopUpMgr"), C = t("../../utils3/EvName3"), I = cc._decorator.ccclass, b = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.curNpcMap = {};
e._girlMap = {};
e.gameScene = null;
e._grid = null;
e.mapOfPlayers = {};
e.multiPlayerMap = {};
e.playersNum = 0;
e.touchHelper = null;
e._astar = null;
e.out = cc.v3();
e.mountRes = {};
e.itemArray = [];
e.maxNum = 30;
return e;
}
e.prototype.onLoad = function() {
this.gameScene = this.getComponent("GSceneMap");
if (this.gameScene) {
this._grid = this.gameScene.grid;
this.touchHelper = this.getComponent("TouchHelper");
this._astar = this.touchHelper._astar;
}
this.addEventListeners();
};
e.prototype.start = function() {
this.addFightingPairs();
this.schedule(this.checkAddPlayerFunc, .3);
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(v.EvName.STC_ROLE_MOVE_NOTIFY, this.onMovePlayerEvent, this);
r.MessageCenter.on(v.EvName.STC_LEAVE_SCENE, this.onLeaveSceneUpdate, this);
r.MessageCenter.on(v.EvName.STC_ROLE_TALK_EVENT, this.onUpdatePlayerTalk, this);
r.MessageCenter.on(v.EvName.CHANGE_ELITE_NPC, this.changeEliteNpc, this);
r.MessageCenter.on(v.EvName.STC_FLY_MAP_NOTIFY, this.flyMapPos, this);
r.MessageCenter.on(v.EvName.SHOW_WULIN_FIGHTING_PAIR, this.onShowFightPair, this);
r.MessageCenter.on(v.EvName.CLEAN_WULIN_TEMP_ROLE, this.onCleanWulinTempRole, this);
r.MessageCenter.on(v.EvName.WULIN_GEN_FINAL_WINNER, this.onFinalShow, this);
r.MessageCenter.on(v.EvName.OTHER_CHANGE_FOLLOWER, this.onOtherFollowCh, this);
r.MessageCenter.on(C.EvName3.OTHER_CHANGE_PARTNERS, this.onOtherPartnersCh, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(v.EvName.STC_ROLE_MOVE_NOTIFY, this.onMovePlayerEvent, this);
r.MessageCenter.off(v.EvName.STC_LEAVE_SCENE, this.onLeaveSceneUpdate, this);
r.MessageCenter.off(v.EvName.STC_ROLE_TALK_EVENT, this.onUpdatePlayerTalk, this);
r.MessageCenter.off(v.EvName.CHANGE_ELITE_NPC, this.changeEliteNpc, this);
r.MessageCenter.off(v.EvName.STC_FLY_MAP_NOTIFY, this.flyMapPos, this);
r.MessageCenter.off(v.EvName.SHOW_WULIN_FIGHTING_PAIR, this.onShowFightPair, this);
r.MessageCenter.off(v.EvName.CLEAN_WULIN_TEMP_ROLE, this.onCleanWulinTempRole, this);
r.MessageCenter.off(v.EvName.WULIN_GEN_FINAL_WINNER, this.onFinalShow, this);
r.MessageCenter.off(v.EvName.OTHER_CHANGE_FOLLOWER, this.onOtherFollowCh, this);
r.MessageCenter.off(C.EvName3.OTHER_CHANGE_PARTNERS, this.onOtherPartnersCh, this);
};
e.prototype.onFinalShow = function() {
_.default.wulinBundle.load("arenaMatchUI/ArenaCelebrateUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("ArenaCelebrateUI");
M.PopUpMgr.addPopUp(o, d.LayerMgr.popDownLayer, 0);
});
};
e.prototype.onCleanWulinTempRole = function() {
for (var t = g.MultiPlayerModel.fightingPair, e = g.MultiPlayerModel.mapOfRoleData, o = 0; o < t.length; o++) {
var i = t[o];
if (this.multiPlayerMap[i]) if (e[i]) {
(s = this.multiPlayerMap[i]).x = this.mapOfPlayers[i].mapPosX;
s.y = this.mapOfPlayers[i].mapPosY;
this.mapOfPlayers[i].wulinTemp = 0;
} else if (i == y.RoleBaseInfo.roleID) {
var s = f.UserModel.getPlayer(), n = f.UserModel.getPlayerPos();
s.x = n.x;
s.y = n.y;
} else {
this.gameScene.removeFromScene(this.multiPlayerMap[i]);
delete this.multiPlayerMap[i];
delete this.mapOfPlayers[i];
this.playersNum--;
}
}
};
e.prototype.addFightingPairs = function() {
var t = c.getConstByID(382), e = c.getConstByID(384), o = c.getConstByID(383), i = g.MultiPlayerModel.getTempRoleDatas(), s = g.MultiPlayerModel.fightingPair;
if (s.length > 0) for (var n = 0; n < s.length; n++) if (i[s[n]]) this.joinStudyMap(i[s[n]]); else if (this.multiPlayerMap[s[n]]) {
(r = this.multiPlayerMap[s[n]]).x = n % 2 == 0 ? t : e;
r.y = o - 80 * Math.floor(n / 2);
(a = r.getComponent("Runner")).stop();
a.direction = n % 2 == 0 ? l.Direction.RIGHT : l.Direction.LEFT;
} else if (parseInt(s[n]) == y.RoleBaseInfo.roleID) {
var r, a, p = n % 2 == 0 ? t : e, h = o - 80 * Math.floor(n / 2);
(a = (r = f.UserModel.getPlayer()).getComponent("Runner")).stop();
r.x = p;
r.y = h;
a.direction = n % 2 == 0 ? l.Direction.RIGHT : l.Direction.LEFT;
}
};
e.prototype.onShowFightPair = function() {
this.addFightingPairs();
};
e.prototype.joinStudyMap = function(t) {
void 0 === t && (t = {});
var e = t, o = e.sceneRoleInfo, i = o.roleID, s = e.mapPosX, n = e.mapPosY, r = 0;
if (e.hasOwnProperty("wulinTemp") && e.wulinTemp > 0) {
var a = (r = e.wulinTemp) % 2 == 1 ? c.getConstByID(383) : c.getConstByID(385);
s = r % 2 == 1 ? c.getConstByID(382) : c.getConstByID(384);
n = a - 80 * Math.floor((r - 1) / 2);
} else if (this.playersNum >= this.maxNum) return !1;
if (i == y.RoleBaseInfo.roleID) return !1;
if (this.multiPlayerMap.hasOwnProperty(i)) return !1;
var p = f.UserModel.getPlayerAvatar(), h = p.getComponent("PlayerAvatar");
p.x = s;
p.y = n;
h.refreshLook(m.RoleOtherInfo.getOtherRoleInfoData(o));
this.gameScene.add2Scene(p);
if (r > 0) {
var u = p.getComponent("Runner");
u.stop();
u.direction = r % 2 == 1 ? l.Direction.RIGHT : l.Direction.LEFT;
}
this.mapOfPlayers[i] = e;
this.multiPlayerMap[i] = p;
this.playersNum++;
this.addFollower(o, p, s, n);
return !0;
};
e.prototype.checkWulinShow = function(t) {
void 0 === t && (t = {});
var e = t;
if (e.hasOwnProperty("wulinTemp")) {
var o = e.sceneRoleInfo.roleID, i = this.multiPlayerMap[o], s = e.wulinTemp, n = s % 2 == 1 ? c.getConstByID(382) : c.getConstByID(384);
if (n != i.x) {
var r = (s % 2 == 1 ? c.getConstByID(383) : c.getConstByID(385)) - 80 * Math.floor((s - 1) / 2);
i.x = n;
i.y = r;
i.getComponent("PlayerAvatar").setAnimation("stand_F");
var a = i.getComponent("Runner");
a.stop();
a.direction = s % 2 == 1 ? l.Direction.RIGHT : l.Direction.LEFT;
}
}
};
e.prototype.onMovePlayerEvent = function(t, e) {
var o = e.passBackValue, i = e.moveSpeed, s = {
x: e.toPosX,
y: e.toPosY
}, n = e.roleId;
!this.multiPlayerMap.hasOwnProperty(n) || this.mapOfPlayers[n].hasOwnProperty("wulinTemp") && 0 != this.mapOfPlayers[n].wulinTemp || this.moveOtherPlayer(this.multiPlayerMap[n], s, i, o);
if (this.mapOfPlayers.hasOwnProperty(n)) {
this.mapOfPlayers[n].mapPosX = e.toPosX;
this.mapOfPlayers[n].mapPosY = e.toPosY;
}
this.follow(s, n);
n == y.RoleBaseInfo.roleID && f.UserModel.setPlayerPos(cc.v2(e.toPosX, e.toPosY));
};
e.prototype.moveOtherPlayer = function(t, e, o, i) {
var s = p.MapUtils.gameCoor2Grid(e.x, e.y, this.out), n = this._grid, r = n.getNode(s.x, s.y);
if (r && r.walkable) if (t) {
n.setEndNode(s.x, s.y);
var l = p.MapUtils.gameCoor2Grid(t.position.x, t.position.y, this.out);
n.setStartNode(l.x, l.y);
var h = !1, u = t.getComponent("MountAvatar");
if (u) {
var d = c.getItem(u.getMountID(), "mount");
h = parseInt(d.special) > 0;
}
if (this._astar.findPath(n, h)) {
var g = a.PathUtils.beautifyPath(this._astar.path, n, !1), m = p.MapUtils.grid2GCenterCoor(r.x, r.y, this.out), f = this.touchHelper.getPathPoints(g, m.x, m.y), y = t.getComponent("Runner");
y.speed = i;
t.getComponent("MountAvatar") ? y.running = 1 : y.running = o;
y.headTo(m.x, m.y, f);
}
} else cc.log("玩家已经不在这个场景了！！！");
};
e.prototype.onLeaveSceneUpdate = function(t, e) {
var o = e, i = o.roleId;
if (this.mapOfPlayers.hasOwnProperty(i)) {
if (this.mapOfPlayers[i].hasOwnProperty("wulinTemp") && this.mapOfPlayers[i].wulinTemp > 0) {
this.mapOfPlayers[i].mapPosX = 0;
this.mapOfPlayers[i].mapPosY = 0;
return;
}
var s = this.getComponent("DelegateScene");
s && s.removeMultiFollower(o.roleId);
(s = this.getComponent("PartnerScene")) && s.removeMultiPartners(o.roleId);
this.gameScene.removeFromScene(this.multiPlayerMap[i]);
delete this.multiPlayerMap[i];
delete this.mapOfPlayers[i];
this.playersNum--;
}
};
e.prototype.changeEliteNpc = function(t, e) {
for (var o = e, i = 0; i < o.length; i++) this.gameScene._currentSceneNpc.hasOwnProperty(o[i]) && (this.gameScene._currentSceneNpc[o[i]].active = !0);
};
e.prototype.flyMapPos = function(t, e) {
var o = cc.v2(e.MapPosX, e.MapPosY), i = e.RoleId;
if (i == y.RoleBaseInfo.roleID) {
(s = this.gameScene.player.getComponent(l.Runner)).stop();
this.gameScene.player.setPosition(o);
s.changeDirectionByRadians(0);
} else if (this.multiPlayerMap.hasOwnProperty(i)) {
var s;
(s = this.multiPlayerMap[i].getComponent(l.Runner)).stop();
this.multiPlayerMap[i].setPosition(o);
s.changeDirectionByRadians(0);
}
};
e.prototype.onUpdatePlayerTalk = function(t, e) {
if (!h.BattleMgr.inBattle) {
this.multiPlayerMap.hasOwnProperty(e.SenderId) && (o = this.multiPlayerMap[e.SenderId].getComponent("PlayerBubble")) && o.showChatContentUI(e);
if (e.SenderId == y.RoleBaseInfo.roleID) {
var o;
(o = this.gameScene.player.getComponent("PlayerBubble")) && o.showChatContentUI(e);
}
}
};
e.prototype.addFollower = function(t, e, o, i) {
var s = this.getComponent("DelegateScene");
s && s.addMultiFollower(t, e, o, i);
(s = this.getComponent("PartnerScene")) && s.addMultiPartner(t, e, o, i);
};
e.prototype.follow = function(t, e) {
var o = this.getComponent("DelegateScene");
if (o) {
var i = o.getFollowerById(e);
if (i) {
var s = i.getComponent("FollowButler");
s.updateSpeed();
s.setDest({
x: t.x,
y: t.y
});
}
}
if (o = this.getComponent("PartnerScene")) {
var n = o.getPartners(e);
for (var r in n) n[r].setEndPos({
x: t.x,
y: t.y
});
}
};
e.prototype.onOtherFollowCh = function(t, e) {
var o = e.roleId;
if (this.mapOfPlayers.hasOwnProperty(o)) {
var i = this.getComponent("DelegateScene");
if (i) {
var s = this.mapOfPlayers[o].sceneRoleInfo;
s.HouseKeep = e.houseKeep;
if (e.houseKeep > 0) {
var n = i.getFollowerById(o);
if (n) {
var r = n.getComponent("FollowButler");
r.setMaster(o, e.houseKeep, s.RoleMount);
r.setPlayer();
} else {
var a = this.mapOfPlayers[o];
this.addFollower(s, this.multiPlayerMap[o], a.mapPosX, a.mapPosY);
}
} else i.removeMultiFollower(o);
}
}
};
e.prototype.onOtherPartnersCh = function(t, e) {
var o = e.roleId;
if (this.mapOfPlayers.hasOwnProperty(o)) {
var i = this.getComponent("PartnerScene");
if (i) {
var s = this.mapOfPlayers[o], n = this.mapOfPlayers[o].sceneRoleInfo;
n.FriendPartners = e.FriendPartners;
i.addMultiPartner(n, this.multiPlayerMap[o], s.mapPosX, s.mapPosY);
}
}
};
e.prototype.onDestroy = function() {
this.unschedule(this.checkAddPlayerFunc);
this.removeEventListeners();
};
e.prototype.setPlayerActive = function(t) {
var e = t, o = e.sceneRoleInfo.roleID;
e.wulinTemp = this.mapOfPlayers[o].wulinTemp;
this.mapOfPlayers[o] = e;
};
e.prototype.update = function() {
u.GSceneMgr.mode;
this.gameScene && this.gameScene.checkWuXingGearNpc();
};
e.prototype.checkAddPlayerFunc = function() {
if (9 == u.GSceneMgr.mode) {
var t = g.MultiPlayerModel.mapOfRoleData;
for (var e in t) {
var o = t[e].sceneRoleInfo.roleID;
if (!this.mapOfPlayers.hasOwnProperty(o)) {
this.joinStudyMap(t[e]);
break;
}
this.mapOfPlayers[o].mapPosX < 0 && this.setPlayerActive(t[e]);
}
}
};
return n([ I ], e);
}(cc.Component);
o.WulinAssemblyScene = b;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/pathfinding/PathUtils": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gamescenes/maputils/MapUtils": void 0,
"../../../scripts/gamescenes/objects/components/Runner": void 0,
"../../../scripts/mgrs/BattleMgr": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/MultiPlayerModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0,
"../../utils3/EvName3": "EvName3"
} ],