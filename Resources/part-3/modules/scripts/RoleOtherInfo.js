RoleOtherInfo: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "29b17cCehRHTJAXGKe4GFv0", "RoleOtherInfo");
var i = this && this.__read || function(t, e) {
var o = "function" == typeof Symbol && t[Symbol.iterator];
if (!o) return t;
var i, n, r = o.call(t), a = [];
try {
for (;(void 0 === e || e-- > 0) && !(i = r.next()).done; ) a.push(i.value);
} catch (t) {
n = {
error: t
};
} finally {
try {
i && !i.done && (o = r.return) && o.call(r);
} finally {
if (n) throw n.error;
}
}
return a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.RoleOtherInfo = void 0;
var n = t("../gameconfigs/LangMgr"), r = t("../gameconfigs/CFMgr"), a = t("../gameconfigs/AppData"), s = t("../battlesystem/EquipmentType"), l = t("../utils/MadUtils"), c = t("../gui/uicomponents/Alert"), p = t("../mgrs/TimeMgr"), h = t("../models/vos/RoleBaseInfo"), u = t("./InventoryModel"), f = t("./InhertEquipModel"), d = t("./SServerFightModel"), g = t("./CrossServiceModel"), m = t("../gamescenes/maputils/MapUtils"), y = t("./vos/PlayerInfo"), v = t("../utils/MadUtilsTS"), _ = t("../mgrs/GSceneMgr"), S = t("./SchoolModel"), M = t("./MarryModel"), I = t("./JinmaiModel"), E = t("./SkillTable"), T = t("../battlesystem/SkillTypes"), b = t("./SkillModel"), C = t("./AdModel"), A = t("./SnowManModel"), k = t("../gui/guidUI/GuideMgr"), N = t("./MakeUpModel"), R = function() {
function e() {
this.buyTimes = 0;
this.chipTimes = 0;
this.chipMaxTimes = 20;
this.serverTime = 0;
this.activeObj = [ 0, 0 ];
this.curGameT = 0;
this.buyAgeTime = 0;
this.outSchoolAy = [];
this.reBirthTime = 0;
this.matherId = 0;
this.mountObj = {};
this.isShowTip = !1;
this.adventureEvent = {};
this.hTaskArr = {};
this.supplyPackageTime = 0;
this.homeFarmId = 0;
this.gengudanTime = 0;
this.firstCreateRole = 0;
this.randomNpcLevel = 2;
this.teamFlag = 0;
this.serverName = "";
this.passCardAction = -1;
this.flagCard = !1;
this.rechargeLimitArr = [];
this.killNum = 0;
this.Extratotalnum = 0;
this.failnum = 0;
this.giftendtime = 0;
this.autoOptionalGift = 0;
this.serverOpenTime = 0;
this.shopActive = !1;
this.bgm = "";
this.SevenDaysArr = [];
this.activeId = 0;
this.emailState = 0;
this.achieveState = 0;
this.activityList = [];
this.isOpenNoticeTips = !0;
this.isOpenNotice = !1;
this.isUntie = !1;
this.hastitleLevel = "";
this.isStayState = !1;
this.isRoleTouch = !0;
this.canGetActiveIds = [];
this.wineData = {};
this.avatarInfo = [];
this.birthID = 0;
this.isCycle = 0;
this.saveNpcCount = 0;
this.activeResData = {};
this.havePacketReward = !1;
this.transferCode = "";
this.openLogOff = !1;
this.waitBind = !1;
this.logOffTip = !1;
this.activityObj = {};
this.warmUpRed = 0;
this.jigsawRed = 0;
this.chargeNum = 0;
this.welfareCode = "";
this.byRewardState = 0;
this._onDuty = !1;
this.dutyDate = 0;
this.sworsState = !1;
this.sworsTipState = !0;
this.roguePoint = 1;
this.rogueRank = 0;
this.fashionEffect = 0;
this.achiRId = 0;
this.showMountObj = {};
this.isSyncMount = !0;
this.mEndTime = 0;
this.isFriendChatRed = !1;
this.wId = -1;
this.wArr = [];
this.anniTip = !1;
this.autoFightState = 0;
this.weaponskinId = 0;
this.lastT = 0;
}
e.prototype.setRoleInfo = function(t) {
var e = {};
t.hasOwnProperty("dayData") && (e = t.dayData);
e.hasOwnProperty("buyTimes") && (this.buyTimes = e.buyTimes);
e.hasOwnProperty("chipTimes") && (this.chipTimes = e.chipTimes);
e.hasOwnProperty("chipMaxTimes") && (this.chipMaxTimes = e.chipMaxTimes);
t.hasOwnProperty("activityArrFlag") && (this.activeObj = t.activityArrFlag);
t.hasOwnProperty("redHub") && (this.canGetActiveIds = t.redHub);
t.hasOwnProperty("SevenDaysArr") && (this.SevenDaysArr = t.SevenDaysArr);
t.hasOwnProperty("Extratotalnum") && (this.Extratotalnum = t.Extratotalnum);
t.hasOwnProperty("failnum") && (this.failnum = t.failnum);
t.hasOwnProperty("giftendtime") ? this.giftendtime = t.giftendtime : this.giftendtime = 0;
t.hasOwnProperty("mountsObj") ? this.mountObj = t.mountsObj : this.mountObj = {
e: 0
};
if (t.hasOwnProperty("sxEventArr")) for (var o = 0; o < t.sxEventArr.length; o++) {
var i = t.sxEventArr[o];
this.adventureEvent[i] = !0;
}
if (t.hasOwnProperty("hTaskArr")) for (var n = 0; n < t.hTaskArr.length; n++) this.hTaskArr[t.hTaskArr[n]] = 1;
t.hasOwnProperty("homeID") && t.homeID > 0 && (this.homeFarmId = t.homeID);
this.gengudanTime = t.hasOwnProperty("genGuDan") ? t.genGuDan : 0;
this.passCardAction = t.hasOwnProperty("passcard") ? t.passcard : -1;
t.hasOwnProperty("passcard") && (this.flagCard = !0);
this.killNum = t.hasOwnProperty("killNum") ? t.killNum : 0;
t.hasOwnProperty("teamData") && t.teamData.length > 0 && (d.SServerFightModel.teamServerData = t.teamData);
t.hasOwnProperty("currentServerEndTime") && (this.serverOpenTime = t.currentServerEndTime);
t.hasOwnProperty("teamid") && (this.teamFlag = t.teamid);
t.hasOwnProperty("shopActive") && (this.shopActive = 1 == t.shopActive);
t.hasOwnProperty("emailState") && (this.emailState = t.emailState);
t.hasOwnProperty("activityList") && (this.activityList = t.activityList);
t.hasOwnProperty("originId") && (this.birthID = t.originId);
t.hasOwnProperty("avatarInfo") && (this.avatarInfo = t.avatarInfo);
t.hasOwnProperty("itemRealgarMap") && (this.wineData = t.itemRealgarMap);
t.hasOwnProperty("isCycle") && (this.isCycle = t.isCycle);
t.hasOwnProperty("saveNpcCount") && (this.saveNpcCount = t.saveNpcCount);
this.activeResData = t.hasOwnProperty("activityResource") ? t.activityResource : {};
t.hasOwnProperty("schoolCamp") && (this.activityObj[62] = t.schoolCamp);
t.hasOwnProperty("scratchLottoFree") && (this.activityObj[66] = !0);
t.hasOwnProperty("supportCamp") && (this.activityObj[68] = t.supportCamp);
this.sworsState = !!t.hasOwnProperty("copyBookPrompt");
t.hasOwnProperty("activetimeList") && A.SnowManModel.setActiveDataList(t.activetimeList);
t.hasOwnProperty("closeGuide") && (k.GuideMgr.closeGuideState = !0);
t.hasOwnProperty("fightState") && (this.autoFightState = t.fightState);
this.lastT = t.hasOwnProperty("lastLoginTime") ? t.lastLoginTime : 0;
};
e.prototype.getActivityData = function(t) {
if (this.activityObj.hasOwnProperty(t)) {
var e = this.activityObj[t];
if (81 == t) {
var o = p.TimeMgr.getSTimestamp(), i = !1;
if (e.t_0 > 0 && o > e.t_0) {
i = !0;
e.t_0 = 0;
} else if (e.t_1 > 0 && o > e.t_1) {
i = !0;
e.t_1 = 0;
}
i && h.RoleBaseInfo.forceItemCheck();
}
return e;
}
};
e.prototype.setActivityData = function(t) {
for (var e = [], o = 1; o < arguments.length; o++) e[o - 1] = arguments[o];
var i = e[0];
81 == t ? i = this.act81Check(e) : 83 == t && (i = this.act83Check(e));
null == i ? delete this.activityObj[t] : this.activityObj[t] = i;
};
e.prototype.act81Check = function(t) {
var e = p.TimeMgr.getSTimestamp(), o = t[0];
if (o) {
var i = t[0], n = 0, a = 0;
if (t[1] && t[1].length > 1) {
n = t[1][0];
a = t[1][1];
} else if (this.activityObj[81] && this.activityObj[81].t_0 && this.activityObj[81].t_1) {
n = this.activityObj[81].t_0;
a = this.activityObj[81].t_1;
}
var s = r.getTable("torch_task"), l = [], c = [], u = [], f = !1;
o = {
tasks: i,
tip: !1,
t_0: e < n ? n : 0,
t_1: e < a ? a : 0
};
if (e < n) for (var d in s) if (i.indexOf(s[d].id) < 0) if (2 == s[d].type) {
for (var g = s[d].require.split("|"), m = parseInt(g[0]), y = g[1].split(","), v = 0, _ = 0; _ < y.length; _++) {
y[_] = parseInt(y[_]);
u.push(y[_]);
v += h.RoleBaseInfo.getItemNum(y[_]);
}
l.push({
total: m,
items: y,
gotIt: v >= m,
t: n
});
v >= m && (f = !0);
} else if (1 == s[d].type) {
c.push(s[d].id);
f = !0;
}
if (e < a) {
s = r.getTable("torch_altar");
for (var d in s) {
var S = s[d].cost;
v = h.RoleBaseInfo.getItemNum(S[0]);
u.push(S[0]);
l.push({
total: S[1],
items: [ S[0] ],
gotIt: v >= S[1],
t: a
});
v >= S[1] && (f = !0);
}
}
o.tip = f;
var M = this, I = new Set(u);
u = Array.from(I);
h.RoleBaseInfo.registerItemCheck(81, u, function(t) {
for (var e = p.TimeMgr.getSTimestamp(), o = e < n && c.length > 0, i = void 0 === t, r = 0; r < l.length; r++) {
var a = l[r];
if (i || a.items.indexOf(t) >= 0) {
if (e > a.t) continue;
for (var s = 0, u = 0; u < a.items.length; u++) s += h.RoleBaseInfo.getItemNum(a.items[u]);
a.gotIt = s >= a.total;
a.gotIt && (o = !0);
if (o) break;
} else a.gotIt && (o = !0);
}
M.activityObj[81].tip = o;
});
} else h.RoleBaseInfo.registerItemCheck(81);
return o;
};
e.prototype.act83Check = function(t) {
var e = p.TimeMgr.getSTimestamp(), o = t[0];
if (o) {
var n = t[0], a = 0;
t[1] ? a = t[1] : this.activityObj[83] && this.activityObj[83].t && (a = this.activityObj[83].t);
var s = [], l = [], c = r.getTable("brew_task"), u = !1;
o = {
tip: !1,
t: a,
checkTip: function() {
var t = p.TimeMgr.getSTimestamp();
return this.tip && t < a;
}
};
if (e < a) {
var f = !1;
for (var d in c) {
var g = c[d];
if (!(g.time > 0 && (n[d] ? n[d][1] : 0) >= g.time)) {
var m = g.condition.split("|"), y = parseInt(m[0]);
if (1 == y) {
for (var v = parseInt(m[1]), _ = m[2].split(",").map(function(t) {
return parseInt(t);
}), S = 0, M = 0; M < _.length; M++) {
s.push(_[M]);
S += h.RoleBaseInfo.getItemNum(_[M]);
}
l.push({
num: v,
items: _,
gotIt: S >= v,
type: 1
});
S >= v && (f = !0);
} else if (2 == y) {
var I = !0, E = (_ = [], []);
for (M = 1; M < m.length; M++) {
var T = i(m[M].split(",").map(function(t) {
return parseInt(t);
}), 2), b = T[0], C = T[1];
_.push(b);
E.push(C);
s.push(b);
h.RoleBaseInfo.getItemNum(b) < C && (I = !1);
}
l.push({
items: _,
nums: E,
gotIt: I,
type: 2
});
I && (f = !0);
} else if (3 == y) {
v = parseInt(m[1]);
(n[d] ? n[d][0] : 0) >= v && (u = !0);
u && (f = !0);
}
}
}
o.tip = f;
}
var A = this, k = new Set(s);
s = Array.from(k);
h.RoleBaseInfo.registerItemCheck(83, s, function(t) {
var e = p.TimeMgr.getSTimestamp() < a && u;
if (!e) {
for (var o = 0; o < l.length; o++) {
var i = l[o];
if (i.items.indexOf(t) >= 0) if (1 == i.type) {
for (var n = 0, r = 0; r < i.items.length; r++) n += h.RoleBaseInfo.getItemNum(i.items[r]);
i.gotIt = n >= i.num;
} else if (2 == i.type) {
var s = !0;
for (r = 0; r < i.items.length; r++) if (h.RoleBaseInfo.getItemNum(i.items[r]) < i.nums[r]) {
s = !1;
break;
}
i.gotIt = s;
}
if (e = i.gotIt) break;
}
A.activityObj[83].tip = e;
}
});
} else h.RoleBaseInfo.registerItemCheck(83);
return o;
};
e.prototype.getSexNameStrFunc = function(t) {
return 0 == t ? n.getText("440") : 1 == t ? n.getText("441") : n.getText("3806");
};
e.prototype.getFaceDesFunc = function(t, e, o) {
var i, n = r.getItem(t, "face");
0 == e ? i = o < 60 ? n.Man : n.OldMan : 1 == e ? i = o < 60 ? n.Women : n.OldWomen : 2 == e && (i = n.eunuch);
return i;
};
e.prototype.setGiftTime = function() {
this.giftendtime = 0;
};
e.prototype.getBasefaceDesFunc = function(t, e, o) {
var i, n = r.getItem(t, "baseface");
0 == e ? i = o < 60 ? n.Man : n.OldMan : 1 == e ? i = o < 60 ? n.Women : n.OldWomen : 2 == e && (i = n.eunuch);
return i;
};
e.prototype.getBodyDesFunc = function(t, e) {
var o = r.getItem(t, "body");
o.Man;
return 0 == e ? o.Man : 1 == e ? o.Women : o.Man;
};
e.prototype.showServerMaintain = function() {
c.default.show(n.getText("923"), [ {
flag: 0,
name: n.getText("332")
} ], function() {
Promise.resolve().then(function() {
return t("./LoginModel");
}).then(function(t) {
t.loginModel.start();
});
}, "", !1);
};
e.prototype.showServerMaintain2 = function() {
c.default.show(n.getText("923"), [ {
flag: 0,
name: n.getText("332")
} ], function() {
Promise.resolve().then(function() {
return t("./LoginModel");
}).then(function(e) {
Promise.resolve().then(function() {
return t("./wSocket/WebSocketFactory");
}).then(function(t) {
t.WebSocketFactory.closeSocket();
e.loginModel.start();
});
});
}, "", !1);
};
e.prototype.getCurRoleSexId = function(t) {
return 1 == t ? 1 : 0;
};
e.prototype.resetNewChipTimes = function() {
var t = new Date(p.TimeMgr.getSTimestamp());
t.setHours(23);
t.setMinutes(59);
t.setSeconds(59);
this.serverTime = t.getTime();
};
e.prototype.setYoungAgeTime = function(t) {
this.buyAgeTime = t;
y.playerInfo.entity.numJindan = this.buyAgeTime;
};
e.prototype.getFirstRewardState = function() {
return this.activeObj[1];
};
e.prototype.setFirstRechargeState = function() {
this.activeObj[1] = 0;
};
e.prototype.getCurChipTime = function() {
if (this.serverTime < p.TimeMgr.getSTimestamp()) {
this.chipTimes = 0;
h.RoleBaseInfo.artLevel < 100 ? this.chipMaxTimes = 10 : this.chipMaxTimes = 10 * Math.floor(h.RoleBaseInfo.artLevel / 100);
this.buyTimes = 0;
this.resetNewChipTimes();
}
};
e.prototype.judgeIsShowTip = function(t, e) {
var o = this, i = r.getItem(t, "creat_role");
!o.isShowTip && i.hasOwnProperty("Price") && parseInt(i.Price) > 0 ? c.default.show(n.getText("1562"), [ {
flag: 0,
name: n.getText("1563")
}, {
flag: 1,
name: n.getText("1564")
} ], function(i) {
if (0 == i) {
o.isShowTip = !0;
e(t);
}
}, "", !1) : e(t);
};
e.prototype.regStringToJsonFunc = function(t) {
var e = t.replace("[/bbr]", "").replace("[bbr]", "");
return JSON.parse(e);
};
e.prototype.regTeamStringToJsonFunc = function(t) {
var e = t.replace("[/ten]", "").replace("[ten]", "");
return JSON.parse(e);
};
e.prototype.judgeRegState = function(t) {
return /\[upl\](.+?)\[\/upl\]/g.test(t);
};
e.prototype.regPowerJsonFunc = function(t) {
var e = t.replace("[/upl]", "").replace("[upl]", "");
return JSON.parse(e);
};
e.prototype.judgeResTeamState = function(t) {
return /\[ten\](.+?)\[\/ten\]/g.test(t);
};
e.prototype.getRoleCoatBaseData = function() {
var t = y.playerInfo.entity, e = 0, o = 0, i = 0;
if (t.getEquipment(1)) {
var n = t.getEquipment(1).id;
if (n) {
(c = u.InventoryModel.getEquipmentInfo(n)) && c.hasOwnProperty("itemID") && (o = c.itemID);
c && c.hasOwnProperty("weaponSkinId") && c.weaponSkinId > 0 ? this.weaponskinId = c.weaponSkinId : this.weaponskinId = 0;
}
f.InhertEquipModel.allInhertEquips.hasOwnProperty(n) && (o = f.InhertEquipModel.allInhertEquips[n]);
}
var a = t.getEquipment(8);
if (a) {
var l = a.id;
(c = u.InventoryModel.getEquipmentInfo(l)) && c.hasOwnProperty("itemID") && (e = c.itemID);
}
if (t.getEquipment(9)) {
var c, p = t.getEquipment(9).id;
(c = u.InventoryModel.getEquipmentInfo(p)) && c.hasOwnProperty("itemID") && (i = c.itemID);
}
var d = r.getItem(parseInt(t.school + 1), "schooluniform");
0 == e && (e = d.uniform1);
0 == i && (i = d.uniform2);
var g = 0, _ = t.getEquipment(s.WEAPON);
_ && (g = r.getItem(_.data.itemID, "item").equip);
var S = {};
S.sex = 2 == t.sex ? 0 : t.sex;
S.age = this.getRealAgeNum();
S.face = this.getRealFaceNum();
S.fashi = e;
S.equip = o;
S.weapnDisplayID = g;
S.coat = i;
S.userName = h.RoleBaseInfo.userName;
S.titleId = m.MapUtils.getSchoolTitleValue();
S.head = this.getRealBodyNum();
S.school = t.school;
S.isShowName = !1;
S.sexState = h.RoleBaseInfo.sexState;
S.roleID = h.RoleBaseInfo.roleID;
S.titivateObj = N.MakeUpModel.getRoleMakeInfo();
S.faceStr = v.MadUtilsTS.getAppearanceValueImage(t.sex, S.age, S.face, S);
S.fashionEffect = this.fashionEffect;
S.backOrnament = this.wId;
S.weaponskinId = this.weaponskinId;
var M = 0;
S.titivateObj.hasOwnProperty(5) && parseInt(S.titivateObj[5]) > 0 && (M = S.titivateObj[5]);
S.head = S.head.toString() + "," + M.toString();
return S;
};
e.prototype.getRogueBaseData = function() {
var t = {}, e = r.getItem(1, "schooluniform"), o = 0, i = 0;
0 == o && (o = e.uniform1);
0 == i && (i = e.uniform2);
var n = y.playerInfo.entity;
t.sex = 2 == n.sex ? 0 : n.sex;
t.age = 13;
t.face = 0;
t.fashi = o;
t.equip = 0;
t.weapnDisplayID = 0;
t.coat = i;
t.userName = h.RoleBaseInfo.userName;
t.titleId = 200;
t.head = 0;
t.school = 0;
t.isShowName = !1;
t.sexState = h.RoleBaseInfo.sexState;
t.roleID = h.RoleBaseInfo.roleID;
t.faceStr = v.MadUtilsTS.getAppearanceValueImage(n.sex, t.age, t.face);
t.weaponskinId = 0;
t.head = "0,0";
return t;
};
e.prototype.getRoleDressInfo = function() {
var t = y.playerInfo.entity, e = Math.floor(t.age.finalValue) - o.RoleOtherInfo.buyAgeTime, i = 0, n = 0, r = 0, a = 0, s = 0;
if (t.getEquipment(3)) {
var l = t.getEquipment(3).id;
i = u.InventoryModel.getEquipmentInfo(l).itemID;
f.InhertEquipModel.allInhertEquips.hasOwnProperty(l) && (i = f.InhertEquipModel.allInhertEquips[l]);
}
if (t.getEquipment(2)) {
var c = t.getEquipment(2).id;
n = u.InventoryModel.getEquipmentInfo(c).itemID;
f.InhertEquipModel.allInhertEquips.hasOwnProperty(c) && (n = f.InhertEquipModel.allInhertEquips[c]);
}
if (t.getEquipment(1)) {
var p = t.getEquipment(1).id, d = u.InventoryModel.getEquipmentInfo(p);
r = d.itemID;
f.InhertEquipModel.allInhertEquips.hasOwnProperty(p) && (r = f.InhertEquipModel.allInhertEquips[p]);
if (d && d.hasOwnProperty("weaponSkinId") && d.weaponSkinId > 0) {
t.weaponskinId = d.weaponSkinId;
this.weaponskinId = d.weaponSkinId;
} else {
t.weaponskinId = 0;
this.weaponskinId = 0;
}
}
if (t.getEquipment(8)) {
var g = t.getEquipment(8).id;
a = u.InventoryModel.getEquipmentInfo(g).itemID;
}
if (t.getEquipment(9)) {
var m = t.getEquipment(9).id;
s = u.InventoryModel.getEquipmentInfo(m).itemID;
}
return {
age: e,
school: t.school,
sex: h.RoleBaseInfo.sexState,
bValue: t.getBodyType(),
fValue: t.getAppearance(),
roleHeadValue: i,
roleCoatId: n,
roleEquipId: r,
roleWig: a,
roleFashion: s,
makeInfo: N.MakeUpModel.getRoleMakeInfo(),
weaponskinId: t.weaponskinId
};
};
e.prototype.getRealAgeNum = function() {
var t = y.playerInfo.entity, e = t.age.finalValue - this.buyAgeTime, o = E.SkillTable.getSkillLevel(1124);
if (o > 0) {
o += t.getSkillLvBonus(1124);
var i = r.getItem(o, "level_sever");
i && i.hanyugong && (e = Math.min(parseInt(i.hanyugong), e));
}
return e;
};
e.prototype.checkRealAgeState = function() {
var t = y.playerInfo.entity, e = t.age.finalValue - this.buyAgeTime, o = E.SkillTable.getSkillLevel(1124);
if (o > 0) {
o += t.getSkillLvBonus(1124);
var i = r.getItem(o, "level_sever");
if (i && i.hanyugong && parseInt(i.hanyugong) < e) return !0;
}
t.sex;
return !1;
};
e.prototype.getRealFaceNum = function() {
var t = y.playerInfo.entity, e = p.TimeMgr.getSTimestamp(), o = this.avatarInfo, i = t.getAppearance();
o.length > 0 && e <= o[2] && (i = o[0]);
return i;
};
e.prototype.getRealBodyNum = function() {
var t = p.TimeMgr.getSTimestamp(), e = y.playerInfo.entity.getBodyType(), o = this.avatarInfo;
o.length > 0 && t <= o[2] && (e = o[1]);
return e;
};
e.prototype.getOtherRoleInfoData = function(t) {
var e = l.calAppearance(t.baseGengu, t.numDeaths, t.appearBase), o = {};
o.sex = this.getCurRoleSexId(t.roleSex);
o.face = e;
o.fashi = t.roleHead;
o.equip = t.roleWeapon;
o.coat = t.roleBody;
o.userName = t.roleName;
o.titleId = t.roleTitle;
o.age = l.calAge(13, t.TotalGameTime ? t.TotalGameTime : t.totalGameTime) - (t.YoungTimes ? t.YoungTimes : t.youngTimes);
o.school = t.roleSchool;
o.isShowName = !0;
o.sexState = t.roleSex;
o.roleID = t.roleID;
o.BoatId = t.BoatId;
t.hasOwnProperty("HanYuGongAge") && t.HanYuGongAge > 0 && (o.age = Math.min(o.age, t.HanYuGongAge));
o.faceStr = v.MadUtilsTS.getAppearanceValueImage(o.sexState, o.age, o.face, t);
var i = r.getItem(parseInt(t.roleSchool + 1), "schooluniform");
0 == t.roleHead && (o.fashi = i.uniform1);
0 == t.roleBody && (o.coat = i.uniform2);
if (t.roleWeapon > 0) {
var n = r.getItem(o.equip, "item");
o.equip = n.equip;
}
o.fashionEffect = 0;
t.hasOwnProperty("FashionEffect") && (o.fashionEffect = t.FashionEffect);
o.backOrnament = 0;
t.hasOwnProperty("BackOrnament") ? o.backOrnament = t.BackOrnament : t.hasOwnProperty("wId") && (o.backOrnament = t.wId);
o.weaponskinId = 0;
t && t.hasOwnProperty("WeaponSkinId") && (o.weaponskinId = t.WeaponSkinId);
t.hasOwnProperty("titivateObj") ? o.titivateObj = t.titivateObj : t.hasOwnProperty("MakeUpID") && t.MakeUpID > 0 && (o.titivateObj = {
5: t.MakeUpID
});
var a = l.calBody(Math.ceil(t.NumStuffed - 1e4)), s = 0;
o.hasOwnProperty("titivateObj") && o.titivateObj.hasOwnProperty(5) && (s = o.titivateObj[5]);
o.head = a.toString() + "," + s.toString();
return o;
};
e.prototype.getOtherInfoData = function(t) {
if (t.hasOwnProperty("ohterInfo")) {
var e = t.ohterInfo, o = l.calAppearance(e.baseGengu, e.numDeaths, e.appearBase), i = t.equipments, n = t.equips, a = 0, s = 0, c = 0;
if (i.hasOwnProperty(1) && i[1]) {
var p = i[1], h = u.InventoryModel.parseEq(p, n[p]);
a = h.itemID;
t.ohterInfo.inherit && t.ohterInfo.inherit.hasOwnProperty(p) && (a = t.ohterInfo.inherit[p]);
h && h.hasOwnProperty("weaponSkinId") && h.weaponSkinId && (t.weaponskinId = h.weaponSkinId);
}
if (i.hasOwnProperty(8) && i[8]) {
var f = i[8];
c = u.InventoryModel.parseEq(f, n[f]).itemID;
}
if (i.hasOwnProperty(9) && i[9]) {
var d = i[9];
s = u.InventoryModel.parseEq(d, n[d]).itemID;
}
var g = {};
g.sex = this.getCurRoleSexId(e.sex);
g.face = o;
g.fashi = c;
g.equip = a;
g.coat = s;
g.userName = e.name;
var m, y = t.equipTitle;
m = Math.pow(10, y.toString().length) + y;
g.titleId = m;
g.age = l.calAge(13, e.totalGameTime) - e.youngTimes;
t.hasOwnProperty("readAgeNum") && t.readAgeNum > 0 && (g.age = t.readAgeNum);
g.head = l.calBody(parseInt(e.numStuffed));
g.weapnDisplayID = a;
g.school = e.school;
g.isShowName = !1;
g.sexState = e.sex;
var v = r.getItem(parseInt(e.school + 1), "schooluniform");
0 == g.fashi && (g.fashi = v.uniform1);
0 == g.coat && (g.coat = v.uniform2);
g.backOrnament = 0;
t.hasOwnProperty("wId") && (g.backOrnament = t.wId);
g.weaponskinId = 0;
t.hasOwnProperty("weaponskinId") && (g.weaponskinId = t.weaponskinId);
g.titivateObj = e.hasOwnProperty("titivateObj") ? e.titivateObj : {};
var _ = 0;
g.titivateObj.hasOwnProperty(5) && parseInt(g.titivateObj[5]) > 0 && (_ = g.titivateObj[5]);
g.head = g.head.toString() + "," + _.toString();
return g;
}
return null;
};
e.prototype.getOtherInfoDataWithName = function(t) {
var e = this.getOtherInfoData(t);
e.isShowName = !0;
e.faceStr = v.MadUtilsTS.getAppearanceValueImage(e.sexState, e.age, e.face, e);
return e;
};
e.prototype.setAllHpAndMp = function(t) {
var e = y.playerInfo.entity;
if (t.hasOwnProperty("maxHp")) {
h.RoleBaseInfo.hpRemaining = t.maxHp;
h.RoleBaseInfo.hpLimit = t.maxHp;
e.hp.limit = t.maxHp;
e.hp.remaining = t.maxHp;
}
if (t.hasOwnProperty("maxMp")) {
h.RoleBaseInfo.mpRemaining = t.maxMp;
e.mp.remaining = t.maxMp;
e.mp.limit = t.maxMp;
}
if (t.hasOwnProperty("hunger")) {
e.hunger.remaining = t.hunger;
h.RoleBaseInfo.hungerRemaining = t.hunger;
}
};
e.prototype.setAllHpAndMp2 = function() {
var t = y.playerInfo.entity;
h.RoleBaseInfo.hpLimit = t.hp.limit;
h.RoleBaseInfo.hpRemaining = t.hp.remaining;
h.RoleBaseInfo.mpRemaining = t.mp.remaining;
};
e.prototype.setBloodEndTime = function(t) {
this.supplyPackageTime = t;
};
e.prototype.getShareBtnState = function() {
return !(g.CrossServiceModel.crossServerState > 0) && 7 != _.GSceneMgr.mode && !S.SchoolModel.schoolArenaMainUI && C.AdModel.openShare;
};
e.prototype.getAdBtnState = function() {
return "OpenHarmony" != cc.sys.os && C.AdModel.openAd;
};
e.prototype.getLogOffBtnState = function() {
return !!(this.openLogOff || this.openLogOff > 0);
};
e.prototype.judgeShowEscLogOff = function() {
if (this.logOffTip) {
c.default.show(n.getText(6001046));
this.logOffTip = !1;
}
};
e.prototype.setRegStrFunc = function(t) {
for (var e = [ "831", "830", "829", "828", "827", "826", "825", "824", "823", "834" ], o = t, i = 0; i < e.length; ++i) {
var r = "/" + n.getText(e[i]), a = new RegExp(r, "g");
o = o.replace(a, " |&" + n.getText(e[i]) + "&| ");
}
return o;
};
e.prototype.setExpressionState = function(t) {
for (var e = [], o = [ "831", "830", "829", "828", "827", "826", "825", "824", "823", "834" ], i = 0; i < t.length; i++) {
for (var r = t[i], a = t[i].split(""), s = 0, l = 0; l < a.length; l++) "&" == a[l] && s++;
var c = {
SendContext: r,
index: -1
};
if (2 == s) {
var p = r.split("&");
r = p[1];
for (l = 0; l < o.length; l++) if (n.getText(o[l]) == r) {
c.SendContext = r;
c.index = l;
break;
}
}
e.push(c);
}
return e;
};
e.prototype.setContextSizeState = function(t) {
for (var e = t.replace(/\r\n/g, "").replace(/<size=/g, "<size><").split(/<\/size>|<size>/), o = [], i = 0; i < e.length; i++) if ("" != e[i]) {
var n = {
Context: "",
size: 0
}, r = e[i].match(/<\d+>/);
if (r) {
n.size = Number(r[0].split(/<|>/g)[1]);
n.Context = e[i].replace(r[0], "");
} else n.Context = e[i];
o.push(n);
}
return o;
};
e.prototype.getItemQuatityColor = function(t) {
var e = r.getItem(t, "item");
return [ cc.color(0, 0, 0, 255), cc.color(0, 255, 0, 255), cc.color(0, 0, 255, 255), cc.color(255, 69, 0, 255), cc.color(255, 0, 0, 255) ][parseInt(e.quality)];
};
e.prototype.deleteActiveId = function(t) {
for (var e = 0; e < this.canGetActiveIds.length; e++) if (this.canGetActiveIds[e] == t) {
this.canGetActiveIds.splice(e, 1);
return !0;
}
return !1;
};
e.prototype.buildMap = function(t) {
for (var e = {}, o = t.length, i = 0; i < o; ++i) for (var n = e, r = t[i], a = 0; a < r.length; ++a) {
var s = r.charAt(a);
if (null != n[s]) {
if ((n = n[s]).empty) break;
} else {
n.empty && delete n.empty;
n[s] = {
empty: !0
};
n = n[s];
}
}
return e;
};
e.prototype.check = function(t, e) {
for (var o = [], i = e.length, n = [], r = t, a = e, s = 0; s < i; ++s) {
var l = e.charAt(s), c = r[l];
if (null == c) {
s -= n.length;
n = [];
r = t;
} else if (c.empty) {
n.push(l);
o.push("***");
for (var p = "", h = 0; h < n.length; h++) p += n[h];
a = a.replace(p, "***");
n = [];
r = t;
} else {
n.push(l);
r = c;
}
}
return {
rs: o,
wordstr: a
};
};
e.prototype.changeInputWordStr = function(t) {
return t;
};
e.prototype.checkInputWordState = function(t) {
if (a.lang === a.L_TW) return !1;
var e = r.getBadWodPower(), o = this.buildMap(e.sort()), i = t.replace(/[^\u4e00-\u9fa5]+/g, "");
return this.check(o, i).rs.length > 0;
};
e.prototype.hasAllBadWords = function(t) {
return r.hasBadWord(t) || this.checkInputWordState(t);
};
e.prototype.getDaiReduce = function() {
var t = I.JinmaiModel.getAcptLv(4006);
return t > 0 ? r.getItem(4006, "acupoint").effect[t] / 100 : 0;
};
e.prototype.getWuReduce = function() {
var t = Math.floor(E.SkillTable.getSkillLevel(9) / 10), e = M.MarryModel.maxWuxin, o = M.MarryModel.cycleData;
(null == e || e.length <= 0) && (e = []);
0 == e[0] && (e[0] = h.RoleBaseInfo.understanding);
0 == e[1] && o && o[8] && o[8][3] > 0 && (e[1] = o[8][3]);
t += e[0];
o && o[7] && o[7][3] ? t += e[1] + o[7][3] : t += e[1];
t > 200 && (t = 200);
return t / r.getConstByID(16);
};
e.prototype.getAllPotential = function() {
var t = 0, e = E.SkillTable._skillByClazz[T.NEIGONG];
if (e) for (var o = 0; o < e.length; o++) {
var i = e[o];
if (8 != i && !b.SkillModel.isSkillReplaced(i)) {
var n = r.getItem(i, "skill"), a = E.SkillTable.getSkillLevel(i), s = E.SkillTable.getSkillItem(i);
s && (t = t + r.getItem(a, "level_sever").allpotential * n.Coefficient + s.pgr);
}
}
t *= 1 - this.getDaiReduce() - this.getWuReduce();
return Math.floor(t);
};
e.prototype.getDegreeLv = function() {
var t = r.getTable("degree"), e = 0, o = this.getAllPotential();
for (var i in t) o > t[i].exp && e < parseInt(i) && (e = parseInt(i));
return e;
};
e.prototype.getDegreeAddition = function() {
var t = this.getDegreeLv();
return 0 == t ? 0 : r.getItem(t, "degree").addition;
};
e.prototype.getAddDegreeMp = function(t) {
var e = t / (1 + this.getDegreeAddition());
return Math.floor(e);
};
e.prototype.getBirthPlace = function() {
return r.getItem(h.RoleBaseInfo.storyId, "circle_branch").birth_map;
};
Object.defineProperty(e.prototype, "onDuty", {
get: function() {
var t = new Date(p.TimeMgr.getSTByDate());
return this._onDuty && t.getDate() == this.dutyDate;
},
set: function(t) {
this._onDuty = t;
this.dutyDate = t ? p.TimeMgr.getDate() : 0;
},
enumerable: !1,
configurable: !0
});
e.prototype.destroy = function() {
h.RoleBaseInfo.clearItemCheck();
this.buyTimes = 0;
this.chipTimes = 0;
this.chipMaxTimes = 0;
this.activeObj = [ 0, 0 ];
this.curGameT = 0;
this.buyAgeTime = 0;
this.outSchoolAy = [];
this.reBirthTime = 0;
this.matherId = 0;
this.mountObj = {};
this.isShowTip = !1;
this.adventureEvent = {};
this.hTaskArr = {};
this.supplyPackageTime = 0;
this.homeFarmId = 0;
this.gengudanTime = 0;
this.firstCreateRole = 0;
this.randomNpcLevel = 2;
this.teamFlag = 0;
this.passCardAction = -1;
this.rechargeLimitArr = [];
this.killNum = 0;
this.SevenDaysArr = [];
this.Extratotalnum = 0;
this.failnum = 0;
this.giftendtime = 0;
this.shopActive = !1;
this.activeId = 0;
this.emailState = 0;
this.activityList = [];
this.isOpenNoticeTips = !0;
this.isOpenNotice = !1;
this.isUntie = !1;
this.hastitleLevel = "";
this.isStayState = !1;
this.isRoleTouch = !0;
this.canGetActiveIds = [];
this.wineData = {};
this.avatarInfo = [];
this.birthID = 0;
this.isCycle = 0;
this.saveNpcCount = 0;
this.activeResData = {};
this.transferCode = "";
this.waitBind = !1;
this.activityObj = {};
this.chargeNum = 0;
this.welfareCode = "";
this.byRewardState = 0;
this._onDuty = !1;
this.dutyDate = 0;
this.sworsState = !1;
this.sworsTipState = !0;
this.rogueRank = 0;
this.fashionEffect = 0;
this.achiRId = 0;
this.wId = -1;
this.anniTip = !1;
this.havePacketReward = !1;
this.flagCard = !1;
this.weaponskinId = 0;
this.lastT = 0;
};
return e;
}();
o.RoleOtherInfo = new R();
cc._RF.pop();
}, {
"../battlesystem/EquipmentType": "EquipmentType",
"../battlesystem/SkillTypes": "SkillTypes",
"../gameconfigs/AppData": "AppData",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gamescenes/maputils/MapUtils": "MapUtils",
"../gui/guidUI/GuideMgr": "GuideMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/GSceneMgr": "GSceneMgr",
"../mgrs/TimeMgr": "TimeMgr",
"../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../utils/MadUtils": "MadUtils",
"../utils/MadUtilsTS": "MadUtilsTS",
"./AdModel": "AdModel",
"./CrossServiceModel": "CrossServiceModel",
"./InhertEquipModel": "InhertEquipModel",
"./InventoryModel": "InventoryModel",
"./JinmaiModel": "JinmaiModel",
"./LoginModel": "LoginModel",
"./MakeUpModel": "MakeUpModel",
"./MarryModel": "MarryModel",
"./SServerFightModel": "SServerFightModel",
"./SchoolModel": "SchoolModel",
"./SkillModel": "SkillModel",
"./SkillTable": "SkillTable",
"./SnowManModel": "SnowManModel",
"./vos/PlayerInfo": "PlayerInfo",
"./wSocket/WebSocketFactory": "WebSocketFactory"
} ],