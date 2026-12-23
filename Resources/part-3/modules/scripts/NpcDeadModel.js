NpcDeadModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c6334zLzhhNQYrQYcA6ds2E", "NpcDeadModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.NpcDeadModel = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../gameconfigs/LangMgr"), r = t("../core/events/MessageCenter"), a = t("../net/HttpConst"), s = t("./vos/RoleBaseInfo"), l = t("./IntimacyModel"), c = t("../mgrs/TimeMgr"), p = t("../net/NetMgr"), h = t("./UserModel"), u = t("../mgrs/BundleMgr"), f = t("../core/ui/mgrs/PopUpMgr"), d = t("../mgrs/LayerMgr"), g = t("../gui/uicomponents/Alert"), m = t("../utils/EvName"), y = t("./FishingModel"), v = t("./HomePlantModel"), _ = t("./RoleOtherInfo"), S = function() {
function t() {
this.currentNpcId = -1;
this.startTime = 0;
this.endTime = 0;
this.npcLive = [];
this.killType = 1;
this.hearTag = 1;
this.isHungDog = !1;
}
t.prototype.init = function() {
r.MessageCenter.on(a.HttpConst.KILL_NPC, this.callBackKilNpc, this);
r.MessageCenter.on(a.HttpConst.BEGINSAVE_NPC, this.callBackBeginNpc, this);
r.MessageCenter.on(a.HttpConst.END_SAVE_NPC, this.callBackEndNpc, this);
};
t.prototype.callBackKilNpc = function(t, e) {
if (1 == e.eRet) {
if (1 == this.killType) {
var r = i.getItem(e.npcIDArr[0], "npc"), a = {
str: n.getText(2 == r.Camp ? "841" : "840").replace(/1/, n.getText(r.NpcName)),
clearValue: 1
};
u.default.prefabs.load("comUI/KillDeadUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
f.PopUpMgr.addPopUp(o, d.LayerMgr.popUpLayer);
o.addComponent("KillDeadUI").setData(a);
});
for (var s = 0; s < e.npcIDArr.length; s++) {
var l = i.getItem(e.npcIDArr[s], "npc"), p = i.getConstByID(51);
2 == l.Camp && 3 != l.menpai || o.NpcDeadModel.intimacyChangeFun(e.npcIDArr[s], l.group, -p);
}
}
this.setCurrentNpcLikeNess(e.npcIDArr, e.endTime);
} else {
c.TimeMgr.sserverT = e.sTime;
var h = i.getItem(e.npcIDArr[0], "npc"), m = n.getText("843").replace(/\[1\]/, n.getText(h.NpcName));
g.default.show(m);
}
};
t.prototype.callBackBeginNpc = function(t, e) {
if (1 == e.eRet || 2 == e.eRet) {
var o = {
pathName: "skillsUI/HealingNpcUI",
scriptName: "HealingNpcUI",
id: e.npcID,
beginTime: e.beginTime,
endTime: e.endTime
};
u.default.promiseLoad("comUI/ONhookBgUI", o, function(t) {
var e = cc.instantiate(t);
f.PopUpMgr.addPopUp(e, d.LayerMgr.popUpLayer);
var i = e.addComponent("DazuoBgUI");
i.setData(o);
i.setLabelTitle(n.getText(263));
});
4 == i.getItem(e.npcID, "npc").sex && this.setDogHangState(!0);
}
};
t.prototype.callBackEndNpc = function(t, e) {
if (1 == e.eRet) {
y.FishingModel.setAutoStartHung(e);
y.FishingModel.getAutoHungData();
var n = i.getItem(this.currentNpcId, "npc");
if (4 == n.sex) {
1 == this.hearTag && v.HomePlantModel.setDogCurState(1, 0);
e.hasOwnProperty("endTime") && v.HomePlantModel.setDogCurTime(e.endTime);
this.setDogHangState(!1);
return;
}
if (1 == this.hearTag && 1 == e.isAddIncrease) {
_.RoleOtherInfo.saveNpcCount++;
var r = i.getConstByID(52), a = n.group;
o.NpcDeadModel.intimacyChangeFun(this.currentNpcId, a, r);
}
e.hasOwnProperty("endTime") && e.endTime > 0 ? o.NpcDeadModel.calculationNpcHealTime(this.currentNpcId, e.endTime) : o.NpcDeadModel.calculationNpcHealTime(this.currentNpcId, 0);
}
};
t.prototype.getCurrentLifeNpc = function() {
for (var t in s.RoleBaseInfo.deadNpc) {
var e = c.TimeMgr.getSTimestamp();
if (s.RoleBaseInfo.deadNpc[t] <= e) {
delete s.RoleBaseInfo.deadNpc[t];
r.MessageCenter.dispatch(m.EvName.FIGHT_TO_KILL_NPC, {
npcAy: [ t ],
state: 0
});
}
}
};
t.prototype.setKillNpcDead = function(t, e) {
s.RoleBaseInfo.deadNpc[t] = e;
};
t.prototype.readNpcKillData = function(t) {
return s.RoleBaseInfo.deadNpc.hasOwnProperty(t) ? s.RoleBaseInfo.deadNpc[t] : 0;
};
t.prototype.setCurrentNpcLikeNess = function(t, e) {
for (var o = 0; o < t.length; o++) {
1 == this.killType && this.setNpcDeadNum(t[o]);
this.setKillNpcDead(t[o], e);
}
r.MessageCenter.dispatch(m.EvName.FIGHT_TO_KILL_NPC, {
npcAy: t,
state: 1
});
};
t.prototype.setOtherKillState = function(t, e) {
for (var o = 0; o < t.length; o++) this.setKillNpcDead(t[o], e);
r.MessageCenter.dispatch(m.EvName.FIGHT_TO_KILL_NPC, {
npcAy: t,
state: 1
});
};
t.prototype.intimacyChangeFun = function(t, e, o) {
var i = e;
if (0 == i.length) l.default.setNcpIntimacy(t, o); else for (var n = 0; n < i.length; n++) 0 == i[n] ? l.default.setNcpIntimacy(t, o) : l.default.setSchoolIntimacy(i[n], o, t);
};
t.prototype.showNpcDeadUI = function(t) {
var e = this, o = c.TimeMgr.getSTimestamp(), r = i.getItem(t, "npc");
if (this.readNpcKillData(t) > 0 && o < this.readNpcKillData(t)) {
this.currentNpcId = t;
var a = n.getText("844").replace(/\[1\]/, n.getText(r.NpcName)), s = n.getText("843").replace(/\[1\]/, n.getText(r.NpcName));
u.default.prefabs.load("checkNpc/DeadNpc", cc.Prefab, function(o, i) {
var r = cc.instantiate(i);
f.PopUpMgr.addPopUp(r, d.LayerMgr.popUpLayer, 1, !0);
var l = {
str: a,
str1: n.getText("845"),
str2: n.getText("846"),
str3: s,
callBack: e.openHealEvent.bind(e),
time: e.readNpcKillData(t)
};
r.addComponent("FightToKillUI").setData(l);
});
return !0;
}
return !1;
};
t.prototype.openHealEvent = function() {
var t = this, e = i.getConstByID(251);
_.RoleOtherInfo.saveNpcCount < e ? this.reqHealNpc(this.currentNpcId) : g.default.show(n.getText(8117), [ {
name: n.getText(845),
flag: 0
}, {
name: n.getText(846),
flag: 1
} ], function(e) {
0 == e && t.reqHealNpc(t.currentNpcId);
});
};
t.prototype.calculationNpcHp = function(t) {
var e = i.getItem(t, "npc");
return 10 * parseInt(e.gengu) + parseInt(e.MP);
};
t.prototype.calculationNpcHealTime = function(t, e) {
this.setKillNpcDead(t, e);
};
t.prototype.judgeNpcIntimacy = function(t) {
var e = i.getItem(1, "likability"), o = l.default.getIntimacy(t);
return o >= e.Likability[0] && o < e.Likability[1];
};
t.prototype.setNpcDeadNum = function(t) {
s.RoleBaseInfo.npcDeadMap.hasOwnProperty(t) || (s.RoleBaseInfo.npcDeadMap[t] = 0);
s.RoleBaseInfo.npcDeadMap[t]++;
};
t.prototype.getNpcDeadNum = function(t) {
var e = 0;
s.RoleBaseInfo.npcDeadMap.hasOwnProperty(t) && (e = s.RoleBaseInfo.npcDeadMap[t]);
return e;
};
t.prototype.isNpcLive = function(t) {
return !s.RoleBaseInfo.deadNpc.hasOwnProperty(t) || s.RoleBaseInfo.deadNpc[t] <= c.TimeMgr.getSTimestamp();
};
t.prototype.destroy = function() {
this.currentNpcId = -1;
this.startTime = 0;
this.endTime = 0;
s.RoleBaseInfo.deadNpc = {};
};
t.prototype.reqKillOfNpc = function(t, e) {
this.killType = e;
var o = {
npcIDArr: t,
type: e
};
t.length && p.NetMgr.http.sendRequest(a.HttpConst.KILL_NPC, o);
};
t.prototype.reliveOfNpc = function(t) {
var e = {
npcIDArr: t
};
p.NetMgr.http.sendRequest(a.HttpConst.NPC_REVIVE, e);
};
t.prototype.reqHealNpc = function(t) {
var e = {
npcID: t,
mpLimit: Math.floor(h.UserModel.entity.mp.limit),
gTime: h.UserModel.entity.totalGameTime.gameTime,
hg: h.UserModel.entity.hunger.remaining,
hgtimes: h.UserModel.entity.numStuffed
};
p.NetMgr.http.sendRequest(a.HttpConst.BEGINSAVE_NPC, e);
};
t.prototype.reqEndHealNpc = function(t) {
var e = {
speed: h.UserModel.entity.hungerConsumingSpeed.finalValue,
hglmt: Math.floor(h.UserModel.entity.hunger.finalValue),
flag: t
};
this.hearTag = t;
p.NetMgr.http.sendRequest(a.HttpConst.END_SAVE_NPC, e);
};
t.prototype.dogHealUI = function(t, e, o) {
var i = this, r = c.TimeMgr.getSTimestamp();
if (e > 0 && r < e) {
this.currentNpcId = t;
var a = n.getText("3169").replace(/\[1\]/, o);
u.default.prefabs.load("checkNpc/DeadNpc", cc.Prefab, function(t, o) {
var r = cc.instantiate(o);
f.PopUpMgr.addPopUp(r, d.LayerMgr.popUpLayer, 1, !0);
var s = {
str: a,
str1: n.getText("845"),
str2: n.getText("846"),
str3: "",
callBack: i.openHealEvent.bind(i),
time: e
};
r.addComponent("FightToKillUI").setData(s);
});
}
};
t.prototype.setDogHangState = function(t) {
this.isHungDog = t;
r.MessageCenter.dispatch(m.EvName.DOG_HANG_EVENT, t);
};
return t;
}();
o.NpcDeadModel = new S();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/TimeMgr": "TimeMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./FishingModel": "FishingModel",
"./HomePlantModel": "HomePlantModel",
"./IntimacyModel": "IntimacyModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./UserModel": "UserModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],