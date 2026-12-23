RankMainUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d70c4gOJo9HFLV0PMTZcZfm", "RankMainUI");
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.RankMainUI = void 0;
var a = t("../../../core/events/MessageCenter"), s = t("../../../models/RankModel"), l = t("../../../models/RoleOtherInfo"), c = t("../../../models/UserModel"), p = t("../../../utils/EvName"), h = t("../../uicomponents/UIComponent"), u = t("../../../models/vos/RoleBaseInfo"), f = t("../../../models/SkillTable"), d = t("../../../gameconfigs/LangMgr"), g = t("../../../gameconfigs/CFMgr"), m = t("../../../mgrs/TimeMgr"), y = t("../../../models/RumorModel"), v = t("../../../mgrs/BundleMgr"), _ = t("../../../core/ui/mgrs/PopUpMgr"), S = t("../../../mgrs/LayerMgr"), M = cc._decorator, I = M.ccclass, E = M.property, T = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.content = null;
e.topList = null;
e.pvpList = null;
e.pageTitle = null;
e.itemTemplate = null;
e.btnLabel = null;
e.cdTimer = null;
e.HPLabel = null;
e.MPLabel = null;
e.rankDataList = null;
e.pkCDTime = null;
e.playerRankData = null;
e.roleRankNum = null;
e.prefabName = "network/RankMainUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.rankDataList = [];
this.HPLabel = this.getPathByNode("PageBg/HPLabel");
this.MPLabel = this.getPathByNode("PageBg/MPLabel");
this.btnLabel = this.getPathByNode("PageBg/RefreshBtn/Background/Label").getComponent(cc.Label);
this.cdTimer = this.getPathByNode("PageBg/CDTimer").getComponent(cc.Label);
s.RankModel.reqRankList();
this.itemTemplate.removeFromParent(!1);
this.resetCurrentHp();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemTemplate.destroy();
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(p.EvName.USER_RANKLIST, this.onRankListSuccess, this);
a.MessageCenter.on(p.EvName.UPDATERANK, this.onUpdateRankEvent, this);
a.MessageCenter.on(p.EvName.UPDATERANK_PK_CDTIME, this.onUpdateCDTimeEvent, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(p.EvName.USER_RANKLIST, this.onRankListSuccess, this);
a.MessageCenter.off(p.EvName.UPDATERANK, this.onUpdateRankEvent, this);
a.MessageCenter.off(p.EvName.UPDATERANK_PK_CDTIME, this.onUpdateCDTimeEvent, this);
};
e.prototype.start = function() {
this.pvpList.removeAllChildren();
this.content.removeAllChildren();
var t = c.UserModel.entity.age.finalValue;
(l.RoleOtherInfo.reBirthTime > 0 || parseInt(t) >= 23) && (this.pageTitle.string = d.getText(335));
};
e.prototype.onRankListSuccess = function(t, e) {
this.resetCurrentHp();
if (1 == e.eRet) {
this.pkCDTime = e.CDTime;
this.rankDataList = [];
for (var o = 1; o < 11; o++) {
var i = {
index: o,
name: "",
art: "",
des: "",
isSelect: !1
};
this.rankDataList.push(i);
}
this.playerRankData = [];
for (var n in e.rankList) {
var r = this.currentRankRoleInfo(e.rankList[n]);
this.rankDataList.splice(parseInt(n) - 1, 1, r);
}
for (var a in e.myRank) {
var s = this.currentRankRoleInfo(e.myRank[a]);
this.playerRankData.push(s);
}
this.showTopRankUI();
this.showSelfRankUI();
}
};
e.prototype.onUpdateCDTimeEvent = function(t, e) {
this.pkCDTime = e.CDTime;
this.resetCurrentHp();
};
e.prototype.resetCurrentHp = function() {
var t = c.UserModel.entity;
this.HPLabel.getComponent(cc.Label).string = d.getText(2) + "：" + Math.floor(t.hp.remaining) + "/" + Math.floor(t.hp.limit) + "(" + Math.floor(t.hp.limit / t.hp.finalValue * 100) + "%)";
this.MPLabel.getComponent(cc.Label).string = d.getText(3) + "：" + Math.floor(t.mp.remaining) + "/" + Math.floor(t.mp.limit);
};
e.prototype.currentRankRoleInfo = function(t) {
var e = {
uid: t.roleId,
index: 1,
name: "",
art: "",
des: "",
state: 0,
stateValue: 0
};
e.index = parseInt(t.rankNum);
e.name = t.roleName;
e.art = d.getSchool(t.roleRace);
t.seniorSchool > 0 && (e.art = d.getSchool(t.roleRace) + "|" + d.getSchool(t.seniorSchool));
var o = t.roleLevel;
if (e.uid == u.RoleBaseInfo.roleID) {
this.roleRankNum = parseInt(t.rankNum);
o = f.SkillTable.getMyRoleArtLv();
}
var i = g.getSkillLvData(o);
e.des = i ? d.getText(i.SkillEvaluate) : "";
t.state && (e.state = t.state);
t.stateValue && (e.stateValue = t.stateValue);
return e;
};
e.prototype.showTopRankUI = function() {
this.content.removeAllChildren();
for (var t = 0; t < this.rankDataList.length; t++) {
var e = this.rankDataList[t];
e.index = t + 1;
var o = cc.instantiate(this.itemTemplate);
this.content.addChild(o);
o.getComponent("RankCellUI").setData(e, 1);
}
};
e.prototype.showSelfRankUI = function() {
this.pvpList.destroyAllChildren();
this.pvpList.removeAllChildren();
for (var t = 0; t < this.playerRankData.length; t++) {
var e = cc.instantiate(this.itemTemplate);
this.pvpList.addChild(e);
e.getComponent("RankCellUI").setData(this.playerRankData[t], 0);
}
};
e.prototype.onUpdateEnemyEvent = function() {
var t = m.TimeMgr.getSTimestamp();
if (t - l.RoleOtherInfo.curGameT > 0 && this.pkCDTime <= t) {
s.RankModel.reqRankList();
l.RoleOtherInfo.curGameT = m.TimeMgr.getSTimestamp() + 1e4;
}
};
e.prototype.onSelected = function(t) {
t.target.getComponent("RankCellUI").onSelected(this.roleRankNum, this.pkCDTime);
};
e.prototype.onUpdateRankEvent = function() {
s.RankModel.reqRankList();
};
e.prototype.update = function() {
var t = m.TimeMgr.getSTimestamp(), e = l.RoleOtherInfo.curGameT;
if (t < e) {
var o = Math.ceil(.001 * (e - t));
this.btnLabel.string = d.getText(1107) + "(" + o + ")";
} else this.btnLabel.string = d.getText(1107);
this.pkCDTime > t ? this.cdTimer.string = d.getText(4743) + ":" + y.RumorModel.showMinuSecond(this.pkCDTime - t) : this.cdTimer.string = d.getText(4743) + ":" + y.RumorModel.showMinuSecond(0);
};
e.prototype.onSetAICallBack = function() {
v.default.prefabs.load("comUI/ComBgUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
_.PopUpMgr.addPopUp(o, S.LayerMgr.popUpLayer);
o.addComponent("CustomAIMain").showCustomUI();
});
};
r([ E(cc.Node) ], e.prototype, "content", void 0);
r([ E(cc.ScrollView) ], e.prototype, "topList", void 0);
r([ E(cc.Node) ], e.prototype, "pvpList", void 0);
r([ E(cc.Label) ], e.prototype, "pageTitle", void 0);
r([ E(cc.Node) ], e.prototype, "itemTemplate", void 0);
r([ E(cc.Label) ], e.prototype, "btnLabel", void 0);
r([ E(cc.Label) ], e.prototype, "cdTimer", void 0);
return r([ I ], e);
}(h.UIComponent);
o.RankMainUI = T;
cc._RF.pop();
}, {
"../../../core/events/MessageCenter": "MessageCenter",
"../../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../mgrs/BundleMgr": "BundleMgr",
"../../../mgrs/LayerMgr": "LayerMgr",
"../../../mgrs/TimeMgr": "TimeMgr",
"../../../models/RankModel": "RankModel",
"../../../models/RoleOtherInfo": "RoleOtherInfo",
"../../../models/RumorModel": "RumorModel",
"../../../models/SkillTable": "SkillTable",
"../../../models/UserModel": "UserModel",
"../../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../../utils/EvName": "EvName",
"../../uicomponents/UIComponent": "UIComponent"
} ],