SceneEvent: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d7e47y0USlJQqFENwrHWvm9", "SceneEvent");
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
o.SceneEvent = void 0;
var a = t("../../gameconfigs/CFMgr"), s = t("../../gameconfigs/LangMgr"), l = t("../../utils/MadUtils"), c = t("../../core/events/MessageCenter"), p = t("../../gui/uicomponents/Alert"), h = t("../../mgrs/TimeMgr"), u = t("../../models/ChiefDiscipleModel"), f = t("../../models/DriverModel"), d = t("../../models/InventoryModel"), g = t("../../models/RoleOtherInfo"), m = t("../../models/TreasureModel"), y = t("../../models/UserModel"), v = t("../../models/vos/RoleBaseInfo"), _ = t("../../net/HttpConst"), S = t("../../utils/EvName"), M = t("../helpers/NpcFactory"), I = t("../maputils/MapUtils"), E = t("../../models/RumorModel"), T = t("../../models/WMapAdvModel"), b = t("../../models/NpcDeadModel"), C = t("../../mgrs/GSceneMgr"), A = t("../../models/RankModel"), k = t("../../models/CollectItemModel"), N = t("../../models/CopyCollectModel"), R = t("../../mgrs/StoryDialogMgr"), D = t("../../models/StealModel"), P = t("../../mgrs/BattleMgr"), O = t("../../utils/BattleTypes"), B = t("../../models/IntimacyModel"), w = t("../../models/SkillTable"), L = t("../../models/SchoolSquareModel"), U = t("../../models/BattleModel"), x = t("../objects/components/PStater"), F = t("../../net/Net"), H = t("../../models/CopyFightModel"), j = cc._decorator.ccclass, G = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._isGoingToSceneObj = !1;
e.firstNp = null;
e.scene = null;
e.touchHelper = null;
e._grid = null;
e._bedNpc = null;
e._storageNpc = null;
e._blockIc = null;
e._astar = null;
e._sceneObjDic = new Map();
e._tiyunzhEnabled = !1;
e._desSceneObj = null;
e.collectNpc = null;
e.npcNodeMap = {};
return e;
}
e.prototype.onLoad = function() {
this.scene = this.getComponent("GSceneMap");
if (this.scene) {
this.touchHelper = this.getComponent("TouchHelper");
this._grid = this.scene.grid;
this._bedNpc = this.scene._bedNpc;
this._storageNpc = this.scene._storageNpc;
this._blockIc = this.scene._blockIc;
this._astar = this.touchHelper._astar;
this._sceneObjDic = this.scene._sceneObjDic;
}
this.addEventListeners();
this.generateSpecialEvents();
T.WMapAdvModel.started && this.enableAdvTriggers(!0);
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(S.EvName.REACH_DESTINATION, this.onReachDestination, this);
c.MessageCenter.on(S.EvName.BATTLE_DIALOG_EVENT, this.onFightDialogCallBack, this);
c.MessageCenter.on(S.EvName.FIGHT_OVER_EVENT, this.onFightOverCallBack, this);
c.MessageCenter.on(_.HttpConst.USER_PVP_OVER, this.onPvpResultCallBack, this);
c.MessageCenter.on(S.EvName.TASK_MOVE_NPC_EVENT, this.onNpcMoveEvent, this);
c.MessageCenter.on(S.EvName.TASK_REMOVE_NPC_EVENT, this.removeRandomNpcEvent, this);
c.MessageCenter.on(S.EvName.CHANGE_NPC_MODEL_EVENT, this.changeNpcModelImage, this);
c.MessageCenter.on(S.EvName.OPEN_BOX_REWARD, this.onOpenBoxEvent, this);
c.MessageCenter.on(S.EvName.FIGHT_TO_KILL_NPC, this.onKillNpcEvent, this);
c.MessageCenter.on(S.EvName.FINISH_TASK_NPC_STATE, this.onNpcStateEvent, this);
c.MessageCenter.on(S.EvName.UPGRADE_BED_EVENT, this.onUpgradeBedEvent, this);
c.MessageCenter.on(S.EvName.UPGRADE_STORAGE_EVENT, this.onUpgradeStorageEvent, this);
c.MessageCenter.on(S.EvName.CHANGE_PLAYER_EVENT, this.onChangePlayerEvent, this);
c.MessageCenter.on(S.EvName.PLAYER_STUDY_EVENT, this.onPlayerStudyEvent, this);
c.MessageCenter.on(S.EvName.MOVE_ON_BIG_MAP, this.moveOnBigMap, this);
c.MessageCenter.on(S.EvName.STOP_PLAYER, this.onStopPlayer, this);
c.MessageCenter.on(S.EvName.ADD_FIRST_SCHOOL_NPC, this.onAddFirstSchoolNpc, this);
c.MessageCenter.on(S.EvName.FINISH_TREASURE_EVENT, this.onRewardTreasureBox, this);
c.MessageCenter.on(S.EvName.WM_ADV_END, this.onAdventureEnd, this);
c.MessageCenter.on(S.EvName.UPDATE_PLAYER_EVENT, this.onChangeRole, this);
c.MessageCenter.on(S.EvName.HORSW_PLAYER_SHOW_DIALOG, this.horsePlayerShowDialog, this);
c.MessageCenter.on(S.EvName.ADD_COLLECT_NPC_EVENT, this.showCollectNpcs, this);
c.MessageCenter.on(S.EvName.DELETE_COLLECT_NPC_EVENT, this.deleteCollectNpc, this);
c.MessageCenter.on(S.EvName.ADD_RANDOM_NPC, this.addRandomNpc, this);
c.MessageCenter.on(S.EvName.DELETE_RANDOM_NPC, this.deleteRandomNpc, this);
c.MessageCenter.on(S.EvName.CLEAR_COLLECT_NPC_EVENT, this.deleteCopyCollectNpc, this);
c.MessageCenter.on(S.EvName.FIGHT_OVER_BACK_EVENT, this.fightBack, this);
c.MessageCenter.on(S.EvName.HIDE_NPC_EVENT, this.onHideNpcEvent, this);
c.MessageCenter.on(S.EvName.DELETE_MIST, this.deleteMist, this);
c.MessageCenter.on(S.EvName.JUMP_PLAYER, this.jumpPlayer, this);
c.MessageCenter.on(S.EvName.EXPLORE_POINT, this.explorePoint, this);
c.MessageCenter.on(S.EvName.CHANGE_PARTNER, this.changePartner, this);
c.MessageCenter.on(S.EvName.PARTNER_EVENT, this.parnterEvent, this);
c.MessageCenter.on(S.EvName.DELETE_TASK_MIST, this.deleteTaskMist, this);
c.MessageCenter.on(S.EvName.MAP_BRUSH_NPC, this.mapBrushNpc, this);
c.MessageCenter.on(S.EvName.CHANGE_MASK_LIGHT, this.changMaskLight, this);
c.MessageCenter.on(S.EvName.CHANGE_PLAYER_MOVE_STATE, this.onChangeMoveStateEvent, this);
c.MessageCenter.on(S.EvName.CHANGE_SCENE_MASK, this.onChangeSceneMask, this);
c.MessageCenter.on(S.EvName.HIDE_DART_CAR, this.onShowMiniMapOrNot, this);
c.MessageCenter.on(S.EvName.TASK_TRACK, this.onTaskTrack, this);
c.MessageCenter.on(S.EvName.ADD_EVIL_NPC_TO_SCENE, this.onAddEvilNpc2Scene, this);
c.MessageCenter.on(S.EvName.CREATE_BOX_TO_SCENE, this.generateSpecialEvents, this);
c.MessageCenter.on(S.EvName.DELEGATE_ADV_TRIGGERS, this.delegateAdvTriggers, this);
c.MessageCenter.on(S.EvName.DELETE_NODE_TASK_NPC, this.deleteNodeTaskNpc, this);
c.MessageCenter.on(S.EvName.APPROACH_BUBBLE_EVENT, this.onApproachbubbleEvt, this);
c.MessageCenter.on(S.EvName.WEATHER_CHANGE_EVENT, this.onWeatherChangeEvt, this);
c.MessageCenter.on(S.EvName.DUTY_UPDATE_NPC, this.onDutyUpdateEvt, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(S.EvName.REACH_DESTINATION, this.onReachDestination, this);
c.MessageCenter.off(S.EvName.BATTLE_DIALOG_EVENT, this.onFightDialogCallBack, this);
c.MessageCenter.off(S.EvName.FIGHT_OVER_EVENT, this.onFightOverCallBack, this);
c.MessageCenter.off(_.HttpConst.USER_PVP_OVER, this.onPvpResultCallBack, this);
c.MessageCenter.off(S.EvName.TASK_MOVE_NPC_EVENT, this.onNpcMoveEvent, this);
c.MessageCenter.off(S.EvName.TASK_REMOVE_NPC_EVENT, this.removeRandomNpcEvent, this);
c.MessageCenter.off(S.EvName.CHANGE_NPC_MODEL_EVENT, this.changeNpcModelImage, this);
c.MessageCenter.off(S.EvName.OPEN_BOX_REWARD, this.onOpenBoxEvent, this);
c.MessageCenter.off(S.EvName.FIGHT_TO_KILL_NPC, this.onKillNpcEvent, this);
c.MessageCenter.off(S.EvName.FINISH_TASK_NPC_STATE, this.onNpcStateEvent, this);
c.MessageCenter.off(S.EvName.UPGRADE_BED_EVENT, this.onUpgradeBedEvent, this);
c.MessageCenter.off(S.EvName.UPGRADE_STORAGE_EVENT, this.onUpgradeStorageEvent, this);
c.MessageCenter.off(S.EvName.CHANGE_PLAYER_EVENT, this.onChangePlayerEvent, this);
c.MessageCenter.off(S.EvName.PLAYER_STUDY_EVENT, this.onPlayerStudyEvent, this);
c.MessageCenter.off(S.EvName.MOVE_ON_BIG_MAP, this.moveOnBigMap, this);
c.MessageCenter.off(S.EvName.STOP_PLAYER, this.onStopPlayer, this);
c.MessageCenter.off(S.EvName.ADD_FIRST_SCHOOL_NPC, this.onAddFirstSchoolNpc, this);
c.MessageCenter.off(S.EvName.FINISH_TREASURE_EVENT, this.onRewardTreasureBox, this);
c.MessageCenter.off(S.EvName.WM_ADV_END, this.onAdventureEnd, this);
c.MessageCenter.off(S.EvName.UPDATE_PLAYER_EVENT, this.onChangeRole, this);
c.MessageCenter.off(S.EvName.HORSW_PLAYER_SHOW_DIALOG, this.horsePlayerShowDialog, this);
c.MessageCenter.off(S.EvName.ADD_COLLECT_NPC_EVENT, this.showCollectNpcs, this);
c.MessageCenter.off(S.EvName.DELETE_COLLECT_NPC_EVENT, this.deleteCollectNpc, this);
c.MessageCenter.off(S.EvName.ADD_RANDOM_NPC, this.addRandomNpc, this);
c.MessageCenter.off(S.EvName.DELETE_RANDOM_NPC, this.deleteRandomNpc, this);
c.MessageCenter.off(S.EvName.CLEAR_COLLECT_NPC_EVENT, this.deleteCopyCollectNpc, this);
c.MessageCenter.off(S.EvName.FIGHT_OVER_BACK_EVENT, this.fightBack, this);
c.MessageCenter.off(S.EvName.HIDE_NPC_EVENT, this.onHideNpcEvent, this);
c.MessageCenter.off(S.EvName.DELETE_MIST, this.deleteMist, this);
c.MessageCenter.off(S.EvName.JUMP_PLAYER, this.jumpPlayer, this);
c.MessageCenter.off(S.EvName.EXPLORE_POINT, this.explorePoint, this);
c.MessageCenter.off(S.EvName.CHANGE_PARTNER, this.changePartner, this);
c.MessageCenter.off(S.EvName.PARTNER_EVENT, this.parnterEvent, this);
c.MessageCenter.off(S.EvName.DELETE_TASK_MIST, this.deleteTaskMist, this);
c.MessageCenter.off(S.EvName.MAP_BRUSH_NPC, this.mapBrushNpc, this);
c.MessageCenter.off(S.EvName.CHANGE_MASK_LIGHT, this.changMaskLight, this);
c.MessageCenter.off(S.EvName.CHANGE_PLAYER_MOVE_STATE, this.onChangeMoveStateEvent, this);
c.MessageCenter.off(S.EvName.CHANGE_SCENE_MASK, this.onChangeSceneMask, this);
c.MessageCenter.off(S.EvName.HIDE_DART_CAR, this.onShowMiniMapOrNot, this);
c.MessageCenter.off(S.EvName.TASK_TRACK, this.onTaskTrack, this);
c.MessageCenter.off(S.EvName.ADD_EVIL_NPC_TO_SCENE, this.onAddEvilNpc2Scene, this);
c.MessageCenter.off(S.EvName.CREATE_BOX_TO_SCENE, this.generateSpecialEvents, this);
c.MessageCenter.off(S.EvName.DELEGATE_ADV_TRIGGERS, this.delegateAdvTriggers, this);
c.MessageCenter.off(S.EvName.DELETE_NODE_TASK_NPC, this.deleteNodeTaskNpc, this);
c.MessageCenter.off(S.EvName.APPROACH_BUBBLE_EVENT, this.onApproachbubbleEvt, this);
c.MessageCenter.off(S.EvName.WEATHER_CHANGE_EVENT, this.onWeatherChangeEvt, this);
c.MessageCenter.off(S.EvName.DUTY_UPDATE_NPC, this.onDutyUpdateEvt, this);
};
e.prototype.deleteNodeTaskNpc = function() {
var t = this.scene.brushSceneNpc;
for (var e in t) this.scene.removeBrushNpcFromScene(t[e]);
};
e.prototype.start = function() {
this.schedule(this.refreshNpcUpdate, 1);
console.log("trmapID=" + m.TreasureModel.trmapID);
0 != m.TreasureModel.trmapID && 1e3 == this.scene.id && m.TreasureModel.reqTreasureInfo(m.TreasureModel.trmapID);
this.showCollectNpcs(null, null);
};
e.prototype.onDutyUpdateEvt = function() {
this.scene.dutyWorkAffectNpc();
};
e.prototype.onWeatherChangeEvt = function(t, e) {
this.scene.eachNpcCall(function(t) {
var o = t.getComponent("Npc");
o && o.talkWeather(e);
});
var o = this.getComponent("DelegateScene");
o && o.follower && o.follower.onWeatherCh(e);
};
e.prototype.onApproachbubbleEvt = function(t, e) {
e && this.scene.eachNpcCall(function(t) {
var o = t.getComponent("Npc");
o && o.alert(e);
});
};
e.prototype.onAddEvilNpc2Scene = function() {
var t, e = v.RoleBaseInfo.visitorTaskData;
if (e.hasOwnProperty(this.scene.id)) {
var o = {
id: e[this.scene.id].npcId,
mapID: this.scene.id
}, i = M.NpcFactory.createSceneObj(o);
i.getComponent("NormalNpc").updateNpcData(e[this.scene.id].npcInfo);
this.scene._randomNpc = i;
var n = "E" + this.scene.id, r = a.getItem(n, "npcPos").split(",");
i.x = Math.round(r[1]);
i.y = Math.round(r[2]);
var s = I.MapUtils.mapGameCoorConvert(i.x, i.y);
a.getItem(i.name, "npc");
i.setPosition(cc.v3(s.x, s.y));
var l = I.MapUtils.gameCoor2Grid(i.position.x, i.position.y), c = this.scene._grid.getNode(l.x, l.y);
c && (c.walkable = !1);
(null === (t = this.scene) || void 0 === t ? void 0 : t.getNpcById(o.id)) || (this.scene._currentSceneNpc[o.id] = i);
this.scene.add2Scene(i);
}
};
e.prototype.refreshNpcUpdate = function() {
b.NpcDeadModel.getCurrentLifeNpc();
this.showFirstNpc();
};
e.prototype.onAdventureEnd = function() {
this.enableAdvTriggers(!1);
};
e.prototype.onRewardTreasureBox = function(t, e) {
if (1e3 == e) {
this.scene.removeFromScene(E.RumorModel.boxObj);
var o = this._grid.getNode(E.RumorModel.evLoc.x, E.RumorModel.evLoc.y);
o && (o.walkable = !0);
E.RumorModel.evLoc = null;
E.RumorModel.finishEvent();
}
};
e.prototype.onCreateTreasureBox = function() {
this.generateSpecialEvents();
};
e.prototype.onReachDestination = function() {
if (this._isGoingToSceneObj) {
this._isGoingToSceneObj = !1;
var t = Math.atan2(this._desSceneObj.position.y - this.scene.player.position.y, this._desSceneObj.position.x - this.scene.player.position.x);
this.scene.player.changeDirectionByRadians(t);
this._desSceneObj.getComponent("Npc").reaction();
}
c.MessageCenter.dispatch(S.EvName.REACH_ACTIVE_DESTINATION, this.scene.player.y);
};
e.prototype.moveOnBigMap = function(t, e) {
this._isGoingToSceneObj = !1;
this.touchHelper.movePlayer(cc.v3(e.x, e.y));
};
e.prototype.onFightDialogCallBack = function(t, e) {
var o = a.getItem(e.npcID, "npc");
this.fightDialogBubbleUI(o.BeforeBattle, 0, e);
};
e.prototype.onFightOverCallBack = function(t, e) {
if (e.showbubble) {
var o = a.getItem(e.fightData.npcID, "npc").BehindBattle;
o && o.length > 0 && (o.length > 1 ? this.fightDialogBubbleUI(e.win.win ? o[0] : o[1], 1, e.fightData, 5) : this.fightDialogBubbleUI(o[0], 1, e.fightData, 5));
}
c.MessageCenter.dispatch(S.EvName.FIGHT_OVER_CHILD_EVENT, e);
};
e.prototype.mayOpenGear = function(t) {
var e = H.CopyFightModel.related13GearId(t.npcID);
e > 0 && t.win && F.Net.sendMsg(_.HttpConst.CTS_OPEN_GEAR_REQ, {
gearId: e
});
};
e.prototype.fightBack = function(t, e) {
if (this.npcKillRole(e)) {
var o = a.getItem(e.npcID, "npc"), i = {
str: s.getText("842").replace(/1/, s.getText(o.NpcName)),
callBack: function() {
var t = C.GSceneMgr.go2Scene("1004");
t && t.then(function() {
c.MessageCenter.dispatch(S.EvName.FIGHT_TASK_DATA_SET, {
win: e.win,
npcId: e.npcID,
fightObj: U.BattleModel.fightObj
});
});
}
};
R.default.KillDialogUI(i);
}
var n = this.getComponent("DelegateScene");
n && n.follower && n.follower.onFightEnd(e.win);
this.mayOpenGear(e);
};
e.prototype.jumpPlayer = function(t, e) {
var o = this, i = this.scene.jumpSceneData[e.sceneJumpId][0 == e.sceneIndexId ? 1 : 0], n = a.getItem(e.jumpId, "JumpType");
if (n) {
var r = !0, l = a.getItem(n.jump_id, "skill");
if (0 == n.jump_id && w.SkillTable.getSkillLevel(y.UserModel.entity.qingongSkillID) < n.jump_level) {
p.default.show(s.getText("7103").replace(/\[1\]/, n.jump_level));
r = !1;
}
if (l && n.jump_id !== y.UserModel.entity.qingongSkillID) {
p.default.show(s.getText("7104").replace(/\[1\]/, s.getText(l.Name)));
r = !1;
} else if (l && n.jump_level > w.SkillTable.getSkillLevel(n.jump_id)) {
p.default.show(s.getText("7103").replace(/\[1\]/, n.jump_level));
r = !1;
}
if (r && this.scene.player) {
f.DriverModel.getLocationMountState() && f.DriverModel.setLocationMountState();
var c = n.action, h = this.scene.player.getPosition().sub(i.getPosition()).mag() / 300, u = this.scene.player.getComponent("Runner");
u.orientTo(i.x, i.y);
var d = this.scene.player.getComponent("Player");
d || (d = this.scene.player.getComponent("MountPlayer"));
d || (d = this.scene.player.getComponent("PandaPlayer"));
this.scene.addMaskLayer();
var g = this.scene._tiyunzhEnabled;
this.scene._tiyunzhEnabled = !0;
if (-1 != c.indexOf("waterstep")) {
var m = "box/" + c + d.getDirAniName();
u.isJump = !0;
var v = function() {
cc.tween(o.scene.player).to(h, {
position: i.getPosition()
}, {
easing: "sineInOut"
}).call(function() {
o.scene.player.getComponent("Player").setActionState("stand_F");
o.showPlayerAction({
state: !1,
tag: 0,
action: m,
dir: u.direction
}, null);
u.isJump = !1;
o.scene._tiyunzhEnabled = g;
y.UserModel.setPlayerPos(cc.v2(o.scene.player.position.x, o.scene.player.position.y));
}).start();
};
this.showPlayerAction({
state: !0,
tag: 1,
action: m,
dir: u.direction
}, v);
} else {
var _ = "box/" + c + d.getDirAniName(), S = cc.v2(this.scene.player.x + (i.x - this.scene.player.x) / 4, this.scene.player.y + (i.y - this.scene.player.y) / 4 + 150), M = cc.v2((i.x + this.scene.player.x) / 2, (i.y + this.scene.player.y) / 2 + 300);
u.isJump = !0;
v = function() {
(d = o.scene.player.getComponent("Player")).aniCompleteCB[0] = function() {
o.scene.player.getComponent("Player").setActionState(_ + "_2");
};
cc.tween(o.scene.player).bezierTo(h, S, M, cc.v2(i.x, i.y)).call(function() {
o.scene.player.getComponent("Player").setActionState(_ + "_3");
o.scene.player.getComponent("Player").aniCompleteCB[0] = function() {
o.scene.player.getComponent("Player").setActionState("stand_F");
u.isJump = !1;
o.scene._tiyunzhEnabled = g;
y.UserModel.setPlayerPos(cc.v2(o.scene.player.position.x, o.scene.player.position.y));
};
}).start();
};
this.showPlayerAction({
state: !0,
tag: 1,
action: _ + "_1",
dir: u.direction
}, v);
}
this.scheduleOnce(function() {
o.showPlayerAction({
state: !1,
tag: 0
}, null);
o.scene.removeMaskLayer();
}, h + .02);
}
}
};
e.prototype.parnterEvent = function(t, e) {
this.scene.setPartnerNpcEvent(e);
};
e.prototype.changePartner = function() {
var t = this.getComponent("PartnerScene");
t && t.addPartnerNpcs(!0);
};
e.prototype.explorePoint = function(t, e) {
var o = this;
this.scene.setSceneExploreId(0, e.exploreX, e.exploreY);
e.isOpen ? this.scene.addExploreActive(function() {
"{}" != JSON.stringify(e.rewards) ? R.default.addShowRewardUI1(e.rewards, 0, {}, {}, function() {
"" !== e.resultMsg && o.scene.floatLabel(s.getText(e.resultMsg));
}) : "" !== e.resultMsg && o.scene.floatLabel(s.getText(e.resultMsg));
}) : "" !== e.resultMsg && this.scene.floatLabel(s.getText(e.resultMsg));
};
e.prototype.changMaskLight = function() {
this.scene && this.scene.changMaskLight();
};
e.prototype.onChangeSceneMask = function(t, e) {
this.scene && (e ? this.scene.addMaskLayer() : this.scene.removeMaskLayer());
};
e.prototype.onShowMiniMapOrNot = function(t, e) {
this.scene.dartCard && cc.isValid(this.scene.dartCard, !0) && (this.scene.dartCard.active = !e);
};
e.prototype.onTaskTrack = function(t, e) {
e ? this.touchHelper.trackTask() : this.touchHelper.stopDrawTrackPath();
};
e.prototype.onChangeMoveStateEvent = function(t, e) {
var o = this.scene.player;
if (o && cc.isValid(o)) {
var i = o.getComponent("Player");
i || (i = o.getComponent("MountPlayer"));
i || (i = o.getComponent("PandaPlayer"));
i || (i = o.getComponent("Ship"));
i || (i = o.getComponent("TeamShip"));
i.movable = e;
}
};
e.prototype.mapBrushNpc = function(t, e) {
this.scene && this.scene.mapBrushNpc(e);
};
e.prototype.deleteTaskMist = function(t, e) {
this.scene && this.scene.deleteMistNpc(e);
};
e.prototype.deleteMist = function(t, e) {
for (var o = this, i = function(t) {
if (n.scene.mistNpcs[t]) {
var i = n.scene.mistNpcs[t].getComponent("MistNpc");
if (i.sceneID == e) {
i.deleteMist(function() {
o.scene.ceilinglayer.removeChild(o.scene.mistNpcs[t]);
});
return "break";
}
}
}, n = this, r = 0; r < this.scene.mistNpcs.length && "break" !== i(r); ++r) ;
};
e.prototype.showPlayerAction = function(t, e) {
if (this.scene && this.scene.player) {
var o = this.scene.player.getPosition();
this.scene.hidMountNpc();
if (t.state) {
if (this.scene.player.getComponent("MountPlayer")) {
if (this.scene.player) {
C.GSceneMgr.removePlayer();
y.UserModel.checkPlayer(this.scene.id);
this.scene.player = null;
}
var i = g.RoleOtherInfo.getRoleCoatBaseData();
i.tag = t.tag;
var n = y.UserModel.getPlayer(this.scene.id);
a = n.getComponent("Player"), r = this.scene.player.getComponent("Runner");
a.setActionPlay(t.action);
r.direction = t.dir;
a.roleInfoData = i;
a.movable = !1;
this.scene.player = n;
this.scene.add2Scene(n);
} else {
var r, a = this.scene.player.getComponent("Player");
(r = this.scene.player.getComponent("Runner")).direction = t.dir;
a.setActionState(t.action);
a.movable = !1;
}
e && e();
} else this.scene.showMountNpc();
this.scene.player.setPosition(o);
this.scene._mountNpc && this.scene._mountNpc.setPosition(o);
}
};
e.prototype.onHideNpcEvent = function(t, e) {
for (var o in e) {
var i = this.scene.getNpcById(e[o]);
if (i) {
this.scene.removeFromScene(i);
var n = I.MapUtils.gameCoor2Grid(i.position.x, i.position.y), r = this.scene._grid.getNode(n.x, n.y);
r && (r.walkable = !0);
}
}
};
e.prototype.npcKillRole = function(t) {
if (D.StealModel.inPrison) return !1;
if (t.esc) return !1;
var e = a.getItem(t.npcID, "npc"), o = !1;
P.BattleMgr.mode != O.BattleTypes.NPC_SINGLE && 15693 != t.npcID || (o = !0);
if (o && !t.win) {
v.RoleBaseInfo.fightKillState = 0;
for (var i = t.npcID, n = v.RoleBaseInfo.evilness, r = e.Camp, s = B.default.getIntimacy(i), l = a.getConstByID("43"), c = a.likenessArr, p = 1, h = 0; h < c.length; ++h) {
var u = c[h];
if (s < u.Likability[1]) {
p = u.ID;
break;
}
}
var f = a.getItmcData(n);
if (y.UserModel.entity.exp > l && p <= 3 && (1 == parseInt(r) && parseInt(f.id) < 3 || 2 == parseInt(r) || b.NpcDeadModel.judgeNpcIntimacy(i))) return !0;
}
v.RoleBaseInfo.fightKillState = 0;
return !1;
};
e.prototype.horsePlayerShowDialog = function(t, e) {
var o = {};
o.npcID = v.RoleBaseInfo.roleID;
this.fightDialogBubbleUI(e, 2, o);
this.scheduleOnce(this.updateHorseTalk, 3);
};
e.prototype.updateHorseTalk = function() {
if (this.scene._transterNpc) {
this.fightDialogBubbleUI(48014, 2, {
npcID: 2024
});
}
};
e.prototype.onPvpResultCallBack = function(t, e) {
if (1 == e.eRet) {
e.hasOwnProperty("CDTime") && (A.RankModel.cdTime = e.CDTime);
g.RoleOtherInfo.setAllHpAndMp(e);
c.MessageCenter.dispatch(S.EvName.CHANGE_ROLE_INFO, e);
c.MessageCenter.dispatch(S.EvName.UPDATERANK, 1);
} else p.default.show(s.getText("933"));
};
e.prototype.onNpcMoveEvent = function() {
for (var t in this.scene._moveNpcInfo) if (v.RoleBaseInfo.finishTaskObj && v.RoleBaseInfo.finishTaskObj.hasOwnProperty(this.scene._moveNpcInfo[t].taskId)) {
var e = I.MapUtils.gameCoor2Grid(this.scene._moveNpcInfo[t].npc.position.x, this.scene._moveNpcInfo[t].npc.position.y);
this._grid.getNode(e.x, e.y).walkable = !0;
var o = I.MapUtils.mapGameCoorConvert(80 * this.scene._moveNpcInfo[t].movePox.x, 80 * this.scene._moveNpcInfo[t].movePox.y);
this.scene._moveNpcInfo[t].npc.setPosition(cc.v3(o.x, o.y, 0));
var i = I.MapUtils.gameCoor2Grid(this.scene._moveNpcInfo[t].npc.position.x, this.scene._moveNpcInfo[t].npc.position.y);
this._grid.getNode(i.x, i.y).walkable = !1;
if (this.scene._moveNpcInfo[t].hasOwnProperty("pzArr")) for (var n = this.scene._moveNpcInfo[t].pzArr, r = 0; r < n.length; ++r) {
var a = n[r].split(","), s = this._grid.getNode(Number(a[0]), Number(a[1]));
s && (s.walkable = !0);
}
}
};
e.prototype.removeRandomNpcEvent = function(t, e) {
var o = v.RoleBaseInfo.visitorTaskData;
if (o.hasOwnProperty(this.scene.id)) {
if (this.scene._randomNpc) {
this.scene.removeFromScene(this.scene._randomNpc);
delete o[this.scene.id];
}
} else this.scene._moveNpcInfo.hasOwnProperty(e) && this.scene.removeFromScene(this.scene._moveNpcInfo[e].npc);
};
e.prototype.changeNpcModelImage = function(t, e) {
var o = a.getItem(e, "action");
if (o) for (var i = o.npc, n = o.atcion, r = o.modle, s = 0; s < i.length; s++) for (var l = i[s], c = a.getItem(l, "npc").order, p = 0; p < c.length; p++) if (v.RoleBaseInfo.finishTaskObj.hasOwnProperty(c[p])) {
if (this.scene._moveNpcInfo.hasOwnProperty(l)) {
var h = I.MapUtils.gameCoor2Grid(this.scene._moveNpcInfo[l].npc.position.x, this.scene._moveNpcInfo[l].npc.position.y);
this._grid.getNode(h.x, h.y).walkable = !0;
var u = this.scene._moveNpcInfo[l].npc.position.x, f = this.scene._moveNpcInfo[l].npc.position.y;
this.scene.removeFromScene(this.scene._moveNpcInfo[l].npc);
if (this.scene._moveNpcInfo[l].hasOwnProperty("pzArr")) for (var d = this.scene._moveNpcInfo[l].pzArr, g = 0; g < d.length; ++g) {
var m = d[g].split(","), y = this._grid.getNode(Number(m[0]), Number(m[1]));
y && (y.walkable = !0);
}
if (2 == n[s]) {
var _ = M.NpcFactory.createSceneObj({
id: r[s]
});
_.setPosition(cc.v3(u, f, 0));
this.scene._currentSceneNpc[r[s]] = _;
this.scene.add2Scene(_);
var S = I.MapUtils.gameCoor2Grid(u, f);
1e3 == a.getItem(r[s], "npc").ModelID ? this._grid.getNode(S.x, S.y).walkable = !0 : this._grid.getNode(S.x, S.y).walkable = !1;
this.scene._moveNpcInfo[r[s]] = {
npc: _,
taskId: -1,
image: ""
};
delete this.scene._moveNpcInfo[l];
}
}
break;
}
};
e.prototype.onOpenBoxEvent = function() {
if (this.scene._moveNpcInfo.hasOwnProperty(2023)) {
var t = this.scene._moveNpcInfo[2023].npc.position.x, e = this.scene._moveNpcInfo[2023].npc.position.y;
this.scene.removeFromScene(this.scene._moveNpcInfo[2023].npc);
var o = M.NpcFactory.createSceneObj({
id: 2023
});
o.setPosition(cc.v3(t, e));
this.scene.add2Scene(o);
var i = I.MapUtils.gameCoor2Grid(t, e);
this._grid.getNode(i.x, i.y).walkable = !1;
}
};
e.prototype.onKillNpcEvent = function(t, e) {
for (var o = 0; o < e.npcAy.length; o++) {
var i = e.npcAy[o];
this.scene._currentSceneNpc.hasOwnProperty(Math.floor(i)) && (e.state ? this.scene._currentSceneNpc[i].getComponent("Npc").changeNpcModel() : this.scene._currentSceneNpc[i].getComponent("Npc").resetNpcModel());
this.scene.brushSceneNpc.hasOwnProperty(Math.floor(i)) && (e.state ? this.scene.brushSceneNpc[i].getComponent("Npc").changeNpcModel() : this.scene.brushSceneNpc[i].getComponent("Npc").resetNpcModel());
}
};
e.prototype.onNpcStateEvent = function(t, e) {
this.scene._currentSceneNpc.hasOwnProperty(e) && this.scene._currentSceneNpc[e].getComponent("Npc").hideTaskTip();
this.scene.brushSceneNpc.hasOwnProperty(e) && this.scene.brushSceneNpc[e].getComponent("Npc").hideTaskTip();
};
e.prototype.onUpgradeBedEvent = function() {
this._bedNpc && this._bedNpc.getComponent("Npc").upgradeState();
};
e.prototype.onUpgradeStorageEvent = function() {
this._storageNpc && this._storageNpc.getComponent("Npc").upgradeState();
};
e.prototype.onChangePlayerEvent = function() {
if (this.scene) {
if (this.scene.player) {
var t = L.SchoolSquareModel.standPos[L.SchoolSquareModel.standNpcId];
null == t && (t = cc.v2(this.scene.player.position.x, this.scene.player.position.y));
y.UserModel.setPlayerPos(t);
if (this.scene.player) {
C.GSceneMgr.removePlayer();
y.UserModel.checkPlayer(this.scene.id, !0);
this.scene.player = null;
}
}
this.scene.setPlayer();
this.scene.add2Scene(this.scene.player);
var e = this.scene.player.getComponent("Runner");
f.DriverModel.isCanUseMount() && f.DriverModel.getLocationMountState() ? e.running = 1 : e.running = y.UserModel.moveMode;
this.scene.player.setPosition(cc.v3(y.UserModel.playerPos.x, y.UserModel.playerPos.y));
this.scene.addMountNpc();
var o = this.getComponent("DelegateScene");
o && o.updateFollower(this.scene.player);
}
};
e.prototype.onPlayerStudyEvent = function(t, e) {
if (this.scene && this.scene.player) {
var o = this.scene.player.getPosition();
if (this.birthdayTaskCheck()) e.state ? this.scene.player.getComponent("PandaPlayer").setAnimation("dazuo") : this.scene.player.getComponent("PandaPlayer").setAnimation("idle"); else {
e.pos = o;
y.UserModel.setPlayerPos(e.pos);
this.showPlayerStudyOrIdel(e);
if (this.scene._mountNpc) {
this.refreshMountNpc();
var i = this.scene._mountNpc.getComponent("Runner");
i && (i.isMoving = !1);
}
}
}
};
e.prototype.refreshMountNpc = function() {
var t = this.scene._mountNpc.getPosition(), e = this.scene.player.getPosition();
if (!(Math.abs(t.x - e.x) > 30 || Math.abs(t.y - e.y) > 30)) {
var o = this.scene.getMountPos(this.scene.player.getPosition(), 81, 81, 3);
o ? this.scene._mountNpc.setPosition(cc.v3(o.x, o.y)) : this.scene._mountNpc.setPosition(cc.v3(e.x, e.y));
}
};
e.prototype.showPlayerStudyOrIdel = function(t) {
if (this.scene.player) {
if (this.scene.player.getComponent("Player") && !this.scene._mountNpc) {
this.showShoolPlayerStudyOrIdel(t);
return;
}
if (this.scene._mountNpc && t.state) {
this.showShoolPlayerStudyOrIdel(t);
return;
}
if (this.scene._mountNpc && !t.state && !f.DriverModel.getLocationMountState()) {
this.showShoolPlayerStudyOrIdel(t);
return;
}
}
if (this.scene.player) {
C.GSceneMgr.removePlayer();
y.UserModel.checkPlayer(this.scene.id);
this.scene.player = null;
}
if (t.state) {
var e = g.RoleOtherInfo.getRoleCoatBaseData();
e.tag = t.tag;
0 == L.SchoolSquareModel.intoSchool && this.scene.addMountNpc(e);
var o = y.UserModel.getPlayer(this.scene.id), i = o.getComponent("Player");
o.getComponent("Runner").isMoving = !1;
o.getComponent(x.PStater).state = x.State.STATE_STUDY;
i.setActionState("dazuo");
this.scene.add2Scene(o);
this.scene.player = o;
i.isFloating = !0;
if (t.pos) {
o.x = t.pos.x;
o.y = t.pos.y;
}
} else this.scene.showPlayerAc(t.pos);
};
e.prototype.showShoolPlayerStudyOrIdel = function(t) {
if (this.scene.player) {
var e = g.RoleOtherInfo.getRoleCoatBaseData(), o = this.scene.player, i = o.getComponent("Player"), n = o.getComponent("Runner"), r = o.getComponent(x.PStater);
n.isMoving = !1;
e.tag = t.tag;
if (t.pos) {
o.x = t.pos.x;
o.y = t.pos.y;
}
if (t.state) {
r.state = x.State.STATE_STUDY;
i.setActionState("dazuo");
i.isFloating = !0;
i.setNGAnim();
} else {
r.state = x.State.STATE_IDLE;
i.setActionState("stand_F");
i.isFloating = !1;
i.setNGAnim();
}
}
};
e.prototype.onChangeRole = function() {
if (1121 != C.GSceneMgr.curSceneID && 1138 != C.GSceneMgr.curSceneID && 40038 != C.GSceneMgr.curSceneID && !this.birthdayTaskCheck() && this.scene && this.scene.player) {
if (this.scene.player.getComponent("MountPlayer")) {
y.UserModel.clearPlayerByType("Player");
y.UserModel.getMountPlayer(this.scene.id, !0);
} else {
y.UserModel.clearPlayerByType("MountPlayer");
C.GSceneMgr.mode == C.GSceneMgr.modeMap.rogue ? y.UserModel.getRogueInitPlayer(this.scene.id, !0) : y.UserModel.getRolePlayer(this.scene.id, !0);
}
c.MessageCenter.dispatch(S.EvName.CHANG_TOWER_PLAYER);
}
};
e.prototype.onStopPlayer = function() {
var t = C.GSceneMgr.curSceneID, e = a.getItem(t, "map");
if (this.scene && this.scene.player && cc.isValid(this.scene.player, !0)) {
var o = this.scene.player.getComponent("Runner"), i = this.getComponent("PathDrawer");
if (e && 0 == e.fly) {
o.stop();
i.stop();
} else if (0 != g.RoleOtherInfo.mountObj.e && f.DriverModel.getLocationMountState()) {
o.stop();
i.stop();
} else {
o.stop();
i.stop();
}
this.touchHelper.drawTrackPath();
}
};
e.prototype.onAddFirstSchoolNpc = function(t, e) {
if (e) this.showFirstSchoolNpc(); else if (u.ChiefDiscipleModel.firstRoleData.hasOwnProperty("id")) this.addChiefDiscipleNpc(); else if (null == this.firstNp) {
var o = a.getChiefDiscipleData(this.scene.id);
if (o) {
var i = a.getItem(o.id, "chiefdisciple");
if (i) {
this.firstNp = M.NpcFactory.createSceneObj({
id: 12661
});
this.firstNp.setPosition(cc.v3(i.pox[0], i.pox[1], 0));
this.scene.add2Scene(this.firstNp);
var n = I.MapUtils.gameCoor2Grid(i.pox[0], i.pox[1] - 160), r = this.scene._grid.getNode(n.x, n.y);
r && (r.walkable = !1);
}
}
}
};
e.prototype.showFirstSchoolNpc = function() {
var t = this, e = u.ChiefDiscipleModel.chiefDiscpleRole, o = u.ChiefDiscipleModel.allSchoolHonor, i = e.ohterInfo, n = a.getChiefDiscipleData(C.GSceneMgr.curSceneID), r = h.TimeMgr.getSTimestamp();
if (o.hasOwnProperty(n.id) && 1 == o[n.id].s && r < o[n.id].t) {
if (this.firstNp) {
this.scene.removeFromScene(this.firstNp, !1);
this.firstNp.destroy();
this.firstNp = null;
}
cc.director.once(cc.Director.EVENT_AFTER_DRAW, function() {
t.firstNp = M.NpcFactory.createDeadNpc(i.sex, i.name);
t.firstNp.setPosition(cc.v3(n.pox[0], n.pox[1]));
t.scene.add2Scene(t.firstNp);
});
} else this.addChiefDiscipleNpc();
};
e.prototype.showFirstNpc = function() {
var t = u.ChiefDiscipleModel.firstRoleData;
if (t.hasOwnProperty("id")) {
var e = h.TimeMgr.getSTimestamp(), o = u.ChiefDiscipleModel.allSchoolHonor;
if (1 == o[t.school].s && e >= o[t.school].t) {
u.ChiefDiscipleModel.setChiefDiscipleState();
this.addChiefDiscipleNpc();
}
} else if (null == this.firstNp) {
var i = a.getChiefDiscipleData(this.scene.id);
if (i) {
var n = a.getItem(i.id, "chiefdisciple");
if (n) {
this.firstNp = M.NpcFactory.createSceneObj({
id: 12661
});
this.firstNp.setPosition(cc.v3(n.pox[0], n.pox[1], 0));
this.scene.add2Scene(this.firstNp);
var r = I.MapUtils.gameCoor2Grid(n.pox[0], n.pox[1] - 160), s = this.scene._grid.getNode(r.x, r.y);
s && (s.walkable = !1);
}
}
}
};
e.prototype.addChiefDiscipleNpc = function() {
if (this.firstNp) {
this.scene.removeFromScene(this.firstNp, !1);
this.firstNp.destroy();
this.firstNp = null;
}
var t = u.ChiefDiscipleModel.chiefDiscpleRole;
if (t.hasOwnProperty("ohterInfo")) {
var e = t.ohterInfo;
if (e.id == v.RoleBaseInfo.roleID) {
this.showFirstNpc();
return;
}
var o = a.getChiefDiscipleData(C.GSceneMgr.curSceneID), i = l.calAppearance(e.baseGengu, e.numDeaths, e.appearBase), n = t.equipments, r = t.equips, s = 0, c = 0, p = 0;
if (n.hasOwnProperty(1) && n[1]) {
var h = n[1];
s = d.InventoryModel.parseEq(h, r[h]).itemID;
}
if (n.hasOwnProperty(8) && n[8]) {
var f = n[8];
p = d.InventoryModel.parseEq(f, r[f]).itemID;
}
if (n.hasOwnProperty(9) && n[9]) {
var m = n[9];
c = d.InventoryModel.parseEq(m, r[m]).itemID;
}
var _ = {};
_.sex = g.RoleOtherInfo.getCurRoleSexId(e.sex);
_.face = i;
_.fashi = p;
_.equip = s;
_.coat = c;
_.userName = e.name;
_.titleId = e.equipTitle;
_.age = l.calAge(13, e.totalGameTime) - e.youngTimes;
_.head = l.calBody(parseInt(e.numStuffed));
_.weapnDisplayID = s;
_.school = e.school;
_.isShowName = !1;
_.sexState = e.sex;
_.weaponskinId = e.weaponskinId;
var S = a.getItem(parseInt(e.school + 1), "schooluniform");
0 == _.fashi && (_.fashi = S.uniform1);
0 == _.coat && (_.coat = S.uniform2);
this.firstNp = y.UserModel.getSchoolHonorRole();
this.firstNp.setPosition(cc.v3(o.pox[0], o.pox[1], 1));
var M = this.firstNp.getComponent("SchoolHonor");
this.scene.add2Scene(this.firstNp);
M.setData(e);
M.refreshLook(_);
var E = I.MapUtils.gameCoor2Grid(o.pox[0], o.pox[1]), T = this.scene._grid.getNode(E.x, E.y);
T && (T.walkable = !1);
}
};
e.prototype.fightDialogBubbleUI = function(t, e, o, i) {
void 0 === i && (i = 3);
var n = s.getText(t);
c.MessageCenter.dispatch(S.EvName.OPEN_BUBBLE_UI_EVENT, {
str: n,
fightData: o,
type: e,
time: i
});
};
e.prototype.generateSpecialEvents = function() {
if (E.RumorModel.hasSpecialEvent && 1e3 == this.scene.id) {
var t = M.NpcFactory.createTreasureBoxNpc();
if (t) {
var e = I.MapUtils.grid2GCenterCoor(E.RumorModel.evLoc.x, E.RumorModel.evLoc.y);
t.setPosition(cc.v3(e.x, e.y, 0));
this.scene.add2Scene(t);
var o = I.MapUtils.gameCoor2Grid(e.x, e.y), i = this._grid.getNode(o.x, o.y);
E.RumorModel.boxObj = t;
i && (i.walkable = !1);
}
}
};
e.prototype.enableAdvTriggers = function(t) {
for (var e in this.scene._eventTriggers) {
var o = this.scene._eventTriggers[e];
"adventure" == o.subtype && (o.enabled = t);
}
};
e.prototype.delegateAdvTriggers = function() {
this.enableAdvTriggers(!0);
};
e.prototype.birthdayTaskCheck = function() {
var t = v.RoleBaseInfo.finishTaskObj, e = C.GSceneMgr.getCurSceneID();
return !(!{
60015: 1,
60016: 1,
60017: 1
}.hasOwnProperty(e) || !t.hasOwnProperty(212320) || t.hasOwnProperty(212650));
};
e.prototype.showCollectNpcs = function() {
var t = C.GSceneMgr.curSceneID, e = k.CollectItemModel.getCollectDataMap();
if (e.hasOwnProperty(t)) {
var o = a.getItem(t, "collectionmap");
if (!this.collectNpc) {
var i = 0;
for (var n in e[t][3]) i = n;
this.collectNpc = M.NpcFactory.createCollectNpc({
ItemID: i
});
this.collectNpc.setPosition(cc.v3(o.coordinate[0], o.coordinate[1], 0));
this.scene.add2Scene(this.collectNpc);
}
}
};
e.prototype.deleteCollectNpc = function(t, e) {
void 0 === t && (t = null);
void 0 === e && (e = null);
if (this.collectNpc) {
this.scene.removeFromScene(this.collectNpc);
this.collectNpc = null;
}
};
e.prototype.addRandomNpc = function(t, e) {
this.deleteRandomNpc();
for (var o = e.npcAy, i = e.npcPox.split("|"), n = [], r = 0; r < i.length; r++) {
var a = i[r].split(",");
n.push(cc.v3(a[0], a[1], 0));
}
for (var s = 0; s < o.length; s++) {
var l = M.NpcFactory.createSceneObj({
id: o[s]
});
l.setPosition(n[s]);
this.scene.add2Scene(l);
this.npcNodeMap[o[s]] = l;
}
};
e.prototype.deleteRandomNpc = function(t, e) {
void 0 === t && (t = null);
void 0 === e && (e = null);
for (var o in this.npcNodeMap) this.scene.removeFromScene(this.npcNodeMap[o]);
this.npcNodeMap = {};
};
e.prototype.deleteCopyCollectNpc = function(t, e) {
if (N.CopyCollectModel.copyCollectNpcMap.hasOwnProperty(e)) {
this.scene.removeFromScene(N.CopyCollectModel.copyCollectNpcMap[e]);
delete N.CopyCollectModel.copyCollectNpcMap[e];
}
};
e.prototype.update = function() {};
e.prototype.onDestroy = function() {
this.removeEventListeners();
this.unschedule(this.refreshNpcUpdate);
this.unschedule(this.updateHorseTalk);
};
return r([ j ], e);
}(cc.Component);
o.SceneEvent = G;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/uicomponents/Alert": "Alert",
"../../mgrs/BattleMgr": "BattleMgr",
"../../mgrs/GSceneMgr": "GSceneMgr",
"../../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../../mgrs/TimeMgr": "TimeMgr",
"../../models/BattleModel": "BattleModel",
"../../models/ChiefDiscipleModel": "ChiefDiscipleModel",
"../../models/CollectItemModel": "CollectItemModel",
"../../models/CopyCollectModel": "CopyCollectModel",
"../../models/CopyFightModel": "CopyFightModel",
"../../models/DriverModel": "DriverModel",
"../../models/IntimacyModel": "IntimacyModel",
"../../models/InventoryModel": "InventoryModel",
"../../models/NpcDeadModel": "NpcDeadModel",
"../../models/RankModel": "RankModel",
"../../models/RoleOtherInfo": "RoleOtherInfo",
"../../models/RumorModel": "RumorModel",
"../../models/SchoolSquareModel": "SchoolSquareModel",
"../../models/SkillTable": "SkillTable",
"../../models/StealModel": "StealModel",
"../../models/TreasureModel": "TreasureModel",
"../../models/UserModel": "UserModel",
"../../models/WMapAdvModel": "WMapAdvModel",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../net/HttpConst": "HttpConst",
"../../net/Net": "Net",
"../../utils/BattleTypes": "BattleTypes",
"../../utils/EvName": "EvName",
"../../utils/MadUtils": "MadUtils",
"../helpers/NpcFactory": "NpcFactory",
"../maputils/MapUtils": "MapUtils",
"../objects/components/PStater": "PStater"
} ],