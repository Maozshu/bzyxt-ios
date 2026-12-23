SchoolLiangongUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "98be6sfyslMTL4Uf+NKpvN0", "SchoolLiangongUI");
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
o.SchoolLiangongUI = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gameconfigs/GlobalData"), c = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/core/events/MessageCenter"), p = t("../../../../scripts/mgrs/TimeMgr"), h = t("../../../../scripts/models/FishingModel"), d = t("../../../../scripts/models/NonBattleBuffModel"), u = t("../../../../scripts/models/RoleOtherInfo"), g = t("../../../../scripts/models/SkillTable"), f = t("../../../../scripts/models/SkillUpgradeModel"), m = t("../../../../scripts/models/timebasedbuffs/TimeBasedBuffFactory"), v = t("../../../../scripts/models/WorldChatModel"), y = t("../../../../scripts/utils/EvName"), I = t("../../../../scripts/mgrs/BundleMgr"), b = t("../../../../scripts/gui/uicomponents/UIComponent"), C = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), _ = t("../../../../scripts/models/IceBedModel"), M = t("../../../../scripts/models/vos/RoleBaseInfo"), B = t("../../../../scripts/models/ChatVSFightModel"), N = t("../../../../scripts/models/SchoolSquareModel"), S = cc._decorator.ccclass, T = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.prefabName = "menpai/MenpaiSquareXiulian";
t.labelDes = null;
t.label1 = null;
t.label2 = null;
t.labelSkillName = null;
t.labelTime = null;
t.lvLabel = null;
t.backBtn = null;
t.progressBar = null;
t.progress = null;
t.listBtn = null;
t.chatBtn = null;
t.redPacket = null;
t.pkBtn = null;
t.hideBtn = null;
t._isUpgradingLv = !1;
t._time = 0;
t.hyTime2Use = 0;
t._hungerConsumeTime = 0;
t._isTrainingMp = !1;
t.n = 0;
t.isClose = !1;
return t;
}
o.prototype.onLoad = function() {
var o = this;
e.prototype.onLoad.call(this);
this.node.flag = 1;
this.labelDes = this.getPathByNode("Bg/speedLabel");
this.label1 = this.getPathByNode("Bg/stateLabel1");
this.label2 = this.getPathByNode("Bg/stateLabel2");
this.labelTime = this.getPathByNode("Bg/timeLabel");
this.labelSkillName = this.getPathByNode("Bg/nameLabel");
this.lvLabel = this.getPathByNode("Bg/lvLabel");
this.progressBar = this.getPathByNode("Bg/progressBar");
this.progress = this.getPathByNode("Bg/progressBar/bar");
this.backBtn = this.getPathByNode("Bg/back");
this.addButtonListen(this.backBtn, this, this.onClick, 4);
this.listBtn = this.getPathByNode("Bg/Button/ListButton");
this.addButtonListen(this.listBtn, this, this.onClick, 1);
this.chatBtn = this.getPathByNode("Bg/Button/ChatButton");
this.addButtonListen(this.chatBtn, this, this.onClick, 3);
this.redPacket = this.getPathByNode("Bg/Button/ChatButton/Background/redPacket");
Promise.resolve().then(function() {
return t("../../../../scripts3/model3/RedPacketModel");
}).then(function(t) {
t.RedPacketModel.setRedPacket(o.redPacket);
});
this.pkBtn = this.getPathByNode("Bg/Button/pkBtn");
this.addButtonListen(this.pkBtn, this, this.onClick, 2);
this.hideBtn = this.getPathByNode("Bg/hide");
this.addButtonListen(this.hideBtn, this, this.onClick, 5);
l.MessageCenter.dispatch(y.EvName.SCHOOL_LIAN_GONGN_EVENT, !1);
f.SkillUpgradeModel.isSchoolLiang = 2;
N.SchoolSquareModel.isLGIng = !0;
};
o.prototype.addEventListeners = function() {
l.MessageCenter.on(y.EvName.START_SKILL_TRAINING, this.startLianGong, this);
l.MessageCenter.on(y.EvName.END_SKILL_TRAINING, this.endSkillLianGong, this);
l.MessageCenter.on(y.EvName.END_SKILL_TRAINING_CLOSR, this.endLianGongClose, this);
l.MessageCenter.on(y.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
l.MessageCenter.on(y.EvName.CLOSE_SCHOOL_LIAN_GONG_UI, this.onCloseSchoolLianGongUI, this);
l.MessageCenter.on(y.EvName.SHOW_SCHOOL_XIULIAN_UI_EVENT, this.onShowSchoolLianGongUI, this);
l.MessageCenter.on(y.EvName.SET_RED_PACKET, this.onSetRedPacket, this);
};
o.prototype.removeEventListeners = function() {
l.MessageCenter.off(y.EvName.START_SKILL_TRAINING, this.startLianGong, this);
l.MessageCenter.off(y.EvName.END_SKILL_TRAINING, this.endSkillLianGong, this);
l.MessageCenter.off(y.EvName.END_SKILL_TRAINING_CLOSR, this.endLianGongClose, this);
l.MessageCenter.off(y.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
l.MessageCenter.off(y.EvName.CLOSE_SCHOOL_LIAN_GONG_UI, this.onCloseSchoolLianGongUI, this);
l.MessageCenter.off(y.EvName.SHOW_SCHOOL_XIULIAN_UI_EVENT, this.onShowSchoolLianGongUI, this);
l.MessageCenter.off(y.EvName.SET_RED_PACKET, this.onSetRedPacket, this);
};
o.prototype.onSetRedPacket = function() {
var e = this;
Promise.resolve().then(function() {
return t("../../../../scripts3/model3/RedPacketModel");
}).then(function(t) {
t.RedPacketModel.setRedPacket(e.redPacket);
});
};
o.prototype.setData = function(t) {
this.data = t.data;
t.hasOwnProperty("_isTrainingMp") && (this._isTrainingMp = t._isTrainingMp);
};
o.prototype.start = function() {
this._isTrainingMp ? this.startLianGong() : f.SkillUpgradeModel.start(this.data.id, 1);
this.hyTime2Use = f.SkillUpgradeModel.hyTime;
N.SchoolSquareModel.affirm && this.onShowSchoolLianGongUI(null, !1);
};
o.prototype.onClick = function(t) {
switch (t.node.tag1) {
case 1:
f.SkillUpgradeModel.showOnhookQueueUI();
break;

case 2:
B.ChatVSFightModel.reqChatPkSrver();
break;

case 3:
v.WorldChatModel.openChatUI();
break;

case 4:
f.SkillUpgradeModel.handEndTrain("");
this._isUpgradingLv = !1;
break;

case 5:
this.onShowSchoolLianGongUI(null, !1);
}
};
o.prototype.startLianGong = function(t, e) {
void 0 === t && (t = null);
void 0 === e && (e = null);
this.hyTime2Use = f.SkillUpgradeModel.hyTime;
var o = r.getItem(f.SkillUpgradeModel.skill2Upgrade, "skill"), i = c.getText(o.Name) + " " + c.getText(250) + "...";
this.labelSkillName.getComponent(cc.Label).string = i;
this._time = f.SkillUpgradeModel.startTimestamp;
this._isUpgradingLv = !0;
};
o.prototype.endSkillLianGong = function(t, e) {
if (e || this.isClose) {
cc.log("=========endSkillLianGong===========");
N.SchoolSquareModel.isCollective = 0;
N.SchoolSquareModel.isOpenLGBtn || l.MessageCenter.dispatch(y.EvName.CHANGE_SCHOOL_PLAYER_EVENT);
C.PopUpMgr.removePopUp(this.node);
h.FishingModel.getAutoHungData();
}
};
o.prototype.onCloseSchoolLianGongUI = function() {
C.PopUpMgr.removePopUp(this.node);
};
o.prototype.onShowSchoolLianGongUI = function(t, e) {
e ? cc.tween(this.getPathByNode("Bg")).by(.25, {
position: cc.v3(0, 1e3, 0)
}).call(function() {
l.MessageCenter.dispatch(y.EvName.OPEN_SQUARE_CLOSE_BTN_EVENT, !1);
}).start() : cc.tween(this.getPathByNode("Bg")).by(.25, {
position: cc.v3(0, -1e3, 0)
}).call(function() {
l.MessageCenter.dispatch(y.EvName.OPEN_SQUARE_CLOSE_BTN_EVENT, !0);
}).start();
};
o.prototype.endLiangong = function(t) {
f.SkillUpgradeModel.skill2Upgrade = t;
this.updateSkillUpgradeView();
var e = r.getItem(f.SkillUpgradeModel.skill2Upgrade, "skill"), o = c.getText(e.Name) + " " + c.getText(250) + "...";
this.labelSkillName.getComponent(cc.Label).string = o;
};
o.prototype.endLianGongClose = function(t, e) {
var o = this;
this.endLiangong(e);
var i = g.SkillTable.getSkillItem(e), s = r.getItem(e, "skill"), n = "";
if (i.lv >= a.maxSkillLevel) n = c.getText(590); else if (1 == r.getItem(i.lv, "level").NeedBreak && i.brlv < i.lv) n = c.getText(423).replace(/\[68\]/, c.getText(s.Name)); else if (i.lv >= f.SkillUpgradeModel.getSkillTopLevel(e)) {
var l = g.SkillTable.getBaseSkillID(e), p = r.getItem(l, "skill");
n = c.getText(265).replace(/\[\]/, c.getText(p.Name));
}
I.default.prefabs.load("Alert", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
o.node.addChild(i);
var s = i.addComponent("AlertScript");
s.setTitle("");
s.setContent(n);
});
this.backBtn.getComponent(cc.Button).interactable = !1;
this.pkBtn.getComponent(cc.Button).interactable = !1;
this.isClose = !0;
};
o.prototype.onHookBgUICallBack = function() {
f.SkillUpgradeModel.handEndTrain("");
this._isUpgradingLv = !1;
};
o.prototype.updateSkillUpgradeView = function() {
var t = g.SkillTable.getSkillItem(f.SkillUpgradeModel.skill2Upgrade), e = r.getItem(t.lv, "level"), o = r.getItem(f.SkillUpgradeModel.skill2Upgrade, "skill"), i = Math.floor(t.pgr), s = g.SkillTable.getQualitySkillCoefficient(o, f.SkillUpgradeModel.skill2Upgrade), n = Math.floor(e.SkillPotential * s);
this.lvLabel.getComponent(cc.Label).string = c.getText(471) + g.SkillTable.getSkillLevel(f.SkillUpgradeModel.skill2Upgrade) + "  [" + i + "/" + n + "]";
var a = this.progressBar.width;
this.progress.width = i / n * a;
this.setBufferState();
};
o.prototype.setBufferState = function() {
var t = "";
for (var e in d.NonBattleBuffModel.tbbByID) {
var o = d.NonBattleBuffModel.tbbByID[e];
23 == (i = r.getItem(o.id, "buff")).Effect && d.NonBattleBuffModel.getBonus(o.id) > 0 && ("" == t ? t = "[" + c.getText(i.Name) + "]" : t += ",[" + c.getText(i.Name) + "]");
}
if (g.SkillTable.getSkillLevel(1113) > 0) {
var i = r.getItem(1062, "buff");
"" == t ? t = "[" + c.getText(i.Name) + "]" : t += ",[" + c.getText(i.Name) + "]";
}
if (_.IceBedModel.getIceBed()) {
var s = _.IceBedModel.getIceBedObj();
"" == t ? t = "[" + c.getText(s.name) + "]" : t += ",[" + c.getText(s.name) + "]";
}
u.RoleOtherInfo.gengudanTime > 0 && ("" == t ? t = "[" + c.getText("2101476") + "]" : t += ",[" + c.getText("2101476") + "]");
M.RoleBaseInfo.isvip && ("" == t ? t = "[" + c.getText("4563") + "]" : t += ",[" + c.getText("4563") + "]");
if ("" != t) {
t = c.getText(62031).replace(/\[\]/, t);
this.labelDes.active = !0;
this.labelDes.getComponent(cc.Label).string = t;
} else this.labelDes.active = !1;
};
o.prototype.update = function() {
if (this._isUpgradingLv) {
var t = r.getItem(f.SkillUpgradeModel.skill2Upgrade, "skill"), e = g.SkillTable.getQualitySkillCoefficient(t, f.SkillUpgradeModel.skill2Upgrade), o = .001 * ((T = p.TimeMgr.getSTimestamp()) - this._time);
o < 0 && (o = 0);
if (u.RoleOtherInfo.gengudanTime > 0) {
u.RoleOtherInfo.gengudanTime -= o;
u.RoleOtherInfo.gengudanTime < 0 && (u.RoleOtherInfo.gengudanTime = 0);
}
this._time = T;
var i = g.SkillTable.getSkillItem(f.SkillUpgradeModel.skill2Upgrade), s = f.SkillUpgradeModel.getUpgrdSpeed(), n = 1e3 * o;
if (this.hyTime2Use > 0 && n > this.hyTime2Use) {
var l = 0, h = 0;
if (v = d.NonBattleBuffModel.getStatus(1043)) {
h = f.SkillUpgradeModel.getUpgrdSpeed();
d.NonBattleBuffModel.removeStatus(v);
l = f.SkillUpgradeModel.getUpgrdSpeed();
} else {
l = f.SkillUpgradeModel.getUpgrdSpeed();
var v;
(v = m.default.getTimeBasedBuff(1043)).startTimestamp = 0;
v.duration = 0;
h = f.SkillUpgradeModel.getUpgrdSpeed();
}
this.n += h * this.hyTime2Use * .001;
this.n += l * (n - this.hyTime2Use) * .001;
this.hyTime2Use = 0;
} else {
this.n += s * o;
this.hyTime2Use > 0 && (this.hyTime2Use -= 1e3 * o);
}
var y = this.n;
if (y > 1) {
y = Math.floor(y);
this.n -= y;
for (;y >= 1; ) {
var I = r.getItem(i.lv, "level"), b = Math.floor(I.SkillPotential * e) - i.pgr;
if (!(y >= b)) {
i.pgr += y;
break;
}
g.SkillTable.setSkill(f.SkillUpgradeModel.skill2Upgrade, i.lv + 1);
i.pgr = 0;
y -= b;
var C = "";
if (i.lv >= a.maxSkillLevel) {
this._isUpgradingLv = !1;
C = c.getText(590);
} else if (1 == r.getItem(i.lv, "level").NeedBreak && i.brlv < i.lv) {
this._isUpgradingLv = !1;
C = c.getText(423).replace(/\[68\]/, c.getText(t.Name));
} else if (i.lv >= f.SkillUpgradeModel.getSkillTopLevel(f.SkillUpgradeModel.skill2Upgrade)) {
this._isUpgradingLv = !1;
var _ = g.SkillTable.getBaseSkillID(f.SkillUpgradeModel.skill2Upgrade), M = r.getItem(_, "skill");
C = c.getText(265).replace(/\[\]/, c.getText(M.Name));
}
if (0 == this._isUpgradingLv) {
cc.log("============停止修炼===============");
f.SkillUpgradeModel.autoEndTrain(C);
break;
}
}
this.updateSkillUpgradeView();
}
}
var B = f.SkillUpgradeModel.startTimestamp, S = .001 * (p.TimeMgr.getSTimestamp() - B), T = N.SchoolSquareModel.surplusTime - S, L = Math.floor((T > 0 ? T : 0) / 3600), P = Math.floor((T > 0 ? T : 0) % 3600 / 60), U = Math.floor((T > 0 ? T : 0) % 3600 % 60), k = c.getText(7412).replace(/\[1\]/, L > 9 ? L : "0" + L);
k = (k = k.replace(/\[2\]/, P > 9 ? P : "0" + P)).replace(/\[3\]/, U > 9 ? U : "0" + U);
if (T > 0 && N.SchoolSquareModel.isOpenLGBtn) {
this.labelTime.getComponent(cc.Label).string = k;
this.label1.getComponent(cc.Label).string = c.getText(7407);
N.SchoolSquareModel.sitDownCount > 0 ? this.label2.getComponent(cc.Label).string = c.getText(7408) : this.label2.getComponent(cc.Label).string = "";
} else {
this.label1.getComponent(cc.Label).string = "";
this.label2.getComponent(cc.Label).string = "";
this.labelTime.getComponent(cc.Label).string = "";
}
};
o.prototype.onDestroy = function() {
e.prototype.onDestroy.call(this);
l.MessageCenter.dispatch(y.EvName.SCHOOL_LIAN_GONGN_EVENT, !0);
f.SkillUpgradeModel.isSchoolLiang = 0;
N.SchoolSquareModel.isLGIng = !1;
cc.log("=========SchoolLiangongUI===========");
if (N.SchoolSquareModel.isOpenPk) {
B.ChatVSFightModel.reqConnectServer();
N.SchoolSquareModel.isOpenPk = 0;
}
};
return n([ S ], o);
}(b.UIComponent);
o.SchoolLiangongUI = T;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/GlobalData": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/ChatVSFightModel": void 0,
"../../../../scripts/models/FishingModel": void 0,
"../../../../scripts/models/IceBedModel": void 0,
"../../../../scripts/models/NonBattleBuffModel": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/SchoolSquareModel": void 0,
"../../../../scripts/models/SkillTable": void 0,
"../../../../scripts/models/SkillUpgradeModel": void 0,
"../../../../scripts/models/WorldChatModel": void 0,
"../../../../scripts/models/timebasedbuffs/TimeBasedBuffFactory": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../../scripts3/model3/RedPacketModel": void 0
} ],