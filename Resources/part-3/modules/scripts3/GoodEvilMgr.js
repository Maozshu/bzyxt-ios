GoodEvilMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2ee80kSBM5JIZun5mZnP+yk", "GoodEvilMgr");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.GoodEvilMgr = void 0;
var i = t("../../scripts/gameconfigs/CFMgr"), s = t("../../scripts/mgrs/GSceneMgr"), n = t("../model3/GoodEvilModel"), r = t("../gamescenes3/maputils3/GoodEvilUtil"), a = t("../../scripts/models/RoleOtherInfo"), c = t("../../scripts/gamescenes/helpers/NpcFactory"), p = t("../../scripts/models/UserModel"), l = t("../../scripts/mgrs/BattleMgr"), h = t("../../scripts/mgrs/LayerMgr"), u = t("../../scripts/core/events/MessageCenter"), d = t("../../scripts/utils/EvName"), g = t("../model3/AdvancedTaskModel"), m = t("../../scripts/utils/MadUtilsTS"), f = function() {
function t() {
this.isShowingAni = !1;
this.aPlayers = {};
}
t.prototype.go2TargetMap = function() {
s.GSceneMgr.changeToScene(n.GoodEvilModel.mapId, r.GoodEvilUtil.getTpPos());
};
t.prototype.getUIAvatar = function() {
var t = p.UserModel.getUIPlayerAvatar();
t.getComponent("PlayerAvatar").refreshLook(a.RoleOtherInfo.getOtherInfoDataWithName(n.GoodEvilModel.playerInfo));
return t;
};
t.prototype.createTarget = function() {
if (n.GoodEvilModel.mapId == s.GSceneMgr.curSceneID) {
var t = s.GSceneMgr.scene;
if (n.GoodEvilModel.playerInfo) {
var e = p.UserModel.getGoodEvilAvatar(), o = e.getComponent("GoodEvilAvatar");
e.setPosition(r.GoodEvilUtil.getRBornPos());
var i = a.RoleOtherInfo.getOtherInfoDataWithName(n.GoodEvilModel.playerInfo);
o.refreshLook(i);
t.add2Scene(e);
this.playerTarget = e.getComponent("GoodEvilAvatar");
} else if (n.GoodEvilModel.npcInfo) {
var l = c.NpcFactory.createGoodEvilNpc(n.GoodEvilModel.npcInfo.npcId);
l.setPosition(r.GoodEvilUtil.getRBornPos());
t.add2Scene(l);
this.npcTarget = l.getComponent("GoodEvilNpc");
}
} else {
this.playerTarget = null;
this.npcTarget = null;
}
};
t.prototype.setMainUINode = function(t, e, o, i) {
if (t && e) {
e.active = (n.GoodEvilModel.playerInfo || n.GoodEvilModel.npcInfo) && 0 == s.GSceneMgr.mode;
if (n.GoodEvilModel.playerInfo) {
o.active = !0;
i.active = !1;
r.GoodEvilUtil.setPlayerFace(o, n.GoodEvilModel.playerInfo);
} else if (n.GoodEvilModel.npcInfo) {
o.active = !1;
i.active = !0;
r.GoodEvilUtil.setNpcFace(t, i, n.GoodEvilModel.npcInfo);
}
}
};
t.prototype.startPlayerFight = function() {
this.playerTarget ? this.playerTarget.showFightTalk(function() {
l.BattleMgr.startRankFight({
rid: n.GoodEvilModel.playerInfo.ohterInfo.id,
isFriendPk: 1,
isGoodEvilPk: !0
});
}) : l.BattleMgr.startRankFight({
rid: n.GoodEvilModel.playerInfo.ohterInfo.id,
isFriendPk: 1,
isGoodEvilPk: !0
});
};
t.prototype.startNpcFight = function() {
if (this.npcTarget) {
var t = {
npcSceneID: this.npcTarget.sceneID,
npcID: this.npcTarget.getNpcID(),
npcData: this.npcTarget.getNpcData(),
showbubble: !1
};
this.npcTarget.showFightTalk(function() {
l.BattleMgr.startNpcFight(t);
});
} else {
var e = m.MadUtilsTS.createRandomNpcData(n.GoodEvilModel.npcInfo.npcId);
this.updateSkillData(e);
var o = {
npcSceneID: 1,
npcID: n.GoodEvilModel.npcInfo.npcId,
npcData: e,
showbubble: !1
};
l.BattleMgr.startNpcFight(o);
}
};
t.prototype.updateSkillData = function(t) {
t.skillID2Level = m.MadUtilsTS.getNpcSkLvDic(t);
for (var e in t.skillID2Level) 3 != i.getItem(e, "skill").Type1 && (t.skillID2Level[e] += 0);
t.jineng[1] += 0;
t.jineng[1] > 999 && (t.jineng[1] = 999);
t.qinggong[1] += 0;
t.qinggong[1] > 999 && (t.qinggong[1] = 999);
t.neigong[1] += 0;
t.neigong[1] > 999 && (t.neigong[1] = 999);
t.fistSkill[1] += 0;
t.fistSkill[1] > 999 && (t.fistSkill[1] = 999);
t.exp *= 1;
t.exp = Math.floor(t.exp);
t.bili += 0;
t.shenfa += 0;
t.gengu += 0;
t.wuxing += 0;
};
t.prototype.startFight = function() {
n.GoodEvilModel.playerInfo ? this.startPlayerFight() : n.GoodEvilModel.npcInfo && this.startNpcFight();
};
t.prototype.showFightEndWord = function() {
this.showScreenWord(r.GoodEvilUtil.getFightEndStr());
};
t.prototype.showScreenWord = function(t) {
var e = cc.view.getVisibleSize(), o = new cc.Node();
o.addComponent(cc.Label);
o.setPosition(cc.v3(0, .1 * e.height));
o.color = cc.color(0, 0, 0, 255);
o.getComponent(cc.Label).fontSize = 25;
o.getComponent(cc.Label).enableBold = !0;
o.addComponent(cc.LabelOutline);
o.getComponent(cc.LabelOutline).color = cc.color(255, 255, 255, 255);
o.getComponent(cc.LabelOutline).width = 3;
o.getComponent(cc.Label).overflow = cc.Label.Overflow.RESIZE_HEIGHT;
o.getComponent(cc.Label).horizontalAlign = cc.Label.HorizontalAlign.CENTER;
o.width = .8 * e.width;
h.LayerMgr.topLayer.addChild(o, 100);
o.getComponent(cc.Label).string = t;
cc.tween(o).by(5, {
position: cc.v3(0, 300, 0)
}).call(function() {
h.LayerMgr.topLayer.removeChild(o);
}).start();
};
t.prototype.clearTask = function() {
if (s.GSceneMgr.curSceneID == n.GoodEvilModel.mapId) {
this.playerTarget && this.playerTarget.node && s.GSceneMgr.scene.removeFromScene(this.playerTarget.node);
this.npcTarget && this.npcTarget.node && s.GSceneMgr.scene.removeFromScene(this.npcTarget.node);
}
n.GoodEvilModel.clearTask();
this.playerTarget = null;
this.npcTarget = null;
u.MessageCenter.dispatch(d.EvName.GOOD_EVIL_CLEAR_TASK);
};
t.prototype.back2Camp = function() {
s.GSceneMgr.go2Scene(r.GoodEvilUtil.getCampTpMap(), r.GoodEvilUtil.getCampTpPos());
};
t.prototype.addAlertPlayer = function(t, e) {
this.aPlayers[e] = t;
};
t.prototype.removeAlertPlayer = function(t) {
this.aPlayers.hasOwnProperty(t) && delete this.aPlayers[t];
};
t.prototype.setUpAlertPlayers = function(t) {
var e = 0;
for (var o in this.aPlayers) {
var i = a.RoleOtherInfo.getOtherInfoDataWithName(t[e]);
this.aPlayers[o].refreshLook(i);
if (++e == t.length) break;
}
};
t.prototype.alertCheck = function() {
for (var t in this.aPlayers) {
if (!g.AdvancedTaskModel.reqGetDutyData()) for (var e in this.aPlayers) this.aPlayers[e].removeSelf();
break;
}
};
return t;
}();
o.GoodEvilMgr = new f();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gamescenes/helpers/NpcFactory": void 0,
"../../scripts/mgrs/BattleMgr": void 0,
"../../scripts/mgrs/GSceneMgr": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/models/RoleOtherInfo": void 0,
"../../scripts/models/UserModel": void 0,
"../../scripts/utils/EvName": void 0,
"../../scripts/utils/MadUtilsTS": void 0,
"../gamescenes3/maputils3/GoodEvilUtil": "GoodEvilUtil",
"../model3/AdvancedTaskModel": "AdvancedTaskModel",
"../model3/GoodEvilModel": "GoodEvilModel"
} ],