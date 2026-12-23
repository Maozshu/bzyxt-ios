SkillUpgradeModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0320a4VRAZCHqTqKG7Unkla", "SkillUpgradeModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SkillUpgradeModel = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../gameconfigs/GlobalData"), r = t("../gameconfigs/LangMgr"), a = t("../battlesystem/SkillTypes"), s = t("../core/events/MessageCenter"), l = t("../gui/uicomponents/Alert"), c = t("../net/HttpConst"), p = t("../utils/EvName"), h = t("./FishingModel"), u = t("./RoleOtherInfo"), f = t("./SkillTable"), d = t("./NonBattleBuffModel"), g = t("../mgrs/BundleMgr"), m = t("../core/ui/mgrs/PopUpMgr"), y = t("../mgrs/LayerMgr"), v = t("./IceBedModel"), _ = t("../net/NetMgr"), S = t("./vos/RoleBaseInfo"), M = t("./MarryModel"), I = t("../mgrs/TimeMgr"), E = t("./RumorModel"), T = t("./CrossServiceModel"), b = t("./vos/PlayerInfo"), C = t("../utils/SkillUtils"), A = t("./SkillModel"), k = t("./UserModel"), N = t("./InventoryDB"), R = t("./IntimacyModel"), D = t("./JinmaiModel"), P = t("./InventoryModel"), O = t("./StoreModel"), B = t("./SchoolSquareModel"), w = t("./HangUpModel"), L = t("../utils/MadUtilsTS"), U = function() {
function e() {
this.hyTime = 0;
this.useItemId = 0;
this.skillQueue = [];
this.selectId = 0;
this.endTipStr = "";
this.startTimestamp = 0;
this.skill2Upgrade = 0;
this.breakQueue = [];
this.costArr = {};
this.breaking = !1;
this.breakType = 0;
this.breakData = {};
this.doneList = [];
this.isBreaking = !1;
this.isIceBed = 0;
this.isSchoolLiang = 0;
this.isLiangType = 0;
this.lgObj = {};
this.hyTime = 0;
this.useItemId = 0;
this.skillQueue = [];
this.breakQueue = [];
this.selectId = 0;
this.endTipStr = "";
this.startTimestamp = 0;
this.skill2Upgrade = 0;
this.costArr = {};
this.breaking = !1;
this.breakType = 0;
this.breakData = {};
this.doneList = [];
this.isBreaking = !1;
this.isIceBed = 0;
this.isSchoolLiang = 0;
}
e.prototype.init = function() {
var e = this;
s.MessageCenter.on(c.HttpConst.BEGIN_LIANGONG, function(o, n) {
if (1 == n.eRet || 2 == n.eRet) {
e.skill2Upgrade = n.skillID;
e.startTimestamp = n.beginTime;
I.TimeMgr.sserverT = n.beginTime;
I.TimeMgr.startTime = Date.now();
e.hyTime = 1e3 * n.hanyusuiTime;
d.NonBattleBuffModel.setBufferCostStartTime(n.hanyusuiTime, n.beginTime);
if (n.hasOwnProperty("isCollective")) if (0 == n.isCollective) if (2 == e.isSchoolLiang) {
s.MessageCenter.dispatch(p.EvName.CLOSE_SCHOOL_LIAN_GONG_UI);
var a = {
_isTrainingMp: !0
};
g.default.prefabs.load("comUI/LiangongUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
m.PopUpMgr.addPopUp(o, y.LayerMgr.popUpLayer);
var i = o.addComponent("LiangongUI");
i.setData(a);
i.setLabelTitle(r.getText(263));
});
} else if (1 != e.isSchoolLiang) {
var c = {
_isTrainingMp: !0
};
g.default.prefabs.load("comUI/LiangongUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
m.PopUpMgr.addPopUp(o, y.LayerMgr.popUpLayer);
var i = o.addComponent("LiangongUI");
i.setData(c);
i.setLabelTitle(r.getText(263));
});
Promise.resolve().then(function() {
return t("../../scripts3/model3/PopGiftModel");
}).then(function(t) {
t.PopGiftModel.setHomeDataUI(n);
});
} else s.MessageCenter.dispatch(p.EvName.START_SKILL_TRAINING); else {
B.SchoolSquareModel.isCollective = n.isCollective;
s.MessageCenter.dispatch(p.EvName.CLOSE_LIAN_GONG_UI);
if (2 != e.isSchoolLiang) {
g.default.prefabs.load("menpai/MenpaiSquareXiulian", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
m.PopUpMgr.addPopUp(o, y.LayerMgr.popDownLayer, 0);
o.addComponent("SchoolLiangongUI").setData({
_isTrainingMp: !0
});
});
Promise.resolve().then(function() {
return t("../../scripts3/model3/PopGiftModel");
}).then(function(t) {
t.PopGiftModel.setHomeDataUI(n);
});
} else s.MessageCenter.dispatch(p.EvName.START_SKILL_TRAINING);
} else s.MessageCenter.dispatch(p.EvName.START_SKILL_TRAINING);
} else if (3 == n.eRet) {
var h = i.getItem(n.skillID, "skill");
l.default.show(r.getText(423).replace(/\[68\]/, r.getText(h.Name)));
}
}, this);
s.MessageCenter.on(c.HttpConst.END_LIANGONG, function(t, o) {
e.isLiangType = 0;
e.skill2Upgrade = 0;
e.lgObj = {};
u.RoleOtherInfo.gengudanTime = o.genguTime;
d.NonBattleBuffModel.setBufferTotalTime(o.hanyusuiTime);
h.FishingModel.setAutoStartHung(o);
o.hasOwnProperty("isSchoolAward") && (B.SchoolSquareModel.isSchoolAward = o.isSchoolAward);
o.hasOwnProperty("isCollective") && (B.SchoolSquareModel.isCollective = o.isCollective);
if (0 != e.endTipStr.length) {
if (o.hasOwnProperty("skillArr") && o.skillArr.length) {
cc.log("=========修炼队列开启下一个练功==========");
e.skillQueue = o.skillArr;
e.start(o.skillArr[0], B.SchoolSquareModel.isCollective);
} else {
e.skillQueue = [];
if (o.hasOwnProperty("skillid")) {
cc.log("=======关闭练功=2========");
s.MessageCenter.dispatch(p.EvName.END_SKILL_TRAINING_CLOSR, o.skillid);
}
}
s.MessageCenter.dispatch(p.EvName.SELECT_QUEUE_SKILL);
} else {
B.SchoolSquareModel.isCollective = 0;
cc.log("=======关闭练功=1========");
s.MessageCenter.dispatch(p.EvName.END_SKILL_TRAINING, !0);
}
}, this);
s.MessageCenter.on(c.HttpConst.VIGOR_UPGSKILL, function(t, e) {
s.MessageCenter.dispatch(p.EvName.REFRESH_VIGORS, e.vigor);
l.default.show(r.getText(3259).replace(/\[1\]/, f.SkillTable.getSkillLevel(e.skillID)));
}, this);
s.MessageCenter.on(c.HttpConst.CHOOSE_FIX_DAN, function(e, o) {
s.MessageCenter.dispatch(p.EvName.USE_NEW_ITEM_EVENT, o);
if (1 == o.eRet) {
s.MessageCenter.dispatch(p.EvName.SKILL_ITEM_USE_EVENT, {});
Promise.resolve().then(function() {
return t("../../scripts3/model3/PopGiftModel");
}).then(function(t) {
t.PopGiftModel.setHomeDataUI(o);
});
}
}, this);
s.MessageCenter.on(c.HttpConst.BEGIN_LIST, function(t, o) {
if (1 == o.eRet) {
e.skillQueue = o.skill;
cc.director.once(cc.Director.EVENT_AFTER_DRAW, function() {
var t = {
pathName: "skillsUI/OnhookQueueUI",
scriptName: "OnhookQueueUI"
};
g.default.promiseLoad("comUI/ONhookBgUI", t, function(e) {
var o = cc.instantiate(e);
m.PopUpMgr.addPopUp(o, y.LayerMgr.popUpLayer);
var i = o.addComponent("OnhookQueueBgUI");
i.setData(t);
i.setLabelTitle(r.getText(3945));
});
});
}
}, this);
s.MessageCenter.on(c.HttpConst.IMPLANTATION, function(t, o) {
if (1 == o.eRet) {
e.skillQueue.push(e.selectId);
s.MessageCenter.dispatch(p.EvName.SELECT_QUEUE_SKILL);
} else 6 == o.eRet ? l.default.show(r.getText(4239)) : l.default.show(r.getText(3954));
}, this);
s.MessageCenter.on(c.HttpConst.REMOVE_MARTIAL, function(t, o) {
if (1 == o.eRet) {
var i = e.skillQueue;
i.indexOf(e.selectId) >= 0 && e.skillQueue.splice(i.indexOf(e.selectId), 1);
s.MessageCenter.dispatch(p.EvName.SELECT_QUEUE_SKILL);
}
}, this);
s.MessageCenter.on(c.HttpConst.ADD_BREAK_QUEUE, function(t, o) {
1 == o.eRet && e.updateBreakQueueData(o.qr);
}, this);
s.MessageCenter.on(c.HttpConst.REMOVE_BREAK_QUEUE, function(t, o) {
1 == o.eRet && e.updateBreakQueueData(o.qr);
});
s.MessageCenter.on(c.HttpConst.GOLD_BREAK_CUR_SKILL, function(t, o) {
if (1 == o.eRet) {
e.updateBreakQueueData(o.qr, !0);
var i = setTimeout(function() {
clearTimeout(i);
s.MessageCenter.dispatch(p.EvName.REFRESH_BREAK_STATE);
}, 100);
} else 9 == o.eRet && l.default.show(r.getText(8102));
});
s.MessageCenter.on(c.HttpConst.GOLD_BREAK_ALL_SKILL, function(t, o) {
if (1 == o.eRet) {
e.updateBreakQueueData(o.qr, !0);
var i = setTimeout(function() {
clearTimeout(i);
s.MessageCenter.dispatch(p.EvName.REFRESH_BREAK_STATE);
}, 100);
} else 10 == o.eRet && l.default.show(r.getText(8102));
});
s.MessageCenter.on(c.HttpConst.BATCH_BREAK_BY_GOLD, function(o, i) {
if (1 == i.eRet) {
m.PopUpMgr.cleanup();
var n = {
wife: e.breakType > 1,
data: e.onFinishBreakQueue(i)
};
g.default.prefabs.load("comUI/BreakEndUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
m.PopUpMgr.addPopUp(o, y.LayerMgr.popUpLayer);
var i = o.addComponent("BreakEndUI");
i.setData(n);
i.setLabelTitle("");
});
Promise.resolve().then(function() {
return t("../../scripts3/model3/PopGiftModel");
}).then(function(t) {
t.PopGiftModel.setHomeDataUI(i);
});
} else 11 == i.eRet && O.StoreModel.openChargeList();
}, this);
s.MessageCenter.on(c.HttpConst.BEGIN_HOOK_BREAK_LIST, function(t, o) {
if (1 == o.eRet) {
var i = o.qr;
e.updateBreakQueueData(i);
e.breakData = i;
m.PopUpMgr.cleanup();
var n = {
pathName: "comUI/ONHookUI",
scriptName: "BreakQueueUI",
wife: e.breakType > 1
};
g.default.promiseLoad("comUI/ONhookBgUI", n, function(t) {
var e = cc.instantiate(t);
m.PopUpMgr.addPopUp(e, y.LayerMgr.popUpLayer);
var o = e.addComponent("BreakBgUI");
o.setData(n);
o.setLabelTitle(r.getText(263));
});
}
}, this);
s.MessageCenter.on(c.HttpConst.STOP_BREAK_LIST, function(t, o) {
if (1 == o.eRet) if (o.qr.f) e.updateBreakQueueData(o.qr); else {
e.breakData = {};
s.MessageCenter.dispatch(p.EvName.ON_HOOK_BG_CLOSE);
1 == e.breakType && g.default.prefabs.load("home/MainMenuUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("MainMenuUI").setData({
tag: 2,
tag1: 1
});
m.PopUpMgr.addPopUp(o, y.LayerMgr.popUpLayer);
});
e.breakQueue = [];
e.doneList = [];
e.costArr = {};
e.breaking = !1;
e.breakType = 0;
}
});
s.MessageCenter.on(c.HttpConst.REFRESH_HOOK_BREAK_LIST, function(t, o) {
if (1 == o.eRet) {
e.updateBreakQueueData(o.qr, !0);
var i = setTimeout(function() {
clearTimeout(i);
s.MessageCenter.dispatch(p.EvName.REFRESH_BREAK_STATE);
}, 100);
}
});
s.MessageCenter.on(c.HttpConst.QUEUE_CHECK_BREAK, function(t, o) {
if (1 == o.eRet) {
k.UserModel.entity.totalGameTime.gameTime = o.gTime;
k.UserModel.entity.hunger.remaining = o.hg;
k.UserModel.entity.numStuffed = o.hgtimes;
e.onFinishBreakQueue(o);
e.updateUseItemNum(o);
}
});
};
e.prototype.start = function(t, e) {
void 0 === e && (e = 0);
var o = b.playerInfo.entity, i = {
skillID: t,
hg: o.hunger.remaining,
gTime: o.totalGameTime.gameTime,
hgtimes: o.numStuffed,
flag: v.IceBedModel.getIceBed(),
isCollective: e
};
T.CrossServiceModel.needLocalUrlAndPort(function() {
_.NetMgr.http.sendRequest(c.HttpConst.BEGIN_LIANGONG, i);
});
};
e.prototype.reqConvVigors2SkillLv = function(t) {
var e = {
skillID: t,
flag: v.IceBedModel.getIceBed()
};
_.NetMgr.http.sendRequest(c.HttpConst.VIGOR_UPGSKILL, e);
};
e.prototype.end = function(t) {
var e = b.playerInfo.entity;
T.CrossServiceModel.needLocalUrlAndPort(function() {
_.NetMgr.http.sendRequest(c.HttpConst.END_LIANGONG, {
hglmt: e.hunger.limit,
speed: e.hungerConsumingSpeed.finalValue,
auto: t
});
});
};
e.prototype.getSkillTopLevel = function(t) {
return Math.floor(f.SkillTable.getSkillLevel(f.SkillTable.getBaseSkillID(t)) + b.playerInfo.entity.perception.getRawValue() / i.getConstByID("34"));
};
e.prototype.getLGCost = function(t, e, o) {
o > 200 && (o = 200);
var i = this.getTrainingCoe(o);
return Math.floor(t * e * i);
};
e.prototype.getTrainingCoe = function(t) {
t > 200 && (t = 200);
var e = 1 - (t + 10 * b.playerInfo.entity.skillUpgCostRd.finalValue) / i.getConstByID("16");
e < .1 && (e = .1);
return e;
};
e.prototype.getUpgrdSpeed = function(t, e, o) {
void 0 === t && (t = !0);
void 0 === e && (e = !0);
void 0 === o && (o = !0);
void 0 === t && (t = !0);
void 0 === e && (e = !0);
void 0 === o && (o = !0);
var n = 0;
t && S.RoleBaseInfo.isvip && (n = i.getConstByID("200"));
var r = d.NonBattleBuffModel.getStatus(1043);
!o && r && d.NonBattleBuffModel.removeStatus(r);
var a = 1 + .01 * (d.NonBattleBuffModel.speedBonus + v.IceBedModel.getIceBedSp() + n);
!o && r && d.NonBattleBuffModel.addStatus(r);
var s = this.getGengu(!e);
return i.getConstByID("12") * (1 + s / i.getConstByID("13")) * a;
};
e.prototype.getGengu = function(t) {
void 0 === t && (t = !1);
t || (t = !1);
var e = 0, o = M.MarryModel.cycleData, i = f.SkillTable.getSkillLevel(8);
if (!t && u.RoleOtherInfo.gengudanTime > 0) {
if (o.length > 0) {
for (var n = 0; n < 4; ++n) e += o[8][n] - o[4][n];
e += o[7][2] + o[4][2];
}
e += S.RoleBaseInfo.bone;
e += S.RoleBaseInfo.armStrong;
e += S.RoleBaseInfo.shenFa;
e += S.RoleBaseInfo.understanding;
e -= 30;
e += Math.floor(.1 * i);
} else e = (o.length > 0 ? o[8][2] + o[7][2] : 0) + S.RoleBaseInfo.bone + Math.floor(.1 * i);
return e;
};
e.prototype.popUpSitDown = function() {
f.SkillTable.getSkillsByType(a.NEIGONG).length <= 1 ? l.default.show(r.getText(414)) : b.playerInfo.entity.hunger.remaining <= 0 ? l.default.show(r.getText(386)) : b.playerInfo.entity.mpTrainedBonus.baseValue >= C.SkillUtils.getMaxNGBonus() ? l.default.show(r.getText(1)) : cc.director.once(cc.Director.EVENT_AFTER_DRAW, function() {
var t = {
pathName: "comUI/ONHookUI",
scriptName: "DazuoUI"
};
g.default.promiseLoad("comUI/ONhookBgUI", t, function(e) {
var o = cc.instantiate(e);
m.PopUpMgr.addPopUp(o, y.LayerMgr.popUpLayer);
var i = o.addComponent("DazuoBgUI");
i.setData(t);
i.setLabelTitle(r.getText(263));
});
});
};
e.prototype.popUpSkillList = function(t, e) {
void 0 === t && (t = 0);
void 0 === e && (e = 1);
this.isIceBed = t;
this.isLiangType = e;
if (I.TimeMgr.getSTimestamp() < S.RoleBaseInfo.saveTime) l.default.show("Incorrect timestamp! 时间不正确! 请调回正常时间。"); else if (b.playerInfo.entity.hunger.remaining <= 0) l.default.show(r.getText(386)); else {
var o = [];
for (var a in f.SkillTable.dic) {
var s = i.getItem(a, "skill");
if (!A.SkillModel.isSkillReplaced(a) && 1 != s.Type && 3 != s.Type && 1 != s.Type1 && 3 != s.Type1) {
var c = parseInt(a), p = {};
p.id = c;
p.lv = f.SkillTable.getSkillLevel(a);
if (!(p.lv >= n.maxSkillLevel)) {
var h = i.getItem(p.lv, "level"), u = f.SkillTable.getQualitySkillCoefficient(s, a);
p.pgr = Math.floor(f.SkillTable.dic[a].pgr / (h.SkillPotential * u) * 100);
p.n2b = 1 == h.NeedBreak && f.SkillTable.dic[a].brlv < p.lv || p.lv >= 99 && p.lv > f.SkillTable.dic[a].brlv + 10;
p.full = p.lv >= this.getSkillTopLevel(p.id);
o.push(p);
}
}
}
if (o.length <= 0) l.default.show(r.getText(439)); else {
o.sort(function(t, e) {
return t.n2b || t.full ? e.n2b || e.full ? t.full && e.n2b ? -1 : t.n2b && e.full ? 1 : 0 : 1 : -1;
});
var d = {
type: 0,
datas: o
};
this.showListUI(d);
}
}
};
e.prototype.onSelectSkill = function(t) {
if (I.TimeMgr.getSTimestamp() < S.RoleBaseInfo.saveTime) l.default.show("Incorrect timestamp! 时间不正确! 请调回正常时间。"); else if (b.playerInfo.entity.hunger.remaining <= 0) l.default.show(r.getText(386)); else {
var e = i.getItem(t.id, "skill");
if (A.SkillModel.isSkillReplaced(t.id)) l.default.show(r.getText(439)); else if (1 != e.Type && 3 != e.Type && 1 != e.Type1 && 3 != e.Type1) if (f.SkillTable.getSkillLevel(t.id) >= n.maxSkillLevel) l.default.show(r.getText(439)); else if (t.n2b) {
e = i.getItem(t.id, "skill");
l.default.show(r.getText(423).replace(/\[68\]/, r.getText(e.Name)));
} else if (t.full) {
var o = f.SkillTable.getBaseSkillID(t.id), a = i.getItem(o, "skill");
l.default.show(r.getText(265).replace(/\[\]/, r.getText(a.Name)));
} else {
s.MessageCenter.dispatch(p.EvName.CLOSE_SKILL_CHOOSE_UI);
if (2 == this.isLiangType) {
M.MarryModel.bedLevel > 0 ? v.IceBedModel.setIceBed(1) : v.IceBedModel.setIceBed(0);
B.SchoolSquareModel.isCollective = 1;
this.start(t.id, 1);
} else {
v.IceBedModel.setIceBed(this.isIceBed);
this.start(t.id, 0);
}
} else l.default.show(r.getText(439));
}
};
e.prototype.popUpWifeBreakList = function() {
if (b.playerInfo.entity.hunger.remaining <= 0) l.default.show(r.getText(386)); else {
var t = [];
for (var e in f.SkillTable.dic) {
var o = i.getItem(e, "skill");
if (!A.SkillModel.isSkillReplaced(e) && 3 != o.Type1 && 1 != o.Type) {
var n = parseInt(e), a = {};
a.id = n;
a.lv = f.SkillTable.getSkillLevel(e);
var s = 1 == i.getItem(a.lv, "level").NeedBreak && f.SkillTable.dic[e].brlv < a.lv || a.lv >= 99 && a.lv > f.SkillTable.dic[e].brlv + 10, c = a.lv >= 99 && a.lv > f.SkillTable.dic[e].brlv + 10;
if (s || c) {
a.selected = !1;
t.push(a);
}
}
}
if (t.length <= 0) l.default.show(r.getText(443)); else {
t.sort(function(t, e) {
return t.lv < e.lv ? -1 : t.lv > e.lv ? 1 : 0;
});
var p = {
type: 4,
datas: t
};
this.showBreakListUI(p);
}
}
};
e.prototype.popUpBreakSkillList = function() {
if (b.playerInfo.entity.hunger.remaining <= 0) l.default.show(r.getText(386)); else {
var t = [];
for (var e in f.SkillTable.dic) {
var o = i.getItem(e, "skill");
if (!(3 == o.Type1 || 1 == o.Type || 0 != o.Replace && f.SkillTable.getSkillLevel(o.Replace) > 0)) {
var n = parseInt(e), a = {};
a.id = n;
a.lv = f.SkillTable.getSkillLevel(e);
var s = 1 == i.getItem(a.lv, "level").NeedBreak && f.SkillTable.dic[e].brlv < a.lv || a.lv >= 99 && a.lv > f.SkillTable.dic[e].brlv + 10, c = a.lv >= 99 && a.lv > f.SkillTable.dic[e].brlv + 10;
if (s || c) {
a.selected = !1;
t.push(a);
}
}
}
if (t.length <= 0) l.default.show(r.getText(443)); else {
t.sort(function(t, e) {
return t.lv < e.lv ? -1 : t.lv > e.lv ? 1 : 0;
});
var p = {
type: 1,
datas: t
};
this.showBreakListUI(p);
}
}
};
e.prototype.getBreakQueueAy = function() {
var t = [];
for (var e in f.SkillTable.dic) {
var n = i.getItem(e, "skill");
if (!(3 == n.Type1 || 1 == n.Type || A.SkillModel.isSkillReplaced(e) || o.SkillUpgradeModel.breakQueue.indexOf(parseInt(e)) >= 0)) {
var r = parseInt(e), a = {};
a.id = r;
a.lv = f.SkillTable.getSkillLevel(e);
var s = 1 == i.getSkillLvData(a.lv).NeedBreak && f.SkillTable.dic[e].brlv < a.lv, l = a.lv >= 99 && a.lv > f.SkillTable.dic[e].brlv + 10;
if (s || l) {
a.selected = !1;
a.on = !1;
t.push(a);
}
}
}
t.sort(function(t, e) {
return t.lv < e.lv ? -1 : t.lv > e.lv ? 1 : 0;
});
return t;
};
e.prototype.useItemUpgradeSkillList = function(t) {
if (!T.CrossServiceModel.isEnterCrossServer()) {
this.useItemId = t;
var e = [];
for (var o in f.SkillTable.dic) {
var a = i.getItem(o, "skill");
if (!A.SkillModel.isSkillReplaced(o) && 1 != a.Type && 3 != a.Type && 1 != a.Type1 && 3 != a.Type1) {
var s = parseInt(o), c = {};
c.id = s;
c.lv = f.SkillTable.getSkillLevel(o);
if (!(c.lv >= n.maxSkillLevel)) {
var p = i.getItem(c.lv, "level"), h = f.SkillTable.getQualitySkillCoefficient(a, o);
c.pgr = Math.floor(f.SkillTable.dic[o].pgr / (p.SkillPotential * h) * 100);
c.n2b = 1 == p.NeedBreak && f.SkillTable.dic[o].brlv < c.lv || c.lv >= 99 && c.lv > f.SkillTable.dic[o].brlv + 10;
c.full = c.lv >= this.getSkillTopLevel(c.id);
c.itemId = t;
e.push(c);
}
}
}
if (e.length <= 0) l.default.show(r.getText(439)); else {
e.sort(function(t, e) {
return t.n2b || t.full ? e.n2b || e.full ? t.full && e.n2b ? -1 : t.n2b && e.full ? 1 : 0 : 1 : -1;
});
var u = {
type: 2,
datas: e
};
this.showListUI(u);
}
}
};
e.prototype.usedItemUpgradeSkill = function(t, e, o) {
_.NetMgr.http.sendReqWithMask(c.HttpConst.CHOOSE_FIX_DAN, {
skillID: t,
propID: e,
propNum: o
});
};
e.prototype.showOnhookQueueUI = function() {
this.reqSkillQueue();
};
e.prototype.getSkillNeedTime = function(t) {
for (var e = f.SkillTable.getSkillItem(t), o = this.getUpgrdSpeed(), r = n.maxSkillLevel, a = this.getSkillTopLevel(t), s = 0, l = e.lv; ;l++) if (1 == i.getItem(l, "level").NeedBreak && e.brlv < l) {
s = l;
break;
}
var c = Math.min(r, a), p = Math.min(c, s), h = this.getCostExpTime(t, e, p), u = Math.ceil(h / o);
cc.log("时间-" + u);
return E.RumorModel.showSecondTime(u);
};
e.prototype.getSkillNeedTimeNumbers = function(t) {
for (var e = f.SkillTable.getSkillItem(t), o = this.getUpgrdSpeed(), r = n.maxSkillLevel, a = this.getSkillTopLevel(t), s = 0, l = e.lv; ;l++) if (1 == i.getItem(l, "level").NeedBreak && e.brlv < l) {
s = l;
break;
}
var c = Math.min(r, a), p = Math.min(c, s), h = this.getCostExpTime(t, e, p), u = Math.floor(h / o);
cc.log("时间-" + u);
return u;
};
e.prototype.getCostExpTime = function(t, e, o) {
for (var n = e.lv, r = e.pgr, a = 0, s = n; s < o; s++) {
var l = i.getItem(t, "skill"), c = i.getItem(s, "level"), p = f.SkillTable.getQualitySkillCoefficient(l, t);
a += Math.floor(c.SkillPotential * p);
}
return a - r;
};
e.prototype.reqSkillQueue = function() {
_.NetMgr.http.sendRequest(c.HttpConst.BEGIN_LIST, {});
};
e.prototype.startBreakQueue = function(t, e) {
this.breakType = e;
this.breaking = t;
g.default.prefabs.load("skillsUI/BreakQueueUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
m.PopUpMgr.addPopUp(o, y.LayerMgr.popUpLayer);
o.addComponent("QueuePage");
});
};
e.prototype.reqBeginBreakQueue = function() {
var t = [], e = this.breakQueue, o = this.costArr;
if (e.length <= 0) l.default.show(r.getText(7397)); else {
for (var i = 0; i < e.length; i++) {
var n = {};
n.id = e[i];
n.lv = f.SkillTable.getSkillLevel(e[i]);
n.num = o[e[i]] > 0 ? o[e[i]] : 0;
t.push(n);
}
var a = k.UserModel.entity, s = {
skills: t,
type: this.breakType,
hg: a.hunger.remaining,
gTime: a.totalGameTime.gameTime,
hgtimes: a.numStuffed
};
_.NetMgr.http.sendReqWithMask(c.HttpConst.BEGIN_HOOK_BREAK_LIST, s);
}
};
e.prototype.locJoinQueue = function(t) {
var e = o.SkillUpgradeModel.breakQueue, n = i.getConstByID(287);
if (e.length >= n) l.default.show(r.getText(7391)); else {
for (var a = f.SkillTable.dic[t].brlv, c = o.SkillUpgradeModel.calBreakTime(a, this.breakType), h = 0; h < e.length; h++) {
a = f.SkillTable.dic[e[h]].brlv;
c += o.SkillUpgradeModel.calBreakTime(a, this.breakType);
}
this.breakQueue.push(t);
this.selectId = t;
s.MessageCenter.dispatch(p.EvName.ADD_BREAK_QUEUE, {
time: c
});
}
};
e.prototype.locRemoveQueue = function(t) {
var e = o.SkillUpgradeModel.breakQueue;
if (e.length <= 0) cc.log("出错了，列表还没东西呢"); else {
var i = o.SkillUpgradeModel.costArr, n = f.SkillTable.dic[t].brlv, r = e.indexOf(t);
if (!(r >= 0)) {
cc.log("发生甚么事了，列表里可没有这个技能啊");
return;
}
e.splice(r, 1);
i[t] = 0;
for (var a = 0, l = 0; l < e.length; l++) {
n = f.SkillTable.dic[e[l]].brlv;
a += o.SkillUpgradeModel.calBreakTime(n, this.breakType);
}
this.selectId = t;
s.MessageCenter.dispatch(p.EvName.ADD_BREAK_QUEUE, {
time: a
});
}
};
e.prototype.addSkillBreakRate = function(t) {
this.costArr[this.selectId] ? this.costArr[this.selectId] += t : this.costArr[this.selectId] = t;
s.MessageCenter.dispatch(p.EvName.USE_BREAK_ITEM);
};
e.prototype.refreshCostArr = function() {
cc.log("道具使用情况");
cc.log("-------刷新前-------");
for (var t in this.costArr) cc.log("skillID:" + t + "  costNum:" + this.costArr[t]);
if (!this.breaking) {
this.breakQueue = [];
this.breakType = 0;
this.breakData = {};
this.costArr = {};
}
var e = this.breakQueue;
for (var t in this.costArr) e.indexOf(parseInt(t)) < 0 && (this.costArr[t] = 0);
cc.log("-------刷新后-------");
for (var t in this.costArr) cc.log("skillID:" + t + "  costNum:" + this.costArr[t]);
};
e.prototype.reqRemoveList = function(t) {
this.selectId = t;
_.NetMgr.http.sendReqWithMask(c.HttpConst.REMOVE_MARTIAL, {
MartialID: t
});
};
e.prototype.reqRefreshQueueData = function() {
_.NetMgr.http.sendReqWithMask(c.HttpConst.REFRESH_HOOK_BREAK_LIST);
};
e.prototype.reqJoinQueue = function(t) {
if (this.skillQueue.length >= 3) l.default.show(r.getText(4236)); else {
for (var e = this.skillQueue, o = this.estimateTime(e), i = 0, n = 0; n < o.length; n++) i += o[n];
if (i > 28800) l.default.show(r.getText(3954)); else {
this.selectId = t;
_.NetMgr.http.sendReqWithMask(c.HttpConst.IMPLANTATION, {
MartialID: t
});
}
}
};
e.prototype.reqRemoveQueue = function(t) {
this.selectId = t;
_.NetMgr.http.sendReqWithMask(c.HttpConst.REMOVE_BREAK_QUEUE, {
skillId: t,
type: this.breakType
});
};
e.prototype.reqJoinBreakQueue = function(t) {
var e = this.breakQueue, o = i.getConstByID(287);
if (e.length >= o) l.default.show(r.getText(7391)); else {
var n = this.costArr[t] ? this.costArr[t] : 0, a = f.SkillTable.dic[t].lv;
this.selectId = t;
_.NetMgr.http.sendReqWithMask(c.HttpConst.ADD_BREAK_QUEUE, {
skillId: t,
skillLv: a,
num: n,
type: this.breakType
});
}
};
e.prototype.reqQuitBreakQueue = function() {
_.NetMgr.http.sendReqWithMask(c.HttpConst.STOP_BREAK_LIST, {
type: this.breakType
});
};
e.prototype.reqAccBreakQueue = function(t) {
0 == t ? _.NetMgr.http.sendReqWithMask(c.HttpConst.GOLD_BREAK_CUR_SKILL, {
skillId: this.breakData.qcs,
type: this.breakType
}) : _.NetMgr.http.sendReqWithMask(c.HttpConst.GOLD_BREAK_ALL_SKILL, {
type: this.breakType
});
};
e.prototype.reqBatchBreak = function(t, e) {
this.breakType = e ? 2 : 1;
if (!(t.length <= 0)) {
for (var o = 0, n = i.getConstByID("39"), a = f.SkillTable.dic, s = 0; s < t.length; s++) o += n * (a[t[s]].brlv < 99 ? 99 : a[t[s]].brlv + 10) + 1;
var p = r.getText(7477) + o, h = r.getText(7480);
l.default.show(h, [ {
name: r.getText(332),
flag: 0
}, {
name: r.getText(333),
flag: 1
} ], function(e) {
0 == e && _.NetMgr.http.sendReqWithMask(c.HttpConst.BATCH_BREAK_BY_GOLD, {
skills: t,
gold: o
});
}, p);
}
};
e.prototype.getSkillQueueAy = function() {
for (var t = [], e = this.skillQueue, o = this.lgObj, r = 0; r < e.length; r++) {
var a = i.getItem(e[r], "skill"), s = {};
s.id = e[r];
s.lv = f.SkillTable.getSkillLevel(e[r]);
var l = i.getItem(s.lv, "level"), c = f.SkillTable.getQualitySkillCoefficient(a, e[r]);
s.pgr = Math.floor(f.SkillTable.dic[s.id].pgr / (l.SkillPotential * c) * 100);
if (o.hasOwnProperty("id") && o.id == e[r]) {
s.lv = o.lv;
l = i.getItem(o.lv, "level");
s.pgr = Math.floor(o.prg / (l.SkillPotential * c) * 100);
}
s.n2b = !1;
s.full = !1;
s.on = !1;
t.push(s);
}
var p = [];
for (var h in f.SkillTable.dic) {
var u = i.getItem(h, "skill");
if (!A.SkillModel.isSkillReplaced(h) && 1 != u.Type && 3 != u.Type && 1 != u.Type1 && 3 != u.Type1) {
var d = parseInt(h), g = {};
g.id = d;
g.lv = f.SkillTable.getSkillLevel(h);
if (!(g.lv >= n.maxSkillLevel)) {
var m = i.getItem(g.lv, "level");
c = f.SkillTable.getQualitySkillCoefficient(u, h);
g.pgr = Math.floor(f.SkillTable.dic[h].pgr / (m.SkillPotential * c) * 100);
g.n2b = 1 == m.NeedBreak && f.SkillTable.dic[h].brlv < g.lv || g.lv >= 99 && g.lv > f.SkillTable.dic[h].brlv + 10;
g.full = g.lv >= this.getSkillTopLevel(g.id);
g.on = !1;
!g.n2b && !g.full && this.skillQueue.indexOf(g.id) < 0 && p.push(g);
}
}
}
p = L.MadUtilsTS.getSkillSort(p);
return t.concat(p);
};
e.prototype.autoEndTrain = function(t) {
this.endTipStr = t;
this.end(1);
};
e.prototype.handEndTrain = function() {
this.endTipStr = "";
this.end(0);
};
e.prototype.getOtherEestimateTime = function(t) {
var e = [], o = this.hyTime, i = 0;
S.RoleBaseInfo.endMonthCardTime > I.TimeMgr.getSTimestamp() && (i = Math.ceil(.001 * (S.RoleBaseInfo.endMonthCardTime - I.TimeMgr.getSTimestamp())));
if (d.NonBattleBuffModel.tbbByID.hasOwnProperty(1043)) {
var n = d.NonBattleBuffModel.tbbByID[1043].startTimestamp;
(o -= I.TimeMgr.getSTimestamp() - n) < 0 && (o = 0);
}
for (var r = u.RoleOtherInfo.gengudanTime, a = this.skillQueue, s = 0; s < a.length; ++s) {
var l = a[s], c = this.calUpgTime(l, o, r, i);
e.push(c);
(o -= Math.floor(1e3 * c)) < 0 && (o = 0);
(r -= c) < 0 && (r = 0);
(i -= c) < 0 && (i = 0);
}
var p = this.calUpgTime(t, o, r, i);
e.push(p);
return E.RumorModel.showSecondTime(e[e.length - 1]);
};
e.prototype.estimateTime = function(t) {
var e = [], o = this.hyTime, i = 0;
if (d.NonBattleBuffModel.tbbByID.hasOwnProperty(1043)) {
var n = d.NonBattleBuffModel.tbbByID[1043].startTimestamp;
(o -= I.TimeMgr.getSTimestamp() - n) < 0 && (o = 0);
}
S.RoleBaseInfo.endMonthCardTime > I.TimeMgr.getSTimestamp() && (i = Math.ceil(.001 * (S.RoleBaseInfo.endMonthCardTime - I.TimeMgr.getSTimestamp())));
for (var r = u.RoleOtherInfo.gengudanTime, a = 0; a < t.length; ++a) {
var s = t[a], l = this.calUpgTime(s, o, r, i);
e.push(l);
(o -= Math.floor(1e3 * l)) < 0 && (o = 0);
(r -= l) < 0 && (r = 0);
(i -= l) < 0 && (i = 0);
}
return e;
};
e.prototype.calUpgTime = function(t, e, o, r) {
var a = f.SkillTable.getSkillItem(t), s = a.lv, l = a.pgr;
if (this.lgObj.hasOwnProperty("id") && t == this.lgObj.id) {
s = this.lgObj.lv;
l = this.lgObj.prg;
}
for (var c = 99; c <= n.maxSkillLevel && !(1 == i.getItem(c, "level").NeedBreak && a.brlv < c); ) c += 10;
for (var p = this.getSkillTopLevel(t), h = Math.min(c, n.maxSkillLevel, p), u = 0, d = i.getItem(t, "skill"), g = f.SkillTable.getQualitySkillCoefficient(d, t), m = s; m < h; ++m) {
var y = i.getItem(m, "level");
u += Math.floor(y.SkillPotential * g);
}
u -= l;
var v = this.getUpgrdSpeed(), _ = this.getUpgrdSpeed(!1, !0, !0), S = this.getUpgrdSpeed(!0, !1, !0), M = this.getUpgrdSpeed(!0, !0, !1), I = this.getUpgrdSpeed(!1, !1, !0), E = this.getUpgrdSpeed(!1, !0, !1), T = this.getUpgrdSpeed(!0, !1, !1), b = this.getUpgrdSpeed(!1, !1, !1);
e *= .001;
var C = Math.min(e, o, r), A = C * v;
if (A >= u) return Math.ceil(u / v);
u -= A;
o -= C;
r -= C;
var k = 0, N = 0;
if (0 == (e -= C)) {
k = Math.min(o, r);
N = M;
} else if (0 == o) {
k = Math.min(e, r);
N = S;
} else {
k = Math.min(e, o);
N = _;
}
var R = k * N;
if (R >= u) return Math.ceil(C + u / N);
u -= R;
e -= k;
o -= k;
r -= k;
var D = Math.max(e, o, r), P = 0;
e > 0 && (P = I);
o > 0 && (P = E);
r > 0 && (P = T);
var O = D * P;
if (O >= u) return Math.ceil(C + k + u / P);
u -= O;
return Math.ceil(C + k + D + u / b);
};
e.prototype.calBreakTime = function(t, e) {
t = t < 99 ? 99 : t + 10;
var o = i.getSkillLvData(t), n = i.getItem(4004, "acupoint"), r = D.JinmaiModel.getAcptLv(4004), a = 0;
r > 0 && (a = n.effect[r]);
return o.Time * (1 - a / 100) / e * 60;
};
e.prototype.updateUseItemNum = function(t) {
if (t.hasOwnProperty("upItemAddition")) for (var e in t.upItemAddition) P.InventoryModel.setItem(parseInt(e), t.upItemAddition[e]);
};
e.prototype.showAddBreakRateUI = function(t, e) {
this.selectId = t;
g.default.prefabs.load("comUI/tanchuang/TupoItem", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
m.PopUpMgr.addPopUp(i, y.LayerMgr.popUpLayer);
i.addComponent("AddBreakRateUI").setData({
breakNum: e,
itemId: 7602
});
});
};
e.prototype.updateBreakQueueData = function(t, e) {
void 0 === e && (e = !1);
this.breakData = t;
this.breaking = !0;
if (t.f) {
var o = k.UserModel.entity;
_.NetMgr.http.sendReqWithMask(c.HttpConst.QUEUE_CHECK_BREAK, {
type: this.breakType,
hglmt: o.hunger.limit,
speed: o.hungerConsumingSpeed.finalValue
});
}
var i = t.q, n = t.qfs, r = t.qcs, a = t.qt;
t.bt, t.serverTime, t.snt, t.cbt, t.cnt;
this.breakQueue = [];
this.costArr = {};
for (var l = 0; l < i.length; l++) {
this.breakQueue.push(i[l].id);
this.costArr[i[l].id] = i[l].num;
}
this.doneList = n.slice(0);
this.doneList.push(r);
this.breakType = a;
s.MessageCenter.dispatch(p.EvName.ADD_BREAK_QUEUE, {
time: this.breakData.snt,
refresh: e
});
w.HangUpModel.setBreakHangPushMess(this.breakData.snt);
};
e.prototype.restoreBreakQueueData = function(t) {
this.breakData = t;
this.breaking = !0;
var e = t.q, o = t.qfs, i = t.qcs, n = t.qt;
t.bt, t.serverTime, t.snt, t.cbt, t.cnt;
this.breakQueue = [];
this.costArr = {};
for (var r = 0; r < e.length; r++) {
this.breakQueue.push(e[r].id);
this.costArr[e[r].id] = e[r].num;
}
this.doneList = o.slice(0);
this.doneList.push(i);
this.breakType = n;
s.MessageCenter.dispatch(p.EvName.ADD_BREAK_QUEUE, {
time: this.breakData.snt,
refresh: !1
});
};
e.prototype.onFinishBreakQueue = function(t) {
t.hasOwnProperty("roleGold") && N.InventoryDB.setGold(t.roleGold);
for (var e = t.skills, o = [], i = 0; i < e.length; i++) {
t.hasOwnProperty("usedTime") || (t.usedTime = 0);
var n = {
skillID: e[i].id,
lv: e[i].bl,
timeElapsed: .001 * t.usedTime,
success: 1
};
if (t.hasOwnProperty("isSkillChangeCD")) {
var r = t.isSkillChangeCD;
for (var a in r) parseInt(a) == e[i].id && (n.cdSkill = r);
}
n.events = {};
for (var l in e[i].spArray) switch (l) {
case "1":
n.events[l] = e[i].spArray[l];
break;

case "2":
k.UserModel.entity.mp.baseValue += e[i].spArray[l];
n.events[l] = e[i].spArray[l];
break;

case "3":
k.UserModel.entity.hp.baseValue += e[i].spArray[l];
n.events[l] = e[i].spArray[l];
break;

case "4":
f.SkillTable.setSkill(e[i].id, f.SkillTable.getSkillLevel(e[i].id) + e[i].spArray[l]);
n.events[l] = {
id: e[i].id,
numLvs: e[i].spArray[l]
};
break;

case "5":
k.UserModel.entity.hp.limit = e[i].spArray[l][0];
f.SkillTable.setSkill(e[i].id, f.SkillTable.getSkillLevel(e[i].id) - e[i].spArray[l][1]);
n.events[l] = {
id: e[i].id,
numLvs: e[i].spArray[l][1]
};
break;

case "6":
var c = e[i].spArray[l];
N.InventoryDB.reduceItem(4001, c);
n.events[l] = c;
break;

case "7":
R.default.setNcpIntimacy(e[i].spArray[l][0], e[i].spArray[l][1]);
n.events[l] = e[i].spArray[l][0];
break;

case "8":
var d = [];
for (var g in e[i].spArray[l]) {
N.InventoryDB.addItem(parseInt(g), e[i].spArray[l][g]);
d.push({
id: g,
num: e[i].spArray[l][g]
});
}
var m = k.UserModel.entity.evilness < 0 ? 1 : 2;
n.events[l] = {
flag: m,
items: d
};
break;

case "9":
n.events[l] = e[i].spArray[l];
u.RoleOtherInfo.adventureEvent[e[i].spArray[l]] = !0;
break;

case "10":
var y = e[i].spnum[10], v = null;
for (var g in e[i].spArray[l]) {
N.InventoryDB.addItem(parseInt(g), e[i].spArray[l][g]);
v = {
id: g,
num: e[i].spArray[l][g]
};
}
n.events[l] = {
item: v,
flag: y
};
break;

case "11":
y = e[i].spnum[11], v = null;
for (var g in e[i].spArray[l]) {
N.InventoryDB.addItem(parseInt(g), e[i].spArray[l][g]);
v = {
id: g,
num: e[i].spArray[l][g]
};
}
n.events[l] = {
item: v,
flag: y
};
}
o.push(n);
f.SkillTable.setBrLv(e[i].id, e[i].bl);
}
this.isBreaking = !1;
s.MessageCenter.dispatch(1 == this.breakType ? p.EvName.GET_BR_RESULT : p.EvName.GET_DOUBLE_BR_RESULT, o);
h.FishingModel.setAutoStartHung(t);
this.breakQueue = [];
this.doneList = [];
this.costArr = {};
this.breaking = !1;
this.breakType = 0;
this.breakData = {};
return o;
};
e.prototype.showListUI = function(t) {
g.default.prefabs.load("skillsUI/SkillChooseUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
m.PopUpMgr.addPopUp(i, y.LayerMgr.popUpLayer, 1, !0);
i.getComponent("SkillChooseUI").setData(t);
});
};
e.prototype.showBreakListUI = function(t) {
g.default.prefabs.load("skillsUI/SkillChooseUI2", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
m.PopUpMgr.addPopUp(i, y.LayerMgr.popUpLayer, 1, !0);
i.addComponent("SkillChooseUI2").setData(t);
});
};
e.prototype.showONHookUI = function(t, e) {
cc.director.once(cc.Director.EVENT_AFTER_DRAW, function() {
g.default.promiseLoad("comUI/ONhookBgUI", t, function(o) {
var i = cc.instantiate(o);
m.PopUpMgr.addPopUp(i, y.LayerMgr.popUpLayer);
var n = i.addComponent("ONhookBgUI");
n.setLabelTitle(e);
n.setData(t);
});
});
};
e.prototype.checkDoneList = function(t) {
return this.doneList.indexOf(t);
};
e.prototype.setCurSkill = function(t, e) {
this.lgObj = {
id: this.skill2Upgrade,
lv: t,
prg: e
};
};
e.prototype.destroy = function() {
this.startTimestamp = 0;
this.skill2Upgrade = 0;
this.hyTime = 0;
this.useItemId = 0;
this.skillQueue = [];
this.selectId = 0;
this.endTipStr = "";
this.isSchoolLiang = 0;
this.isLiangType = 0;
this.breakQueue = [];
this.doneList = [];
this.costArr = {};
this.breaking = !1;
this.breakType = 0;
this.breakData = {};
};
e.prototype.setPhonePushMess = function() {};
return e;
}();
o.SkillUpgradeModel = new U();
cc._RF.pop();
}, {
"../../scripts3/model3/PopGiftModel": void 0,
"../battlesystem/SkillTypes": "SkillTypes",
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/GlobalData": "GlobalData",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/TimeMgr": "TimeMgr",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"../utils/MadUtilsTS": "MadUtilsTS",
"../utils/SkillUtils": "SkillUtils",
"./CrossServiceModel": "CrossServiceModel",
"./FishingModel": "FishingModel",
"./HangUpModel": "HangUpModel",
"./IceBedModel": "IceBedModel",
"./IntimacyModel": "IntimacyModel",
"./InventoryDB": "InventoryDB",
"./InventoryModel": "InventoryModel",
"./JinmaiModel": "JinmaiModel",
"./MarryModel": "MarryModel",
"./NonBattleBuffModel": "NonBattleBuffModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./RumorModel": "RumorModel",
"./SchoolSquareModel": "SchoolSquareModel",
"./SkillModel": "SkillModel",
"./SkillTable": "SkillTable",
"./StoreModel": "StoreModel",
"./UserModel": "UserModel",
"./vos/PlayerInfo": "PlayerInfo",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],