BossFightMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "271f05kITZAyIik2ZehdbvL", "BossFightMgr");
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
});
Object.defineProperty(o, "__esModule", {
value: !0
});
o.BossfightMgr = void 0;
var r = t("../../utils/MadUtils"), a = t("../../gameconfigs/LangMgr"), s = t("../../battlesystem/NpcBattleEntity"), l = t("../../models/vos/RoleBaseInfo"), c = t("../../net/HttpConst"), p = t("../../net/NetMgr"), h = t("./Local1v1Base"), u = t("../../gameconfigs/CFMgr"), f = t("../../battlesystem/attributesystem/FinalBonus"), d = t("../../models/SkillTable"), g = t("../../core/events/MessageCenter"), m = t("../../utils/EvName"), y = t("../../models/vos/PlayerInfo"), v = function(t) {
n(e, t);
function e() {
var e = t.call(this) || this;
e.godBonus = new f();
e.bossHp = 0;
g.MessageCenter.on(m.EvName.WB_GOD_HELP_BOUGHT, function(t, o) {
e.godBonus.baseValue = 20 * o;
}, e);
return e;
}
e.prototype.getPanel = function() {
return "battle/WBossUI";
};
e.prototype.startBattle = function(t, e, o) {
this.bossHp = o;
if (t.hasOwnProperty("veinObj")) {
var i = t.veinObj[1];
for (var n in i) {
var r = u.getItem(n, "acupoint");
1 != r.meridians && 2 != r.meridians || u.getItem(r.meridians, "meridians").acupoint6.indexOf(parseInt(n)) >= 0 && (i[n] = 0);
}
}
this.prepareForBattleBoss(t, e, o);
};
e.prototype.prepareForBattleBoss = function(t, e, o) {
r.parsePlayerData(t);
this.itemSkills = t.itemSkill;
var i = r.createPlayerBattleEntity(t);
i.itemSkills = t.itemSkill;
i.name = a.getText("10562");
this.npcID = t.npcID;
var n = null;
n = t.npcArr && t.npcArr.length > 0 ? this.generateNpcData(t.npcArr, t.npcID) : this.npcData;
var l = new s(), c = u.getItem(this.npcID, "npc");
n.Camp = c.Camp;
r.initRivalEntity(l, n);
l.battleID = t.npcID != i.battleID ? t.npcID : t.npcID + 1;
this.godBonus.baseValue = 20 * e;
i.fdmgBonus.addFinalBonus(this.godBonus);
i.godBonus = this.godBonus;
var p = l;
p.hp.remaining = o;
p.exp = i.exp;
p.shenfa.baseValue += Math.floor(.1 * d.SkillTable.getMaxQgLv());
p.setSkill(p.qingongSkillID, d.SkillTable.getMaxQgLv());
this.initBattleSystem(i, l, Date.now());
};
e.prototype.endBattle = function(t) {
var e = t.data, o = e[5], i = e[0], n = t.entityA, r = {
damage: o,
userName: l.RoleBaseInfo.userName,
mplimit: n.mp.finalValue,
mp: t.mp,
hp: t.hp,
hplimit: t.hplmt,
hg: n.hungerConsumingSpeed.finalValue,
gTime: n.totalGameTime.gameTime,
hpmax: n.hp.finalValue,
actionArr: this.actionArr,
seed: t.seed,
win: i,
npcID: t.npcID,
aDmgReceived: t.data[4],
bDmgReceived: t.data[5],
bossHp: this.bossHp,
bossQgLv: d.SkillTable.getMaxQgLv(),
itemSkill: this.itemSkills
};
y.playerInfo.entity.hp.limit = n.hp.limit;
y.playerInfo.entity.hp.remaining = n.hp.remaining;
y.playerInfo.entity.mp.remaining = n.mp.remaining;
g.MessageCenter.dispatch(m.EvName.UPLOAD_WB_DMG_DATA, i);
p.NetMgr.http.sendRequest(c.HttpConst.UPLOAD_WB_DMG, r);
};
return e;
}(h.Local1v1Base);
o.BossfightMgr = v;
cc._RF.pop();
}, {
"../../battlesystem/NpcBattleEntity": "NpcBattleEntity",
"../../battlesystem/attributesystem/FinalBonus": "FinalBonus",
"../../core/events/MessageCenter": "MessageCenter",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../models/SkillTable": "SkillTable",
"../../models/vos/PlayerInfo": "PlayerInfo",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../net/HttpConst": "HttpConst",
"../../net/NetMgr": "NetMgr",
"../../utils/EvName": "EvName",
"../../utils/MadUtils": "MadUtils",
"./Local1v1Base": "Local1v1Base"
} ],