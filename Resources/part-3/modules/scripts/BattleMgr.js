BattleMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "18954EX2jFJ0LJvnrJxhce4", "BattleMgr");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.BattleMgr = void 0;
var i = t("../utils/BattleTypes"), n = t("./battlemodes/Local1v1Mgr"), r = t("./battlemodes/LangHMode"), a = t("../core/events/MessageCenter"), s = t("../utils/EvName"), l = t("./battlemodes/NormalMPBattleMgr"), c = t("../models/BattleModel"), p = t("./battlemodes/DogFightMgr"), h = t("./battlemodes/RankMgr"), u = t("../models/UserModel"), f = t("../net/NetMgr"), d = t("../net/HttpConst"), g = t("../models/SkillTable"), m = t("../gameconfigs/CFMgr"), y = t("../models/StealModel"), v = t("../models/vos/RoleBaseInfo"), _ = t("../models/IntimacyModel"), S = t("../models/NpcDeadModel"), M = t("./battlemodes/BossFightMgr"), I = t("./battlemodes/RogueBattleMgr"), E = t("../models/BytedanceModel"), T = t("./battlemodes/RogueMpFightMgr"), b = t("./GSceneMgr"), C = function() {
function t() {
this.mode = i.BattleTypes.NONE;
this.data = null;
this.inBattle = !1;
this.mgr = null;
this.fightData = null;
}
t.prototype.setMgr = function(t) {
this.mgr && this.mgr.valid && this.mgr.dispose();
this.mgr = t;
this.mgr.parent = this;
};
t.prototype.startNpcFight = function(t) {
var e = this;
if (b.GSceneMgr.mode != b.GSceneMgr.modeMap.rogue) {
E.ByteDanceModel.gameVideoStart();
this.data = t;
var o = t.npcID;
if (m.getItem(o, "npc").fightarray.length > 0) {
this.mode = i.BattleTypes.NPC_MP;
var r = new l.NormalMPBattleMgr();
r.startBattle(o);
this.setMgr(r);
return new Promise(function(t) {
r.fightEndCb = t;
}).then(function(i) {
if (e.data.hasOwnProperty("special")) return i;
c.BattleModel.fightObj = t;
e.npcKillRole(i, o) || a.MessageCenter.dispatch(s.EvName.FIGHT_TASK_DATA_SET, {
win: i,
npcId: o,
fightObj: c.BattleModel.fightObj
});
return i;
});
}
c.BattleModel.fightObj = t;
this.mode = i.BattleTypes.NPC_SINGLE;
var p = new n.Local1v1Mgr(t.npcData);
p.startBattle(o, t.npcData.isRmd);
this.setMgr(p);
return new Promise(function(t) {
p.fightEndCb = t;
}).then(function(t) {
if (e.data.hasOwnProperty("special")) return t;
e.npcKillRole(t, o) || a.MessageCenter.dispatch(s.EvName.FIGHT_TASK_DATA_SET, {
win: t,
npcId: o,
fightObj: c.BattleModel.fightObj
});
return t;
});
}
this.startRoguePVEFight({
npcID: t.npcID
});
};
t.prototype.npcKillRole = function(t, e) {
if (y.StealModel.inPrison) return !1;
if (t.esc) return !1;
var n = m.getItem(e, "npc");
if (o.BattleMgr.mode == i.BattleTypes.NPC_SINGLE && !t.win) {
v.RoleBaseInfo.fightKillState = 0;
for (var r = v.RoleBaseInfo.evilness, a = n.Camp, s = _.default.getIntimacy(e), l = m.getConstByID("43"), c = m.likenessArr, p = 1, h = 0; h < c.length; ++h) {
var f = c[h];
if (s < f.Likability[1]) {
p = f.ID;
break;
}
}
var d = m.getItmcData(r);
if (u.UserModel.entity.exp > l && p <= 3 && (1 == parseInt(a) && parseInt(d.id) < 3 || 2 == parseInt(a) || S.NpcDeadModel.judgeNpcIntimacy(e))) return !0;
}
v.RoleBaseInfo.fightKillState = 0;
return !1;
};
t.prototype.startLangHFight = function(t) {
var e = this;
E.ByteDanceModel.gameVideoStart();
this.mode = i.BattleTypes.LANGHUAN;
return new Promise(function(o) {
var i = new r.LangHMode(o);
i.startBattle(t);
e.setMgr(i);
});
};
t.prototype.startBossFight = function() {
this.mode = i.BattleTypes.WBOSS;
var t = u.UserModel.entity;
f.NetMgr.http.sendRequest(d.HttpConst.FIGHT_WORLD_BOSS, {
maxQgLv: g.SkillTable.getMaxQgLv(),
mp: t.mp.remaining,
gTime: t.totalGameTime.gameTime,
hgtimes: t.numStuffed,
hg: t.hungerConsumingSpeed.finalValue
});
};
t.prototype.createBossFight = function(t, e, o) {
var i = new M.BossfightMgr();
i.startBattle(t, e, o);
this.setMgr(i);
};
t.prototype.startDogFight = function(t, e) {
var o = this;
this.mode = i.BattleTypes.DOG;
return new Promise(function(i) {
var n = new p.DogFightMgr();
n.fightEndCb = i;
n.startBattle(t, e);
o.setMgr(n);
});
};
t.prototype.startRankFight = function(t) {
var e = this;
this.mode = i.BattleTypes.RANKED;
return new Promise(function(o) {
var i = new h.RankMgr();
i.fightEndCb = o;
i.startBattle(t);
e.setMgr(i);
});
};
t.prototype.startRoguePVEFight = function(t) {
var e = this, o = t.npcID, n = m.getItem(o, "npc");
if (n && n.fightarray.length > 0) return this.startRogueMPFight(t);
this.mode = i.BattleTypes.ROGUE_PVE;
return new Promise(function(o) {
var i = new I.RogueBattleMgr();
i.fightEndCb = o;
i.startBattle(t);
e.setMgr(i);
});
};
t.prototype.startRoguePVPFight = function(t) {
var e = this;
this.mode = i.BattleTypes.ROGUE_PVP;
return new Promise(function(o) {
var i = new I.RogueBattleMgr();
i.fightEndCb = o;
i.startBattle(t);
e.setMgr(i);
});
};
t.prototype.startRogueMPFight = function(t) {
var e = this;
this.mode = i.BattleTypes.ROGUE_MP_PVE;
return new Promise(function(o) {
var i = new T.RogueMpFightMgr();
i.fightEndCb = o;
i.startBattle(t);
e.setMgr(i);
});
};
t.prototype.cleanup = function() {
if (this.mgr) {
this.mgr.valid && this.mgr.dispose();
this.mgr = null;
}
this.inBattle = !1;
};
return t;
}();
o.BattleMgr = new C();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../models/BattleModel": "BattleModel",
"../models/BytedanceModel": "BytedanceModel",
"../models/IntimacyModel": "IntimacyModel",
"../models/NpcDeadModel": "NpcDeadModel",
"../models/SkillTable": "SkillTable",
"../models/StealModel": "StealModel",
"../models/UserModel": "UserModel",
"../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/BattleTypes": "BattleTypes",
"../utils/EvName": "EvName",
"./GSceneMgr": "GSceneMgr",
"./battlemodes/BossFightMgr": "BossFightMgr",
"./battlemodes/DogFightMgr": "DogFightMgr",
"./battlemodes/LangHMode": "LangHMode",
"./battlemodes/Local1v1Mgr": "Local1v1Mgr",
"./battlemodes/NormalMPBattleMgr": "NormalMPBattleMgr",
"./battlemodes/RankMgr": "RankMgr",
"./battlemodes/RogueBattleMgr": "RogueBattleMgr",
"./battlemodes/RogueMpFightMgr": "RogueMpFightMgr"
} ],