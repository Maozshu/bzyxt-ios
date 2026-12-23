HangUpModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "30da7jBAN5MwYXqYDQi1epI", "HangUpModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.HangUpModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../gameconfigs/AppData"), r = t("../gameconfigs/CFMgr"), a = t("../gameconfigs/LangMgr"), s = t("../gui/uicomponents/Alert"), l = t("../net/HttpConst"), c = t("../net/NetMgr"), p = t("../utils/ErrorMsg"), h = t("../utils/EvName"), u = t("./FishingModel"), f = t("./IntimacyModel"), d = t("./InventoryDB"), g = t("./RoleOtherInfo"), m = t("./SkillTable"), y = t("./vos/RoleBaseInfo"), v = t("./timebasedbuffs/TimeBasedBuffFactory"), _ = t("./NonBattleBuffModel"), S = t("./MuzhuangModel"), M = t("./SkillUpgradeModel"), I = t("./TrainingMpModel"), E = t("./NpcDeadModel"), T = t("./ChildrenModel"), b = t("../mgrs/BundleMgr"), C = t("../core/ui/mgrs/PopUpMgr"), A = t("../mgrs/LayerMgr"), k = t("./InventoryModel"), N = t("./vos/PlayerInfo"), R = t("./CrossServiceModel"), D = function() {
function e() {
this.status = 0;
this.isIdle = !1;
this.hangFinish = !1;
this.timeRemaining = 0;
this.totalTime = 0;
this.isDouble = !1;
this.breakBonus = 0;
this.isBreaking = !1;
this.actFriends = null;
this.endMonthCardTime = 0;
this.id = 0;
this.lv = 0;
this.friend = 0;
this.friendSex = 0;
this.starter = null;
this.itemBreakAdditionNum = 0;
this.crossData = null;
this.woodState = 0;
this.status = 0;
this.isIdle = !1;
this.hangFinish = !1;
this.timeRemaining = 0;
this.totalTime = 0;
this.isDouble = !1;
this.breakBonus = 0;
this.isBreaking = !1;
this.actFriends = null;
this.endMonthCardTime = 0;
this.id = 0;
this.lv = 0;
}
e.prototype.init = function() {
i.MessageCenter.on(l.HttpConst.USER_ONHOOK_BREAK, this.onBreakReqReturn, this);
i.MessageCenter.on(l.HttpConst.CHECK_BREAK, this.onCheckBreak, this);
i.MessageCenter.on(l.HttpConst.GET_BREAK_FRIENDLIST, this.onGetBrList, this);
i.MessageCenter.on(l.HttpConst.REQ_DOUBLE_BR, this.onReqDouble, this);
i.MessageCenter.on(l.HttpConst.USER_DOUBLE_TRAINING, this.onDoubleTraining, this);
i.MessageCenter.on(l.HttpConst.END_DOUBLE_TRAINING, this.onEndDoubleTraining, this);
i.MessageCenter.on(l.HttpConst.USE_ITEM_ADDITION, this.addBreakRate, this);
i.MessageCenter.on(l.HttpConst.SET_ONHOOK_WOOK_STATE, this.onHookWoodStateCh, this);
};
e.prototype.reqInstantFinish = function() {
this.checkBreak(1);
};
e.prototype.requestBrFriendList = function() {
c.NetMgr.http.sendRequest(l.HttpConst.GET_BREAK_FRIENDLIST, {});
};
e.prototype.requestDouble = function(t) {
var e = {
friendID: t,
sponsorName: y.RoleBaseInfo.userName
};
c.NetMgr.http.sendRequest(l.HttpConst.REQ_DOUBLE_BR, e);
};
e.prototype.requestBreak = function(t, e, o) {
void 0 === o && (o = null);
void 0 === o && (o = !1);
this.id = t;
this.lv = e;
var i = N.playerInfo.entity, n = {
onHookOperate: o ? 2 : 1,
skillID: t,
skillLevel: e,
hg: i.hunger.remaining,
gTime: i.totalGameTime.gameTime,
hgtimes: i.numStuffed
};
c.NetMgr.http.sendRequest(l.HttpConst.USER_ONHOOK_BREAK, n);
};
e.prototype.checkBreak = function(t) {
void 0 === t && (t = null);
void 0 === t && (t = 0);
var e = N.playerInfo.entity, o = {
flag: t,
maxHP: e.hp.finalValue,
maxMP: e.mp.finalValue,
hglmt: e.hunger.limit,
speed: e.hungerConsumingSpeed.finalValue
};
R.CrossServiceModel.needLocalUrlAndPort(function() {
c.NetMgr.http.sendRequest(l.HttpConst.CHECK_BREAK, o);
});
};
e.prototype.onCheckBreak = function(e, o) {
this.hangFinish = 1 == o.finish;
if (1 == o.eRet || 0 == o.eRet) {
if (!this.isBreaking) return;
o.hasOwnProperty("itemAddition") && (this.itemBreakAdditionNum = o.itemAddition);
this.updateUseItemNum(o);
var l = 1 == o.eRet;
N.playerInfo.entity.totalGameTime.gameTime = o.gTime;
N.playerInfo.entity.hunger.remaining = o.hg;
N.playerInfo.entity.numStuffed = o.hgtimes;
o.hasOwnProperty("roleGold") && d.InventoryDB.setGold(o.roleGold);
var c = {
skillID: o.skillID,
lv: o.skillLevel,
timeElapsed: .001 * o.usedTime,
success: l
};
if (o.hasOwnProperty("isSkillChangeCD")) {
var v = o.isSkillChangeCD;
c.cdSkill = v;
}
c.events = {};
for (var _ in o.specialArr) switch (_) {
case "1":
c.events[_] = o.specialArr[_];
break;

case "2":
N.playerInfo.entity.mp.baseValue += o.specialArr[_];
c.events[_] = o.specialArr[_];
break;

case "3":
N.playerInfo.entity.hp.baseValue += o.specialArr[_];
c.events[_] = o.specialArr[_];
break;

case "4":
m.SkillTable.setSkill(o.skillID, m.SkillTable.getSkillLevel(o.skillID) + o.specialArr[_]);
c.events[_] = {
id: o.skillID,
numLvs: o.specialArr[_]
};
break;

case "5":
N.playerInfo.entity.hp.limit = o.specialArr[_][0];
m.SkillTable.setSkill(o.skillID, m.SkillTable.getSkillLevel(o.skillID) - o.specialArr[_][1]);
c.events[_] = {
id: o.skillID,
numLvs: o.specialArr[_][1]
};
break;

case "6":
var M = o.specialArr[_];
d.InventoryDB.reduceItem(4001, M);
c.events[_] = M;
break;

case "7":
f.default.setNcpIntimacy(o.specialArr[_][0], o.specialArr[_][1]);
c.events[_] = o.specialArr[_][0];
break;

case "8":
var I = [];
for (var E in o.specialArr[_]) {
d.InventoryDB.addItem(parseInt(E), o.specialArr[_][E]);
I.push({
id: E,
num: o.specialArr[_][E]
});
}
var T = N.playerInfo.entity.evilness < 0 ? 1 : 2;
c.events[_] = {
flag: T,
items: I
};
break;

case "9":
c.events[_] = o.specialArr[_];
g.RoleOtherInfo.adventureEvent[o.specialArr[_]] = !0;
break;

case "10":
var k = o.specialNumbers[10], R = null;
for (var E in o.specialArr[_]) {
d.InventoryDB.addItem(parseInt(E), o.specialArr[_][E]);
R = {
id: E,
num: o.specialArr[_][E]
};
}
c.events[_] = {
item: R,
flag: k
};
break;

case "11":
k = o.specialNumbers[11], R = null;
for (var E in o.specialArr[_]) {
d.InventoryDB.addItem(parseInt(E), o.specialArr[_][E]);
R = {
id: E,
num: o.specialArr[_][E]
};
}
c.events[_] = {
item: R,
flag: k
};
}
Promise.resolve().then(function() {
return t("../../scripts3/model3/PopGiftModel");
}).then(function(t) {
t.PopGiftModel.setHomeDataUI(o);
});
l && m.SkillTable.setBrLv(o.skillID, o.skillLevel);
this.isBreaking = !1;
i.MessageCenter.dispatch(h.EvName.GET_BR_RESULT, [ c ]);
u.FishingModel.setAutoStartHung(o);
} else if (3 == o.eRet) if (6 == o.operate) {
s.default.show(a.getText(6016947));
this.isBreaking = !1;
this.isDouble = !1;
var D = r.getItem(y.RoleBaseInfo.isvip ? 2 : 1, "wood");
S.MuzhuangModel.beginTime = o.beginTime;
S.MuzhuangModel.serverTime = o.serverTime;
o.hasOwnProperty("maxTime") && (S.MuzhuangModel.maxTime = o.maxTime);
var P = Math.floor(D.Hp - 5e-4 * (o.serverTime - o.beginTime));
P < 0 && (P = 0);
S.MuzhuangModel.setRemainingFatigue(P);
S.MuzhuangModel.isPracticing = !0;
i.MessageCenter.dispatch(h.EvName.ON_HOOK_BG_CLOSE);
b.default.prefabs.load("comUI/MZONHookUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
C.PopUpMgr.addPopUp(o, A.LayerMgr.popUpLayer);
o.addComponent("MuzhuangIngUI").setLabelTitle(a.getText(263));
});
} else s.default.show(p.errMsg[n.lang][4]); else if (4 == o.eRet) s.default.show(a.getText(8102)); else {
this.isDouble = 2 == o.operate;
if (isNaN(Number(o.needTime))) {
s.default.show(JSON.stringify(o));
return;
}
this.totalTime = o.needTime + Math.floor(.001 * (o.serverTime - o.beginTime));
this.timeRemaining = o.needTime;
2 == o.eRet && 0 == o.needTime && (this.timeRemaining = 20);
this.friend = g.RoleOtherInfo.changeInputWordStr(o.friendName);
this.friendSex = o.friendSex;
this.breakBonus = o.Addition;
this.actFriends = o.otherNameObj;
this.itemBreakAdditionNum = o.hasOwnProperty("itemAddition") ? o.itemAddition : 0;
i.MessageCenter.dispatch(h.EvName.REFRESH_BREAK_STATE);
}
};
e.prototype.onReqDouble = function(t, e) {
if (1 == e.eRet || 4 == e.eRet) {
if (isNaN(Number(e.needTime))) {
s.default.show(JSON.stringify(e));
return;
}
this.totalTime = e.needTime + Math.floor(.001 * (e.serverTime - e.beginTime));
this.timeRemaining = e.needTime;
this.starter = e.Sponsor;
this.friend = g.RoleOtherInfo.changeInputWordStr(e.friendName);
this.friendSex = e.friendSex;
this.breakBonus = e.Addition;
this.isDouble = !0;
this.itemBreakAdditionNum = e.hasOwnProperty("itemAddition") ? e.itemAddition : 0;
4 == e.eRet && s.default.show(a.getText(597));
i.MessageCenter.dispatch(h.EvName.REFRESH_BREAK_STATE);
} else 2 == e.eRet ? s.default.show(a.getText(596)) : 3 == e.eRet && s.default.show(a.getText(595));
};
e.prototype.onGetBrList = function(t, e) {
i.MessageCenter.dispatch(h.EvName.GET_FRIEND_LIST, e.friendList);
};
e.prototype.setSchoolTitle = function(t) {
var e = N.playerInfo.entity.getStateByEffectID(1064);
y.RoleBaseInfo.hastitle = 1 == t.schoolLevelFlag;
if (1 == t.schoolLevelFlag) {
if (!e) {
var o = v.default.getTimeBasedBuff(1064);
o.unlimited = !0;
_.NonBattleBuffModel.addStatus(o);
}
} else e && N.playerInfo.entity.removeStatusEffect(e);
};
e.prototype.onCheckIdle = function(t) {
var e = N.playerInfo.entity.getStateByEffectID(1064);
y.RoleBaseInfo.hastitle = 1 == t.schoolLevelFlag;
if (1 == t.schoolLevelFlag) {
if (!e) {
var o = v.default.getTimeBasedBuff(1064);
o.unlimited = !0;
_.NonBattleBuffModel.addStatus(o);
}
} else e && N.playerInfo.entity.removeStatusEffect(e);
t.isEndOnhookWook && s.default.show(a.getText(6016947));
this.isIdle = 1 == t.flag;
this.status = t.operate;
this.id = t.skillID;
this.lv = t.skillLevel;
this.hangFinish = !1;
t.hasOwnProperty("maxTime") && (u.FishingModel.maxTime = t.maxTime);
if (this.isIdle) {
if (isNaN(Number(t.needTime))) {
s.default.show(JSON.stringify(t));
return;
}
this.totalTime = t.needTime + Math.floor(.001 * (t.serverTime - t.beginTime));
this.timeRemaining = t.needTime;
this.starter = t.Sponsor;
this.friend = g.RoleOtherInfo.changeInputWordStr(t.friendName);
this.friendSex = t.friendSex;
this.breakBonus = t.Addition;
this.actFriends = t.otherNameObj;
this.itemBreakAdditionNum = t.hasOwnProperty("itemAddition") ? t.itemAddition : 0;
switch (this.status) {
case 1:
case 2:
break;

case 3:
this.isDouble = !1;
this.isBreaking = !0;
this.woodState = t.wookState;
break;

case 4:
this.isDouble = !0;
this.isBreaking = !0;
this.woodState = t.wookState;
break;

case 5:
u.FishingModel.timeElapsed = .001 * (t.serverTime - t.beginTime);
u.FishingModel.pondID = t.fishpondID;
u.FishingModel.numAdChances = t.advertisementNum;
t.hasOwnProperty("maxTime") && (u.FishingModel.maxTime = t.maxTime);
break;

case 6:
var i = r.getItem(y.RoleBaseInfo.isvip ? 2 : 1, "wood");
S.MuzhuangModel.beginTime = t.beginTime;
S.MuzhuangModel.serverTime = t.serverTime;
t.hasOwnProperty("maxTime") && (S.MuzhuangModel.maxTime = t.maxTime);
var n = Math.floor(i.Hp - 5e-4 * (t.serverTime - t.beginTime));
n < 0 && (n = 0);
S.MuzhuangModel.setRemainingFatigue(n);
S.MuzhuangModel.isPracticing = !0;
break;

case 7:
M.SkillUpgradeModel.skill2Upgrade = t.skillID;
M.SkillUpgradeModel.startTimestamp = t.beginTime;
M.SkillUpgradeModel.hyTime = 1e3 * t.hyTime;
_.NonBattleBuffModel.setBufferCostStartTime(t.hyTime, t.beginTime);
break;

case 8:
I.TrainingMpModel.startTimestamp = t.beginTime;
I.TrainingMpModel.hyTime = 1e3 * t.hyTime;
_.NonBattleBuffModel.setBufferCostStartTime(t.hyTime, t.beginTime);
break;

case 9:
E.NpcDeadModel.currentNpcId = t.skillID;
E.NpcDeadModel.startTime = t.beginTime;
E.NpcDeadModel.endTime = t.endTime;
break;

case 10:
M.SkillUpgradeModel.skill2Upgrade = t.skillID;
M.SkillUpgradeModel.startTimestamp = t.beginTime;
M.SkillUpgradeModel.hyTime = 1e3 * t.hyTime;
_.NonBattleBuffModel.setBufferCostStartTime(t.hyTime, t.beginTime);
break;

case 11:
I.TrainingMpModel.startTimestamp = t.beginTime;
I.TrainingMpModel.hyTime = 1e3 * t.hyTime;
_.NonBattleBuffModel.setBufferCostStartTime(t.hyTime, t.beginTime);
break;

case 12:
this.isBreaking = !0;
this.isDouble = !0;
break;

case 13:
T.ChildrenModel.beginTime = t.beginTime;
T.ChildrenModel.processNum = t.progress;
T.ChildrenModel.playType = t.skillID;
break;

case 16:
M.SkillUpgradeModel.isBreaking = !0;
M.SkillUpgradeModel.restoreBreakQueueData(t.qr);
}
}
};
e.prototype.onBreakReqReturn = function(t, e) {
if (e.hasOwnProperty("skillID") && e.hasOwnProperty("skillLevel")) {
this.id = e.skillID;
this.lv = e.skillLevel;
var o = !1;
this.itemBreakAdditionNum = e.hasOwnProperty("itemAddition") ? e.itemAddition : 0;
if (isNaN(Number(e.needTime))) s.default.show(JSON.stringify(e)); else if (1 == e.operate) {
switch (e.eRet) {
case 4:
this.isDouble = !1;
this.breakBonus = 0;
this.totalTime = e.needTime + Math.floor(.001 * (e.serverTime - e.beginTime));
this.timeRemaining = e.needTime;
this.actFriends = null;
o = !0;
break;

case 5:
this.isDouble = !0;
this.totalTime = e.needTime + Math.floor(.001 * (e.serverTime - e.beginTime));
this.timeRemaining = e.needTime;
this.starter = e.Sponsor;
this.friend = g.RoleOtherInfo.changeInputWordStr(e.friendName);
this.friendSex = e.friendSex;
this.breakBonus = e.Addition;
o = !0;
break;

default:
this.isBreaking = !1;
if (1 == e.eRet || 3 == e.eRet) {
m.SkillTable.setBrLv(e.skillID, e.skillLevel);
s.default.show(p.errMsg[n.lang][2]);
}
}
if (o) {
this.isBreaking = !0;
this.woodState = e.wookState;
i.MessageCenter.dispatch(h.EvName.REQ_BREAK_RET);
}
} else if (2 == e.operate) {
this.isBreaking = !1;
i.MessageCenter.dispatch(h.EvName.CANCEL_BR_RET);
u.FishingModel.autoMuzhuangData.hasOwnProperty("operate") || b.default.prefabs.load("home/MainMenuUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("MainMenuUI").setData({
tag: 2,
tag1: 1
});
C.PopUpMgr.addPopUp(o, A.LayerMgr.popUpLayer);
});
} else if (6 == e.operate) {
s.default.show(a.getText(6016947));
this.isBreaking = !1;
this.isDouble = !1;
var l = r.getItem(y.RoleBaseInfo.isvip ? 2 : 1, "wood");
S.MuzhuangModel.beginTime = e.beginTime;
S.MuzhuangModel.serverTime = e.serverTime;
e.hasOwnProperty("maxTime") && (S.MuzhuangModel.maxTime = e.maxTime);
var c = Math.floor(l.Hp - 5e-4 * (e.serverTime - e.beginTime));
c < 0 && (c = 0);
S.MuzhuangModel.setRemainingFatigue(c);
S.MuzhuangModel.isPracticing = !0;
i.MessageCenter.dispatch(h.EvName.ON_HOOK_BG_CLOSE);
b.default.prefabs.load("comUI/MZONHookUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
C.PopUpMgr.addPopUp(o, A.LayerMgr.popUpLayer);
o.addComponent("MuzhuangIngUI").setLabelTitle(a.getText(263));
});
}
}
};
e.prototype.reqWifeBreak = function(t, e) {
this.id = t;
this.lv = e;
var o = N.playerInfo.entity, i = {
skillID: t,
hg: o.hunger.remaining,
gTime: o.totalGameTime.gameTime,
hgtimes: o.numStuffed,
mpLimit: o.mp.limit
};
c.NetMgr.http.sendRequest(l.HttpConst.USER_DOUBLE_TRAINING, i);
};
e.prototype.onDoubleTraining = function(e, o) {
this.id = o.skillID;
this.lv = o.skillLevel;
this.itemBreakAdditionNum = o.hasOwnProperty("itemAddition") ? o.itemAddition : 0;
if (1 == o.eRet) {
if (isNaN(Number(o.needTime))) {
s.default.show(JSON.stringify(o));
return;
}
this.totalTime = o.needTime + Math.floor(.001 * (o.serverTime - o.beginTime));
this.timeRemaining = o.needTime;
this.breakBonus = o.sucRate;
i.MessageCenter.dispatch(h.EvName.CLOSE_MAIN_MENU);
this.isDouble = !0;
var n = {
pathName: "comUI/ONHookUI",
scriptName: "BreakUI",
wife: !0
};
b.default.promiseLoad("comUI/ONhookBgUI", n, function(t) {
var e = cc.instantiate(t);
C.PopUpMgr.addPopUp(e, A.LayerMgr.popUpLayer);
var o = e.addComponent("BreakBgUI");
o.setData(n);
o.setLabelTitle(a.getText(263));
});
Promise.resolve().then(function() {
return t("../../scripts3/model3/PopGiftModel");
}).then(function(t) {
t.PopGiftModel.setHomeDataUI(o);
});
} else if (2 == o.eRet) i.MessageCenter.dispatch(h.EvName.CANCEL_BR_RET); else if (3 == o.eRet) ; else if (4 == o.eRet) {
this.totalTime = o.needTime + Math.floor(.001 * (o.serverTime - o.beginTime));
this.timeRemaining = o.needTime;
}
};
e.prototype.reqEndWifeBreak = function(t) {
var e = N.playerInfo.entity, o = {
flag: t,
hglmt: e.hunger.limit,
speed: e.hungerConsumingSpeed.finalValue
};
c.NetMgr.http.sendRequest(l.HttpConst.END_DOUBLE_TRAINING, o);
};
e.prototype.onEndDoubleTraining = function(t, e) {
if (1 == e.eRet || 0 == e.eRet) {
u.FishingModel.setAutoStartHung(e);
if (0 == e.flag) {
i.MessageCenter.dispatch(h.EvName.CANCEL_BR_RET);
return;
}
var o = 1 == e.eRet;
N.playerInfo.entity.totalGameTime.gameTime = e.gTime;
N.playerInfo.entity.hunger.remaining = e.hg;
N.playerInfo.entity.numStuffed = e.hgtimes;
var n = {
skillID: e.skillID,
lv: e.skillLevel,
timeElapsed: .001 * e.usedTime,
success: o
};
if (e.hasOwnProperty("isSkillChangeCD")) {
var r = e.isSkillChangeCD;
n.cdSkill = r;
}
n.events = {};
for (var l in e.specialObj) switch (l) {
case "1":
n.events[l] = e.specialObj[l];
break;

case "2":
N.playerInfo.entity.mp.baseValue += e.specialObj[l];
n.events[l] = e.specialObj[l];
break;

case "3":
N.playerInfo.entity.hp.baseValue += e.specialObj[l];
n.events[l] = e.specialObj[l];
break;

case "4":
m.SkillTable.setSkill(e.skillID, m.SkillTable.getSkillLevel(e.skillID) + e.specialObj[l]);
n.events[l] = {
id: e.skillID,
numLvs: e.specialObj[l]
};
break;

case "5":
N.playerInfo.entity.hp.limit = e.specialObj[l][0];
m.SkillTable.setSkill(e.skillID, m.SkillTable.getSkillLevel(e.skillID) - e.specialObj[l][1]);
n.events[l] = {
id: e.skillID,
numLvs: e.specialObj[l][1]
};
break;

case "6":
var c = e.specialObj[l];
d.InventoryDB.reduceItem(4001, c);
n.events[l] = c;
break;

case "7":
f.default.setNcpIntimacy(e.specialObj[l][0], e.specialObj[l][1]);
n.events[l] = e.specialObj[l][0];
break;

case "8":
var p = [];
for (var y in e.specialObj[l]) {
d.InventoryDB.addItem(parseInt(y), e.specialObj[l][y]);
p.push({
id: y,
num: e.specialObj[l][y]
});
}
var v = N.playerInfo.entity.evilness < 0 ? 1 : 2;
n.events[l] = {
flag: v,
items: p
};
break;

case "9":
n.events[l] = e.specialObj[l];
g.RoleOtherInfo.adventureEvent[e.specialObj[l]] = !0;
break;

case "10":
var _ = e.specialNumbers[10], S = null;
for (var y in e.specialObj[l]) {
d.InventoryDB.addItem(parseInt(y), e.specialObj[l][y]);
S = {
id: y,
num: e.specialObj[l][y]
};
}
n.events[l] = {
item: S,
flag: _
};
break;

case "11":
_ = e.specialNumbers[11], S = null;
for (var y in e.specialObj[l]) {
d.InventoryDB.addItem(parseInt(y), e.specialObj[l][y]);
S = {
id: y,
num: e.specialObj[l][y]
};
}
n.events[l] = {
item: S,
flag: _
};
}
o && m.SkillTable.setBrLv(e.skillID, e.skillLevel);
this.isBreaking = !1;
i.MessageCenter.dispatch(h.EvName.GET_DOUBLE_BR_RESULT, [ n ]);
} else if (2 == e.eRet) {
this.totalTime = e.needTime + Math.floor(.001 * (e.serverTime - e.beginTime));
this.timeRemaining = Math.abs(e.needTime);
this.breakBonus = e.sucRate;
i.MessageCenter.dispatch(h.EvName.REFRESH_BREAK_STATE);
} else 5 == e.eRet && s.default.show(a.getText(8102));
};
e.prototype.onAddDoubleTraining = function(t) {
var e = t.getUserData();
if (1 == e.eRet) {
if (isNaN(Number(t.needTime))) {
s.default.show(JSON.stringify(t));
return;
}
this.totalTime = t.needTime + Math.floor(.001 * (t.serverTime - t.beginTime));
this.timeRemaining = Math.abs(e.needTime);
this.breakBonus = e.sucRate;
i.MessageCenter.dispatch(h.EvName.REFRESH_BREAK_STATE);
}
};
e.prototype.reqAddBreakRate = function(t) {
c.NetMgr.http.sendRequest(l.HttpConst.USE_ITEM_ADDITION, {
count: t
});
};
e.prototype.addBreakRate = function(t, e) {
if (1 == e.eRet) {
this.itemBreakAdditionNum += e.itemAddition;
i.MessageCenter.dispatch(h.EvName.REFRESH_BREAK_RATE_EVENT, e.itemAddition);
}
};
e.prototype.updateUseItemNum = function(t) {
if (t.hasOwnProperty("upItemAddition")) for (var e in t.upItemAddition) k.InventoryModel.setItem(parseInt(e), t.upItemAddition[e]);
};
e.prototype.reqHookWoodStateCh = function() {
c.NetMgr.http.sendRequest(l.HttpConst.SET_ONHOOK_WOOK_STATE, {});
};
e.prototype.onHookWoodStateCh = function(t, e) {
if (1 == e.eRet) {
this.woodState = this.woodState > 0 ? 0 : 1;
i.MessageCenter.dispatch(h.EvName.ON_HOOK_WOOD_STATE_CHANGE);
}
};
e.prototype.saveCrossData = function(t) {
void 0 === t && (t = null);
this.crossData = t;
};
e.prototype.clearCrossData = function() {
this.crossData = null;
};
e.prototype.destroy = function() {
this.status = 0;
this.isIdle = !1;
this.hangFinish = !1;
this.timeRemaining = 0;
this.totalTime = 0;
this.isDouble = !1;
this.breakBonus = 0;
this.isBreaking = !1;
this.actFriends = null;
this.endMonthCardTime = 0;
this.id = 0;
this.lv = 0;
this.itemBreakAdditionNum = 0;
};
e.prototype.setBreakHangPushMess = function() {};
return e;
}();
o.HangUpModel = new D();
cc._RF.pop();
}, {
"../../scripts3/model3/PopGiftModel": void 0,
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/AppData": "AppData",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/ErrorMsg": "ErrorMsg",
"../utils/EvName": "EvName",
"./ChildrenModel": "ChildrenModel",
"./CrossServiceModel": "CrossServiceModel",
"./FishingModel": "FishingModel",
"./IntimacyModel": "IntimacyModel",
"./InventoryDB": "InventoryDB",
"./InventoryModel": "InventoryModel",
"./MuzhuangModel": "MuzhuangModel",
"./NonBattleBuffModel": "NonBattleBuffModel",
"./NpcDeadModel": "NpcDeadModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./SkillTable": "SkillTable",
"./SkillUpgradeModel": "SkillUpgradeModel",
"./TrainingMpModel": "TrainingMpModel",
"./timebasedbuffs/TimeBasedBuffFactory": "TimeBasedBuffFactory",
"./vos/PlayerInfo": "PlayerInfo",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],