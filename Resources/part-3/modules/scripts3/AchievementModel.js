AchievementModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e9507GD8zlOmIzB58bhJU5y", "AchievementModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.AchievementModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/net/HttpConst"), n = t("../../scripts/net/NetMgr"), r = t("../../scripts/utils/EvName"), a = t("../../scripts/gameconfigs/CFMgr"), c = t("../../scripts/gameconfigs/LangMgr"), p = t("../../scripts/mgrs/BundleMgr"), l = t("../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../scripts/mgrs/LayerMgr"), u = t("../../scripts/models/RoleOtherInfo"), d = t("../../scripts/gui/uicomponents/Alert"), g = t("../../scripts/models/SkillTable"), m = t("../../scripts/models/vos/RoleBaseInfo"), f = t("../../scripts/models/vos/PlayerInfo"), y = t("../../scripts/utils/MadUtils"), v = t("../../scripts/models/MarryModel"), _ = t("../../scripts/models/InventoryModel"), M = t("../../scripts/models/NonBattleBuffModel"), C = function() {
function t() {
this.gPoints = {};
this.suitIds = {};
this.rateIds = [];
this.receivedIds = [];
this.awardIds = [];
this.rTips = {};
this.tObj = {};
this._tipArr = [];
this._loading = !1;
this._tipNode = null;
}
t.prototype.init = function() {
var t = this;
i.MessageCenter.on(s.HttpConst.ACHV_CHANGE, function(e, o) {
u.RoleOtherInfo.achieveState = o.red ? 1 : 0;
i.MessageCenter.dispatch(r.EvName.ACHV_SHOW_RED);
if (o.nIds) {
for (var s = o.nIds, n = 0; n < s.length; n++) {
var c = a.getItem(s[n], "achieve_list");
if (c) {
var p = a.getItem(c.group, "achieve_group");
p && (3 == c.type || 13 == c.group || 16 == p.type1 ? t.receivedIds.push(s[n]) : t.awardIds.push(s[n]));
}
}
t.showAchieveTip(s);
}
o.achieveRateId && (u.RoleOtherInfo.achiRId = o.achieveRateId);
}, this);
i.MessageCenter.on(s.HttpConst.GET_ACHIEVE_DATA, function(e, o) {
if (1 == o.eRet) {
o.groupPoints && !cc.js.isEmptyObject(o.groupPoints) && (t.gPoints = o.groupPoints);
o.rateIds && (t.rateIds = o.rateIds);
o.achieveIdArr && (t.awardIds = o.achieveIdArr);
o.rd && (t.receivedIds = o.rd);
t.tObj = o.taskData;
o.srd && (t.suitIds = o.srd);
var s = new Set(t.awardIds);
t.awardIds = Array.from(s);
i.MessageCenter.dispatch(r.EvName.ACHV_GET_DATA, o);
t.updateAchieveRateTips();
i.MessageCenter.dispatch(r.EvName.ACHV_TIP_UPDATE);
p.default.prefabs.load("network/achievement/AFrontUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e), s = i.addComponent("AFrontUI");
l.PopUpMgr.addPopUp(i);
s.setData(o);
});
}
}, this);
i.MessageCenter.on(s.HttpConst.RECEIVE_ACHIEVE_REWARD, function(e, o) {
if (1 == o.eRet) {
for (var s = o.achieveIdArr, n = !0, p = 0; p < s.length; p++) {
var l = a.getItem(s[p], "achieve_list");
a.getItem(l.group, "achieve_group").type1 > 1 && (n = !1);
var h = t.awardIds.indexOf(s[p]);
h >= 0 && t.awardIds.splice(h, 1);
t.receivedIds.includes(s[p]) || t.receivedIds.push(s[p]);
}
if (n) {
var u = 0;
for (var g in o.groupPoints) {
var m = t.getPoints(g);
o.groupPoints[g] - m > 0 && (u += o.groupPoints[g] - m);
}
u > 0 && d.default.popText({
str: c.getText(6004429).replace(/\[1\]/, "" + u),
outWidth: 3
});
}
t.gPoints = o.groupPoints;
i.MessageCenter.dispatch(r.EvName.ACHV_ITEM_REWARD);
i.MessageCenter.dispatch(r.EvName.ACHV_TIP_UPDATE);
o.rewardArray && !cc.js.isEmptyObject(o.rewardArray) && t.showReward(o);
}
}, this);
i.MessageCenter.on(s.HttpConst.RECEIVE_ACHIEVE_RATE_REWARD, function(e, o) {
if (1 == o.eRet) {
for (var s = o.rateIds, n = 0; n < s.length; n++) t.rateIds.includes(s[n]) || t.rateIds.push(s[n]);
i.MessageCenter.dispatch(r.EvName.ACHV_GROUP_REWARD);
i.MessageCenter.dispatch(r.EvName.ACHV_TIP_UPDATE);
o.rewardArray && !cc.js.isEmptyObject(o.rewardArray) && t.showReward(o);
}
}, this);
i.MessageCenter.on(s.HttpConst.RECEIVE_ACHIEVE_SUIT_REWARD, function(e, o) {
if (1 == o.eRet) {
var s = o.srd;
for (var n in s) {
var a = void 0;
a = t.suitIds.hasOwnProperty(n) ? t.suitIds[n] : t.suitIds[n] = [];
for (var c = 0; c < s[n].length; c++) a.includes(s[n][c]) || a.push(s[n][c]);
}
i.MessageCenter.dispatch(r.EvName.ACHV_SUIT_REWARD);
i.MessageCenter.dispatch(r.EvName.ACHV_TIP_UPDATE);
o.rewardArray && !cc.js.isEmptyObject(o.rewardArray) && t.showReward(o);
}
}, this);
};
t.prototype.testGet = function() {};
t.prototype.testFunc = function() {
i.MessageCenter.dispatch(s.HttpConst.RECEIVE_ACHIEVE_REWARD, {
eRet: 1,
rewardArray: {
4003: 1e4
},
equipObj: {},
note: {
eco: {
ptt: 1e4
}
},
mr: [],
achieveIdArr: [ 354 ],
groupPoints: {
1: 0,
2: 0,
3: 0,
4: 0,
5: 0,
6: 0,
7: 0,
8: 0,
9: 1,
10: 0,
11: 0,
12: 0
}
});
};
t.prototype.reqGetAchieveData = function() {
var t = 0;
t += this.rateIds.length;
t += this.awardIds.length;
t += this.receivedIds.length;
n.NetMgr.http.sendRequest(s.HttpConst.GET_ACHIEVE_DATA, {
aNum: t
});
};
t.prototype.reqGetAchieveTag = function(t) {
n.NetMgr.http.sendRequest(s.HttpConst.GET_ACHIEVE_MARK, {
markId: t
});
};
t.prototype.reqReceiveAchieveReward = function(t, e) {
var o = {};
t && (o.achieveId = t);
e && (o.type = e);
n.NetMgr.http.sendRequest(s.HttpConst.RECEIVE_ACHIEVE_REWARD, o, void 0, !0, !1, !1);
};
t.prototype.reqReceiveAchieveRateReward = function(t) {
n.NetMgr.http.sendRequest(s.HttpConst.RECEIVE_ACHIEVE_RATE_REWARD, {
rateId: t
});
};
t.prototype.reqReceiveAchieveSuitReward = function(t, e) {
var o = {
suitId: t,
index: e
};
n.NetMgr.http.sendRequest(s.HttpConst.RECEIVE_ACHIEVE_SUIT_REWARD, o);
};
t.prototype.getGroupIdArray = function(t, e) {
void 0 === t && (t = 0);
var o = a.getTable("achieve_group");
void 0 === e ? e = [] : e.length = 0;
for (var i in o) this.checkGroupOpen(i) && o[i].type1 == t && e.push(parseInt(i));
e.sort(function(t, e) {
var i = o[t].order, s = o[e].order;
return i < s ? -1 : i > s ? 1 : 0;
});
return e;
};
t.prototype.getPoints = function(t) {
return this.gPoints && this.gPoints.hasOwnProperty(t) ? this.gPoints[t] : 0;
};
t.prototype.checkGroupOpen = function(t) {
return this.gPoints.hasOwnProperty(t);
};
t.prototype.getAchievementPrg = function(t) {
var e = 0;
(this.receivedIds.includes(t) || this.awardIds.includes(t)) && (e = "max");
return e;
};
t.prototype.getAcheivementPrg1 = function(t) {
var e = a.getItem(t, "achieve_list"), o = parseInt(e.type), i = parseInt(e.type1.split("|")[0]), s = e.require.split("|"), n = e.times;
n <= 1 && (n = "0" == s[0] ? s.length - 1 : parseInt(s[0]));
var r = 0, c = o + "_" + e.type1, p = c + "_" + e.require;
if (this.tObj.hasOwnProperty(c)) switch (o) {
case 1:
switch (i) {
case 19:
r = this.tObj[c][1];
break;

default:
r = this.tObj[c];
}

case 5:
switch (i) {
case 18:
r = this.tObj[c][1];
break;

case 28:
for (var l = s[1].split(","), h = 0; h < l.length; h++) this.tObj[c].indexOf(parseInt(l[h])) >= 0 && r++;
break;

default:
r = this.tObj[c];
}
break;

default:
r = this.tObj[c];
} else if (this.tObj.hasOwnProperty(p)) r = this.tObj[p]; else switch (o) {
case 1:
switch (i) {
case 4:
var d = f.playerInfo.entity;
r += y.calAppearance(d.baseGengu, d.numDeaths, m.RoleBaseInfo.appearBase);
break;

case 5:
if (1 == n) if (s.length <= 2) {
var C = s[1].split(",");
r = g.SkillTable.getSkillLevel(C[0]);
n = parseInt(C[1]);
} else for (h = 1; h < s.length; h++) {
C = s[h].split(",");
r < (I = g.SkillTable.getSkillLevel(C[0])) && (r = I);
n = parseInt(C[1]);
} else for (h = 1; h < s.length; h++) {
var I;
C = s[h].split(",");
(I = g.SkillTable.getSkillLevel(C[0])) >= parseInt(C[1]) && r++;
}
break;

case 7:
r += u.RoleOtherInfo.reBirthTime;
break;

case 8:
r += m.RoleBaseInfo.masters.length;
break;

case 10:
var b = v.MarryModel.houseMap;
for (var N in b) r++;
break;

case 11:
break;

case 12:
var T = u.RoleOtherInfo.hastitleLevel.split("_");
if (parseInt(T[1]) <= parseInt(s[1])) for (h = 2; h < s.length; h++) if (T[0] == s[h]) {
r++;
break;
}
break;

case 17:
var R = u.RoleOtherInfo.gengudanTime;
r = Math.floor(R / 3600);
if (M.NonBattleBuffModel.tbbByID.hasOwnProperty(1043)) {
var P = Math.floor(M.NonBattleBuffModel.tbbByID[1043].duration / 1e3 / 3600);
P < r && (r = P);
}
break;

case 18:
for (h = 1; h < s.length; h++) {
C = s[h].split(",");
m.RoleBaseInfo.getItemNum(C[0]) >= parseInt(C[1]) && r++;
}
}
break;

case 2:
switch (i) {
case 3:
for (h = 1; h < s.length; h++) m.RoleBaseInfo.getItemNum(parseInt(s[h])) > 0 && r++;
break;

case 10:
var S = parseInt(e.type1.split("|")[1]);
if (0 == S) {
var E = _.InventoryModel.crystalDic;
for (var N in E) r += E[N].inlayEquipIds.length;
} else if (1 == S) for (h = 1; h <= 7; h++) {
var L = f.playerInfo.entity.getEquipment(h), k = _.InventoryModel.getEquipmentInfo(L.id);
if (k.crystalIds) for (var B = 0; B < k.crystalIds.length; B++) k.crystalIds[B] > 0 && r++;
}
}
break;

case 3:
break;

case 4:
var A = m.RoleBaseInfo.finishTaskObj;
switch (i) {
case 1:
for (h = 1; h < s.length; h++) A.hasOwnProperty(s[h]) && r++;
break;

case 2:
A.hasOwnProperty(s[0]) && A[s[0]] == s[1] && r++;
}
break;

case 5:
switch (i) {
case 1:
break;

case 2:
r += u.RoleOtherInfo.outSchoolAy.length;
break;

case 9:
c += "_" + e.require;
this.tObj.hasOwnProperty(c) && (r += this.tObj[c]);
}
}
return r;
};
t.prototype.getAchieveRateTips = function() {
cc.js.isEmptyObject(this.rTips) && this.updateAchieveRateTips(!1);
return this.rTips;
};
t.prototype.updateAchieveRateTips = function(t) {
void 0 === t && (t = !0);
var e = a.getTable("achieve_rate"), o = {};
for (var s in e) {
var n = e[s], c = n.group;
o.hasOwnProperty(c) || (o[c] = !1);
var p = this.getPoints(c);
"0" != n.item && p >= n.points && !this.rateIds.includes(parseInt(s)) && (o[c] = !0);
}
if (t) {
for (var s in this.rTips) o[s] == this.rTips ? delete o[s] : this.rTips[s] = o[s];
cc.js.isEmptyObject(o) || i.MessageCenter.dispatch(r.EvName.ACHV_RATE_TIP, o);
} else this.rTips = o;
};
t.prototype.getTipId = function(t) {
return t < this._tipArr.length ? this._tipArr[t] : 0;
};
t.prototype.getPrg = function(t) {
var e = a.getItem(t, "achieve_list"), o = parseInt(e.type), i = parseInt(e.type1.split(",")[0]), s = e.require.split("|"), n = "0" == s[0] ? s.length - 1 : parseInt(s[0]);
if (n <= 0 || e.times > 1) n = e.times; else switch (o) {
case 1:
switch (i) {
case 5:
n = 2 == s.length || 1 == s[0] && s.length > 2 ? s[1].split(",")[1] : s.length - 1;
break;

case 12:
case 19:
case 20:
n = 1;
break;

case 18:
n = 0 == s[0] ? s.length - 1 : parseInt(s[0]);
break;

default:
n = parseInt(s[0]);
}
break;

case 5:
switch (i) {
case 4:
case 5:
case 6:
case 7:
case 8:
case 9:
case 10:
case 11:
case 12:
case 13:
n = e.times;
break;

case 28:
n = "0" == s[0] ? s[1].split(",").length : parseInt(s[0]);
}
break;

case 6:
case 7:
n = e.times;
}
return n;
};
t.prototype.showAchieveTip = function(t) {
var e = this;
if (t && !(t.length <= 0)) {
var o = function() {
for (var o = 0; o < t.length; o++) 13 != a.getItem(t[o], "achieve_list").group && e._tipArr.push(t[o]);
};
if (this._tipNode || this._loading) o(); else {
this._tipArr.length = 0;
o();
this._loading = !0;
p.default.prefabs.load("network/achievement/AchievementTip", cc.Prefab, function(t, o) {
e._loading = !1;
var i = cc.instantiate(o);
e._tipNode = i;
i.addComponent("AchievementTip");
l.PopUpMgr.addPopUp(i, h.LayerMgr.topLayer, 0);
});
}
}
};
t.prototype.showReward = function(t) {
p.default.prefabs.load("network/achievement/ARewardUI", cc.Prefab, function(e, o) {
if (!e) {
var i = cc.instantiate(o), s = i.addComponent("ARewardUI");
l.PopUpMgr.addPopUp(i, h.LayerMgr.topLayer, void 0, !0);
s.setRewardContent(t);
}
});
};
t.prototype.tipsEnd = function() {
this._tipNode = null;
this._tipArr.length = 0;
};
t.prototype.checkAchieved = function(t) {
return this.awardIds.includes(t) || this.receivedIds.includes(t);
};
t.prototype.getAchievedIds = function() {
return this.awardIds.concat(this.receivedIds);
};
t.prototype.destroy = function() {
this.gPoints = {};
this.suitIds = {};
this.rateIds.length = 0;
this.receivedIds.length = 0;
this.awardIds.length = 0;
this.rTips = {};
this.tObj = {};
};
return t;
}();
o.AchievementModel = new C();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/BundleMgr": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/models/InventoryModel": void 0,
"../../scripts/models/MarryModel": void 0,
"../../scripts/models/NonBattleBuffModel": void 0,
"../../scripts/models/RoleOtherInfo": void 0,
"../../scripts/models/SkillTable": void 0,
"../../scripts/models/vos/PlayerInfo": void 0,
"../../scripts/models/vos/RoleBaseInfo": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0,
"../../scripts/utils/MadUtils": void 0
} ],