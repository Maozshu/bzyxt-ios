BtScPanelBase: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "504c96C0WBA8KX+c5bwlT3q", "BtScPanelBase");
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
o.BtScPanelBase = void 0;
var a = t("../../../utils/EvName"), s = t("../../uicomponents/Alert"), l = t("../btcomps/BtInfoRecorder"), c = t("../../../gameconfigs/CFMgr"), p = t("../../../gameconfigs/LangMgr"), h = t("../../../battlesystem/SkillTypes"), u = t("../../../models/SkillTable"), f = t("../../../mgrs/BundleMgr"), d = t("../btcomps/UltSkSelectionPane"), g = t("../../../core/ui/mgrs/PopUpMgr"), m = t("../../../core/events/MessageCenter"), y = t("../../../utils/BtActionType"), v = t("../../../models/vos/RoleBaseInfo"), _ = t("../../../mgrs/BattleMgr"), S = t("../btcomps/ItemSelectView"), M = t("../../../mgrs/LayerMgr"), I = t("../../../models/ItemQuickUseModel"), E = t("../btcomps/QuickUseView"), T = t("../PanelMediatorBase"), b = cc._decorator.ccclass, C = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.spriteFrame1 = null;
e.spriteFrame2 = null;
e.infoRecorder = new l.BtInfoRecorder();
e.ultSkPane = null;
e.itemPane = null;
return e;
}
e.prototype.flushRecorder = function() {
this.infoRecorder.flush();
};
e.prototype.setBattleSystem = function(t) {
this.bs = t;
this.infoRecorder.setBs(t);
};
e.prototype.onLoad = function() {
var t = this;
this.node.on(a.EvName.BATTLE_BTN_CLICK, this.onActionBtnClick, this);
this.node.on(a.EvName.PLAY_BATTLE_ITEM, function() {
t.flushPlayCache();
}, this);
var e = this.getComponent(T.PanelMediatorBase);
e.setBattleSystem(this.bs);
e.enableBtns(this.bs.entityA.inTurn);
m.MessageCenter.on(a.EvName.PLAY_BATTLE_ITEM, function() {
t.flushPlayCache();
}, this);
this.bs.entityAs.length < 2 && e.hideBtn(7);
};
e.prototype.onActionBtnClick = function(t) {
var e = this, o = this.bs.entityA;
if (o.inTurn) {
var i = o.battleID;
switch (Number(t)) {
case 2:
var n = o.getCurrentAllSkills().concat(o.copiedSkillCandidates, o.copiedSkills);
if (n.length <= 0) {
s.default.show(p.getText(468));
return;
}
for (var r = [], l = 0; l < n.length; ++l) {
var m = n[l], y = c.getItem(m, "skill"), v = o.getSkill(m).mpCost;
!y || 6 != y.Type1 && 7 != y.Type1 || (v = y.Cost);
if (!([ 1921, 1922, 1923, 1993, 1986, 1988, 2082, 2124, 2165 ].indexOf(m) >= 0)) {
var _ = {
id: m,
cost: v,
copied: o.isCopiedSkill(m),
s: 0,
rl: 0,
enable: 0,
isCoin: 0
}, I = o.getSkillCDLeft(m);
if (I > 0) {
_.s = 3;
_.rl = I;
} else if (o.sealing && !y.SpecialCast[0]) {
_.s = 4;
_.enable = o.sealedSkillId[m] ? o.sealedSkillId[m] : 0;
} else if (6 == y.Type1 || 7 == y.Type1) if (o.coins >= v && o.isUltimateSkillAvailable(m)) {
_.s = 1;
_.isCoin = 1;
} else {
_.s = 2;
_.isCoin = 1;
} else o.mp.remaining >= v && o.isUltimateSkillAvailable(m) ? _.s = 1 : _.s = 2;
r.push(_);
}
}
r.sort(function(t, e) {
return 2 == t.s ? 1 : 2 == e.s ? -1 : 3 == t.s && 3 == e.s ? t.rl <= e.rl ? 1 : -1 : 3 == t.s ? 1 : 3 == e.s ? -1 : 0;
});
var T = f.default.prefabs.get("ultskillpane/UltSkillSelectionPane", cc.Prefab), b = cc.instantiate(T);
g.PopUpMgr.addPopUp(b, M.LayerMgr.topLayer, 1, !0);
this.ultSkPane = b;
var C = b.getComponent(d.UltSkSelectionPane);
C.setSkillData(r);
var A = this;
C.callback = function(t) {
g.PopUpMgr.removePopUp(b);
A.ultSkPane = null;
A.isUltSkillAvail(t.id, o) && A.performSkill(i, t.id, !1);
};
break;

case 3:
if (u.SkillTable.getSkillsByType(h.NEIGONG).length <= 1) {
s.default.show(p.getText(437));
return;
}
o.hp.remaining == o.hp.limit ? s.default.show(p.getText(81)) : o.mp.remaining <= 0 ? s.default.show(p.getText(82)) : this.performBreathe(i);
break;

case 4:
(R = this.createItemList()).sort(function(t, e) {
return t.cd > 0 ? 1 : e.cd > 0 ? -1 : 0;
});
var k = f.default.prefabs.get("battle/ItemSelect", cc.Prefab), N = cc.instantiate(k);
this.itemPane = N;
N.getComponent(S.ItemSelectView).setData(R);
N.on(a.EvName.USED_ITEM_EVENT, function(t) {
N.targetOff(e);
g.PopUpMgr.removePopUp(N);
e.itemPane = null;
e.canUseItem(t.data) && e.performItem(i, t.data);
}, this);
g.PopUpMgr.addPopUp(N, M.LayerMgr.topLayer, g.Modal.Translucent, !0);
break;

case 5:
this.performEscOrConcede(i);
break;

case 6:
var R = this.getQuickItemList(), D = f.default.prefabs.get("battle/QuickUse", cc.Prefab), P = cc.instantiate(D);
P.getComponent(E.QuickUseView).setData(R);
P.on(a.EvName.USED_ITEM_EVENT, function(t) {
P.targetOff(e);
g.PopUpMgr.removePopUp(P);
e.canUseItem(t.data) && e.performItem(i, t.data);
}, this);
g.PopUpMgr.addPopUp(P, M.LayerMgr.topLayer, g.Modal.Translucent, !0);
break;

case 7:
var O = o.attackSkillEquipped;
this.performSkill(i, O, !0);
break;

case 8:
case 9:
break;

case 10:
for (var B = 0, w = this.bs.entityAs, L = 0; L < w.length; L++) if (w[L].battleID != i && w[L].hp.remaining > 0) {
B = w[L].battleID;
break;
}
0 == B ? s.default.show("队友已阵亡，无法切换") : this.doSwitch(i, B);
break;

default:
var U = o.attackSkillEquipped;
this.performSkill(i, U, !1);
}
}
};
e.prototype.isUltSkillAvail = function(t, e) {
var o = t, i = c.getItem(t, "skill");
if (e.sealing && !i.SpecialCast[0] && !e.sealedSkillId[t]) {
var n = p.getText("10831").replace(/\[4\]/g, "[" + e.name + "]");
s.default.show(n);
return !1;
}
var r = !0;
if (!e.isCopiedSkill(t)) {
var a = c.getItem(o, "skill_condition");
if (a && a.usecondition.length > 0) {
a.usecondition[0];
e.getSkillLv(a.usecondition[1]) < a.usecondition[2] && (r = !1);
}
if (!r) {
i = c.getItem(a.usecondition[1], "skill");
s.default.show(p.getText(1391).replace(/\[1\]/, p.getText(i.Name)).replace(/\[2\]/, a.usecondition[2]));
}
}
return r;
};
e.prototype.isUltSkillAvailOutwit = function(t, e) {
var o = t, i = c.getItem(t, "skill");
if (e.sealing && !i.SpecialCast[0] && !e.sealedSkillId[t]) return !1;
var n = !0;
if (!e.isCopiedSkill(t)) {
var r = c.getItem(o, "skill_condition");
if (r && r.usecondition.length > 0) {
r.usecondition[0];
e.getSkillLv(r.usecondition[1]) < r.usecondition[2] && (n = !1);
}
}
return n;
};
e.prototype.createItemList = function() {
var t = [], e = v.RoleBaseInfo.type2Items[2], o = this.bs.entityA;
for (var i in e) {
var n = c.getItem(i, "item");
if (n.fightlimit.length <= 0 && (2 == n.Effect || 3 == n.Effect || 6 == n.Effect || 25 == n.Effect || 23 == n.Effect || 24 == n.Effect || 33 == n.Effect) && (0 == n.combat_type || n.combat_type == _.BattleMgr.mode + 1) && e[i] > 0) {
var r = {
id: parseInt(i),
num: e[i],
cd: o.getItemCD(i),
avail: !0
};
t.push(r);
}
}
return t;
};
e.prototype.getQuickItemList = function() {
return I.ItemQuickUseModel.fightUseItems(this.bs.entityA);
};
e.prototype.start = function() {
this.scheduleOnce(this.flushPlayCache, 1);
};
e.prototype.flushPlayCache = function() {
this.getComponent(T.PanelMediatorBase).battleDisplay.addPlayItems(this.infoRecorder.flush(), this.bs.flush());
};
e.prototype.performSkill = function(t, e, o) {
this.dispatchAction({
t: y.BtActionType.SKILL,
id: t,
skillID: e,
useMp: o
});
};
e.prototype.performBreathe = function(t) {
this.dispatchAction({
t: y.BtActionType.BREATHE,
id: t
});
};
e.prototype.performEscOrConcede = function(t) {
this.dispatchAction({
t: y.BtActionType.ESC,
id: t
});
};
e.prototype.performItem = function(t, e) {
this.dispatchAction({
t: y.BtActionType.ITEM,
id: t,
itemID: e
});
};
e.prototype.doSwitch = function(t, e) {
this.dispatchAction({
t: y.BtActionType.SWITCH,
id: t,
newId: e
});
};
e.prototype.dispatchAction = function(t) {
this.node.emit(a.EvName.BATTLE_ACTION, t);
};
e.prototype.canUseItem = function(t) {
var e = this.bs.entityA, o = c.getItem(t, "item");
if (2 == o.Type) {
switch (o.Effect) {
case 2:
if (e.hp.remaining >= e.hp.limit) {
s.default.show(p.getText("240"));
return !1;
}
break;

case 3:
if (e.mp.remaining >= e.mp.limit) {
s.default.show(p.getText("241"));
return !1;
}
break;

case 6:
if (e.hp.limit >= e.hp.finalValue) {
s.default.show(p.getText("465"));
return !1;
}
break;

case 23:
if (e.hp.limit == e.hp.finalValue && e.hp.remaining == e.hp.finalValue && e.mp.remaining == e.mp.limit) {
var i = p.getText(1488).replace(/\[1\]/, p.getText(2) + "," + p.getText(3));
s.default.show(i);
return !1;
}
break;

case 25:
if (e.hp.remaining >= e.hp.limit && e.mp.remaining >= e.mp.finalValue) {
i = p.getText(1488).replace(/\[1\]/, p.getText(2) + "," + p.getText(3));
s.default.show(i);
return !1;
}
}
return !0;
}
return !1;
};
e.prototype.onDestroy = function() {
this.node.targetOff(this);
m.MessageCenter.removeAll(this);
this.spriteFrame1 && this.spriteFrame1.decRef();
this.spriteFrame2 && this.spriteFrame2.decRef();
this.ultSkPane && cc.isValid(this.ultSkPane, !0) && g.PopUpMgr.removePopUp(this.ultSkPane);
this.itemPane && cc.isValid(this.itemPane, !0) && g.PopUpMgr.removePopUp(this.itemPane);
};
return r([ b ], e);
}(cc.Component);
o.BtScPanelBase = C;
cc._RF.pop();
}, {
"../../../battlesystem/SkillTypes": "SkillTypes",
"../../../core/events/MessageCenter": "MessageCenter",
"../../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../mgrs/BattleMgr": "BattleMgr",
"../../../mgrs/BundleMgr": "BundleMgr",
"../../../mgrs/LayerMgr": "LayerMgr",
"../../../models/ItemQuickUseModel": "ItemQuickUseModel",
"../../../models/SkillTable": "SkillTable",
"../../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../../utils/BtActionType": "BtActionType",
"../../../utils/EvName": "EvName",
"../../uicomponents/Alert": "Alert",
"../PanelMediatorBase": "PanelMediatorBase",
"../btcomps/BtInfoRecorder": "BtInfoRecorder",
"../btcomps/ItemSelectView": "ItemSelectView",
"../btcomps/QuickUseView": "QuickUseView",
"../btcomps/UltSkSelectionPane": "UltSkSelectionPane"
} ],