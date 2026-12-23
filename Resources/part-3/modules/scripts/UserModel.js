UserModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2bef5nNo6pEC4hOTs+LRPJh", "UserModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.UserModel = void 0;
o.UserModel = {};
var i = t("../gameconfigs/CFMgr"), n = t("../gameconfigs/LangMgr"), r = t("../battlesystem/SkillTypes"), a = t("../battlesystem/Equipment"), s = t("../battlesystem/MainPlayerEntity"), l = t("../battlesystem/skillsystem/spells/SpellGroup"), c = t("../core/events/MessageCenter"), p = t("../utils/EvName"), h = t("./vos/RoleBaseInfo"), u = t("../net/HttpConst"), f = t("./SkillTable"), d = t("../mgrs/GSceneMgr"), g = t("../mgrs/BundleMgr"), m = t("./RoleOtherInfo"), y = t("./DriverModel"), v = t("../net/NetMgr"), _ = t("./InventoryModel"), S = t("./InhertEquipModel"), M = t("./vos/PlayerInfo"), I = t("../utils/SkillUtils"), E = t("../utils/LayerMask"), T = t("../utils/MadUtilsTS"), b = t("../gamescenes/objects/components/Runner"), C = t("../gamescenes/objects/components/PStater"), A = t("../utils/MadConst"), k = t("../battlesystem/attributesystem/FinalBonus"), N = t("./TaskSystemMgr");
o.UserModel.entity = null;
o.UserModel.playerPos = cc.v2(0, 0);
o.UserModel.player = null;
o.UserModel.playerPool = {};
o.UserModel.init = function() {
var t = this;
this.moveMode = 0;
c.MessageCenter.on(p.EvName.UPGRADE_SKILL, function(e, o) {
if (t.entity) {
var n = o, a = i.getItem(n.id, "skill");
if (a.Type == r.NEIGONG && 2 == a.Type1) {
var s = Math.min(I.SkillUtils.getMaxNGBonus(), h.RoleBaseInfo.mpTrained);
t.entity.mpTrainedBonus.baseValue = s;
}
t.entity.setSkill(n.id, n.lv);
1 == n.id ? t.entity.strength.basicSkillLv = n.lv : 7 == n.id ? t.entity.shenfa.basicSkillLv = n.lv : 8 == n.id ? t.entity.gengu.basicSkillLv = n.lv : 9 == n.id && (t.entity.perception.basicSkillLv = n.lv);
var u = f.SkillTable.skillknackmodel.QualitySkillMap;
t.entity.findSkillParents();
for (var d in u) {
var g = u[d].slot, m = t.entity.getSkill(d);
if (m) {
m.removeAllSpellGroups();
g.sort(function(t, e) {
var o = i.getItem(t, "skill_Trick");
return 9 === o.type ? -1 : 9 === (o = i.getItem(e, "skill_Trick")).type ? 1 : void 0;
});
for (var y = 0; y < g.length; ++y) {
var v = new l();
v.id = g[y];
m.addSpellGroup(v);
}
t.entity.isSkillEquipped(d) && (m.enabled = !0);
}
}
c.MessageCenter.dispatch(p.EvName.CHANGE_ROLE_INFO);
}
}, this);
c.MessageCenter.on(p.EvName.EQUIPED_SKILL_CHANGE, function(e, o) {
if (t.entity) {
var n = parseInt(o.type);
if (n == t.entity.skillTypeEquipped) {
t.entity.attackSkillEquipped = o.id;
n == r.FIST && (t.entity.fistSkillEquipped = o.id);
} else n == r.FIST ? t.entity.fistSkillEquipped = o.id : n == r.QINGONG ? t.entity.qingongSkillID = o.id : n == r.NEIGONG && (t.entity.neigongSkillID = o.id);
var a = f.SkillTable.skillknackmodel.QualitySkillMap;
for (var s in a) {
var h = a[s].slot, u = t.entity.getSkill(s);
if (u) {
u.removeAllSpellGroups();
h.sort(function(t, e) {
var o = i.getItem(t, "skill_Trick");
return 9 === o.type ? -1 : 9 === (o = i.getItem(e, "skill_Trick")).type ? 1 : void 0;
});
for (var d = 0; d < h.length; ++d) {
var g = new l();
g.id = h[d];
u.addSpellGroup(g);
}
t.entity.isSkillEquipped(s) && (u.enabled = !0);
}
}
c.MessageCenter.dispatch(p.EvName.CHANGE_ROLE_INFO);
}
}, this);
c.MessageCenter.on(p.EvName.AGE_GROW, function() {
t.entity.hp.init();
t.entity.mp.init();
c.MessageCenter.dispatch(p.EvName.CHANGE_ROLE_INFO);
}, this);
c.MessageCenter.on(p.EvName.MONTH_CARD_VIP, function(t, e) {
h.RoleBaseInfo.isvip = e;
}, this);
c.MessageCenter.on(u.HttpConst.EQ_SKILL_CHANGE, function(e, o) {
for (var i in o) t.entity.setEquippedSkill(i, o[i]);
c.MessageCenter.dispatch(p.EvName.CHANGE_ROLE_INFO);
}, this);
c.MessageCenter.on(u.HttpConst.ATTR_CHANGE, function(e, o) {
for (var i in o) switch (i) {
case "mpTrained":
t.entity.mpTrainedBonus.baseValue = o[i];
var n = I.SkillUtils.getMaxNGBonus();
t.entity.mpTrainedBonus.baseValue > n && (t.entity.mpTrainedBonus.baseValue = n);
break;

case "mpbase":
t.entity.mp.baseValue = o[i];
break;

case "hpbase":
t.entity.hp.baseValue = o[i];
break;

case "curmp":
t.entity.mp.setRemaining(o[i]);
break;

case "curhp":
t.entity.hp.setRemaining(o[i]);
break;

case "hplmt":
t.entity.hp.setLimit(o[i]);
break;

case "exp":
t.entity.exp = o[i];
break;

case "evil":
t.entity.evilness = o[i];
break;

case "school":
t.entity.school = o[i];
h.RoleBaseInfo.school = o[i];
break;

case "seniorSchool":
h.RoleBaseInfo.goodEvilCamp = o[i];
break;

case "ndeath":
t.entity.numDeaths = o[i];
h.RoleBaseInfo.numDeaths = t.entity.numDeaths;
break;

case "hunger":
t.entity.hunger.remaining = o[i];
break;

case "nhgtimes":
t.entity.numStuffed = o[i];
break;

case "gtime":
t.entity.totalGameTime.gameTime = o[i];
break;

case "luck":
h.RoleBaseInfo.luckNum = o[i];
t.entity.luck = o[i];
if (t.entity.luckV.finalValue < o[i]) {
t.entity.luckV.removeAllFinalBonus();
t.entity.luckV.addFinalBonus(new k(t.entity.luck));
}
break;

case "appearBase":
h.RoleBaseInfo.appearBase = o[i];
t.entity.appearBase = o[i];
c.MessageCenter.dispatch(p.EvName.UPDATE_PLAYER_EVENT);
break;

case "armStrong":
h.RoleBaseInfo.baseArmStrong = o[i];
h.RoleBaseInfo.armStrong = o[i];
t.setupEntity();
t.entity.hp.init();
t.entity.mp.init();
break;

case "shenFa":
h.RoleBaseInfo.baseShenFa = o[i];
h.RoleBaseInfo.shenFa = o[i];
t.setupEntity();
t.entity.hp.init();
t.entity.mp.init();
break;

case "bone":
h.RoleBaseInfo.baseBone = o[i];
h.RoleBaseInfo.bone = o[i];
t.setupEntity();
t.entity.hp.init();
t.entity.mp.init();
break;

case "savvy":
h.RoleBaseInfo.baseUnderstanding = o[i];
h.RoleBaseInfo.understanding = o[i];
t.setupEntity();
t.entity.hp.init();
t.entity.mp.init();
break;

case "hitChBase":
t.entity.hitChance.baseValue = o[i];
break;

case "dodgeBase":
t.entity.dodge.baseValue = o[i];
break;

case "atkBase":
t.entity.attack.baseValue = o[i];
break;

case "defenseBase":
t.entity.defense.baseValue = o[i];
}
c.MessageCenter.dispatch(p.EvName.CHANGE_ROLE_INFO);
}, this);
};
o.UserModel.setupEntity = function() {
this.entity = new s();
M.playerInfo.entity = this.entity;
this.entity.baseStrength = h.RoleBaseInfo.baseArmStrong;
this.entity.baseShenfa = h.RoleBaseInfo.baseShenFa;
this.entity.baseGengu = h.RoleBaseInfo.baseBone;
this.entity.basePerception = h.RoleBaseInfo.baseUnderstanding;
this.entity.battleID = h.RoleBaseInfo.roleID;
this.entity.crystalDic = _.InventoryModel.crystalDic;
for (var t in h.RoleBaseInfo.equipments) if (h.RoleBaseInfo.equipments[t]) {
var e = _.InventoryModel.getEquipmentInfo(h.RoleBaseInfo.equipments[t]);
if (e) {
var o = {
id: e.id,
type: e.type,
itemID: e.itemID,
attrs: e.attrs,
numAttr: e.numAttr,
crystalIds: e.crystalIds
}, c = S.InhertEquipModel.allInhertEquips, p = c.hasOwnProperty(e.id) ? c[e.id] : 0;
this.entity.putOnEquipment(new a(o, p), parseInt(t));
if (e.hasOwnProperty("weaponSkinId") && e.weaponSkinId) {
this.entity.weaponskinId = e.weaponSkinId;
m.RoleOtherInfo.weaponskinId = e.weaponSkinId;
}
}
}
var u = f.SkillTable.skillknackmodel.QualitySkillMap;
for (var t in f.SkillTable.dic) {
var d = parseInt(t), g = u && u[d] ? u[d].rare : 0, y = f.SkillTable.getSkillLevel(d);
this.entity.setSkill(d, y, g);
}
var v = h.RoleBaseInfo.mpTrained, E = I.SkillUtils.getMaxNGBonus();
v > E && (v = E);
this.entity.mpTrainedBonus.baseValue = v;
this.entity.totalGameTime.gameTime = h.RoleBaseInfo.totalGameTime;
this.entity.fistSkillEquipped = this.entity.getEquippedSkill(r.FIST);
this.entity.attackSkillEquipped = this.entity.getEquippedSkill(this.entity.skillTypeEquipped);
this.entity.qingongSkillID = this.entity.getEquippedSkill(r.QINGONG);
this.entity.neigongSkillID = this.entity.getEquippedSkill(r.NEIGONG);
this.entity.sex = 2 == h.RoleBaseInfo.sexState ? 2 : h.RoleBaseInfo.sexId;
this.entity.school = h.RoleBaseInfo.school;
var T = f.SkillTable.getSkillLevel(1);
this.entity.strength.baseValue = h.RoleBaseInfo.armStrong;
this.entity.strength.basicSkillLv = T > 600 ? 600 : T;
T = f.SkillTable.getSkillLevel(7);
this.entity.shenfa.baseValue = h.RoleBaseInfo.shenFa;
this.entity.shenfa.basicSkillLv = T > 600 ? 600 : T;
T = f.SkillTable.getSkillLevel(8);
this.entity.gengu.baseValue = h.RoleBaseInfo.bone;
this.entity.gengu.basicSkillLv = T > 600 ? 600 : T;
T = f.SkillTable.getSkillLevel(9);
this.entity.perception.baseValue = h.RoleBaseInfo.understanding;
this.entity.perception.basicSkillLv = T > 600 ? 600 : T;
this.entity.appearBase = h.RoleBaseInfo.appearBase;
this.entity.exp = h.RoleBaseInfo.exp;
this.entity.evilness = h.RoleBaseInfo.evilness;
this.entity.hp.baseValue = h.RoleBaseInfo.hpBase;
this.entity.mp.baseValue = h.RoleBaseInfo.mpBase;
this.entity.hitChance.baseValue = h.RoleBaseInfo.hitChBase;
this.entity.dodge.baseValue = h.RoleBaseInfo.dodgeBase;
this.entity.attack.baseValue = h.RoleBaseInfo.atkBase;
this.entity.defense.baseValue = h.RoleBaseInfo.defenseBase;
this.entity.luck = h.RoleBaseInfo.luckBase;
this.entity.luckV.addFinalBonus(new k(this.entity.luck));
this.entity.hunger.baseValue = h.RoleBaseInfo.hungerBase;
this.entity.hunger.remaining = h.RoleBaseInfo.hungerRemaining;
this.entity.escapeCh.baseValue = h.RoleBaseInfo.escapeChBase;
this.entity.neishangResistance.baseValue = h.RoleBaseInfo.nsResistBase;
this.entity.numDeaths = h.RoleBaseInfo.numDeaths;
this.entity.numStuffed = h.RoleBaseInfo.numStuffed;
this.entity.name = n.getText("10562");
this.entity.curAge = this.entity.age.finalValue;
this.entity.degreeLv = m.RoleOtherInfo.getDegreeLv();
var b = h.RoleBaseInfo.sType2SkillIDDic;
for (var C in b) this.entity.setEquippedSkill(C, b[C]);
var A = this.entity;
A.findSkillParents();
for (var N in u) {
var R = u[N].slot, D = A.getSkill(N);
if (D) {
R.sort(function(t, e) {
var o = i.getItem(t, "skill_Trick");
return 9 === o.type ? -1 : 9 === (o = i.getItem(e, "skill_Trick")).type ? 1 : void 0;
});
for (var P = 0; P < R.length; ++P) {
var O = new l();
O.id = R[P];
D.addSpellGroup(O);
}
A.isSkillEquipped(N) && (D.enabled = !0);
}
}
};
o.UserModel.equipSkill = function(t, e) {
var i = o.UserModel.entity, n = {
skillID: t,
skillType: e,
hp: i.hp.remaining,
hplmt: i.hp.limit
};
v.NetMgr.http.sendReqWithMask(u.HttpConst.EQUIP_SKILL, n);
};
o.UserModel.birthdayTaskCheck = function(t) {
var e = h.RoleBaseInfo.finishTaskObj;
return !(!{
60015: 1,
60016: 1,
60017: 1
}.hasOwnProperty(t) || !e.hasOwnProperty(212320) || e.hasOwnProperty(212650));
};
o.UserModel.getPlayer = function(t) {
void 0 === t && (t = !1);
var e = d.GSceneMgr.curSceneID, o = 1;
if (this.player) {
this.player.getComponent("PStater").state = C.State.STATE_IDLE;
var n = this.player.getComponent("Runner");
n.coe = 1;
n.speed = 200;
n.running = 0;
n.runState = !1;
n.stop();
this.player.getComponent("DirectionIndicator").stopDirecting();
var r = this.player.getComponent("PlayerTitle");
if (r) {
r.RoleId = h.RoleBaseInfo.roleID;
r.onResetPlayerTitle();
}
if (y.DriverModel.getLocationMountState(e)) {
var a = i.getItem(m.RoleOtherInfo.mountObj.e, "mount");
a && (o = a.speed);
}
this.entity && (n.speed = this.entity.speed.finalValue * o);
} else this.checkPlayer(e);
return this.player;
};
o.UserModel.checkPlayer = function(t, e) {
void 0 === e && (e = !1);
var o = i.getItem(t, "map");
d.GSceneMgr.mode != d.GSceneMgr.modeMap.rogue ? 7 == d.GSceneMgr.mode ? this.player = this.getRolePlayer(t, e) : o.form && o.form.length > 1 && N.default.judgeTaskCondition(o.require) ? this.player = this.getSpRolePlayer(t, o.form) : this.birthdayTaskCheck(t) ? this.player = this.getPandaPlayer(t) : o && 0 == o.fly ? this.player = 1121 == t || 1138 == t ? this.getShipPlayer(t) : 40038 == t ? this.getTeamShip(t) : this.getRolePlayer(t, e) : 0 != m.RoleOtherInfo.mountObj.e && y.DriverModel.getLocationMountState(t) ? this.player = this.getMountPlayer(t, e) : 1121 == t || 1138 == t ? this.player = this.getShipPlayer(t) : 40038 == t ? this.player = this.getTeamShip(t) : y.DriverModel.getLocationMountState(t) ? this.player = this.getMountPlayer(t, e) : this.player = this.getRolePlayer(t, e) : this.player = this.getRogueInitPlayer(t, e);
};
o.UserModel.getSpRolePlayer = function(t, e) {
var o, i = m.RoleOtherInfo.getRoleCoatBaseData();
if (this.playerPool.SpRolePlayer) {
(o = this.playerPool.SpRolePlayer.getComponent("SpRolePlayer")).entity = this.entity;
o.refreshLook(i);
return this.playerPool.SpRolePlayer;
}
var n = cc.instantiate(g.default.prefabs.get("Player", cc.Prefab));
(o = n.addComponent("SpRolePlayer")).formStr = e;
n.addComponent("DirectionIndicator");
o.entity = this.entity;
o.refreshLook(i);
n.addComponent("PlayerTitle");
n.addComponent("PlayerBubble").RoleId = i.roleID;
var r = n.getComponent("Runner");
this.entity && (r.speed = 1 * this.entity.speed.finalValue);
T.MadUtilsTS.changeLayerFor(n, E.LayerMask.map);
this.playerPool.SpRolePlayer = n;
return this.playerPool.SpRolePlayer;
};
o.UserModel.getRogueInitPlayer = function(t, e) {
void 0 === e && (e = !1);
var i = null;
if (this.playerPool.RoguePlayer) {
i = this.playerPool.RoguePlayer.getComponent("RogueMainAvatar");
1e3 == t || 5e3 == t ? .6 != i.curScale && (i.curScale = .8 * A.madConst.AVATAR_SCALE) : i.curScale = A.madConst.AVATAR_SCALE;
i.doRefresh();
i.changePlayer(e, t);
return this.playerPool.RoguePlayer;
}
var n = o.UserModel.getRogueMainAvatar();
n.addComponent("DirectionIndicator");
this.playerPool.RoguePlayer = n;
return n;
};
o.UserModel.getRolePlayer = function(t, e) {
void 0 === e && (e = !1);
var o = m.RoleOtherInfo.getRoleCoatBaseData(), i = null;
if (this.playerPool.Player) {
i = this.playerPool.Player.getComponent("Player");
1e3 == t || 5e3 == t ? .6 != i.curScale && (i.curScale = .8 * A.madConst.AVATAR_SCALE) : i.curScale = A.madConst.AVATAR_SCALE;
i.entity = this.entity;
i.refreshLook(o);
i.changePlayer(e, t);
return this.playerPool.Player;
}
var n = cc.instantiate(g.default.prefabs.get("Player", cc.Prefab));
i = n.addComponent("Player");
n.addComponent("DirectionIndicator");
i.entity = this.entity;
i.refreshLook(o);
n.addComponent("PlayerTitle");
n.addComponent("PlayerBubble").RoleId = o.roleID;
var r = n.getComponent("Runner");
this.entity && (r.speed = 1 * this.entity.speed.finalValue);
T.MadUtilsTS.changeLayerFor(n, E.LayerMask.map);
this.playerPool.Player = n;
return this.playerPool.Player;
};
o.UserModel.getMountPlayer = function(t, e) {
void 0 === e && (e = !1);
var o = 1, n = m.RoleOtherInfo.getRoleCoatBaseData();
cc.sys.localStorage.removeItem(h.RoleBaseInfo.roleID + "mountID");
var r = i.getItem(t, "map"), a = null, s = i.getItem(m.RoleOtherInfo.mountObj.e, "mount");
s && (o = s.speed);
if (this.playerPool.MountPlayer) {
a = this.playerPool.MountPlayer.getComponent("MountPlayer");
var l = this.playerPool.MountPlayer.getComponent("PlayerTitle");
s.hasOwnProperty("height") && (l.addHeight = s.height);
a.setMountID(m.RoleOtherInfo.mountObj.e);
a.curScale = A.madConst.AVATAR_SCALE;
y.DriverModel.getLocationMountState(t) && 1 == r.type1 && a.setMoveScale(.8);
a.entity = this.entity;
a.refreshLook(n);
a.changePlayer(e, t);
return this.playerPool.MountPlayer;
}
var c = cc.instantiate(g.default.prefabs.get("MontPlayer", cc.Prefab));
(a = c.addComponent("MountPlayer")).setMountID(m.RoleOtherInfo.mountObj.e);
c.addComponent("DirectionIndicator");
a.entity = this.entity;
a.refreshLook(n);
var p = c.addComponent("PlayerTitle");
s.hasOwnProperty("height") && (p.addHeight = s.height);
c.addComponent("PlayerBubble").RoleId = n.roleID;
var u = c.getComponent("Runner");
this.entity && (u.speed = this.entity.speed.finalValue * o);
T.MadUtilsTS.changeLayerFor(c, E.LayerMask.map);
this.playerPool.MountPlayer = c;
return this.playerPool.MountPlayer;
};
o.UserModel.getShipPlayer = function() {
var t = m.RoleOtherInfo.getRoleCoatBaseData(), e = null;
if (this.playerPool.Ship) {
(e = this.playerPool.Ship.getComponent("Ship")).entity = this.entity;
e.refreshLook(t);
return this.playerPool.Ship;
}
var o = cc.instantiate(g.default.prefabs.get("Player", cc.Prefab));
e = o.addComponent("Ship");
o.addComponent("DirectionIndicator");
e.entity = this.entity;
e.refreshLook(t);
o.addComponent("PlayerTitle");
o.addComponent("PlayerBubble").RoleId = t.roleID;
var i = o.getComponent("Runner");
this.entity && (i.speed = 1 * this.entity.speed.finalValue);
T.MadUtilsTS.changeLayerFor(o, E.LayerMask.map);
this.playerPool.Ship = o;
return this.playerPool.Ship;
};
o.UserModel.getTeamShip = function() {
var t = m.RoleOtherInfo.getRoleCoatBaseData(), e = null;
if (this.playerPool.TeamShip) {
(e = this.playerPool.TeamShip.getComponent("TeamShip")).entity = this.entity;
e.refreshLook(t);
return this.playerPool.TeamShip;
}
var o = cc.instantiate(g.default.prefabs.get("Player", cc.Prefab));
e = o.addComponent("TeamShip");
o.addComponent("DirectionIndicator");
e.entity = this.entity;
e.refreshLook(t);
o.addComponent("PlayerTitle");
o.addComponent("PlayerBubble").RoleId = t.roleID;
var i = o.getComponent("Runner");
this.entity && (i.speed = 1 * this.entity.speed.finalValue);
T.MadUtilsTS.changeLayerFor(o, E.LayerMask.map);
this.playerPool.TeamShip = o;
return this.playerPool.TeamShip;
};
o.UserModel.getPandaPlayer = function() {
var t = m.RoleOtherInfo.getRoleCoatBaseData(), e = null;
if (this.playerPool.PandaPlayer) {
(e = this.playerPool.PandaPlayer.getComponent("PandaPlayer")).entity = this.entity;
e.refreshLook(t);
return this.playerPool.PandaPlayer;
}
var o = cc.instantiate(g.default.prefabs.get("Player", cc.Prefab));
e = o.addComponent("PandaPlayer");
o.addComponent("DirectionIndicator");
e.entity = this.entity;
e.refreshLook(t);
o.addComponent("PlayerTitle");
o.addComponent("PlayerBubble").RoleId = t.roleID;
var i = o.getComponent("Runner");
this.entity && (i.speed = 1 * this.entity.speed.finalValue);
T.MadUtilsTS.changeLayerFor(o, E.LayerMask.map);
this.playerPool.PandaPlayer = o;
return this.playerPool.PandaPlayer;
};
o.UserModel.getMountAction = function() {
var t = cc.instantiate(g.default.prefabs.get("MontPlayer", cc.Prefab));
T.MadUtilsTS.changeLayerFor(t, E.LayerMask.map);
t.addComponent("MountPlayer").setActionName("qi_stand_F2");
return t;
};
o.UserModel.getPlayerRole = function() {
var t = cc.instantiate(g.default.prefabs.get("Player", cc.Prefab));
T.MadUtilsTS.changeLayerFor(t, E.LayerMask.default);
var e = t.addComponent("Player");
e.nodeScale = 1.5;
t.getComponent("Runner").direction = b.Direction.DOWN_RIGHT;
e.setActionPlay("stand_B");
return t;
};
o.UserModel.getFashionPlayerRole = function(t) {
void 0 === t && (t = 0);
var e = cc.instantiate(g.default.prefabs.get("Player", cc.Prefab));
T.MadUtilsTS.changeLayerFor(e, E.LayerMask.default);
var o = e.addComponent("FashionPlayer");
o.startActName = "stand_F";
t > 0 && (o.weapSkinID = t);
return e;
};
o.UserModel.getShopMountPlayerRole = function() {
var t = cc.instantiate(g.default.prefabs.get("MontPlayer", cc.Prefab));
T.MadUtilsTS.changeLayerFor(t, E.LayerMask.default);
t.addComponent("ShopMountPlayer").startActName = "stand_F";
return t;
};
o.UserModel.getPlayerAvatar = function() {
var t = cc.instantiate(g.default.prefabs.get("Player", cc.Prefab));
T.MadUtilsTS.changeLayerFor(t, E.LayerMask.map);
t.addComponent("PlayerAvatar");
t.addComponent("PlayerTitle");
t.addComponent("PlayerBubble");
return t;
};
o.UserModel.getRogueMainAvatar = function() {
var t = cc.instantiate(g.default.prefabs.get("Player", cc.Prefab));
T.MadUtilsTS.changeLayerFor(t, E.LayerMask.map);
t.addComponent("RogueMainAvatar");
t.addComponent("PlayerTitle");
t.addComponent("PlayerBubble");
return t;
};
o.UserModel.getRogueAvatar = function() {
var t = cc.instantiate(g.default.prefabs.get("Player", cc.Prefab));
T.MadUtilsTS.changeLayerFor(t, E.LayerMask.map);
t.addComponent("RogueAvatar");
t.addComponent("PlayerTitle");
t.addComponent("PlayerBubble");
return t;
};
o.UserModel.getGoodEvilAvatar = function() {
var t = cc.instantiate(g.default.prefabs.get("Player", cc.Prefab));
T.MadUtilsTS.changeLayerFor(t, E.LayerMask.map);
t.addComponent("PlayerTitle");
t.addComponent("PlayerBubble");
t.addComponent("GoodEvilAvatar");
return t;
};
o.UserModel.getUIPlayerAvatar = function() {
var t = cc.instantiate(g.default.prefabs.get("Player", cc.Prefab));
T.MadUtilsTS.changeLayerFor(t, E.LayerMask.default);
t.addComponent("PlayerAvatar");
t.addComponent("PlayerTitle");
t.addComponent("PlayerBubble");
return t;
};
o.UserModel.getUIPlayerAvatarNoTitle = function() {
var t = cc.instantiate(g.default.prefabs.get("Player", cc.Prefab));
T.MadUtilsTS.changeLayerFor(t, E.LayerMask.default);
t.addComponent("PlayerAvatar");
t.addComponent("PlayerBubble");
return t;
};
o.UserModel.getButlerAvatar = function() {
var t = cc.instantiate(g.default.prefabs.get("Player", cc.Prefab));
T.MadUtilsTS.changeLayerFor(t, E.LayerMask.map);
t.addComponent("PlayerTitle");
t.addComponent("PlayerBubble");
t.addComponent("Butler");
return t;
};
o.UserModel.getFollowerAvatar = function() {
var t = cc.instantiate(g.default.prefabs.get("Player", cc.Prefab));
T.MadUtilsTS.changeLayerFor(t, E.LayerMask.map);
t.addComponent("PlayerTitle");
t.addComponent("PlayerBubble");
t.addComponent("FollowButler");
return t;
};
o.UserModel.getPartnerNode = function(t) {
return new Promise(function(e, o) {
g.default.prefabs.load("PartnerAvatar", cc.Prefab, function(n, r) {
if (n || !r) {
cc.error("Prefab 'PartnerAvatar' load failed");
o(n);
} else {
var a = i.getItem(t, "Friend"), s = cc.instantiate(r);
s.addComponent(1 == a.type ? "WifePartnerAvatar" : "PartnerAvatar").partnerId = t;
e(s);
}
});
});
};
o.UserModel.getPartnerBaseNode = function(t) {
return new Promise(function(e, o) {
g.default.prefabs.load("PartnerAvatar", cc.Prefab, function(i, n) {
if (i || !n) {
cc.error("Prefab 'PartnerAvatar' load failed");
o(i);
} else {
var r = cc.instantiate(n);
r.addComponent("PartnerBase").partnerId = t;
e(r);
}
});
});
};
o.UserModel.getMountAvatar = function() {
var t = cc.instantiate(g.default.prefabs.get("MontPlayer", cc.Prefab));
T.MadUtilsTS.changeLayerFor(t, E.LayerMask.map);
t.addComponent("MountAvatar");
t.addComponent("PlayerTitle");
t.addComponent("PlayerBubble");
return t;
};
o.UserModel.getTeamFormationAvatar = function(t) {
void 0 === t && (t = !1);
var e = cc.instantiate(g.default.prefabs.get("Player", cc.Prefab));
e.addComponent("TeamPeople");
t && e.addComponent("PlayerTitle").setDataName();
return e;
};
o.UserModel.getSchoolHonorRole = function() {
var t = cc.instantiate(g.default.prefabs.get("Player", cc.Prefab));
T.MadUtilsTS.changeLayerFor(t, E.LayerMask.map);
t.addComponent("SchoolHonor");
return t;
};
o.UserModel.getDoublePlayerRole = function() {
var t = cc.instantiate(g.default.prefabs.get("DoublePlayer", cc.Prefab));
T.MadUtilsTS.changeLayerFor(t, E.LayerMask.map);
t.addComponent("DoublePlayer");
return t;
};
o.UserModel.setPlayerPos = function(t) {
this.playerPos = t;
};
o.UserModel.getPlayerPos = function() {
return this.playerPos;
};
o.UserModel.clearPlayerByType = function(t) {
for (var e in this.playerPool) {
var o = this.playerPool[e];
if (o && e == t) {
o.destroy();
delete this.playerPool[e];
}
}
};
o.UserModel.clearPlayer = function() {
for (var t in this.playerPool) {
var e = this.playerPool[t];
e && e.destroy();
}
this.playerPool = {};
this.player = null;
};
o.UserModel.destroy = function() {
this.entity = null;
this.moveMode = 0;
};
cc._RF.pop();
}, {
"../battlesystem/Equipment": "Equipment",
"../battlesystem/MainPlayerEntity": "MainPlayerEntity",
"../battlesystem/SkillTypes": "SkillTypes",
"../battlesystem/attributesystem/FinalBonus": "FinalBonus",
"../battlesystem/skillsystem/spells/SpellGroup": "SpellGroup",
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gamescenes/objects/components/PStater": "PStater",
"../gamescenes/objects/components/Runner": "Runner",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/GSceneMgr": "GSceneMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"../utils/LayerMask": "LayerMask",
"../utils/MadConst": "MadConst",
"../utils/MadUtilsTS": "MadUtilsTS",
"../utils/SkillUtils": "SkillUtils",
"./DriverModel": "DriverModel",
"./InhertEquipModel": "InhertEquipModel",
"./InventoryModel": "InventoryModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./SkillTable": "SkillTable",
"./TaskSystemMgr": "TaskSystemMgr",
"./vos/PlayerInfo": "PlayerInfo",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],