WorldBossModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a83bbx35RlNvZuJcYXW64ir", "WorldBossModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.WorldBossModel = void 0;
var i = t("../utils/MadNumber"), n = t("../gameconfigs/CFMgr"), r = t("../gameconfigs/LangMgr"), a = t("../core/events/MessageCenter"), s = t("../net/HttpConst"), l = t("../utils/EvName"), c = t("../gui/uicomponents/Alert"), p = t("../net/NetMgr"), h = t("./vos/RoleBaseInfo"), u = t("../mgrs/TimeMgr"), f = t("./NpcDeadModel"), d = t("./BattleModel"), g = t("../gamescenes/helpers/NpcFactory"), m = t("../mgrs/BundleMgr"), y = t("../core/ui/mgrs/PopUpMgr"), v = t("../mgrs/LayerMgr"), _ = t("../mgrs/BulletTitleMgr"), S = t("../mgrs/BattleMgr"), M = function() {
function e() {
this.bossID = 0;
this.bossHp = 0;
this.bossHpMax = 0;
this.mapID = 0;
this.mapIDArr = [];
this.win = !1;
this.numAtkBonus = null;
this.offset = 11101;
this.beginTime = 0;
this.numAtkAvail = 0;
this.buyNum = 0;
this.nxtAvailableTs = 0;
this.doubled = !1;
this.bossPos = null;
this.bossKillNpc = [];
this.showTips = !1;
this.bossID = 0;
this.bossHp = 0;
this.bossHpMax = 0;
this.mapID = 0;
this.mapIDArr = null;
this.win = !1;
this.numAtkBonus = null;
this.offset = 11101;
this.beginTime = 0;
this.numAtkAvail = 0;
this.buyNum = 0;
this.nxtAvailableTs = 0;
this.doubled = !1;
this.bossPos = null;
this.showTips = !0;
}
e.prototype.init = function() {
var t = this;
this.numAtkBonus = new i("wbab");
this.numAtkBonus.value = 0;
a.MessageCenter.on(s.HttpConst.FIGHT_WORLD_BOSS, this.onGetBossData, this);
a.MessageCenter.on(s.HttpConst.UPLOAD_WB_DMG, this.onUploadDmg, this);
a.MessageCenter.on(s.HttpConst.WB_DMG_RANKLIST, this.onGetRankList, this);
a.MessageCenter.on(l.EvName.QUICK_BUY_COMPLETE + "1", function(e, o) {
t.setAtkBonus(o.num);
a.MessageCenter.dispatch(l.EvName.WB_GOD_HELP_BOUGHT, o.num);
}, this);
a.MessageCenter.on(s.HttpConst.GET_BOSS_REWARD, function(t, e) {
3 == e.eRet ? c.default.show(r.getText(1127)) : 2 == e.eRet ? c.default.show(r.getText(1128)) : 1 == e.eRet && m.default.prefabs.load("worldBoss/DamageReward", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
y.PopUpMgr.addPopUp(i, v.LayerMgr.popUpLayer, 1, !0);
i.addComponent("WBRewardUI").setData({
firstPlayer: e.firstName,
lastKill: e.killName,
rewardDic: e.rewardArray,
killReward: e.killObj
});
});
}, this);
a.MessageCenter.on(l.EvName.UPLOAD_WB_DMG_DATA, this.onUploadDmgData, this);
};
e.prototype.reqBossReward = function() {
p.NetMgr.http.sendRequest(s.HttpConst.GET_BOSS_REWARD);
};
e.prototype.onGetRankList = function(t, e) {
a.MessageCenter.dispatch(l.EvName.ON_GET_WB_RANKLIST, e);
};
e.prototype.onUploadDmg = function(e, o) {
if (2 == o.eRet) {
c.default.show(r.getText(880));
this.end();
} else if (3 == o.eRet) {
if (h.RoleBaseInfo.roleID == o.killBoss) if (this.win) c.default.show(r.getText(882)); else {
var i = n.getItem(this.bossID, "npc");
c.default.show(r.getText(881).replace(/\[1\]/, r.getText(i.NpcName)));
} else c.default.show(r.getText(878));
var a = n.getItem(this.bossID, "npc"), s = r.getText(864).replace(/\[1\]/, r.getText(a.NpcName)).replace(/\[2\]/, o.killBossName);
_.bulletTitleMgr.show(s, 3);
this.end();
} else if (1 == o.eRet) {
this.bossHpMax = o.bossMaxHP;
this.bossHp = o.bossCurHP;
this.nxtAvailableTs = u.TimeMgr.getSTimestamp() + o.CDTime;
isNaN(this.nxtAvailableTs) && (this.nxtAvailableTs = 0);
this.checkMapChange();
} else c.default.show(r.getText(933));
o.hasOwnProperty("maxPotentialLimit") && o.maxPotentialLimit && c.default.show(r.getText(6016943));
Promise.resolve().then(function() {
return t("./RoleOtherInfo");
}).then(function(t) {
t.RoleOtherInfo.setAllHpAndMp(o);
});
};
e.prototype.onUploadDmgData = function(t, e) {
this.win = e;
};
e.prototype.checkMapChange = function() {
var t = this.getBossMapID();
if (t != this.mapID) {
this.mapID = t;
var e = n.getItem(this.mapID, "map"), o = n.getItem(this.bossID, "npc");
a.MessageCenter.dispatch(l.EvName.BOSS_CHANGE_POS);
var i = r.getText(863).replace(/\[1\]/, r.getText(o.NpcName)).replace(/\[3\]/, r.getText(e.Type));
_.bulletTitleMgr.show(i, 3);
return !0;
}
return !1;
};
e.prototype.getBossMapID = function() {
var t, e = this.bossHp / this.bossHpMax;
t = e <= .2 ? 4 : e <= .4 ? 3 : e <= .6 ? 2 : e <= .8 ? 1 : 0;
return this.mapIDArr[t];
};
e.prototype.end = function() {
this.cleanup();
a.MessageCenter.dispatch(l.EvName.WB_EVENT_END);
};
e.prototype.onGetBossData = function(t, e) {
this.doubled = e.flag;
this.bossHp = e.bossCurHP;
this.bossHpMax = e.bossMaxHP;
this.numAtkAvail = e.curAttackNum;
d.BattleModel.seed = e.randSeed;
this.buyNum = e.buyNum;
this.setAtkBonus(e.buffNum);
2 == e.eRet ? c.default.show(r.getText(880)) : 3 == e.eRet && c.default.show(r.getText(878));
if (2 == e.eRet || 3 == e.eRet) this.end(); else if (5 == e.eRet) ; else if (this.numAtkAvail > 0) {
if (this.bossID != e.AttckData.npcID) {
c.default.show(r.getText(880));
this.end();
return;
}
if (this.checkMapChange()) {
var o = n.getItem(this.mapID, "map"), i = n.getItem(this.bossID, "npc"), a = r.getText(863).replace(/\[1\]/, r.getText(i.NpcName)).replace(/\[3\]/, r.getText(o.Type));
c.default.show(a);
} else if (e.hasOwnProperty("maxPotentialLimit") && e.maxPotentialLimit && this.showTips && u.TimeMgr.getSTimestamp() - this.beginTime < 15e5 && Math.floor(100 * this.bossHp / this.bossHpMax) > 6) {
var s = this;
c.default.showPrompt(r.getText("6000165"), function() {
s.showTips = !1;
S.BattleMgr.createBossFight(e.AttckData, e.buffNum, s.bossHp);
});
} else S.BattleMgr.createBossFight(e.AttckData, e.buffNum, this.bossHp);
} else c.default.show(r.getText(902));
};
e.prototype.reqRankList = function() {
p.NetMgr.http.sendRequest(s.HttpConst.WB_DMG_RANKLIST, {
userName: h.RoleBaseInfo.userName
});
};
e.prototype.start = function(t, e, o, i, n, r) {
this.bossID = e;
this.mapIDArr = o;
this.beginTime = i;
this.bossHp = n;
this.bossHpMax = r;
this.mapID = this.getBossMapID();
a.MessageCenter.dispatch(l.EvName.WB_NEW_EVENT);
};
e.prototype.setAtkBonus = function(t) {
this.numAtkBonus.value = t;
};
e.prototype.getAtkBonus = function() {
return this.numAtkBonus.value;
};
e.prototype.hasEvent = function() {
return 0 != this.bossID;
};
e.prototype.updateState = function() {
this.hasEvent() && u.TimeMgr.getSTimestamp() - this.beginTime > 18e5 && this.end();
};
e.prototype.genBossIfNeeded = function(t, e, o, i) {
void 0 === e && (e = 1);
void 0 === o && (o = 2);
void 0 === i && (i = !1);
if (null != t) {
this.removeBoss(t);
var n = [];
if (this.hasEvent() && null != t.id && this.mapID == t.id) {
t.sceneObjDic.forEach(function(t) {
var e = t.getComponent("Npc");
e && e.isHumanNpc() && f.NpcDeadModel.isNpcLive(e.getNpcID()) && n.push(e.getNpcID());
});
var r = null;
(r = i ? g.NpcFactory.createSpecialMiniNPC({
id: this.bossID
}) : g.NpcFactory.createSceneObj({
id: this.bossID
})).setPosition(cc.v3(this.bossPos.x, this.bossPos.y));
t.add2Scene(r);
t.boss = r;
(null == r ? void 0 : r.getComponent("Npc")).setNpcScale(e);
f.NpcDeadModel.reqKillOfNpc(n, 2);
}
}
};
e.prototype.removeBoss = function(t) {
if (null != t.boss) {
t.removeFromScene(t.boss);
t.boss = null;
}
};
e.prototype.cleanup = function() {
this.bossID = 0;
this.bossHp = 0;
this.mapID = 0;
this.mapIDArr = null;
this.win = !1;
this.numAtkBonus.value = 0;
this.numAtkAvail = 0;
this.bossPos = null;
this.showTips = !0;
};
e.prototype.destroy = function() {
this.cleanup();
this.nxtAvailableTs = 0;
};
return e;
}();
o.WorldBossModel = new M();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gamescenes/helpers/NpcFactory": "NpcFactory",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BattleMgr": "BattleMgr",
"../mgrs/BulletTitleMgr": "BulletTitleMgr",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/TimeMgr": "TimeMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"../utils/MadNumber": "MadNumber",
"./BattleModel": "BattleModel",
"./NpcDeadModel": "NpcDeadModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],