MasterModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bb15cvkQ+NF9ZLZx0cYs/Zk", "MasterModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MasterModel = void 0;
var i = t("../core/events/MessageCenter"), n = t("../gui/uicomponents/Alert"), r = t("../net/HttpConst"), a = t("./vos/RoleBaseInfo"), s = t("../gameconfigs/CFMgr"), l = t("../gameconfigs/LangMgr"), c = t("../mgrs/StoryDialogMgr"), p = t("./RoleOtherInfo"), h = t("./IntimacyModel"), u = t("../net/NetMgr"), f = t("./UserModel"), d = t("./SkillTable"), g = t("../utils/EvName"), m = t("../mgrs/BundleMgr"), y = t("../core/ui/mgrs/PopUpMgr"), v = t("../mgrs/LayerMgr"), _ = t("./BrushNpcModel"), S = t("../mgrs/LocalStorageMgr"), M = function() {
function e() {
this.npcId = 0;
this.taskMap = {};
this.judgeTask = {};
this.deleteTask = [];
this.goodEvilUtil = null;
}
e.prototype.init = function() {
var e = this;
this.npcId = 0;
this.taskMap = {
100650: 1,
101190: 1,
101260: 1,
101330: 1,
101400: 1,
101470: 1,
100770: 1,
100870: 1,
100660: 1,
101200: 1,
101270: 1,
101340: 1,
101410: 1,
100690: 1,
100780: 1,
100890: 1,
100670: 1,
101210: 1,
101280: 1,
101350: 1,
101420: 1,
100700: 1,
100800: 1,
100900: 1,
100680: 1,
101220: 1,
101290: 1,
101360: 1,
101430: 1,
100710: 1,
100810: 1,
100920: 1,
101160: 1,
101230: 1,
101300: 1,
101370: 1,
101440: 1,
100720: 1,
100830: 1,
100930: 1,
101170: 1,
101240: 1,
101310: 1,
101380: 1,
101450: 1,
100740: 1,
100840: 1,
100950: 1,
101180: 1,
101250: 1,
101320: 1,
101390: 1,
101460: 1,
100750: 1,
100860: 1
};
this.judgeTask = {
100650: 1,
101160: 1,
101200: 1,
101240: 1,
101280: 1,
101320: 1,
101360: 1,
101400: 1,
101440: 1
};
this.deleteTask = [];
i.MessageCenter.on(r.HttpConst.JOIN_SCHOOL, this.joinSchoolCallBack, this);
i.MessageCenter.on(r.HttpConst.EXIT_SCHOOL, this.exitSchoolCallBack, this);
i.MessageCenter.on(r.HttpConst.BUY_NPC_FEEL, this.buyFellCallBack, this);
i.MessageCenter.on(r.HttpConst.LEVEAL_SCHOOL, this.levealSchoolCallBack, this);
i.MessageCenter.on(r.HttpConst.CHECK_OUT_SCHOOL, this.onCheckOutSchool, this);
i.MessageCenter.on(r.HttpConst.CLEAR_SXHOOL_CD, this.onClearCDSchool, this);
Promise.resolve().then(function() {
return t("../../scripts3/gamescenes3/maputils3/GoodEvilUtil");
}).then(function(t) {
e.goodEvilUtil = t.GoodEvilUtil;
});
};
e.prototype.onClearCDSchool = function(t, e) {
1 == e.eRet ? n.default.show(l.getText(6001029), [ {
name: l.getText("6001032"),
flag: 0
} ]) : 5 == e.eRet && n.default.show(l.getText(9223));
};
e.prototype.joinSchoolCallBack = function(e, o) {
if (1 == o.eRet) {
o.hasOwnProperty("clearBoxs") && Promise.resolve().then(function() {
return t("../../scripts3/model3/MapBoxModel");
}).then(function(t) {
t.MapBoxModel.removeBox(o.clearBoxs);
});
a.RoleBaseInfo.masters.indexOf(this.npcId) < 0 && a.RoleBaseInfo.masters.push(this.npcId);
i.MessageCenter.dispatch(g.EvName.CHANGE_CV_STATE, 4);
this.deleteErrorTask();
i.MessageCenter.dispatch(g.EvName.UPDATE_PLAYER_EVENT);
var p = s.getItem(this.npcId, "master");
if (parseInt(p.dialogsuccess) > 0) {
var h = this;
c.default.addDialogEvent(p.dialogsuccess, this.npcId, function() {
h.deleteTask.length && n.default.show(l.getText("946"));
}.bind(this));
} else this.deleteTask.length && n.default.show(l.getText("946"));
this.checkTaskIsClear(p, 1);
} else if (5 == o.eRet) {
var f = o.cdTimeDays, d = {
10: l.getText(6001027),
11: l.getText(6001028)
};
m.default.prefabs.load("comUI/MasterAlertUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
y.PopUpMgr.addPopUp(i, v.LayerMgr.topLayer);
i.addComponent("MasterAlertUI").setData(d[o.seniorSchool].replace(/\[1\]/, f.toString()), null, function() {
u.NetMgr.http.sendRequest(r.HttpConst.CLEAR_SXHOOL_CD, {
school: o.seniorSchool
});
});
});
}
};
e.prototype.exitSchoolCallBack = function(t, e) {
if (e.hasOwnProperty("npcIDArr") && e.npcIDArr.length) for (var o = a.RoleBaseInfo.masters, i = 0; i < o.length; i++) for (var r = 0; r < e.npcIDArr.length; r++) o[i] == e.npcIDArr[r] && o.splice(i, 1);
this.deleteTask.length ? n.default.show(l.getText("836") + l.getText("947")) : n.default.show(l.getText("836"));
this.deleteErrorTask();
};
e.prototype.levealSchoolCallBack = function(e, o) {
if (1 == o.eRet) {
o.hasOwnProperty("clearBoxs") && Promise.resolve().then(function() {
return t("../../scripts3/model3/MapBoxModel");
}).then(function(t) {
t.MapBoxModel.removeBox(o.clearBoxs);
});
var i = o.npcID, r = s.getItem(i, "master");
c.default.addDialogEvent(r.dialog, i, function() {
r.picture.length ? m.default.prefabs.load("taskUI/OutSchoolPic_" + a.RoleBaseInfo.sexId.toString(), cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("OutSchoolPic").setPicFun(r.picture[0]);
y.PopUpMgr.addPopUp(o, v.LayerMgr.popUpLayer);
}) : o.hasOwnProperty("isSeniorSchool") && o.hasOwnProperty("textArr") && m.default.prefabs.load("goodEvil/goodEvilCareer/GoodEvilCareerUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
i.getComponent("GoodEvilCareerUI").setMyData(!0, o.textArr, o.hasOwnProperty("rewardArray") ? o.rewardArray : null);
y.PopUpMgr.addPopUp(i);
});
}.bind(this));
o.hasOwnProperty("oldSchool") && p.RoleOtherInfo.outSchoolAy.push(o.oldSchool);
if (o.hasOwnProperty("npcIDArr") && o.npcIDArr.length) for (var h = a.RoleBaseInfo.masters, u = 0; u < h.length; u++) for (var f = 0; f < o.npcIDArr.length; f++) h[u] == o.npcIDArr[f] && h.splice(u, 1);
o.hasOwnProperty("isSeniorSchool") && Promise.resolve().then(function() {
return t("../../scripts3/mgrs3/GoodEvilMgr");
}).then(function(t) {
a.RoleBaseInfo.goodEvilCamp = 0;
a.RoleBaseInfo.goodEvilPrestige = 0;
a.RoleBaseInfo.goodEvilContribution = 0;
t.GoodEvilMgr.clearTask();
});
this.checkTaskIsClear(r);
} else if (6 == o.eRet) {
r = s.getItem(o.npcID, "master");
var d = o.CDTime - o.serverTime, g = Math.floor(d / 864e5), _ = Math.floor((d - 864e5 * g) / 36e5), S = Math.floor((d - 864e5 * g - 36e5 * _) / 6e4), M = s.getItem(o.skillId, "skill"), I = l.getText(6079).replace(/\[1\]/, l.getText(M.Name));
g > 0 && (I += g + l.getText(3784));
I += _ + l.getText(3785);
I += S + l.getText(1414);
this.outSchoolCondition(r, I);
} else if (5 == o.eRet) {
var E = s.getItem(o.npcID, "master");
this.outSchoolCondition(E);
} else 7 == o.eRet && n.default.show(l.getText("6372"));
};
e.prototype.buyFellCallBack = function(t, e) {
1 == e.eRet ? h.default.setNcpIntimacy(this.npcId, 10) : 2 == e.eRet && n.default.show(l.getText(1100));
};
e.prototype.reqMasterMsg = function(t) {
var e = s.getItem(t, "master");
this.npcId = t;
var o = e.Menpai, i = {
npcID: t,
school: o,
taskArr: []
};
i.taskArr = this.getHeroTask(o);
this.deleteTask = this.getHeroTask(o);
if (10 != o && 11 != o) {
var r = p.RoleOtherInfo.outSchoolAy;
0 == r.length ? this.sendJoinSchool(e, t, i) : 0 == o ? this.sendJoinSchool(e, t, i) : r.indexOf(o) >= 0 ? n.default.show(l.getText(1211)) : this.sendJoinSchool(e, t, i);
} else this.sendJoinSchool(e, t, i);
};
e.prototype.sendJoinSchool = function(t, e, o) {
0 == t.dialogchoose ? u.NetMgr.http.sendRequest(r.HttpConst.JOIN_SCHOOL, o) : c.default.addDialogEvent(t.dialogchoose, e, null, function() {
u.NetMgr.http.sendRequest(r.HttpConst.JOIN_SCHOOL, o);
}.bind(this), function() {
c.default.addDialogEvent(t.dialoglatter, e);
}.bind(this));
a.RoleBaseInfo.masterTaskId = 0;
};
e.prototype.betrayMasterMsg = function(t) {
var e = this;
p.RoleOtherInfo.isUntie ? n.default.show(l.getText(6372)) : n.default.show(l.getText(6114), [ {
flag: 0,
name: l.getText("332")
}, {
flag: 1,
name: l.getText("333")
} ], function(o) {
if (0 == o) {
e.npcId = t;
var i = {
npcID: t,
taskArr: []
};
i.taskArr = e.getHeroTask(0);
e.deleteTask = e.getHeroTask(0);
u.NetMgr.http.sendRequest(r.HttpConst.EXIT_SCHOOL, i);
}
});
};
e.prototype.addNpcIntimacy = function(t) {
this.npcId = t;
u.NetMgr.http.sendRequest(r.HttpConst.BUY_NPC_FEEL, {
npcid: t
});
};
e.prototype.deleteErrorTask = function() {
for (var t = 0; t < this.deleteTask.length; t++) a.RoleBaseInfo.finishTaskObj.hasOwnProperty(this.deleteTask[t]) && delete a.RoleBaseInfo.finishTaskObj[this.deleteTask[t]];
this.deleteTask = [];
};
e.prototype.getHeroTask = function(t) {
var e = f.UserModel.entity.school, o = t, i = [], n = this.getSchoolTask(), r = this.getJudgeTask();
if (0 == e && 9 == o || 9 == e && 0 == o) cc.log("----------"); else if (e != o) {
var s = a.RoleBaseInfo.finishTaskObj;
if (!s.hasOwnProperty("100950") && !s.hasOwnProperty("102730")) {
var l = !1;
for (var c in r) if (s.hasOwnProperty(c)) {
l = !0;
break;
}
if (l) for (var p in n) s.hasOwnProperty(p) && i.push(p);
}
}
return i;
};
e.prototype.judgeChuMasterBtn = function(t) {
return 1 == s.getItem(t, "master").graduate;
};
e.prototype.checkChuMasterState = function(t) {
if (this.isFinishMasterTask(t)) u.NetMgr.http.sendRequest(r.HttpConst.LEVEAL_SCHOOL, {
npcID: t
}); else {
var e = {
roleID: a.RoleBaseInfo.roleID,
npcID: t
};
u.NetMgr.http.sendRequest(r.HttpConst.CHECK_OUT_SCHOOL, e);
}
};
e.prototype.onCheckOutSchool = function(t, e) {
var o = s.getItem(e.npcID, "master");
if (6 == e.eRet) {
var i = e.CDTime - e.serverTime, r = Math.floor(i / 864e5), c = Math.floor((i - 864e5 * r) / 36e5), p = Math.floor((i - 864e5 * r - 36e5 * c) / 6e4), h = s.getItem(e.skillId, "skill"), u = l.getText(6079).replace(/\[1\]/, l.getText(h.Name));
r > 0 && (u += r + l.getText(3784));
u += c + l.getText(3785);
u += p + l.getText(1414);
u = this.outSchoolCondition(o, u);
} else {
var f = a.RoleBaseInfo.finishTaskObj;
if (a.RoleBaseInfo.requireTaskObj.hasOwnProperty(o.graduatetask2) || f.hasOwnProperty(o.graduatetask2)) {
var d = 10 != o.Menpai && 11 != o.Menpai || 10 != a.RoleBaseInfo.goodEvilCamp && 11 != a.RoleBaseInfo.goodEvilCamp ? 1216 : 69225;
return n.default.show(l.getText(d));
}
if (this.checkOutSchool(o.graduatecondition) && this.checkOutSchool(o.graduatecondition1) && this.checkOutSchool(o.graduatecondition2)) {
var g = {
npcState: 0,
reqTaskObj: {},
taskObj: {}
}, _ = s.getTask(o.graduatetask2);
g.npcState = 2;
g.taskObj = _;
0 == _["Pre-Picture"].length || 2 == _["Pre-Picture"][0] ? m.default.loadFrom(m.default.prefabs, "taskUI/TaskFrameWork", cc.Prefab).then(function(t) {
var e = cc.instantiate(t);
y.PopUpMgr.addPopUp(e, v.LayerMgr.popUpLayer);
e.addComponent("TaskFrameWork").setDatas(g);
}) : 1 == _["Pre-Picture"][0] && m.default.prefabs.load("comUI/PlayCartoonUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
y.PopUpMgr.addPopUp(o, v.LayerMgr.popUpLayer);
o.addComponent("TaskCartoonUI").setShowDatas(g, 0);
});
} else this.outSchoolCondition(o);
}
};
e.prototype.outSchoolCondition = function(t, e) {
void 0 === e && (e = "");
var o = l.getText(t.tips), i = this.getOutSchoolNum(), r = s.getConstByID(76);
if ("0" != t.graduatecondition) {
var a = t.graduatecondition.split("|")[0].split(","), c = parseInt(a[2]) + parseInt(r) * i;
o = o.replace(/\[1\]/, c);
}
if ("0" != t.graduatecondition1) {
var p = t.graduatecondition1.split("|")[0].split(","), h = parseInt(p[2]) + parseInt(r) * i;
o = o.replace(/\[2\]/, h);
}
if ("0" != t.graduatecondition2) {
var u = t.graduatecondition2.split("|")[0].split(","), f = parseInt(u[2]) + parseInt(r) * i;
o = o.replace(/\[3\]/, f);
}
n.default.show(o + "\r\n" + e);
};
e.prototype.isFinishMasterTask = function(t) {
var e = s.getItem(t, "master");
return !!a.RoleBaseInfo.finishTaskObj.hasOwnProperty(e.graduatetask1);
};
e.prototype.checkOutSchool = function(t) {
if ("0" == t) return !0;
for (var e = t.split("|"), o = e.length - 1, i = e[o], n = 0, r = 0; r < o; r++) this.judgeSkillLevel(e[r]) && n++;
if (0 == i) {
if (n == o) return !0;
} else if (i <= n) return !0;
return !1;
};
e.prototype.getOutSchoolNum = function() {
for (var t = 0, e = p.RoleOtherInfo.outSchoolAy, o = 0; o < e.length; o++) 10 != e[o] && 11 != e[o] && (t += 1);
return t;
};
e.prototype.judgeSkillLevel = function(t) {
var e, o = t.split(","), i = !1;
switch (parseInt(o[0])) {
case 4:
var n = this.getOutSchoolNum(), r = s.getConstByID(76), a = parseInt(o[2]) + parseInt(r) * n;
d.SkillTable.getSkillLevel(o[1]) >= a && (i = !0);
break;

case 8:
var l = this.getOutSchoolNum(), c = s.getConstByID(76), p = parseInt(o[2]) + parseInt(c) * l;
d.SkillTable.getSkillLevel(o[1]) < p && (i = !0);
break;

case 33:
(null === (e = this.goodEvilUtil) || void 0 === e ? void 0 : e.getMyPrestigeLv()) >= parseInt(o[2]) && (i = !0);
}
return i;
};
e.prototype.getSchoolTask = function() {
return this.taskMap;
};
e.prototype.getJudgeTask = function() {
return this.judgeTask;
};
e.prototype.checkTaskIsClear = function(t, e) {
void 0 === e && (e = 0);
var o = [];
switch (e) {
case 0:
t && t.clear_task.length > 0 && (o = t.clear_task);
break;

case 1:
t && t.baishi_cleartask.length > 0 && (o = t.baishi_cleartask);
}
for (var i = 0; i < o.length; i++) if (a.RoleBaseInfo.finishTaskObj.hasOwnProperty(parseInt(o[i]))) {
_.BrushNpcModel.clearCompletionEvent(o[i]);
delete a.RoleBaseInfo.finishTaskObj[parseInt(o[i])];
} else if (a.RoleBaseInfo.requireTaskObj.hasOwnProperty(parseInt(o[i]))) {
_.BrushNpcModel.clearReceiveTask(o[i]);
delete a.RoleBaseInfo.requireTaskObj[parseInt(o[i])];
var n = a.RoleBaseInfo.taskOrder.indexOf(parseInt(o[i]));
n >= 0 && a.RoleBaseInfo.taskOrder.splice(n, 1);
}
o.length > 0 && _.BrushNpcModel.deleteTaskDatas(o);
if (o.length > 0) {
var r = JSON.stringify(a.RoleBaseInfo.finishTaskObj);
S.LocalStorageMgr.setItem(a.RoleBaseInfo.roleID + "$#&A", r);
}
};
return e;
}();
o.MasterModel = new M();
cc._RF.pop();
}, {
"../../scripts3/gamescenes3/maputils3/GoodEvilUtil": void 0,
"../../scripts3/mgrs3/GoodEvilMgr": void 0,
"../../scripts3/model3/MapBoxModel": void 0,
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/LocalStorageMgr": "LocalStorageMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"./BrushNpcModel": "BrushNpcModel",
"./IntimacyModel": "IntimacyModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./SkillTable": "SkillTable",
"./UserModel": "UserModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],