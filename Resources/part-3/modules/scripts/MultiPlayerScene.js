MultiPlayerScene: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9797aEU7IJMTo8/1MzBeLHJ", "MultiPlayerScene");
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
o.MultiPlayerScene = void 0;
var a = t("../../gameconfigs/CFMgr"), s = t("../../gameconfigs/LangMgr"), l = t("../../core/events/MessageCenter"), c = t("../../utils/EvName"), p = t("../helpers/NpcFactory"), h = t("../../models/MultiPlayerModel"), u = t("../maputils/MapUtils"), f = t("../../core/pathfinding/PathUtils"), d = t("../../models/RoleOtherInfo"), g = t("../../models/vos/RoleBaseInfo"), m = t("../../models/CopyFightModel"), y = t("../../mgrs/GSceneMgr"), v = t("../../mgrs/LayerMgr"), _ = t("../objects/components/Runner"), S = t("../../models/UserModel"), M = t("../../mgrs/BattleMgr"), I = cc._decorator.ccclass, E = function(e) {
n(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.curNpcMap = {};
t._girlMap = {};
t.gameScene = null;
t._grid = null;
t.mapOfPlayers = {};
t.multiPlayerMap = {};
t.touchHelper = null;
t._astar = null;
t.out = cc.v3();
t.mountRes = {};
t.itemArray = [];
return t;
}
o.prototype.onLoad = function() {
this.gameScene = this.getComponent("GSceneMap");
if (this.gameScene) {
this._grid = this.gameScene.grid;
this.touchHelper = this.getComponent("TouchHelper");
this._astar = this.touchHelper._astar;
}
this.addEventListeners();
};
o.prototype.addEventListeners = function() {
var e = this;
l.MessageCenter.on(c.EvName.STC_ROLE_MOVE_NOTIFY, this.onMovePlayerInfo, this);
l.MessageCenter.on(c.EvName.STC_LEAVE_SCENE, this.onLeaveSceneUpdate, this);
l.MessageCenter.on(c.EvName.STC_ROLE_TALK_EVENT, this.onUpdatePlayerTalk, this);
l.MessageCenter.on(c.EvName.COPY_KILL_MASTER, this.onKillMasterNpc, this);
l.MessageCenter.on(c.EvName.COPY_REWARD_EVENT, this.onCopyRewardEvent, this);
l.MessageCenter.on(c.EvName.OPEN_GEAR_EVENT, this.onOpenGearEvent, this);
l.MessageCenter.on(c.EvName.FIGHT_SMALL_MASTER_EVENT, this.onFightMasterEvent, this);
l.MessageCenter.on(c.EvName.TEAM_CHANGE_EQUIP_EVENT, this.onTeamChangeEquipEvent, this);
l.MessageCenter.on(c.EvName.TEAM_RESET_GEAR_EVENT, this.onResetGearEvent, this);
l.MessageCenter.on(c.EvName.GEAR_FINISH_EVENT, this.onGearOverEvent, this);
l.MessageCenter.on(c.EvName.CHANGE_ELITE_NPC, this.changeEliteNpc, this);
l.MessageCenter.on(c.EvName.CHANGE_TIANJI_LOCK, this.changeTianJiLock, this);
l.MessageCenter.on(c.EvName.STC_FLY_MAP_NOTIFY, this.flyMapPos, this);
l.MessageCenter.on(c.EvName.CHANGE_OBSTACLE_NPC, this.changeObstacleNpc, this);
l.MessageCenter.on(c.EvName.OTHER_CHANGE_FOLLOWER, this.onOtherFollowCh, this);
Promise.resolve().then(function() {
return t("../../../scripts3/utils3/EvName3");
}).then(function(t) {
l.MessageCenter.on(t.EvName3.OTHER_CHANGE_PARTNERS, e.onOtherPartnersCh, e);
});
};
o.prototype.removeEventListeners = function() {
var e = this;
l.MessageCenter.off(c.EvName.STC_ROLE_MOVE_NOTIFY, this.onMovePlayerInfo, this);
l.MessageCenter.off(c.EvName.STC_LEAVE_SCENE, this.onLeaveSceneUpdate, this);
l.MessageCenter.off(c.EvName.STC_ROLE_TALK_EVENT, this.onUpdatePlayerTalk, this);
l.MessageCenter.off(c.EvName.COPY_KILL_MASTER, this.onKillMasterNpc, this);
l.MessageCenter.off(c.EvName.COPY_REWARD_EVENT, this.onCopyRewardEvent, this);
l.MessageCenter.off(c.EvName.OPEN_GEAR_EVENT, this.onOpenGearEvent, this);
l.MessageCenter.off(c.EvName.FIGHT_SMALL_MASTER_EVENT, this.onFightMasterEvent, this);
l.MessageCenter.off(c.EvName.TEAM_CHANGE_EQUIP_EVENT, this.onTeamChangeEquipEvent, this);
l.MessageCenter.off(c.EvName.TEAM_RESET_GEAR_EVENT, this.onResetGearEvent, this);
l.MessageCenter.off(c.EvName.GEAR_FINISH_EVENT, this.onGearOverEvent, this);
l.MessageCenter.off(c.EvName.CHANGE_ELITE_NPC, this.changeEliteNpc, this);
l.MessageCenter.off(c.EvName.CHANGE_TIANJI_LOCK, this.changeTianJiLock, this);
l.MessageCenter.off(c.EvName.STC_FLY_MAP_NOTIFY, this.flyMapPos, this);
l.MessageCenter.off(c.EvName.CHANGE_OBSTACLE_NPC, this.changeObstacleNpc, this);
l.MessageCenter.off(c.EvName.OTHER_CHANGE_FOLLOWER, this.onOtherFollowCh, this);
Promise.resolve().then(function() {
return t("../../../scripts3/utils3/EvName3");
}).then(function(t) {
l.MessageCenter.off(t.EvName3.OTHER_CHANGE_PARTNERS, e.onOtherPartnersCh, e);
});
};
o.prototype.joinStudyMap = function(t) {
void 0 === t && (t = {});
var e = t, o = e.sceneRoleInfo, i = o.roleID, n = e.mapPosX, r = e.mapPosY;
if (i != g.RoleBaseInfo.roleID) {
var s = y.GSceneMgr.getCurSceneID(), l = a.getItem(s, "map");
if (!this.multiPlayerMap.hasOwnProperty(i)) if (1 == l.fly && parseInt(o.RoleMount) > 0) {
var c = o.RoleMount;
this.addMountRes(c, n, r, o, i, e);
} else {
var p = S.UserModel.getPlayerAvatar(), h = p.getComponent("PlayerAvatar");
p.x = n;
p.y = r;
h.refreshLook(d.RoleOtherInfo.getOtherRoleInfoData(o));
this.gameScene.add2Scene(p);
this.multiPlayerMap[i] = p;
this.mapOfPlayers[i] = e;
this.addFollower(o, p, n, r);
}
}
};
o.prototype.onMovePlayerInfo = function(t, e) {
var o = e.passBackValue, i = e.moveSpeed, n = {
x: e.toPosX,
y: e.toPosY
}, r = e.roleId;
this.multiPlayerMap.hasOwnProperty(r) && this.moveOtherPlayer(this.multiPlayerMap[r], n, i, o);
if (this.mapOfPlayers.hasOwnProperty(r)) {
this.mapOfPlayers[r].mapPosX = e.toPosX;
this.mapOfPlayers[r].mapPosY = e.toPosY;
}
this.follow(n, r);
r == g.RoleBaseInfo.roleID && S.UserModel.setPlayerPos(cc.v2(e.toPosX, e.toPosY));
};
o.prototype.moveOtherPlayer = function(t, e, o, i) {
var n = u.MapUtils.gameCoor2Grid(e.x, e.y, this.out), r = this._grid, a = r.getNode(n.x, n.y);
if (a && a.walkable) if (t) {
r.setEndNode(n.x, n.y);
var s = u.MapUtils.gameCoor2Grid(t.position.x, t.position.y, this.out);
r.setStartNode(s.x, s.y);
if (this._astar.findPath(r)) {
var l = f.PathUtils.beautifyPath(this._astar.path, r, !1), c = u.MapUtils.grid2GCenterCoor(a.x, a.y, this.out), p = this.touchHelper.getPathPoints(l, c.x, c.y), h = t.getComponent("Runner");
h.speed = i;
t.getComponent("MountAvatar") ? h.running = 1 : h.running = o;
h.headTo(c.x, c.y, p);
}
} else cc.log("玩家已经不在这个场景了！！！");
};
o.prototype.onLeaveSceneUpdate = function(t, e) {
var o = e;
if (this.multiPlayerMap.hasOwnProperty(o.roleId)) {
var i = this.getComponent("DelegateScene");
i && i.removeMultiFollower(o.roleId);
(i = this.getComponent("PartnerScene")) && i.removeMultiPartners(o.roleId);
this.gameScene.removeFromScene(this.multiPlayerMap[o.roleId]);
delete this.multiPlayerMap[o.roleId];
delete this.mapOfPlayers[o.roleId];
}
};
o.prototype.onKillMasterNpc = function(t, e) {
for (var o = 0; o < e.length; o++) if (this.gameScene._currentSceneNpc.hasOwnProperty(e[o])) {
var i = this.gameScene._currentSceneNpc[e[o]], n = i.getComponent("NPC64");
n || (n = i.getComponent("NPC65"));
n || (n = i.getComponent("NPC94"));
n || (n = i.getComponent("AreaMaster64"));
n.changeNpcModel();
var r = a.getItem(e[o], "elite_npc");
r && parseInt(r.killnpc) > 0 && this.gameScene._currentSceneNpc.hasOwnProperty(r.killnpc) && (this.gameScene._currentSceneNpc[r.killnpc].active = !0);
var s = a.getItem(e[o], "gear");
if (s && 1 == s.type1) {
i.active = !1;
var l = u.MapUtils.gameCoor2Grid(i.x, i.y), c = this._grid.getNode(l.x, l.y);
c && (c.walkable = !0);
}
}
if (m.CopyFightModel.exitNpcObj) {
var h = m.CopyFightModel.exitNpcObj.properties.gear, f = m.CopyFightModel.exitNpcObj.properties.npcid;
if (0 == h && m.CopyFightModel.getOpenOverGearState(h, f)) {
var d = p.NpcFactory.createElitExitNpc(m.CopyFightModel.exitNpcObj), g = u.MapUtils.mapGameCoorConvert(m.CopyFightModel.exitNpcObj.x, m.CopyFightModel.exitNpcObj.y);
d.setPosition(cc.v3(g.x, g.y));
this.gameScene.add2Scene(d);
var y = u.MapUtils.gameCoor2Grid(d.position.x, d.position.y), v = this._grid.getNode(y.x, y.y);
v && (v.walkable = !1);
}
}
};
o.prototype.onCopyRewardEvent = function(t, e) {
for (var o = 0; o < e.length; o++) this.itemArray.push(e[o]);
this.wordShowEffect();
};
o.prototype.wordShowEffect = function() {
if (this.itemArray && this.itemArray.length) {
var t = this.itemArray[0], e = a.getItem(t.ItemID, "item"), o = cc.view.getVisibleSize(), i = new cc.Node();
i.addComponent(cc.Label);
i.addComponent(cc.LabelOutline);
i.setPosition(cc.v3(.25 * o.width, .25 * o.height));
i.color = cc.color(0, 0, 0, 255);
i.getComponent(cc.Label).fontSize = 25;
i.setAnchorPoint(.5, 0);
v.LayerMgr.popUpLayer1.addChild(i);
i.getComponent(cc.Label).string = s.getText(e.Name) + "*" + t.ItemCount;
var n = i.getComponent(cc.LabelOutline);
n.color = cc.color(255, 255, 255, 255);
n.width = 3;
var r = this;
cc.tween(i).by(5, {
position: cc.v3(0, 300, 0)
}).call(function() {
v.LayerMgr.popUpLayer1.destroyAllChildren();
r.wordShowEffect();
}).start();
this.itemArray.splice(0, 1);
}
};
o.prototype.onOpenGearEvent = function(t, e) {
if (this.gameScene.checkObject.hasOwnProperty(e)) {
var o = this.gameScene.checkObject[e], i = a.getItem(e, "checkpoint");
if (i.activation.length > 1) {
var n = p.NpcFactory.createCopyGearNpc(i.activation), r = u.MapUtils.mapGameCoorConvert(o.x, o.y);
n.setPosition(cc.v3(r.x, r.y));
this.gameScene.objectdownlayer.addChild(n);
}
}
};
o.prototype.onFightMasterEvent = function(t, e) {
if (this.gameScene.elitSceneNpc.hasOwnProperty(e.npcId)) {
var o = this.gameScene.elitSceneNpc[e.npcId].getComponent("NPC64");
o && o.showFightAct(e);
}
if (this.multiPlayerMap.hasOwnProperty(e.soloId) && e.soloId != g.RoleBaseInfo.roleID) {
var i = this.multiPlayerMap[e.soloId].getComponent("PlayerAvatar");
i && i.setPlayerFightState(e);
}
};
o.prototype.onTeamChangeEquipEvent = function() {};
o.prototype.onResetGearEvent = function(t, e) {
for (var o = 0; o < e.length; o++) this.gameScene._currentSceneNpc.hasOwnProperty(e[o]) && this.gameScene._currentSceneNpc[e[o]].getComponent("NPC65").resetNpcModel();
};
o.prototype.onGearOverEvent = function() {
if (m.CopyFightModel.exitNpcObj) {
var t = m.CopyFightModel.exitNpcObj.properties.gear, e = m.CopyFightModel.exitNpcObj.properties.npcid;
if (parseInt(t) > 0 && m.CopyFightModel.getOpenOverGearState(t, e)) {
var o = p.NpcFactory.createElitExitNpc(m.CopyFightModel.exitNpcObj), i = u.MapUtils.mapGameCoorConvert(m.CopyFightModel.exitNpcObj.x, m.CopyFightModel.exitNpcObj.y);
o.setPosition(cc.v3(i.x, i.y));
this.gameScene.add2Scene(o);
var n = u.MapUtils.gameCoor2Grid(o.position.x, o.position.y), r = this._grid.getNode(n.x, n.y);
r && (r.walkable = !1);
}
}
};
o.prototype.changeEliteNpc = function(t, e) {
for (var o = e, i = 0; i < o.length; i++) this.gameScene._currentSceneNpc.hasOwnProperty(o[i]) && (this.gameScene._currentSceneNpc[o[i]].active = !0);
};
o.prototype.changeObstacleNpc = function(t, e) {
for (var o in e) if (this.gameScene._currentSceneNpc.hasOwnProperty(e[o].Id)) {
var i = this.gameScene._currentSceneNpc[e[o].Id], n = e[o].pos, r = i.getComponent("NPC95");
if (e[o].active) {
i.setPosition(n);
r.appearArmaturePlay();
var a = u.MapUtils.gameCoor2Grid(n.x, n.y);
this._grid.getNode(a.x, a.y).walkable = !1;
} else {
r.clearArmaturePlay();
var s = u.MapUtils.gameCoor2Grid(n.x, n.y);
this._grid.getNode(s.x, s.y).walkable = !0;
}
}
};
o.prototype.flyMapPos = function(t, e) {
var o = cc.v2(e.MapPosX, e.MapPosY), i = e.RoleId;
if (i == g.RoleBaseInfo.roleID) {
(n = this.gameScene.player.getComponent(_.Runner)).stop();
this.gameScene.player.setPosition(o);
n.changeDirectionByRadians(0);
} else if (this.multiPlayerMap.hasOwnProperty(i)) {
var n;
(n = this.multiPlayerMap[i].getComponent(_.Runner)).stop();
this.multiPlayerMap[i].setPosition(o);
n.changeDirectionByRadians(0);
}
};
o.prototype.changeTianJiLock = function(t, e) {
var o = e;
for (var i in o) if (this.gameScene._currentSceneNpc.hasOwnProperty(i)) {
var n = this.gameScene._currentSceneNpc[i].getComponent("NPC94");
n && (o[i].hasOwnProperty("status") && 1 == o[i].status ? n.changeNpcModel() : n.resetNpcModel());
}
};
o.prototype.onUpdatePlayerTalk = function(t, e) {
if (!M.BattleMgr.inBattle) {
this.multiPlayerMap.hasOwnProperty(e.SenderId) && (o = this.multiPlayerMap[e.SenderId].getComponent("PlayerBubble")) && o.showChatContentUI(e);
if (e.SenderId == g.RoleBaseInfo.roleID) {
var o;
(o = this.gameScene.player.getComponent("PlayerBubble")) && o.showChatContentUI(e);
}
}
};
o.prototype.addMountRes = function(t, e, o, i, n, r) {
var a = S.UserModel.getMountAvatar(), s = a.getComponent("MountAvatar");
a.x = e;
a.y = o;
s.refreshLook(d.RoleOtherInfo.getOtherRoleInfoData(i), t);
a.getComponent(_.Runner).running = 1;
this.gameScene.add2Scene(a);
this.multiPlayerMap[n] = a;
this.mapOfPlayers[n] = r;
this.addFollower(i, a, e, o);
};
o.prototype.addFollower = function(t, e, o, i) {
var n = this.getComponent("DelegateScene");
n && n.addMultiFollower(t, e, o, i);
(n = this.getComponent("PartnerScene")) && n.addMultiPartner(t, e, o, i);
};
o.prototype.follow = function(t, e) {
var o = this.getComponent("DelegateScene");
if (o) {
var i = o.getFollowerById(e);
if (i) {
var n = i.getComponent("FollowButler");
n.updateSpeed();
n.setDest({
x: t.x,
y: t.y
});
}
}
if (o = this.getComponent("PartnerScene")) {
var r = o.getPartners(e);
for (var a in r) r[a].setEndPos({
x: t.x,
y: t.y
});
}
};
o.prototype.onOtherFollowCh = function(t, e) {
var o = e.roleId;
if (this.mapOfPlayers.hasOwnProperty(o)) {
var i = this.getComponent("DelegateScene");
if (i) {
var n = this.mapOfPlayers[o].sceneRoleInfo;
n.HouseKeep = e.houseKeep;
if (e.houseKeep > 0) {
var r = i.getFollowerById(o);
if (r) {
var a = r.getComponent("FollowButler");
a.setMaster(o, e.houseKeep, n.RoleMount);
a.setPlayer();
} else {
var s = this.mapOfPlayers[o];
this.addFollower(n, this.multiPlayerMap[o], s.mapPosX, s.mapPosY);
}
} else i.removeMultiFollower(o);
}
}
};
o.prototype.onOtherPartnersCh = function(t, e) {
var o = e.roleId;
if (this.mapOfPlayers.hasOwnProperty(o)) {
var i = this.getComponent("PartnerScene");
if (i) {
var n = this.mapOfPlayers[o], r = this.mapOfPlayers[o].sceneRoleInfo;
r.FriendPartners = e.FriendPartners;
i.addMultiPartner(r, this.multiPlayerMap[o], n.mapPosX, n.mapPosY);
}
}
};
o.prototype.onDestroy = function() {
this.removeEventListeners();
};
o.prototype.update = function() {
var t = y.GSceneMgr.mode;
if (4 == t || 5 == t) {
var e = h.MultiPlayerModel.mapOfRoleData;
for (var o in e) {
var i = e[o].sceneRoleInfo.roleID;
if (!this.mapOfPlayers.hasOwnProperty(i)) {
this.joinStudyMap(e[o]);
break;
}
}
}
this.gameScene && this.gameScene.checkWuXingGearNpc();
};
return r([ I ], o);
}(cc.Component);
o.MultiPlayerScene = E;
cc._RF.pop();
}, {
"../../../scripts3/utils3/EvName3": void 0,
"../../core/events/MessageCenter": "MessageCenter",
"../../core/pathfinding/PathUtils": "PathUtils",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../mgrs/BattleMgr": "BattleMgr",
"../../mgrs/GSceneMgr": "GSceneMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"../../models/CopyFightModel": "CopyFightModel",
"../../models/MultiPlayerModel": "MultiPlayerModel",
"../../models/RoleOtherInfo": "RoleOtherInfo",
"../../models/UserModel": "UserModel",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../utils/EvName": "EvName",
"../helpers/NpcFactory": "NpcFactory",
"../maputils/MapUtils": "MapUtils",
"../objects/components/Runner": "Runner"
} ],