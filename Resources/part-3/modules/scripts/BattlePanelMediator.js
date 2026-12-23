BattlePanelMediator: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a45d59hmR1AdJsW4Uav7U8L", "BattlePanelMediator");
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
o.BattlePanelMediator = void 0;
var a = t("../../gameconfigs/CFMgr"), s = t("../../gameconfigs/LangMgr"), l = t("../../utils/EvName"), c = t("./BattlePlayerPanel"), p = t("./PanelMediatorBase"), h = t("../../models/vos/RoleBaseInfo"), u = t("../../models/ChatVSFightModel"), f = t("./AutoFightHelper"), d = t("../uicomponents/Alert"), g = t("../../mgrs/BattleMgr"), m = t("../../utils/BattleTypes"), y = t("../../models/RoleOtherInfo"), v = t("../../gameconfigs/AppData"), _ = cc._decorator, S = _.ccclass, M = _.property, I = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btnArr = [];
e.cdTxt = null;
e.escBtnLabel = null;
e.mask = null;
e.nlBtnLabel = null;
e.battleDisplayPrefab = null;
e.container = null;
e.txtLayout = null;
e.TaiChi = null;
e.cBox = null;
e.aBox = null;
e.battleDisplay = null;
e.bs = null;
e.disabledIndicesSet = new Set();
e._autoHelper = null;
e._txtTweens = [];
e._touchable = !1;
return e;
}
e.prototype.hideBtn = function(t) {
this.btnArr[t] && (this.btnArr[t].node.active = !1);
};
e.prototype.addDisableBtn = function(t) {
if (this.btnArr[t]) {
this.disabledIndicesSet.add(t);
this.btnArr[t].interactable = !1;
}
};
e.prototype.removeDisabledBtn = function(t) {
this.btnArr[t] && this.disabledIndicesSet.delete(t);
};
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
var o = cc.instantiate(this.battleDisplayPrefab);
this.container.addChild(o);
this.battleDisplay = o.getComponent(c.BattlePlayerPanel);
this.node.on(l.EvName.START_PLAY_BATTLE, function() {
e.enableBtns(!1);
}, this);
this.node.on(l.EvName.END_PLAY_BATTLE, function() {
e.scheduleOnce(function() {
e.enableBtns(e.bs.entityA.inTurn);
}, .1);
}, this);
this.mask.on(cc.Node.EventType.TOUCH_END, function(t) {
t.stopPropagation();
e.mask.active = !1;
e.node.emit(l.EvName.BATTLE_BTN_CLICK, 1);
}, this);
this.cBox = this.node.getChildByName("controls");
this.aBox = this.node.getChildByName("auto");
"en" == v.lang && (this.txtLayout.getComponent(cc.Layout).spacingX = 10);
};
e.prototype.start = function() {
this.checkAutoFight();
};
e.prototype.checkAutoFight = function() {
var t;
t = g.BattleMgr.mode == m.BattleTypes.WBOSS ? y.RoleOtherInfo.autoFightState : this.btnArr[6] && this.btnArr[6].node.active ? y.RoleOtherInfo.autoFightState : 0;
this.enableAutoFight(t > 0);
};
e.prototype.enableAutoFight = function(t) {
var e, o;
this.cBox.active = !t;
this.aBox && (this.aBox.active = t);
this.autoAnim(t);
t && !this._autoHelper && (this._autoHelper = new f.AutoFightHelper(this, this.bs));
null === (e = this._autoHelper) || void 0 === e || e.ctrlAuto(t);
t && this._touchable && (null === (o = this._autoHelper) || void 0 === o || o.doAuto());
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.node.targetOff(this);
};
e.prototype.onNlClick = function() {
this.mask.active = !1;
};
e.prototype.onBtnClick = function(t, e) {
if ("1" === e) {
var o = this.bs.entityA, i = o.attackSkillEquipped, n = a.getItem(i, "skill"), r = o.getSkill(i), c = r.mpCost;
if (r && n && n.Cost > 0) if (1086 == i) {
if (o.emotion.remaining >= n.Cost) {
this.mask.active = !0;
this.nlBtnLabel.string = s.getText(6004473).replace(/\[1\]/g, n.Cost.toString());
return;
}
} else if (o.mp.remaining >= c) {
this.mask.active = !0;
this.nlBtnLabel.string = s.getText(3) + "(" + c + ")";
return;
}
} else "8" === e ? this.enableAutoFight(!0) : "9" === e && this.enableAutoFight(!1);
this.node.emit(l.EvName.BATTLE_BTN_CLICK, e);
};
e.prototype.enableBtns = function(t) {
var e;
if (h.RoleBaseInfo.roleID != parseInt(this.bs.entityA.battleID) && u.ChatVSFightModel.roleUniqueId != parseInt(this.bs.entityA.battleID)) t = !1; else {
var o = this.bs.entityA.hasEffectType(238), i = this.bs.entityA.notUsePotion(), n = this.bs.entityA.notBeginBreathe();
if (o) {
this.addDisableBtn(2);
this.addDisableBtn(3);
this.addDisableBtn(4);
} else if (i) {
this.addDisableBtn(3);
this.addDisableBtn(4);
n && this.addDisableBtn(2);
} else if (n) this.addDisableBtn(2); else {
this.removeDisabledBtn(2);
this.removeDisabledBtn(4);
[ m.BattleTypes.WULIN, m.BattleTypes.ROGUE_PVP, m.BattleTypes.RANKED ].indexOf(g.BattleMgr.mode) < 0 && !this.bs.entityB.auto && this.removeDisabledBtn(3);
}
}
this._touchable = t;
if (t && (null === (e = this._autoHelper) || void 0 === e ? void 0 : e.auto)) this._autoHelper.doAuto(); else {
for (var r = 0; r < this.btnArr.length; ++r) this.btnArr[r] && (this.disabledIndicesSet.has(r) || (this.btnArr[r].interactable = t));
if (t) {
this.changButtonLabelColor(1, this.checkUniqueskillRelease() ? cc.color(0, 0, 0, 255) : cc.color(150, 150, 150, 255));
this.checkPartnerExCD();
}
}
};
e.prototype.changButtonLabelColor = function(t, e) {
this.btnArr[t] && (this.btnArr[t].getComponentInChildren(cc.Label).node.color = e);
};
e.prototype.checkUniqueskillRelease = function() {
var t = this.bs.entityA, e = t.getCurrentAllSkills().concat(t.copiedSkillCandidates, t.copiedSkills);
if (e && 0 == e.length) return !1;
for (var o = [], i = 0; i < e.length; ++i) {
var n = e[i];
if (!([ 1921, 1922, 1923, 1993, 1986, 1988, 2082, 2124, 2165 ].indexOf(n) >= 0)) {
var r = a.getItem(n, "skill"), s = t.getSkill(n).mpCost;
!r || 6 != r.Type1 && 7 != r.Type1 || (s = r.Cost);
var l = {
id: n,
cost: s,
copied: t.isCopiedSkill(n),
s: 0,
rl: 0,
enable: 0,
isCoin: 0
}, c = t.getSkillCDLeft(n);
if (c > 0) {
l.s = 3;
l.rl = c;
} else if (t.sealing && !r.SpecialCast[0]) {
l.s = 4;
l.enable = t.sealedSkillId[n] ? t.sealedSkillId[n] : 0;
} else if (6 == r.Type1 || 7 == r.Type1) if (t.coins >= s && t.isUltimateSkillAvailable(n)) {
l.s = 1;
l.isCoin = 1;
} else {
l.s = 2;
l.isCoin = 1;
} else t.mp.remaining >= s && t.isUltimateSkillAvailable(n) ? l.s = 1 : l.s = 2;
o.push(l);
}
}
o.sort(function(t, e) {
return 2 == t.s ? 1 : 2 == e.s ? -1 : 3 == t.s && 3 == e.s ? t.rl <= e.rl ? 1 : -1 : 3 == t.s ? 1 : 3 == e.s ? -1 : 0;
});
for (var p = 0, h = 0; h < o.length; ++h) {
var u = o[h];
if (u.s > 1) {
p++;
u.enable && p--;
}
}
return 0 == o.length || p != o.length;
};
e.prototype.checkPartnerExCD = function() {
var t = this.btnArr[7];
if (t && t.node.active) {
var e = this.bs.entityAs[1];
if (e) {
var o = this.bs.entityAs[0], i = this.bs.entityA.isPartner, n = !e.isDead && !o.isDead && (e.frequency > 0 || i), r = e.switchCD;
t.interactable = r <= 0 && n;
this.changButtonLabelColor(7, t.interactable ? cc.color(0, 0, 0, 255) : cc.color(150, 150, 150, 255));
var a = s.getText(6016632);
e.isDead || o.isDead ? a = s.getText(6016634) : r > 0 && (a = s.getText(6016633).replace(/\[1\]/, r));
this.changeBtnTitle(7, a);
}
}
};
e.prototype.changeBtnTitle = function(t, e) {
var o = this.btnArr[t], i = null == o ? void 0 : o.getComponentInChildren(cc.Label);
i && (i.string = e);
};
e.prototype.autoAnim = function(t) {
if (t) {
this.TaiChi.angle = 0;
this.genAutoTxts();
this.txtAnim();
this.schedule(this.txtAnim, 2);
this.schedule(this.taichiAnim);
} else {
this.unschedule(this.txtAnim);
this.unschedule(this.taichiAnim);
}
};
e.prototype.taichiAnim = function() {
this.TaiChi.angle += 5;
};
e.prototype.txtAnim = function() {
this._txtTweens.forEach(function(t) {
t.stop();
});
this._txtTweens.length = 0;
for (var t = this.txtLayout.children, e = 0; e < t.length; e++) {
var o = cc.tween(t[e]);
e > 0 && o.delay(.1 * e);
o.to(.2, {
y: 30
}).to(.2, {
y: 0
}).start();
this._txtTweens.push(o);
}
};
e.prototype.genAutoTxts = function() {
var t = "en" == v.lang ? 55 : 60, e = s.getText(6015425).split("");
this.txtLayout.destroyAllChildren();
for (var o = 0; o < e.length; o++) {
var i = new cc.Node();
i.setAnchorPoint(.5, 0);
i.color = cc.color(0, 0, 0);
this.txtLayout.addChild(i);
var n = i.addComponent(cc.Label), r = i.addComponent(cc.LabelOutline);
n.fontSize = t;
n.lineHeight = t;
r.width = 1.5;
r.color = cc.color(0, 0, 0);
n.string = e[o];
}
};
e.prototype.stopAuto = function() {
var t;
this.cBox.active = !0;
this.aBox && (this.aBox.active = !1);
null === (t = this._autoHelper) || void 0 === t || t.ctrlAuto(!1);
this.addDisableBtn(6);
this.autoAnim(!1);
var e = 220 - cc.view.getVisibleSize().height / 2;
d.default.popText({
str: s.getText(6015482),
startY: e,
toY: e + 150
});
};
r([ M(cc.Button) ], e.prototype, "btnArr", void 0);
r([ M(cc.Label) ], e.prototype, "cdTxt", void 0);
r([ M(cc.Label) ], e.prototype, "escBtnLabel", void 0);
r([ M(cc.Node) ], e.prototype, "mask", void 0);
r([ M(cc.Label) ], e.prototype, "nlBtnLabel", void 0);
r([ M(cc.Prefab) ], e.prototype, "battleDisplayPrefab", void 0);
r([ M(cc.Node) ], e.prototype, "container", void 0);
r([ M(cc.Node) ], e.prototype, "txtLayout", void 0);
r([ M(cc.Node) ], e.prototype, "TaiChi", void 0);
return r([ S ], e);
}(p.PanelMediatorBase);
o.BattlePanelMediator = I;
cc._RF.pop();
}, {
"../../gameconfigs/AppData": "AppData",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../mgrs/BattleMgr": "BattleMgr",
"../../models/ChatVSFightModel": "ChatVSFightModel",
"../../models/RoleOtherInfo": "RoleOtherInfo",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../utils/BattleTypes": "BattleTypes",
"../../utils/EvName": "EvName",
"../uicomponents/Alert": "Alert",
"./AutoFightHelper": "AutoFightHelper",
"./BattlePlayerPanel": "BattlePlayerPanel",
"./PanelMediatorBase": "PanelMediatorBase"
} ],