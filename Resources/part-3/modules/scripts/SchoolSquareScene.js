SchoolSquareScene: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3480bEhzv5OiLP0oY7XEhvJ", "SchoolSquareScene");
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
o.SchoolSquareScene = void 0;
var a = t("../../gameconfigs/LangMgr"), s = t("../../gameconfigs/CFMgr"), l = t("../../core/events/MessageCenter"), c = t("../../core/pathfinding/PathUtils"), p = t("../../mgrs/BundleMgr"), h = t("../../models/MultiPlayerModel"), u = t("../../models/RoleOtherInfo"), f = t("../../models/SchoolSquareModel"), d = t("../../models/vos/RoleBaseInfo"), g = t("../../utils/EvName"), m = t("../maputils/MapUtils"), y = t("../../net/HttpConst"), v = t("../objects/components/PStater"), _ = t("../../models/UserModel"), S = t("../objects/components/Runner"), M = t("../../utils/MadUtilsTS"), I = t("../../utils/LayerMask"), E = t("../../core/ui/mgrs/PopUpMgr"), T = t("../../mgrs/LayerMgr"), b = t("../../mgrs/LocalStorageMgr"), C = t("../../mgrs/SoundMgr"), A = t("../../models/wSocket/WebSocketFactory"), k = cc._decorator.ccclass, N = function(e) {
n(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.scene = null;
t.touchHelper = null;
t.homeMainMgr = null;
t.seceneEvent = null;
t._grid = null;
t._astar = null;
t.out = cc.v3();
t.isTouch = !1;
t.dir = 0;
t.ballNpc = null;
t.timeIndex = 0;
t.timeIndexMove = 0;
t.posX = 0;
t.posY = 0;
t.speed = 1;
t.speed_x = 0;
t.speed_y = 0;
t.allRoles = {};
t.isGetterBall = !0;
t.sceneId = 0;
t.boundCarom = 0;
t.ballPos = null;
t.giftBallEventInit = 0;
t.ballsize = 1;
t.isGet = !1;
return t;
}
o.prototype.onLoad = function() {
this.scene = this.getComponent("GSceneMap");
if (this.scene) {
this._grid = this.scene.grid;
this.touchHelper = this.getComponent("TouchHelper");
this.homeMainMgr = this.getComponent("MainMenuMgr");
this.seceneEvent = this.getComponent("SceneEvent");
this._astar = this.touchHelper._astar;
this.sceneId = this.scene.id;
this.creatBall(cc.v2(680, 640), {
size: 1
});
}
var t = u.RoleOtherInfo.hastitleLevel;
if (t.length) {
var e = t.split("_");
if (e.length) {
f.SchoolSquareModel.roleSchoolLevel = e[1];
f.SchoolSquareModel.roleOfficeSchool = e[0];
}
}
p.default.prefabs.preload("menpai/SquareSeat", cc.Prefab);
this.timeIndex = setInterval(this.masterHeartBeat.bind(this), 400);
b.LocalStorageMgr.setItem("danmu", 1);
this.addEventListeners();
};
o.prototype.addEventListeners = function() {
var e = this;
l.MessageCenter.on(g.EvName.STC_ROLE_MOVE_NOTIFY, this.onMovePlayerInfo, this);
l.MessageCenter.on(g.EvName.STC_LEAVE_SCENE, this.onLeaveSceneUpdate, this);
l.MessageCenter.on(g.EvName.STC_ROLE_TALK_EVENT, this.onUpdatePlayerTalk, this);
l.MessageCenter.on(g.EvName.CLOSE_LIAN_GONG_NOTIFY, this.onCloseLianGongNotify, this);
l.MessageCenter.on(g.EvName.OPEN_LIAN_GONG_NOTIFY, this.onOpenLianGongNotify, this);
l.MessageCenter.on(y.HttpConst.STC_ROLE_SEAT_OP_NOTIFY, this.onRoleSeatOpNotify, this);
l.MessageCenter.on(y.HttpConst.STC_SCENE_ROLE_BATTLEsTATUS_NOTIFY, this.onFightRoleNotify, this);
l.MessageCenter.on(g.EvName.STC_UPDATE_MAP_ROLE_STATUS_NOTIFY, this.onUpdateMapRoleStatusNotify, this);
l.MessageCenter.on(g.EvName.SCHOOL_LIAN_GONGN_EVENT, this.onSchoolLianGongEvent, this);
l.MessageCenter.on(g.EvName.CHANGE_SCHOOL_PLAYER_EVENT, this.onChangSchoolPlayerEvent, this);
l.MessageCenter.on(g.EvName.BALL_START_MOVE, this.onBallStartEvent, this);
l.MessageCenter.on(g.EvName.STC_SCHOOL_GIFT_BALL_START_NOTIFY, this.onSchoolGiftBallStartNotify, this);
l.MessageCenter.on(g.EvName.STC_SCHOOL_GIFT_BALL_END_NOTIFY, this.onSchoolGiftBallEndNotify, this);
l.MessageCenter.on(g.EvName.STC_GIFT_BALL_INFOO_NOTIFY, this.onGiftBallInfoNotify, this);
l.MessageCenter.on(g.EvName.STC_GIFT_BALL_OP_RESPONSE, this.onGiftBallOPResponse, this);
l.MessageCenter.on(y.HttpConst.STC_GIFT_BALL_AWARD_INFO, this.onGiftBallAwardInfo, this);
l.MessageCenter.on(g.EvName.OTHER_CHANGE_FOLLOWER, this.onOtherFollowCh, this);
Promise.resolve().then(function() {
return t("../../../scripts3/utils3/EvName3");
}).then(function(t) {
l.MessageCenter.on(t.EvName3.OTHER_CHANGE_PARTNERS, e.onOtherPartnersCh, e);
});
};
o.prototype.removeEventListeners = function() {
var e = this;
l.MessageCenter.off(g.EvName.STC_ROLE_MOVE_NOTIFY, this.onMovePlayerInfo, this);
l.MessageCenter.off(g.EvName.STC_LEAVE_SCENE, this.onLeaveSceneUpdate, this);
l.MessageCenter.off(g.EvName.STC_ROLE_TALK_EVENT, this.onUpdatePlayerTalk, this);
l.MessageCenter.off(g.EvName.CLOSE_LIAN_GONG_NOTIFY, this.onCloseLianGongNotify, this);
l.MessageCenter.off(g.EvName.OPEN_LIAN_GONG_NOTIFY, this.onOpenLianGongNotify, this);
l.MessageCenter.off(y.HttpConst.STC_ROLE_SEAT_OP_NOTIFY, this.onRoleSeatOpNotify, this);
l.MessageCenter.off(y.HttpConst.STC_SCENE_ROLE_BATTLEsTATUS_NOTIFY, this.onFightRoleNotify, this);
l.MessageCenter.off(g.EvName.STC_UPDATE_MAP_ROLE_STATUS_NOTIFY, this.onUpdateMapRoleStatusNotify, this);
l.MessageCenter.off(g.EvName.SCHOOL_LIAN_GONGN_EVENT, this.onSchoolLianGongEvent, this);
l.MessageCenter.off(g.EvName.CHANGE_SCHOOL_PLAYER_EVENT, this.onChangSchoolPlayerEvent, this);
l.MessageCenter.off(g.EvName.BALL_START_MOVE, this.onBallStartEvent, this);
l.MessageCenter.off(g.EvName.STC_SCHOOL_GIFT_BALL_START_NOTIFY, this.onSchoolGiftBallStartNotify, this);
l.MessageCenter.off(g.EvName.STC_SCHOOL_GIFT_BALL_END_NOTIFY, this.onSchoolGiftBallEndNotify, this);
l.MessageCenter.off(g.EvName.STC_GIFT_BALL_INFOO_NOTIFY, this.onGiftBallInfoNotify, this);
l.MessageCenter.off(g.EvName.STC_GIFT_BALL_OP_RESPONSE, this.onGiftBallOPResponse, this);
l.MessageCenter.off(y.HttpConst.STC_GIFT_BALL_AWARD_INFO, this.onGiftBallAwardInfo, this);
l.MessageCenter.off(g.EvName.OTHER_CHANGE_FOLLOWER, this.onOtherFollowCh, this);
Promise.resolve().then(function() {
return t("../../../scripts3/utils3/EvName3");
}).then(function(t) {
l.MessageCenter.off(t.EvName3.OTHER_CHANGE_PARTNERS, e.onOtherPartnersCh, e);
});
};
o.prototype.start = function() {
this.homeMainMgr._homeMain.squareBack.active = !0;
f.SchoolSquareModel.isOpenLGBtn && this.onOpenLianGongNotify(null, null);
f.SchoolSquareModel.isOpenLGBtn || this.onCloseLianGongNotify(null, null);
if (this.scene && this.scene.player) {
var t = {
mapPosX: this.scene.player.x,
mapPosY: this.scene.player.y,
mapStatus: 0,
crash: 1,
roleName: d.RoleBaseInfo.userName
};
this.allRoles[d.RoleBaseInfo.roleID] = t;
}
f.SchoolSquareModel.roleMapStatus && this.onUpdateMapRoleStatusNotify(null, f.SchoolSquareModel.roleMapStatus);
f.SchoolSquareModel.giftBallInfo && this.showGiftBallInfoNotify(f.SchoolSquareModel.giftBallInfo);
this.timeIndexMove = setInterval(this.updateMove.bind(this), 8);
};
o.prototype.onOtherFollowCh = function(t, e) {
var o = e.roleId;
if (f.SchoolSquareModel.mapOfPlayers.hasOwnProperty(o)) {
var i = this.getComponent("DelegateScene");
if (i) {
var n = f.SchoolSquareModel.mapOfPlayers[o].sceneRoleInfo;
n.HouseKeep = e.houseKeep;
if (e.houseKeep > 0) {
var r = i.getFollowerById(o);
if (r) {
var a = r.getComponent("FollowButler");
a.setMaster(o, e.houseKeep, n.RoleMount);
a.setPlayer();
} else {
var s = f.SchoolSquareModel.mapOfPlayers[o];
this.addFollower(n, f.SchoolSquareModel.multiPlayerMap[o], s.mapPosX, s.mapPosY);
}
} else i.removeMultiFollower(o);
}
}
};
o.prototype.onOtherPartnersCh = function(t, e) {
var o = e.roleId;
if (f.SchoolSquareModel.mapOfPlayers.hasOwnProperty(o)) {
var i = this.getComponent("PartnerScene");
if (i) {
var n = f.SchoolSquareModel.mapOfPlayers[o], r = f.SchoolSquareModel.mapOfPlayers[o].sceneRoleInfo;
r.FriendPartners = e.FriendPartners;
i.addMultiPartner(r, f.SchoolSquareModel.multiPlayerMap[o], n.mapPosX, n.mapPosY);
}
}
};
o.prototype.onMovePlayerInfo = function(t, e) {
var o = e.passBackValue, i = {
x: e.toPosX,
y: e.toPosY
}, n = e.roleId;
if (h.MultiPlayerModel.mapOfRoleData[n]) {
h.MultiPlayerModel.mapOfRoleData[n].mapPosX = e.toPosX;
h.MultiPlayerModel.mapOfRoleData[n].mapPosY = e.toPosY;
}
f.SchoolSquareModel.multiPlayerMap.hasOwnProperty(n) && this.moveOtherPlayer(f.SchoolSquareModel.multiPlayerMap[n], i, o);
if (f.SchoolSquareModel.mapOfPlayers.hasOwnProperty(n)) {
f.SchoolSquareModel.mapOfPlayers[n].mapPosX = e.toPosX;
f.SchoolSquareModel.mapOfPlayers[n].mapPosY = e.toPosY;
}
n == d.RoleBaseInfo.roleID && (f.SchoolSquareModel.playerPox = cc.v2(e.toPosX, e.toPosY));
this.follow(i, n);
var r = this.allRoles[n];
if (r) {
r.mapPosX = i.x;
r.mapPosY = i.y;
}
};
o.prototype.moveOtherPlayer = function(t, e) {
var o = m.MapUtils.gameCoor2Grid(e.x, e.y, this.out), i = this._grid, n = i.getNode(o.x, o.y);
if (n && n.walkable) {
i.setEndNode(o.x, o.y);
var r = m.MapUtils.gameCoor2Grid(t.position.x, t.position.y, this.out);
i.setStartNode(r.x, r.y);
if (this._astar.findPath(i)) {
var a = c.PathUtils.beautifyPath(this._astar.path, i, !1), s = m.MapUtils.grid2GCenterCoor(n.x, n.y, this.out), l = this.touchHelper.getPathPoints(a, s.x, s.y);
t.getComponent("Runner").headTo(s.x, s.y, l);
}
}
};
o.prototype.onLeaveSceneUpdate = function(t, e) {
var o = e;
if (f.SchoolSquareModel.multiPlayerMap.hasOwnProperty(o.roleId)) {
var i = f.SchoolSquareModel.multiPlayerMap[o.roleId], n = f.SchoolSquareModel.copyMultiPlayerMap[o.roleId];
if (i) {
i.leave = !0;
n && (n.leave = !0);
i.getComponent("PlayerAvatar").setPlayerBallState({
stage: 2
});
var r = this.allRoles[o.roleId];
if (r) {
r.mapStatus = 0;
0 != r.crash && (r.crash = 2);
}
}
}
};
o.prototype.onUpdatePlayerTalk = function(t, e) {
f.SchoolSquareModel.multiPlayerMap.hasOwnProperty(e.SenderId) && f.SchoolSquareModel.multiPlayerMap[e.SenderId].getComponent("PlayerBubble").showChatContentUI(e);
e.SenderId == d.RoleBaseInfo.roleID && this.scene.player.getComponent("PlayerBubble").showChatContentUI(e);
};
o.prototype.onCloseLianGongNotify = function() {
this.homeMainMgr._homeMain.practiceBtn.active = !1;
this.homeMainMgr._homeMain.rceiveBtn.active = !0;
f.SchoolSquareModel.LeftTime = 0;
f.SchoolSquareModel.isGetter = !1;
this.ballNpc && (this.ballNpc.node.active = !1);
};
o.prototype.onOpenLianGongNotify = function() {
this.homeMainMgr._homeMain.practiceBtn.active = !0;
this.homeMainMgr._homeMain.rceiveBtn.active = f.SchoolSquareModel.isSchoolAward > 0;
var t = h.MultiPlayerModel.mapOfRoleData;
for (var e in t) {
var o = t[e], i = o.sceneRoleInfo, n = i.roleID, r = f.SchoolSquareModel.multiPlayerMap[n];
if (r) {
var a = {};
a.RoleId = n;
a.MapStatus = 0;
a.SeatNpcId = i.SeatNpcId;
this.updateRoleStete(a, r, o);
}
}
f.SchoolSquareModel.sitDown = !1;
var s = f.SchoolSquareModel.standPos[f.SchoolSquareModel.standNpcId];
null == s && (s = cc.v3(this.scene.player.x, this.scene.player.y));
this.seceneEvent.showShoolPlayerStudyOrIdel({
state: !1,
tag: 0,
pos: s
});
f.SchoolSquareModel.standNpcId = 0;
};
o.prototype.addRoleMap = function(t) {
void 0 === t && (t = {});
var e = t, o = e.sceneRoleInfo, i = o.roleID;
if (i != d.RoleBaseInfo.roleID && !f.SchoolSquareModel.multiPlayerMap.hasOwnProperty(i)) {
var n = _.UserModel.getPlayerAvatar(), r = n.getComponent("PlayerAvatar");
r.RoleId = i;
n.leave = !1;
var a = {};
a.RoleId = i;
a.MapStatus = o.MapStatus;
o.SeatDown && (a.MapStatus = o.SeatDown);
a.SeatNpcId = o.SeatNpcId;
this.updateRoleStete(a, n, e);
this.scene.add2Scene(n);
r.refreshLook(u.RoleOtherInfo.getOtherRoleInfoData(o));
o.hasOwnProperty("InBattle") && o.InBattle ? r.setPlayerFightState({
stage: 1
}) : r.setPlayerFightState({
stage: 2
});
f.SchoolSquareModel.multiPlayerMap[i] = n;
f.SchoolSquareModel.copyMultiPlayerMap[i] = n;
f.SchoolSquareModel.mapOfPlayers[i] = e;
this.addFollower(o, n, e.mapPosX, e.mapPosY);
}
};
o.prototype.onRoleSeatOpNotify = function(t, e) {
var o = {};
o.RoleId = e.RoleId;
o.MapStatus = e.SeatDown;
o.SeatNpcId = e.SeatID;
var i = f.SchoolSquareModel.multiPlayerMap[o.RoleId];
if (i) {
var n = h.MultiPlayerModel.mapOfRoleData[o.RoleId];
this.updateRoleStete(o, i, n);
} else this.updateRoleStete(o);
};
o.prototype.onFightRoleNotify = function(t, e) {
for (var o = 0; o < e.PairRoleId.length; o++) {
var i = f.SchoolSquareModel.multiPlayerMap[e.PairRoleId[o]];
if (i) {
var n = h.MultiPlayerModel.mapOfRoleData[e.PairRoleId[o]], r = i.getComponent("PlayerAvatar");
if (e.hasOwnProperty("InBattling") && e.InBattling) {
n && (n.sceneRoleInfo.InBattle = e.InBattling);
r.setPlayerFightState({
stage: 1
});
} else {
n && (n.sceneRoleInfo.InBattle = !1);
r.setPlayerFightState({
stage: 2
});
}
} else e.PairRoleId[o] == d.RoleBaseInfo.roleID && (f.SchoolSquareModel.studyRoleID = 0);
}
};
o.prototype.onUpdateMapRoleStatusNotify = function(t, e) {
if (e.hasOwnProperty("RoleMapStatus")) {
var o = e.RoleMapStatus, i = f.SchoolSquareModel.multiPlayerMap[o.RoleId], n = this.allRoles[o.RoleId];
if (n) {
var r = h.MultiPlayerModel.mapOfRoleData[o.RoleId];
if (o.hasOwnProperty("MapStatus") && 1 == o.MapStatus) {
n.mapStatus = o.MapStatus;
r && r.sceneRoleInfo && (r.sceneRoleInfo.MapStatus = 1);
} else {
n.mapStatus = 0;
r && r.sceneRoleInfo && (r.sceneRoleInfo.MapStatus = 0);
}
}
if (i) {
i.leave = !1;
var a = f.SchoolSquareModel.copyMultiPlayerMap[o.RoleId];
a && (a.leave = !1);
var s = h.MultiPlayerModel.mapOfRoleData[o.RoleId];
this.updateRoleStete(o, i, s);
} else {
o.RoleId == d.RoleBaseInfo.roleID && o.hasOwnProperty("MapStatus") && 1 == o.MapStatus && (f.SchoolSquareModel.isLGIng = !0);
this.updateRoleStete(o);
}
}
};
o.prototype.updateRoleStete = function(t, e, o) {
void 0 === e && (e = null);
void 0 === o && (o = null);
if (e) {
var i = e.getComponent("PlayerAvatar"), n = e.getComponent(v.PStater);
e.getComponent(S.Runner).stop();
o = h.MultiPlayerModel.mapOfRoleData[t.RoleId];
if (t.hasOwnProperty("MapStatus") && t.MapStatus) {
if (o) {
(l = o.sceneRoleInfo).MapStatus = t.MapStatus;
l.SeatNpcId = t.SeatNpcId;
}
i.isFloating = !0;
n.state = v.State.STATE_STUDY;
i.animation = "dazuo";
i.n2ch = !0;
i.SeatDown = !0;
if (t.hasOwnProperty("SeatNpcId") && f.SchoolSquareModel.schoolNpcsPos[t.SeatNpcId]) {
f.SchoolSquareModel.sitDownCount = 1;
i.SeatID = t.SeatNpcId;
var r = f.SchoolSquareModel.schoolNpcsPos[t.SeatNpcId];
e.x = r.x;
e.y = r.y;
o.mapPosX = r.x;
o.mapPosY = r.y;
} else {
var a = o.mapPosX, s = o.mapPosY;
e.x = a;
e.y = s;
}
if (c = this.allRoles[i.RoleId]) {
c.mapPosX = e.x;
c.mapPosY = e.y;
c.mapStatus = 1;
this.isGetterBall && i.RoleId == f.SchoolSquareModel.ballGetterID && (c.getter = 1);
c.hasOwnProperty("getter") && c.getter && i.setPlayerBallState({
stage: 0
});
2 == c.crash && (c.crash = 1);
cc.log("===========打坐====2=======", i.RoleId, c);
}
} else {
if (o) {
var l;
(l = o.sceneRoleInfo).MapStatus = 0;
l.SeatNpcId = 0;
}
i.isFloating = !1;
n.state = v.State.STATE_IDLE;
i.n2ch = !0;
i.SeatDown = !1;
var c, p = i.SeatID;
if (f.SchoolSquareModel.standPos[p]) {
r = f.SchoolSquareModel.standPos[p];
e.x = r.x;
e.y = r.y;
o.mapPosX = r.x;
o.mapPosY = r.y;
} else {
a = o.mapPosX, s = o.mapPosY;
e.x = a;
e.y = s;
}
i.SeatID = 0;
if (c = this.allRoles[i.RoleId]) {
c.mapPosX = e.x;
c.mapPosY = e.y;
c.mapStatus = 0;
this.isGetterBall && i.RoleId == f.SchoolSquareModel.ballGetterID && (c.getter = 1);
c.hasOwnProperty("getter") && c.getter && i.setPlayerBallState({
stage: 0
});
2 == c.crash && (c.crash = 1);
cc.log("===========下坐===2========", i.RoleId, c);
}
}
} else if (t.RoleId == d.RoleBaseInfo.roleID) if (t.hasOwnProperty("MapStatus") && 1 == t.MapStatus) {
f.SchoolSquareModel.sitDown = !0;
f.SchoolSquareModel.standNpcId = t.SeatNpcId;
if (u = f.SchoolSquareModel.schoolNpcsPos[t.SeatNpcId]) f.SchoolSquareModel.sitDownCount = 1; else {
if (f.SchoolSquareModel.playerPox) {
this.scene.player.x = f.SchoolSquareModel.playerPox.x;
this.scene.player.y = f.SchoolSquareModel.playerPox.y;
}
u = cc.v3(this.scene.player.x, this.scene.player.y);
}
if (g = this.allRoles[d.RoleBaseInfo.roleID]) {
g.mapPosX = u.x;
g.mapPosY = u.y;
g.mapStatus = 1;
} else {
g = {
mapPosX: u.x,
mapPosY: u.y,
mapStatus: 1,
crash: 1,
roleName: d.RoleBaseInfo.userName
};
this.allRoles[d.RoleBaseInfo.roleID] = g;
}
cc.log("===========打坐=====1======", d.RoleBaseInfo.roleID, g);
this.seceneEvent.showShoolPlayerStudyOrIdel({
state: !0,
tag: 0,
pos: u
});
} else {
f.SchoolSquareModel.sitDown = !1;
f.SchoolSquareModel.isLGIng = !1;
var u, g;
null == (u = f.SchoolSquareModel.standPos[f.SchoolSquareModel.standNpcId]) && (u = cc.v3(this.scene.player.x, this.scene.player.y));
h.MultiPlayerModel.reqMoveMap(u);
this.seceneEvent.showShoolPlayerStudyOrIdel({
state: !1,
tag: 0,
pos: u
});
f.SchoolSquareModel.standNpcId = 0;
if (g = this.allRoles[d.RoleBaseInfo.roleID]) {
g.mapPosX = u.x;
g.mapPosY = u.y;
g.mapStatus = 0;
} else {
g = {
mapPosX: u.x,
mapPosY: u.y,
mapStatus: 0,
crash: 1,
roleName: d.RoleBaseInfo.userName
};
this.allRoles[d.RoleBaseInfo.roleID] = g;
}
f.SchoolSquareModel.ballGetterID == d.RoleBaseInfo.roleID && this.ballNpc && this.ballNpc.node.active && this.onBallStartEvent(null, this.randomDirection());
cc.log("===========下坐====1=======", d.RoleBaseInfo.roleID, g);
}
};
o.prototype.onChangSchoolPlayerEvent = function() {
var t = f.SchoolSquareModel.standPos[f.SchoolSquareModel.standNpcId];
null == t && (t = cc.v3(this.scene.player.x, this.scene.player.y));
this.seceneEvent.showShoolPlayerStudyOrIdel({
state: !1,
tag: 0,
pos: t
});
};
o.prototype.onSchoolLianGongEvent = function(t, e) {
this.isTouch = e;
this.isTouch ? f.SchoolSquareModel.isCollective = 0 : f.SchoolSquareModel.isCollective = 1;
this.hideMenuBackBtn();
};
o.prototype.hideMenuBackBtn = function() {
if (f.SchoolSquareModel.isCollective) this.homeMainMgr._homeMain.squareClose.active = !0; else {
this.homeMainMgr.menuModel(5);
this.scene.cameraBall = null;
}
};
o.prototype.addRole = function(t, e, o) {
if (!f.SchoolSquareModel.mapOfPlayers.hasOwnProperty(o)) {
f.SchoolSquareModel.playerCount++;
this.addRoleMap(e);
return !0;
}
f.SchoolSquareModel.mapOfPlayers[t] = e;
f.SchoolSquareModel.multiPlayerMap[t].leave = !1;
var i = f.SchoolSquareModel.copyMultiPlayerMap[t];
i && (i.leave = !1);
};
o.prototype.removeRole = function(t) {
if (f.SchoolSquareModel.multiPlayerMap[t].leave) {
this.scene.removeFromScene(f.SchoolSquareModel.multiPlayerMap[t]);
delete f.SchoolSquareModel.multiPlayerMap[t];
delete f.SchoolSquareModel.mapOfPlayers[t];
f.SchoolSquareModel.playerCount--;
var e = this.getComponent("DelegateScene");
e && e.removeMultiFollower(t);
(e = this.getComponent("PartnerScene")) && e.removeMultiPartners(t);
}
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
o.prototype.creatBall = function(t, e) {
var o = this;
p.default.prefabs.load("menpai/RoleBall", cc.Prefab, function(i, n) {
if (i) cc.log(i); else {
var r = cc.instantiate(n);
o.ballNpc = r.addComponent("BallNpc");
r.x = t.x;
r.y = t.y;
M.MadUtilsTS.changeLayerFor(r, I.LayerMask.map);
r.setSiblingIndex(100);
o.scene._ballNpc = r;
e && o.ballNpc.setScale(e.size);
o.scene.add2Scene(r);
r.active = !1;
}
});
};
o.prototype.showBall = function(t, e) {
if (this.ballNpc) {
this.ballNpc.node.active = !0;
if (e) {
this.ballsize = e.size;
this.ballNpc.setScale(e.size);
}
this.ballNpc.node.x = t.x;
this.ballNpc.node.y = t.y;
} else {
this.ballPos = t;
e && (this.ballsize = e.size);
}
};
o.prototype.randomDirection = function() {
var t = M.MadUtilsTS.seededRandom(1, 9);
0 == t && (t = 1);
return t == this.dir ? this.randomDirection() : t;
};
o.prototype.randomGrid = function() {
return Math.ceil(10 * Math.random()) % 3 + 1;
};
o.prototype.onBallStartEvent = function(t, e) {
this.dir = e;
cc.log("=======onBallStartEvent========", e);
this.giftBallEventInit = 0;
f.SchoolSquareModel.isGetter = !1;
C.SoundMgr.playEffect("square_throw");
this.ballNpc && this.ballNpc.setData(!1);
if (d.RoleBaseInfo.roleID == f.SchoolSquareModel.ballGetterID) {
var o = {
MasterID: f.SchoolSquareModel.maskerRoleID,
BallDir: this.dir,
BallPosX: this.ballNpc.node.x,
BallPoxY: this.ballNpc.node.y,
BallGetter: d.RoleBaseInfo.roleID,
BallEvent: f.GiftBallEvent.GiftBallEventRoleOutThrow
};
this.setRoleAllCrash(d.RoleBaseInfo.roleID);
f.SchoolSquareModel.reqRoleOutThrow(o);
} else {
o = {
MasterID: f.SchoolSquareModel.maskerRoleID,
BallDir: this.dir,
BallPosX: this.ballNpc.node.x,
BallPoxY: this.ballNpc.node.y,
BallGetter: d.RoleBaseInfo.roleID,
BallEvent: f.GiftBallEvent.GiftBallEventStartBall
};
this.setRoleAllCrash(d.RoleBaseInfo.roleID);
f.SchoolSquareModel.reqGiftBallEventUpload(o);
}
};
o.prototype.onSchoolGiftBallStartNotify = function() {
this.giftBallEventInit = 0;
this.ballNpc && (this.ballNpc.node.active = !0);
};
o.prototype.onSchoolGiftBallEndNotify = function() {
this.giftBallEventInit = 0;
this.ballNpc && (this.ballNpc.node.active = !1);
f.SchoolSquareModel.isGetter = !1;
f.SchoolSquareModel.LeftTime = 0;
this.scene && this.scene.player && this.scene.player.getComponent("Player").setPlayerBallState({
stage: 2
});
for (var t in f.SchoolSquareModel.multiPlayerMap) {
var e = f.SchoolSquareModel.multiPlayerMap[t];
e && e.getComponent("PlayerAvatar").setPlayerBallState({
stage: 2
});
}
var o = {
SenderId: 0,
SenderName: "",
SendContext: a.getText(8082),
channelValue: 3
};
l.MessageCenter.dispatch(g.EvName.BARRAGE_MESSAGE_EVENT, o);
};
o.prototype.showGiftBallInfoNotify = function(t) {
if (t) {
var e = null;
if (t.hasOwnProperty("BallDir")) {
this.dir = t.BallDir;
cc.log("========dir====showGiftBallInfoNotify=======", this.dir);
}
t.hasOwnProperty("BallLevel") && (e = s.getItem(t.BallLevel, "square_ball"));
this.boundCarom = 0;
if (t.hasOwnProperty("BallEvent")) switch (t.BallEvent) {
case f.GiftBallEvent.GiftBallEventInit:
f.SchoolSquareModel.isGetter = !1;
this.setRoleAllGetter();
this.isGet = !1;
var o = cc.v3(680, 640);
this.showBall(cc.v2(o.x, o.y), e);
if (0 == this.giftBallEventInit) {
var i = {
SenderId: 0,
SenderName: "",
SendContext: a.getText(8088),
channelValue: 3
};
cc.log("==========GiftBallEventInit===============", this.giftBallEventInit);
l.MessageCenter.dispatch(g.EvName.BARRAGE_MESSAGE_EVENT, i);
}
this.giftBallEventInit++;
0 == this.dir && (this.dir = this.randomDirection());
this.scene && this.scene.player && this.scene.player.getComponent("Player").setPlayerBallState({
stage: 2
});
for (var n in f.SchoolSquareModel.multiPlayerMap) (c = f.SchoolSquareModel.multiPlayerMap[n]) && c.getComponent("PlayerAvatar").setPlayerBallState({
stage: 2
});
if (this.ballNpc) {
this.ballNpc.setData(!1);
this.ballNpc.isLock = !0;
}
this.movePath(this.dir);
this.isGetterBall = !1;
break;

case f.GiftBallEvent.GiftBallEventStartBall:
this.showBall(cc.v2(t.BallPosX, t.BallPoxY), e);
if (this.ballNpc) {
this.ballNpc.setData(!1);
this.ballNpc.isLock = !0;
}
if (r = this.allRoles[f.SchoolSquareModel.maskerRoleID]) {
if (0 == this.giftBallEventInit) {
i = {
SenderId: 0,
SenderName: "",
SendContext: a.getText(8081).replace(/\[1\]/g, u.RoleOtherInfo.changeInputWordStr(r.roleName)),
channelValue: 3
};
cc.log("==========GiftBallEventStartBall===============", this.giftBallEventInit);
l.MessageCenter.dispatch(g.EvName.BARRAGE_MESSAGE_EVENT, i);
}
this.showBall(cc.v2(r.mapPosX, r.mapPosY), e);
}
this.giftBallEventInit++;
cc.log("==========发球========");
this.scene && this.scene.player && this.scene.player.getComponent("Player").setPlayerBallState({
stage: 2
});
for (var n in f.SchoolSquareModel.multiPlayerMap) (c = f.SchoolSquareModel.multiPlayerMap[n]) && c.getComponent("PlayerAvatar").setPlayerBallState({
stage: 2
});
this.movePath(this.dir);
this.isGetterBall = !1;
break;

case f.GiftBallEvent.GiftBallEventCaptured:
this.showBall(cc.v2(t.BallPosX, t.BallPoxY), e);
this.ballNpc && this.ballNpc.setData(!1);
this.isGetterBall = !0;
var r;
if ((r = this.allRoles[f.SchoolSquareModel.ballGetterID]) && 0 == this.giftBallEventInit) {
i = {
SenderId: 0,
SenderName: "",
SendContext: a.getText(8080).replace(/\[1\]/g, r.roleName),
channelValue: 3
};
cc.log("==========GiftBallEventCaptured===============", this.giftBallEventInit);
l.MessageCenter.dispatch(g.EvName.BARRAGE_MESSAGE_EVENT, i);
this.showBall(cc.v2(r.mapPosX, r.mapPosY), e);
}
this.giftBallEventInit++;
if (d.RoleBaseInfo.roleID == f.SchoolSquareModel.ballGetterID) {
f.SchoolSquareModel.affirm = !0;
f.SchoolSquareModel.isGetter = !0;
if (this.ballNpc) {
this.ballNpc.isLock = !1;
this.ballNpc.setData(!0);
this.isGet = !0;
}
cc.log("========捕获===提示层级============");
this.scene.cameraBall = null;
}
d.RoleBaseInfo.roleID == f.SchoolSquareModel.ballGetterID ? this.scene && this.scene.player && this.scene.player.getComponent("Player").setPlayerBallState({
stage: 1
}) : (c = f.SchoolSquareModel.multiPlayerMap[f.SchoolSquareModel.ballGetterID]) && c.getComponent("PlayerAvatar").setPlayerBallState({
stage: 1
});
this.setRoleAllCrash(f.SchoolSquareModel.ballGetterID);
this.speed_x = 0;
this.speed_y = 0;
cc.log("========捕获======捕获======捕获====捕获============");
break;

case f.GiftBallEvent.GiftBallEventRoleOutThrow:
this.isGet = !1;
this.setRoleAllGetter();
f.SchoolSquareModel.isGetter = !1;
this.showBall(cc.v2(t.BallPosX, t.BallPoxY), e);
if (this.ballNpc) {
this.ballNpc.isLock = !0;
this.ballNpc.setData(!1);
}
if (this.allRoles[f.SchoolSquareModel.ballGetterID]) {
i = {
SenderId: 0,
SenderName: "",
SendContext: a.getText(8081).replace(/\[1\]/g, u.RoleOtherInfo.changeInputWordStr(this.allRoles[f.SchoolSquareModel.ballGetterID].roleName)),
channelValue: 3
};
cc.log("==========GiftBallEventRoleOutThrow=======玩家抛球========", this.giftBallEventInit);
l.MessageCenter.dispatch(g.EvName.BARRAGE_MESSAGE_EVENT, i);
}
this.giftBallEventInit++;
f.SchoolSquareModel.ballGetterID = 0;
cc.log("========玩家抛球============");
this.scene && this.scene.player && this.scene.player.getComponent("Player").setPlayerBallState({
stage: 2
});
for (var n in f.SchoolSquareModel.multiPlayerMap) (c = f.SchoolSquareModel.multiPlayerMap[n]) && c.getComponent("PlayerAvatar").setPlayerBallState({
stage: 2
});
this.movePath(this.dir);
this.isGetterBall = !1;
break;

case f.GiftBallEvent.GiftBallEventSystemOutThrow:
this.isGet = !1;
this.setRoleAllGetter();
f.SchoolSquareModel.isGetter = !1;
this.giftBallEventInit = 0;
C.SoundMgr.playEffect("square_throw");
this.showBall(cc.v2(t.BallPosX, t.BallPoxY), e);
this.ballNpc && this.ballNpc.setData(!1);
f.SchoolSquareModel.ballGetterID = 0;
cc.log("========系统抛球后====玩家再抛球========");
this.scene && this.scene.player && this.scene.player.getComponent("Player").setPlayerBallState({
stage: 2
});
for (var n in f.SchoolSquareModel.multiPlayerMap) (c = f.SchoolSquareModel.multiPlayerMap[n]) && c.getComponent("PlayerAvatar").setPlayerBallState({
stage: 2
});
this.movePath(this.dir);
this.isGetterBall = !1;
break;

case f.GiftBallEvent.GiftBallEventBoundCarom:
this.setRoleAllGetter();
this.isGet = !1;
f.SchoolSquareModel.isGetter = !1;
this.giftBallEventInit = 0;
this.showBall(cc.v2(t.BallPosX, t.BallPoxY), e);
if (this.ballNpc) {
this.ballNpc.isLock = !0;
this.ballNpc.setData(!1);
}
this.scene && this.scene.player && this.scene.player.getComponent("Player").setPlayerBallState({
stage: 2
});
for (var n in f.SchoolSquareModel.multiPlayerMap) {
var c;
(c = f.SchoolSquareModel.multiPlayerMap[n]) && c.getComponent("PlayerAvatar").setPlayerBallState({
stage: 2
});
}
this.movePath(this.dir);
this.isGetterBall = !1;
break;

case f.GiftBallEvent.GiftBallEventBallTurn:
this.isGet = !1;
this.giftBallEventInit = 0;
this.showBall(cc.v2(t.BallPosX, t.BallPoxY), e);
if (this.ballNpc) {
this.ballNpc.isLock = !0;
this.ballNpc.setData(!1);
}
this.movePath(this.dir);
this.isGetterBall = !1;
}
e && this.ballNpc && this.ballNpc.setScale(e.size);
}
};
o.prototype.onGiftBallInfoNotify = function(t, e) {
this.showGiftBallInfoNotify(e);
};
o.prototype.onGiftBallAwardInfo = function(t, e) {
var o = "";
e.hasOwnProperty("Result") && (2 == e.Result ? o = a.getText(8090) : 3 == e.Result && (o = a.getText(8089)));
if (e.hasOwnProperty("GiftBallAwardItemList")) {
for (var i = {}, n = 0; n < e.GiftBallAwardItemList.length; n++) {
var r = e.GiftBallAwardItemList[n];
i[r.ItemID] = d.RoleBaseInfo.getItemNum(r.ItemID) + r.ItemCount;
var c = s.getItem(r.ItemID, "item");
o = a.getText(c.Name) + "  x  " + r.ItemCount;
}
l.MessageCenter.dispatch(y.HttpConst.INVENTORY_CHNG, i);
}
if (o.length > 0) {
var p = new cc.Node();
p.setAnchorPoint(.5, .5);
p.setContentSize(720, 1280);
p.x = 0;
p.y = 0;
var h = new cc.Node();
h.setAnchorPoint(.5, .5);
h.color = cc.color(255, 0, 0, 255);
var u = h.addComponent(cc.Label);
u.fontSize = 28;
u.string = o;
h.setPosition(cc.v3(0, 0, 1));
p.addChild(h);
var f = h.addComponent(cc.LabelOutline);
f.color = cc.color(255, 255, 255, 255);
f.width = 2;
cc.tween(p).to(2.5, {
position: cc.v3(0, 300, 1)
}).call(function() {
E.PopUpMgr.removePopUp(p);
}).start();
E.PopUpMgr.addPopUp(p, T.LayerMgr.popUpLayer);
}
};
o.prototype.onGiftBallOPResponse = function() {};
o.prototype.movePath = function(t) {
if (null != this.ballNpc) {
var e = m.MapUtils.gameCoor2Grid(this.ballNpc.node.x, this.ballNpc.node.y, this.out), o = e, i = e.x, n = e.y;
if (1 == t) i -= 1; else if (2 == t) {
i -= 1;
n -= 1;
} else if (3 == t) n -= 1; else if (4 == t) {
i += 1;
n -= 1;
} else if (5 == t) i += 1; else if (6 == t) {
i += 1;
n += 1;
} else if (7 == t) n += 1; else if (8 == t) {
i -= 1;
n += 1;
}
var r = !1, a = 0, s = 16, l = 18, p = 3, h = 3;
if (1179 == this.sceneId) {
s = 16;
l = 18;
p = 3;
h = 6;
} else if (1180 == this.sceneId) {
s = 17;
l = 17;
p = 2;
h = 4;
} else if (1181 == this.sceneId) {
s = 17;
l = 19;
p = 1;
h = 5;
} else if (1182 == this.sceneId) {
s = 17;
l = 20;
p = 2;
h = 6;
} else if (1183 == this.sceneId) {
s = 18;
l = 18;
p = 1;
h = 4;
} else if (1184 == this.sceneId) {
s = 15;
l = 19;
p = 3;
h = 6;
} else if (1185 == this.sceneId) {
s = 18;
l = 21;
p = 1;
h = 4;
} else if (1186 == this.sceneId) {
s = 20;
l = 22;
p = 4;
h = 7;
}
i >= s && a++;
n >= l && a++;
i <= p && a++;
n <= h && a++;
if (a > 0) {
r = !0;
this.isGetterBall = !0;
}
if (r) {
this.speed_x = 0;
this.speed_y = 0;
var u = t;
if (4 == t) u = (g = [ 1, 8, 7 ])[M.MadUtilsTS.seededRandom(0, g.length)]; else if (2 == t) u = (g = [ 5, 6, 7 ])[M.MadUtilsTS.seededRandom(0, g.length)]; else if (8 == t) u = (g = [ 5, 4, 3 ])[M.MadUtilsTS.seededRandom(0, g.length)]; else if (6 == t) u = (g = [ 1, 2, 3 ])[M.MadUtilsTS.seededRandom(0, g.length)]; else if (3 == t) {
var g = [ 1, 8, 7, 6, 5 ];
i <= p + 2 && (g = [ 7, 6, 5 ]);
i >= s - 2 && (g = [ 1, 8, 7 ]);
u = g[M.MadUtilsTS.seededRandom(0, g.length)];
} else if (1 == t) {
g = [ 3, 4, 5, 6, 7 ];
n <= h + 2 && (g = [ 5, 6, 7 ]);
n >= l - 2 && (g = [ 3, 4, 5 ]);
u = g[M.MadUtilsTS.seededRandom(0, g.length)];
} else if (7 == t) {
g = [ 1, 2, 3, 4, 5 ];
i <= p + 2 && (g = [ 3, 4, 5 ]);
i >= s - 2 && (g = [ 1, 2, 3 ]);
u = g[M.MadUtilsTS.seededRandom(0, g.length)];
} else if (5 == t) {
g = [ 3, 2, 1, 8, 7 ];
n <= h + 2 && (g = [ 1, 8, 7 ]);
n >= l - 2 && (g = [ 3, 2, 1 ]);
u = g[M.MadUtilsTS.seededRandom(0, g.length)];
}
this.dir = u;
var y = {
MasterID: f.SchoolSquareModel.maskerRoleID,
BallDir: this.dir,
BallPosX: this.ballNpc.node.x,
BallPoxY: this.ballNpc.node.y,
BallGetter: f.SchoolSquareModel.ballGetterID,
BallEvent: f.GiftBallEvent.GiftBallEventBoundCarom
};
if (d.RoleBaseInfo.roleID == f.SchoolSquareModel.maskerRoleID) {
cc.log("=========边界===有主控玩家========", this.dir);
f.SchoolSquareModel.reqGiftBallEventUpload(y);
}
} else {
var v = this._grid, _ = v.getNode(i, n);
v.setEndNode(_.x, _.y);
v.setStartNode(o.x, o.y);
if (this._astar.findPath(v, !0)) {
var S = c.PathUtils.beautifyPath(this._astar.path, v, !0), I = m.MapUtils.grid2GCenterCoor(_.x, _.y, this.out), E = this.touchHelper.getPathPoints(S, I.x, I.y);
if (E && E.length > 0) {
var T = E[E.length - 1];
this.posX = T.x;
this.posY = T.y;
var b = this.ballNpc.node.x, C = this.ballNpc.node.y;
b < T.x ? this.speed_x = 1 : b == T.x ? this.speed_x = 0 : this.speed_x = -1;
C < T.y ? this.speed_y = 1 : C == T.y ? this.speed_y = 0 : this.speed_y = -1;
}
}
}
}
};
o.prototype.setRoleAllCrash = function(t) {
for (var e in this.allRoles) {
var o = this.allRoles[e];
cc.log("====setRoleAllCrash====key======", e, t, this.allRoles, o);
if (o) if (parseInt(e) != parseInt(t)) {
if (f.SchoolSquareModel.copyMultiPlayerMap.hasOwnProperty(e)) {
var i = f.SchoolSquareModel.copyMultiPlayerMap[e];
i && i.leave ? 0 != o.crash && (o.crash = 2) : o.crash = 1;
} else o.crash = 1;
o.getter = 0;
} else {
o.crash = 0;
o.getter = 1;
}
}
cc.log("====setRoleAllCrash====2======", this.allRoles);
};
o.prototype.setRoleAllGetter = function() {
for (var t in this.allRoles) this.allRoles[t].getter = 0;
};
o.prototype.masterHeartBeat = function() {
f.SchoolSquareModel.reqMasterHeartBeat();
};
o.prototype.updateMove = function() {
if (f.SchoolSquareModel.LeftTime <= 0) this.ballNpc && (this.ballNpc.node.active = !1); else {
if (this.ballNpc) {
if (this.ballPos) {
this.ballNpc.node.x = this.ballPos.x;
this.ballNpc.node.y = this.ballPos.y;
this.ballPos = null;
}
this.ballNpc.node.active = !0;
this.ballNpc.setScale(this.ballsize);
if (this.isGet) {
this.ballNpc.isLock = !1;
this.ballNpc.setData(!0);
this.isGet = !1;
}
}
if (!this.isGetterBall && this.ballNpc) {
var t = Math.ceil(this.ballNpc.node.x), e = Math.ceil(this.ballNpc.node.y);
Math.ceil(t) == Math.ceil(this.posX) && (this.speed_x = 0);
Math.ceil(e) == Math.ceil(this.posY) && (this.speed_y = 0);
if (0 == this.speed_x && 0 == this.speed_y) {
var o = !1;
if (d.RoleBaseInfo.roleID == f.SchoolSquareModel.maskerRoleID) for (var i in this.allRoles) {
var n = this.allRoles[i];
if (this.ballNpc.node.getBoundingBox().contains(cc.v2(n.mapPosX, n.mapPosY)) && 1 == n.crash) {
n.crash = 0;
this.ballNpc.node.x = n.mapPosX;
this.ballNpc.node.y = n.mapPosY;
this.isGetterBall = !0;
o = !0;
var r = {
MasterID: f.SchoolSquareModel.maskerRoleID,
BallDir: this.dir,
BallPosX: n.mapPosX,
BallPoxY: n.mapPosY,
BallGetter: i,
BallEvent: f.GiftBallEvent.GiftBallEventCaptured
};
cc.log("===========扑获=============", r);
f.SchoolSquareModel.reqGiftBallEventUpload(r);
break;
}
}
if (!o) {
this.boundCarom = 0;
this.movePath(this.dir);
}
}
t += this.speed_x * this.speed;
e += this.speed_y * this.speed;
this.ballNpc.node.x = t;
this.ballNpc.node.y = e;
}
}
};
o.prototype.update = function() {
var t = h.MultiPlayerModel.mapOfRoleData;
for (var e in t) {
var o = t[e];
if (this.allRoles[e]) {
o.sceneRoleInfo.MapStatus && (this.allRoles[e].mapStatus = 1);
2 == this.allRoles[e].crash && (this.allRoles[e].crash = 1);
} else {
var i = {
mapPosX: o.mapPosX,
mapPosY: o.mapPosY,
mapStatus: 0,
crash: 1,
getter: 0,
roleName: o.sceneRoleInfo.roleName
};
o.sceneRoleInfo.MapStatus && (i.mapStatus = 1);
this.allRoles[e] = i;
}
}
if (!(f.SchoolSquareModel.playerCount > 28)) {
var n = [ 4, 5, 6 ];
for (var r in t) {
var a = (l = t[r]).sceneRoleInfo;
if (f.SchoolSquareModel.intoSchool == a.roleSchool && n.indexOf(a.RoleOfficeSchoolLevel) >= 0 && this.addRole(r, l, r)) return;
if (f.SchoolSquareModel.intoSchool == a.RoleOfficeSchool && 3 == a.RoleOfficeSchoolLevel && this.addRole(r, l, r)) return;
}
for (var s in t) {
var l, c = (a = (l = t[s]).sceneRoleInfo).roleID;
if (this.addRole(s, l, c)) break;
}
for (var r in f.SchoolSquareModel.multiPlayerMap) if (f.SchoolSquareModel.multiPlayerMap[r]) if (f.SchoolSquareModel.isOpenLGBtn) {
var p = f.SchoolSquareModel.mapOfPlayers[r].sceneRoleInfo;
p.RoleOfficeSchoolLevel < 4 ? 3 == p.RoleOfficeSchoolLevel ? f.SchoolSquareModel.intoSchool != p.RoleOfficeSchool && this.removeRole(r) : this.removeRole(r) : f.SchoolSquareModel.intoSchool != p.roleSchool && this.removeRole(r);
} else this.removeRole(r);
this.homeMainMgr._homeMain.rceiveBtn.active = f.SchoolSquareModel.isSchoolAward > 0;
f.SchoolSquareModel.sitDownCount ? this.scene._tiyunzhEnabled = !0 : this.scene._tiyunzhEnabled = !1;
if (f.SchoolSquareModel.LeftTime <= 0) {
f.SchoolSquareModel.isGetter = !1;
this.ballNpc && (this.ballNpc.node.active = !1);
}
f.SchoolSquareModel.isOpenLGBtn || this.ballNpc && (this.ballNpc.node.active = !1);
}
};
o.prototype.onDestroy = function() {
this.removeEventListeners();
A.WebSocketFactory.closeSocket();
T.LayerMgr.bulletTitleLayer.destroyAllChildren();
this.timeIndex > 0 && clearInterval(this.timeIndex);
this.timeIndexMove > 0 && clearInterval(this.timeIndexMove);
f.SchoolSquareModel.destroy();
h.MultiPlayerModel.destroy();
p.default.prefabs.release("menpai/SquareSeat", cc.Prefab);
p.default.prefabs.release("menpai/fightBtn", cc.Prefab);
};
return r([ k ], o);
}(cc.Component);
o.SchoolSquareScene = N;
cc._RF.pop();
}, {
"../../../scripts3/utils3/EvName3": void 0,
"../../core/events/MessageCenter": "MessageCenter",
"../../core/pathfinding/PathUtils": "PathUtils",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"../../mgrs/LocalStorageMgr": "LocalStorageMgr",
"../../mgrs/SoundMgr": "SoundMgr",
"../../models/MultiPlayerModel": "MultiPlayerModel",
"../../models/RoleOtherInfo": "RoleOtherInfo",
"../../models/SchoolSquareModel": "SchoolSquareModel",
"../../models/UserModel": "UserModel",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../models/wSocket/WebSocketFactory": "WebSocketFactory",
"../../net/HttpConst": "HttpConst",
"../../utils/EvName": "EvName",
"../../utils/LayerMask": "LayerMask",
"../../utils/MadUtilsTS": "MadUtilsTS",
"../maputils/MapUtils": "MapUtils",
"../objects/components/PStater": "PStater",
"../objects/components/Runner": "Runner"
} ],