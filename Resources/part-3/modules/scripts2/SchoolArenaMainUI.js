SchoolArenaMainUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "73146E1RiZFo6n/FDwlB7+Z", "SchoolArenaMainUI");
var i, s = this && this.__extends || (i = function(t, e) {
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
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SchoolArenaMainUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/utils/MadUtils"), l = t("../../../scripts/core/events/MessageCenter"), p = t("../../../scripts/mgrs/BundleMgr"), h = t("../../../scripts/models/NewYearActiveModel"), d = t("../../../scripts/models/SwornModel"), u = t("../../../scripts/utils/EvName"), g = t("../../../scripts/gui/uicomponents/UIComponent"), f = t("../../../scripts/models/InventoryModel"), m = t("../../../scripts/models/RoleOtherInfo"), v = t("../../../scripts/models/vos/RoleBaseInfo"), y = t("../../../scripts/models/SchoolModel"), I = t("../../../scripts/net/HttpConst"), b = t("../../../scripts/gui/uicomponents/Alert"), C = t("../../../scripts/core/ui/mgrs/PopUpMgr"), _ = t("../../../scripts/mgrs/LayerMgr"), M = t("../../../scripts/models/wSocket/WebSocketFactory"), B = t("../../../scripts/models/RTBattleModel"), N = t("../../../scripts/core/resmgr/ResMgr"), S = t("../../../scripts/models/LoginModel"), T = cc._decorator.ccclass, L = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "menpai/leitai";
e.backBtn = null;
e.titlelabel = null;
e.icon = null;
e.logo = null;
e.tipBtn = null;
e.posNode = [];
e.btns = [];
e.frame1 = null;
e.tanHao = null;
e.playerPrefab = null;
e.playerNode = null;
e.childLayer = null;
e.childStartLayer = null;
e.isBack = !0;
e.queueCount = -1;
e.startData = null;
e.statusNotifyData = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.node.flag = 1;
this.backBtn = this.getPathByNode("UINode/CButton");
this.addButtonListen(this.backBtn, this, this.onBack);
this.frame1 = this.getPathByNode("frame1");
this.titlelabel = this.getPathByNode("frame1/title/Label");
this.icon = this.getPathByNode("frame1/title/Sprite");
this.logo = this.getPathByNode("frame1/Sprite/logo");
this.tipBtn = this.getPathByNode("frame1/tipBtn");
this.addButtonListen(this.tipBtn, this, this.onTispClick);
for (var e = 1; e < 5; e++) {
var o = this.getPathByNode("frame1/Node" + e);
this.posNode.push(o.getPosition());
}
for (e = 1; e < 6; e++) {
var i = this.getPathByNode("ToggleGroup/Toggle" + e);
3 == e ? this.addButtonListen(i, this, this.onClick, e, 1500) : this.addButtonListen(i, this, this.onClick, e, 1e3);
this.btns.push(i);
if (5 == e) {
this.tanHao = i.getChildByName("mark");
this.tanHao.active = !0;
}
}
this.posNode.push(this.getPathByNode("frame1/Node").getPosition());
this.playerPrefab = p.default.prefabs.get("Player", cc.Prefab);
var s = cc.sys.localStorage.getItem(v.RoleBaseInfo.roleID + "skillIdList");
if (s) {
var n = JSON.parse(s);
n && n.length && (this.tanHao.active = !1);
}
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(u.EvName.CLOSE_SCHOOL_ARENAL_MAIN_BG_UI, this.closeSelf, this);
l.MessageCenter.on(u.EvName.ADD_SCHOOL_ARENA_NPC, this.addArenaUI, this);
l.MessageCenter.on(I.HttpConst.STC_SCHOOL_CAMPAIGN_RES, this.onSchoolCampaignRes, this);
l.MessageCenter.on(u.EvName.SIMULATE_SCHOOL_STATUS_NOTIFY, this.onSchoolStatusNotify, this);
l.MessageCenter.on(I.HttpConst.STC_SCHOOL_CAMPAIGN_CONFIRM_RES, this.onSchoolCampaignConfirmRes, this);
l.MessageCenter.on(I.HttpConst.STC_QUEUE_STATUS_RES, this.onQueueStatusRes, this);
l.MessageCenter.on(I.HttpConst.STC_CHOICE_SKILL_RES, this.onChoiceSkillRes, this);
l.MessageCenter.on(I.HttpConst.STC_UPDATE_SCHOOL_WINNER_NOTIFY, this.onUpdateSchoolWinnerNotify, this);
l.MessageCenter.on(I.HttpConst.STC_LAST_WINNER_SET_NOTIFY, this.onLastWinnerSetNotify, this);
l.MessageCenter.on(I.HttpConst.STC_QUIT_SCHOOL_CAMPAIGN_RES, this.onQuitSchoolCampaignRes, this);
l.MessageCenter.on(u.EvName.SELECT_FIRST_KUNGFU_ITEM, this.onSelectKungfu, this);
l.MessageCenter.on(u.EvName.OPEN_SELECT_FIRST_KUNGFU, this.onSchoolStatusNotify, this);
l.MessageCenter.on(u.EvName.CLOSE_SCHOOL_ARENAL_MAIN_BG_UI_HOOK, this.onBackClick, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(u.EvName.CLOSE_SCHOOL_ARENAL_MAIN_BG_UI, this.closeSelf, this);
l.MessageCenter.off(u.EvName.ADD_SCHOOL_ARENA_NPC, this.addArenaUI, this);
l.MessageCenter.off(I.HttpConst.STC_SCHOOL_CAMPAIGN_RES, this.onSchoolCampaignRes, this);
l.MessageCenter.off(u.EvName.SIMULATE_SCHOOL_STATUS_NOTIFY, this.onSchoolStatusNotify, this);
l.MessageCenter.off(I.HttpConst.STC_SCHOOL_CAMPAIGN_CONFIRM_RES, this.onSchoolCampaignConfirmRes, this);
l.MessageCenter.off(I.HttpConst.STC_QUEUE_STATUS_RES, this.onQueueStatusRes, this);
l.MessageCenter.off(I.HttpConst.STC_CHOICE_SKILL_RES, this.onChoiceSkillRes, this);
l.MessageCenter.off(I.HttpConst.STC_UPDATE_SCHOOL_WINNER_NOTIFY, this.onUpdateSchoolWinnerNotify, this);
l.MessageCenter.off(I.HttpConst.STC_LAST_WINNER_SET_NOTIFY, this.onLastWinnerSetNotify, this);
l.MessageCenter.off(I.HttpConst.STC_QUIT_SCHOOL_CAMPAIGN_RES, this.onQuitSchoolCampaignRes, this);
l.MessageCenter.off(u.EvName.SELECT_FIRST_KUNGFU_ITEM, this.onSelectKungfu, this);
l.MessageCenter.off(u.EvName.OPEN_SELECT_FIRST_KUNGFU, this.onSchoolStatusNotify, this);
l.MessageCenter.off(u.EvName.CLOSE_SCHOOL_ARENAL_MAIN_BG_UI_HOOK, this.onBackClick, this);
};
e.prototype.start = function() {
var t = this;
this.setSpriteFrame(this.icon, "ui/menpai/sect_" + y.SchoolModel.othenSchool);
this.titlelabel.getComponent(cc.Label).string = r.getSchool(y.SchoolModel.othenSchool);
N.ResMgr.framingLoad(4, function(e) {
var o = h.NewYearActiveModel.generateFakeData();
o.isShowName = !0;
var i = cc.instantiate(t.playerPrefab);
i.setPosition(t.posNode[e]);
t.frame1.addChild(i);
i.addComponent("SchoolHonor").refreshLook(o);
}, 32);
if (this.data.hasOwnProperty("status")) if (0 == this.data.status) {
this.isBack = !0;
this.btns[0].active = !0;
this.btns[0].getComponent(cc.Toggle).isChecked = !0;
this.data.schoolWinner.RoleId == v.RoleBaseInfo.roleID && (this.isBack = !1);
} else if (1 == this.data.status || 2 == this.data.status) {
this.isBack = !1;
this.btns[3].active = !0;
this.btns[3].getComponent(cc.Toggle).isChecked = !0;
this.btns[0].active = !1;
} else {
this.btns[3].active = !1;
this.btns[0].active = !1;
this.btns[3].getComponent(cc.Toggle).isChecked = !0;
this.isBack = !0;
this.data.schoolWinner.RoleId == v.RoleBaseInfo.roleID && (this.isBack = !1);
} else {
this.isBack = !0;
if (this.data.schoolWinner.RoleId == v.RoleBaseInfo.roleID) {
this.data.status = 0;
this.btns[3].active = !1;
this.btns[0].active = !1;
this.btns[3].getComponent(cc.Toggle).isChecked = !0;
this.isBack = !1;
}
}
if (this.data.hasOwnProperty("schoolWinner")) {
if (this.data.schoolWinner.RoleId == v.RoleBaseInfo.roleID) {
this.btns[3].active = !0;
this.btns[3].getComponent(cc.Toggle).isChecked = !0;
this.btns[0].active = !1;
}
d.SwornModel.reqFindArenaRole(this.data.schoolWinner.RoleId);
}
y.SchoolModel.schoolStatusNotifyData && this.schoolStatusNotify(y.SchoolModel.schoolStatusNotifyData);
};
e.prototype.onBack = function() {
l.MessageCenter.dispatch(u.EvName.CLOSE_SCHOOL_ARENAL_MAIN_BG_UI_HOOK);
};
e.prototype.closeSelf = function() {
C.PopUpMgr.removePopUp(this.node);
};
e.prototype.addArenaUI = function(t, e) {
if (this.playerNode) {
this.playerNode.removeFromParent();
this.playerNode.destroy();
}
this.playerNode = null;
if (null == this.playerNode && e.hasOwnProperty("ohterInfo")) {
var o = e.ohterInfo, i = c.calAppearance(o.baseGengu, o.numDeaths, o.appearBase), s = e.equipments, n = e.equips, r = 0, l = 0, p = 0;
if (s.hasOwnProperty(1) && s[1]) {
var h = s[1];
r = f.InventoryModel.parseEq(h, n[h]).itemID;
}
if (s.hasOwnProperty(8) && s[8]) {
var d = s[8];
p = f.InventoryModel.parseEq(d, n[d]).itemID;
}
if (s.hasOwnProperty(9) && s[9]) {
var u = s[9];
l = f.InventoryModel.parseEq(u, n[u]).itemID;
}
var g = {};
g.sex = m.RoleOtherInfo.getCurRoleSexId(o.sex);
g.face = i;
g.fashi = p;
g.equip = r;
g.weapnDisplayID = g.equip;
g.coat = l;
g.userName = o.name;
if (o.hasOwnProperty("equipTitle")) {
g.titleId = o.equipTitle;
g.isShowName = !0;
} else {
g.titleId = 0;
g.isShowName = !1;
}
g.age = c.calAge(13, o.totalGameTime) - o.youngTimes;
g.head = c.calBody(parseInt(o.numStuffed));
g.school = o.school;
g.sexState = o.sex;
var v = a.getItem(parseInt(o.school + 1), "schooluniform");
0 == g.fashi && (g.fashi = v.uniform1);
0 == g.coat && (g.coat = v.uniform2);
this.playerNode = cc.instantiate(this.playerPrefab);
this.playerNode.setPosition(this.posNode[4]);
this.frame1.addChild(this.playerNode);
this.playerNode.addComponent("SchoolHonor").refreshLook(g);
}
};
e.prototype.onSchoolCampaignRes = function(t, e) {
this.childStartLayer && C.PopUpMgr.removePopUp(this.childStartLayer);
this.childStartLayer = null;
var o = {
10321: 7014,
10332: 7042,
10333: 7041,
10335: 7041,
10324: 7051,
10327: 7042,
10336: 7043
};
this.isBack = !0;
if (0 == e.error) {
this.queueCount = e.queueCount;
this.isBack = !1;
this.btns[3].active = !0;
this.btns[0].active = !1;
this.btns[3].getComponent(cc.Toggle).isChecked = !0;
if (e.queueCount > 1) {
i = (i = r.getText(6160)).replace(/\[1\]/, this.queueCount);
b.default.show(i);
}
} else if (o[e.error]) b.default.show(r.getText(o[e.error])); else if (10334 == e.error) if (y.SchoolModel.arenaRoleId == v.RoleBaseInfo.roleID) {
var i = r.getText(7058);
i = 9 != v.RoleBaseInfo.school ? i.replace(/\[1\]/, r.getText(6074)) : i.replace(/\[1\]/, r.getText(6077));
b.default.show(i);
} else b.default.show(r.getText(7043));
};
e.prototype.onQueueStatusRes = function(t, e) {
if (0 == e.error) {
y.SchoolModel.queueCount = e.queueCount;
var o = r.getText(6160);
y.SchoolModel.arenaRoleId == v.RoleBaseInfo.roleID && (o = r.getText(7057));
o = o.replace(/\[1\]/, y.SchoolModel.queueCount);
3 == this.data.status && (o = r.getText(7042));
b.default.show(o);
} else if (10321 == e.error) b.default.show(r.getText(7014)); else if (10333 == e.error) b.default.show(r.getText(7041)); else if (10327 == e.error) {
o = r.getText(7052);
3 == this.data.status && (o = r.getText(7042));
b.default.show(o);
} else if (10332 == e.error) {
o = r.getText(7052);
3 == this.data.status && (o = r.getText(7042));
b.default.show(o);
} else if (10325 == e.error) {
y.SchoolModel.queueCount = e.queueCount;
o = (o = r.getText(7057)).replace(/\[1\]/, y.SchoolModel.queueCount);
b.default.show(o);
} else if (10334 == e.error) if (y.SchoolModel.arenaRoleId == v.RoleBaseInfo.roleID) {
o = r.getText(7058);
o = 9 != v.RoleBaseInfo.school ? o.replace(/\[1\]/, r.getText(6074)) : o.replace(/\[1\]/, r.getText(6077));
b.default.show(o);
} else b.default.show(r.getText(7043));
};
e.prototype.onChoiceSkillRes = function() {};
e.prototype.onSchoolStatusNotify = function(t, e) {
this.schoolStatusNotify(e);
};
e.prototype.schoolStatusNotify = function(t) {
var e = this;
this.childStartLayer && C.PopUpMgr.removePopUp(this.childStartLayer);
this.childStartLayer = null;
cc.log("=========schoolStatusNotify===========", t);
if (t && 1 == t.status) {
cc.log("=========schoolStatusNotify==1=========", t);
p.default.prefabs.load("menpai/ChallengeCount", cc.Prefab, function(o, i) {
var s = cc.instantiate(i);
C.PopUpMgr.addPopUp(s, _.LayerMgr.topLayer);
s.addComponent("StartSchoolArenaUI").setData(t);
e.startData = t;
e.childStartLayer = s;
});
} else {
var o = cc.sys.localStorage.getItem(v.RoleBaseInfo.roleID + "skillIdList"), i = null;
o && (i = JSON.parse(o));
if (i && 3 == i.length) {
cc.log("=========schoolStatusNotify=====2======", t);
var s = cc.sys.localStorage.getItem(v.RoleBaseInfo.roleID + "skillId");
null == s && (s = i[0]);
var n = 0;
if (t) {
n = t.countdown;
this.startData = t;
} else this.startData = null;
p.default.prefabs.load("menpai/ChooseSkill", cc.Prefab, function(o, i) {
var r = cc.instantiate(i);
C.PopUpMgr.addPopUp(r, _.LayerMgr.topLayer);
r.addComponent("SchoolKungfuUI").setData({
data: e.startData,
id: s,
statusNotifyData: t,
timeNum: n
});
e.childStartLayer = r;
});
} else {
cc.log("=========schoolStatusNotify======3=====", t);
p.default.prefabs.load("menpai/SkillList", cc.Prefab, function(o, i) {
var s = cc.instantiate(i);
C.PopUpMgr.addPopUp(s, _.LayerMgr.topLayer);
s.addComponent("SchoolSelectFirstKungfuUI").setData(t);
e.statusNotifyData = t;
e.childStartLayer = s;
});
}
}
y.SchoolModel.schoolStatusNotifyData = null;
};
e.prototype.onWugongClick = function() {
var t = this;
this.childStartLayer && C.PopUpMgr.removePopUp(this.childStartLayer);
this.childStartLayer = null;
this.tanHao.active = !1;
var e = cc.sys.localStorage.getItem(v.RoleBaseInfo.roleID + "skillIdList"), o = null;
e && (o = JSON.parse(e));
if (o && 3 == o.length) {
var i = cc.sys.localStorage.getItem(v.RoleBaseInfo.roleID + "skillId");
null == i && (i = o[0]);
p.default.prefabs.load("menpai/ChooseSkill", cc.Prefab, function(e, o) {
var s = cc.instantiate(o);
C.PopUpMgr.addPopUp(s, _.LayerMgr.topLayer);
s.addComponent("SchoolKungfuUI").setData({
data: null,
id: i,
statusNotifyData: null,
timeNum: 0
});
t.childStartLayer = s;
});
} else p.default.prefabs.load("menpai/SkillList", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
C.PopUpMgr.addPopUp(i, _.LayerMgr.topLayer);
i.addComponent("SchoolSelectFirstKungfuUI");
t.childStartLayer = i;
});
};
e.prototype.onSelectKungfu = function(t, e) {
var o = this, i = {}, s = 0;
if (this.childStartLayer) {
s = y.SchoolModel.timeNum;
i = this.statusNotifyData;
this.startData = i;
C.PopUpMgr.removePopUp(this.childStartLayer);
}
this.childStartLayer = null;
cc.sys.localStorage.setItem(v.RoleBaseInfo.roleID + "skillId", e);
p.default.prefabs.load("menpai/ChooseSkill", cc.Prefab, function(t, n) {
var r = cc.instantiate(n);
C.PopUpMgr.addPopUp(r, _.LayerMgr.topLayer);
r.addComponent("SchoolKungfuUI").setData({
data: o.startData,
id: e,
statusNotifyData: i,
timeNum: s
});
o.childStartLayer = r;
});
};
e.prototype.onUpdateSchoolWinnerNotify = function(t, e) {
B.rtBattleModel.battleType = 0;
if (e.hasOwnProperty("Loser") && e.Loser.RoleId == v.RoleBaseInfo.roleID) {
this.isBack = !0;
this.data.status = 3;
this.childStartLayer && C.PopUpMgr.removePopUp(this.childStartLayer);
this.startData = null;
this.statusNotifyData = {};
this.childStartLayer = null;
}
if (e.hasOwnProperty("winner")) {
if (e.winner.RoleId == v.RoleBaseInfo.roleID) {
this.isBack = !1;
this.childStartLayer && C.PopUpMgr.removePopUp(this.childStartLayer);
this.childStartLayer = null;
}
y.SchoolModel.arenaRoleId = e.winner.RoleId;
this.data.schoolWinner = e.winner;
d.SwornModel.reqFindArenaRole(e.winner.RoleId);
}
};
e.prototype.onLastWinnerSetNotify = function() {
if (y.SchoolModel.arenaRoleId == v.RoleBaseInfo.roleID) {
this.isBack = !0;
var t = r.getText(7058);
t = 9 != v.RoleBaseInfo.school ? t.replace(/\[1\]/, r.getText(6074)) : t.replace(/\[1\]/, r.getText(6077));
b.default.show(t);
}
};
e.prototype.onQuitSchoolCampaignRes = function() {
l.MessageCenter.dispatch(u.EvName.CLOSE_SCHOOL_ARENAL_MAIN_BG_UI);
};
e.prototype.onSchoolCampaignConfirmRes = function(t, e) {
e.error;
};
e.prototype.onClick = function(t) {
var e = this;
this.childLayer && C.PopUpMgr.removePopUp(this.childLayer);
this.childLayer = null;
var o = parseInt(t.node.tag1);
if (1 == o) {
var i = cc.sys.localStorage.getItem(v.RoleBaseInfo.roleID + "skillIdList"), s = null;
i && (s = JSON.parse(i));
s && s.length ? y.SchoolModel.reqSchoolCampaign(y.SchoolModel.signData) : b.default.show(r.getText(7395), [ {
flag: 0,
name: r.getText(7394)
} ], function() {
p.default.prefabs.load("menpai/SkillList", cc.Prefab, function(t, o) {
y.SchoolModel.isCampaign = !0;
var i = cc.instantiate(o);
C.PopUpMgr.addPopUp(i, _.LayerMgr.topLayer);
i.addComponent("SchoolSelectFirstKungfuUI");
e.childStartLayer = i;
});
});
} else if (2 == o) {
M.WebSocketFactory.setConnectStateValue(2);
l.MessageCenter.dispatch(u.EvName.OPEN_NORMAL_CHAT_EVENT, 3);
d.SwornModel.openScene = 3;
} else 3 == o ? p.default.loadFrom(p.default.prefabs, "menpai/ChallengeList", cc.Prefab).then(function(t) {
var o = cc.instantiate(t);
C.PopUpMgr.addPopUp(o, e.node, 0);
o.addComponent("SchoolArenaRankUI");
e.childLayer = o;
}) : 4 == o ? y.SchoolModel.reqQueueStatusReq() : 5 == o && this.onWugongClick();
};
e.prototype.onBackClick = function() {
this.isBack ? l.MessageCenter.dispatch(u.EvName.CLOSE_SCHOOL_ARENAL_MAIN_BG_UI) : y.SchoolModel.arenaRoleId == v.RoleBaseInfo.roleID ? p.default.prefabs.load("comUI/PromptUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
C.PopUpMgr.addPopUp(o, _.LayerMgr.topLayer);
var i = o.addComponent("PromptUI");
i.setData(r.getText(7399), !1, null, function() {
l.MessageCenter.dispatch(u.EvName.CLOSE_SCHOOL_ARENAL_MAIN_BG_UI);
y.SchoolModel.schoolArenaMainUI = null;
M.WebSocketFactory.closeSocket();
});
i.setClickTime(10);
}) : b.default.show(r.getText(6451), [ {
name: r.getText(332),
flag: 0
}, {
name: r.getText(333),
flag: 1
} ], function(t) {
0 == t && y.SchoolModel.reqQuitSchoolCampaignReq();
});
};
e.prototype.onTispClick = function() {
b.default.show(r.getText(6178));
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
S.loginModel.idleData && S.loginModel.onHookScene();
d.SwornModel.openScene = 0;
p.default.prefabs.release("menpai/SkillList", cc.Prefab);
p.default.prefabs.release("menpai/ChallengeList", cc.Prefab);
y.SchoolModel.destroy();
M.WebSocketFactory.closeSocket();
};
return n([ T ], e);
}(g.UIComponent);
o.SchoolArenaMainUI = L;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/resmgr/ResMgr": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/LoginModel": void 0,
"../../../scripts/models/NewYearActiveModel": void 0,
"../../../scripts/models/RTBattleModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SchoolModel": void 0,
"../../../scripts/models/SwornModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/models/wSocket/WebSocketFactory": void 0,
"../../../scripts/net/HttpConst": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/MadUtils": void 0
} ],