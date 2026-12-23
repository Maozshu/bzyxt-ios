RoguePanel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "cc666UcxJNOAq2CErFHDMFk", "RoguePanel");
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
o.RoguePanel = void 0;
var a = t("../../../mgrs/BattleMgr"), s = t("../../../utils/BattleTypes"), l = t("../BattlePanelMediator"), c = t("./BtScPanelBase"), p = t("../../../gameconfigs/CFMgr"), h = t("../../../gameconfigs/LangMgr"), u = t("../../../battlesystem/SkillTypes"), f = t("../../uicomponents/Alert"), d = t("../../../mgrs/BundleMgr"), g = t("../../../mgrs/LayerMgr"), m = t("../../../core/ui/mgrs/PopUpMgr"), y = t("../btcomps/UltSkSelectionPane"), v = t("../btcomps/QuickUseView"), _ = t("../../../utils/EvName"), S = t("../btcomps/ItemSelectView"), M = cc._decorator.ccclass, I = function(e) {
n(o, e);
function o() {
return null !== e && e.apply(this, arguments) || this;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
var t = this.getComponent(l.BattlePanelMediator);
if (a.BattleMgr.mode == s.BattleTypes.ROGUE_PVP) {
t.addDisableBtn(3);
t.addDisableBtn(4);
}
t.hideBtn(6);
t.addDisableBtn(5);
};
o.prototype.onActionBtnClick = function(e) {
var o = this, i = this.bs.entityA;
if (i.inTurn) {
var n = i.battleID;
switch (Number(e)) {
case 2:
var r = i.getCurrentAllSkills().concat(i.copiedSkillCandidates, i.copiedSkills);
if (r.length <= 0) {
f.default.show(h.getText(468));
return;
}
for (var a = [], s = 0; s < r.length; ++s) {
var l = r[s], c = p.getItem(l, "skill"), M = i.getSkill(l).mpCost;
!c || 6 != c.Type1 && 7 != c.Type1 || (M = c.Cost);
if (!([ 1921, 1922, 1923, 1993, 1986, 1988, 2082, 2124, 2165 ].indexOf(l) >= 0)) {
var I = {
id: l,
cost: M,
copied: i.isCopiedSkill(l),
s: 0,
rl: 0,
enable: 0,
isCoin: 0
}, E = i.getSkillCDLeft(l);
if (E > 0) {
I.s = 3;
I.rl = E;
} else if (i.sealing && !c.SpecialCast[0]) {
I.s = 4;
I.enable = i.sealedSkillId[l] ? i.sealedSkillId[l] : 0;
} else if (6 == c.Type1 || 7 == c.Type1) if (i.coins >= M && i.isUltimateSkillAvailable(l)) {
I.s = 1;
I.isCoin = 1;
} else {
I.s = 2;
I.isCoin = 1;
} else i.mp.remaining >= M && i.isUltimateSkillAvailable(l) ? I.s = 1 : I.s = 2;
a.push(I);
}
}
a.sort(function(t, e) {
return 2 == t.s ? 1 : 2 == e.s ? -1 : 3 == t.s && 3 == e.s ? t.rl <= e.rl ? 1 : -1 : 3 == t.s ? 1 : 3 == e.s ? -1 : 0;
});
var T = d.default.prefabs.get("ultskillpane/UltSkillSelectionPane", cc.Prefab), b = cc.instantiate(T);
m.PopUpMgr.addPopUp(b, g.LayerMgr.topLayer, 1, !0);
this.ultSkPane = b;
var C = b.getComponent(y.UltSkSelectionPane);
C.setSkillData(a);
var A = this;
C.callback = function(t) {
m.PopUpMgr.removePopUp(b);
A.ultSkPane = null;
A.isUltSkillAvail(t.id, i) && A.performSkill(n, t.id, !1);
};
break;

case 3:
Promise.resolve().then(function() {
return t("../../../../scripts3/model3/vos/RogueRoleInfo");
}).then(function(t) {
t.RogueRoleInfo.getSkillsByType(u.NEIGONG).length <= 1 ? f.default.show(h.getText(437)) : i.hp.remaining == i.hp.limit ? f.default.show(h.getText(81)) : i.mp.remaining <= 0 ? f.default.show(h.getText(82)) : o.performBreathe(n);
});
break;

case 4:
(R = this.createItemList()).sort(function(t, e) {
return t.cd > 0 ? 1 : e.cd > 0 ? -1 : 0;
});
var k = d.default.prefabs.get("battle/ItemSelect", cc.Prefab), N = cc.instantiate(k);
this.itemPane = N;
N.getComponent(S.ItemSelectView).setData(R);
N.on(_.EvName.USED_ITEM_EVENT, function(t) {
N.targetOff(o);
m.PopUpMgr.removePopUp(N);
o.itemPane = null;
o.canUseItem(t.data) && o.performItem(n, t.data);
}, this);
m.PopUpMgr.addPopUp(N, g.LayerMgr.topLayer, m.Modal.Translucent, !0);
break;

case 5:
this.performEscOrConcede(n);
break;

case 6:
var R = this.getQuickItemList(), D = d.default.prefabs.get("battle/QuickUse", cc.Prefab), P = cc.instantiate(D);
P.getComponent(v.QuickUseView).setData(R);
P.on(_.EvName.USED_ITEM_EVENT, function(t) {
P.targetOff(o);
m.PopUpMgr.removePopUp(P);
o.canUseItem(t.data) && o.performItem(n, t.data);
}, this);
m.PopUpMgr.addPopUp(P, g.LayerMgr.topLayer, m.Modal.Translucent, !0);
break;

case 7:
var O = i.attackSkillEquipped;
this.performSkill(n, O, !0);
break;

default:
var B = i.attackSkillEquipped;
this.performSkill(n, B, !1);
}
}
};
o.prototype.createItemList = function() {
var e = [], o = [], i = this.bs.entityA;
Promise.resolve().then(function() {
return t("../../../../scripts3/model3/vos/RogueRoleInfo");
}).then(function(t) {
o = t.RogueRoleInfo.type2Items[2];
for (var n in o) {
var r = p.getItem(n, "item");
if (r.fightlimit.length <= 0 && (2 == r.Effect || 3 == r.Effect || 6 == r.Effect || 25 == r.Effect || 23 == r.Effect || 24 == r.Effect || 33 == r.Effect) && (0 == r.combat_type || r.combat_type == a.BattleMgr.mode + 1) && o[n] > 0) {
var s = {
id: parseInt(n),
num: o[n],
cd: i.getItemCD(n),
avail: !0
};
e.push(s);
}
}
return e;
});
return e;
};
o.prototype.getQuickItemList = function() {
var e = this;
a.BattleMgr.mode == s.BattleTypes.ROGUE_PVE && Promise.resolve().then(function() {
return t("../../../../scripts3/model3/RogueRoleModel");
}).then(function(t) {
return t.RogueRoleModel.fightUseItems(e.bs.entityA);
});
return [];
};
return r([ M ], o);
}(c.BtScPanelBase);
o.RoguePanel = I;
cc._RF.pop();
}, {
"../../../../scripts3/model3/RogueRoleModel": void 0,
"../../../../scripts3/model3/vos/RogueRoleInfo": void 0,
"../../../battlesystem/SkillTypes": "SkillTypes",
"../../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../mgrs/BattleMgr": "BattleMgr",
"../../../mgrs/BundleMgr": "BundleMgr",
"../../../mgrs/LayerMgr": "LayerMgr",
"../../../utils/BattleTypes": "BattleTypes",
"../../../utils/EvName": "EvName",
"../../uicomponents/Alert": "Alert",
"../BattlePanelMediator": "BattlePanelMediator",
"../btcomps/ItemSelectView": "ItemSelectView",
"../btcomps/QuickUseView": "QuickUseView",
"../btcomps/UltSkSelectionPane": "UltSkSelectionPane",
"./BtScPanelBase": "BtScPanelBase"
} ],