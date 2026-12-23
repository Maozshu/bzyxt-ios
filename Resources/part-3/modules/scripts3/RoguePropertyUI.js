RoguePropertyUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9b968SoccdHYIZTXqlGGRyU", "RoguePropertyUI");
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
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/battlesystem/EquipmentType"), p = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../../scripts/mgrs/BundleMgr"), h = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../../../scripts/mgrs/LayerMgr"), d = t("../../../model3/vos/RogueRoleInfo"), g = t("../../../../scripts/battlesystem/SkillTypes"), m = t("../../../../scripts/battlesystem/utils/WeaponTypes"), f = t("../../../utils3/RogueUtils"), y = t("../../../../scripts/gui/uicomponents/Alert"), v = cc._decorator, _ = v.ccclass, M = (v.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/home/RoguePropertyUI";
e.HPLabel = null;
e.MPLabel = null;
e.strengthLabel = null;
e.shenFaLabel = null;
e.genguLabel = null;
e.perceptionLabel = null;
e.attackLabel = null;
e.defenseLabel = null;
e.hitChanceLabel = null;
e.dodgeLabel = null;
e.pierceLabel = null;
e.coefLabel = null;
e.weaponLabel = null;
e.armorLabel = null;
e.skillLabel = null;
e.neigongLabel = null;
e.qinggongLabel = null;
e.roleDressUI = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.HPLabel = this.getPathByNode("BaseInfoBg/HP");
this.MPLabel = this.getPathByNode("BaseInfoBg/box/MP");
this.strengthLabel = this.getPathByNode("BaseInfoBg/Strength");
this.shenFaLabel = this.getPathByNode("BaseInfoBg/Shenfa");
this.genguLabel = this.getPathByNode("BaseInfoBg/Gengu");
this.perceptionLabel = this.getPathByNode("BaseInfoBg/Perception");
this.attackLabel = this.getPathByNode("BaseInfoBg/Attack");
this.defenseLabel = this.getPathByNode("BaseInfoBg/Defense");
this.hitChanceLabel = this.getPathByNode("BaseInfoBg/HitChance");
this.dodgeLabel = this.getPathByNode("BaseInfoBg/Doge");
this.pierceLabel = this.getPathByNode("BaseInfoBg/Pierce");
this.coefLabel = this.getPathByNode("BaseInfoBg/Coef");
this.weaponLabel = this.getPathByNode("EquipInfoBg/Weapon");
this.armorLabel = this.getPathByNode("EquipInfoBg/Armor");
this.skillLabel = this.getPathByNode("InfoBg/AttackSkill");
this.neigongLabel = this.getPathByNode("InfoBg/Neigong");
this.qinggongLabel = this.getPathByNode("InfoBg/Qinggong");
this.roleDressUI = this.getPathByNode("InfoBg/role/RoleDressUI");
this.roleDressUI.addComponent("RogueDressUI");
var e = d.RogueRoleInfo.degreeLv, o = this.getPathByNode("BaseInfoBg/box/degree"), i = this.getPathByNode("BaseInfoBg/box/degree/dTip");
o.getComponent(cc.Label).string = e <= 0 ? "" : "（" + r.getText(p.getItem(e, "degree").name) + "）";
o.active = d.RogueRoleInfo.degreeLv > 0;
this.addButtonListen(o, this, this.onClickDegree);
this.addButtonListen(i, this, this.onClickDTip);
this.setBaseInfo();
};
e.prototype.start = function() {};
e.prototype.setBaseInfo = function() {
var t, e = d.RogueRoleInfo.entity, o = "", i = " :  ";
o = r.getText(2) + i + Math.floor(e.hp.remaining) + "/" + Math.floor(e.hp.limit) + "(" + Math.floor(e.hp.limit / e.hp.finalValue * 100) + "%)";
this.HPLabel.getComponent(cc.Label).string = o;
o = r.getText(3) + i + Math.floor(e.mp.remaining) + "/" + Math.floor(e.mp.limit);
this.MPLabel.getComponent(cc.Label).string = o;
o = r.getText(41) + i + e.strength.finalValue;
this.strengthLabel.getComponent(cc.Label).string = o;
this.showBonus(this.strengthLabel, 1);
o = r.getText(42) + i + e.shenfa.finalValue;
this.shenFaLabel.getComponent(cc.Label).string = o;
this.showBonus(this.shenFaLabel, 2);
o = r.getText(44) + i + e.gengu.finalValue;
this.genguLabel.getComponent(cc.Label).string = o;
this.showBonus(this.genguLabel, 3);
o = r.getText(43) + i + e.perception.finalValue;
this.perceptionLabel.getComponent(cc.Label).string = o;
this.showBonus(this.perceptionLabel, 4);
o = r.getText(48) + i + Math.floor(e.attack.finalValue);
this.attackLabel.getComponent(cc.Label).string = o;
this.showBonus(this.attackLabel, 9);
o = r.getText(49) + i + (e.defense.finalValue < 0 ? 0 : Math.floor(e.defense.finalValue));
this.defenseLabel.getComponent(cc.Label).string = o;
this.showBonus(this.defenseLabel, 10);
o = r.getText(46) + i + Math.floor(e.hitChance.finalValue);
this.hitChanceLabel.getComponent(cc.Label).string = o;
this.showBonus(this.hitChanceLabel, 7);
o = r.getText(47) + i + Math.floor(e.dodge.finalValue);
this.dodgeLabel.getComponent(cc.Label).string = o;
this.showBonus(this.dodgeLabel, 8);
o = r.getText(1079) + i + e.penetration.finalValue;
this.pierceLabel.getComponent(cc.Label).string = o;
var s = null, n = e.getEquipment(c.WEAPON);
o = r.getText(68) + i;
if (n) {
t = (s = d.RogueRoleInfo.getEquipmentInfo(n.id)).itemID;
o += r.getText(p.getItem(t, "item").Name);
} else o += r.getText(363);
this.weaponLabel.getComponent(cc.Label).string = o;
var a = e.getEquipment(c.CLOTHES);
o = r.getText(63) + i;
if (a) {
t = d.RogueRoleInfo.getEquipmentInfo(a.id).itemID;
o += r.getText(p.getItem(t, "item").Name);
} else o += r.getText(363);
this.armorLabel.getComponent(cc.Label).string = o;
var l = e.fistCo, h = 0, u = 1073;
if (s) {
var y = s.itemID, v = null;
y && (y = 1e3 != y && 0 != y && (v = p.getItem(y, "item")) && 1e3 != v.equip ? v.equip : 0);
var _ = void 0;
if (0 === y) _ = g.FIST; else switch (p.getItem(y, "item").WeaponType) {
case m.SWORD:
_ = g.SWORD;
l = e.swordCo;
u = 1074;
break;

case m.BLADE:
_ = g.BLADE;
l = e.bladeCo;
u = 1075;
break;

case m.STICK:
_ = g.STICK;
l = e.stickCo;
u = 1076;
break;

case m.WHIP:
_ = g.WHIP;
l = e.whipCo;
u = 1077;
break;

case m.HIDDEN_WEAPON:
_ = g.HIDDEN_WEAPON;
l = e.hiddenWpCo;
u = 1078;
break;

default:
_ = g.FIST;
l = e.fistCo;
u = 1073;
}
h = e.getEquippedSkill(_);
}
o = r.getText(u) + i + l.finalValue;
this.coefLabel.getComponent(cc.Label).string = o;
o = r.getText(6001911) + r.getText(h ? f.RogueUtils.getSkillName(h) : 363);
this.skillLabel.getComponent(cc.Label).string = o;
h = e.getEquippedSkill(g.NEIGONG);
o = r.getText(6001912) + r.getText(h ? f.RogueUtils.getSkillName(h) : 363);
this.neigongLabel.getComponent(cc.Label).string = o;
h = e.getEquippedSkill(g.QINGONG);
o = r.getText(6001913) + r.getText(h ? f.RogueUtils.getSkillName(h) : 363);
this.qinggongLabel.getComponent(cc.Label).string = o;
};
e.prototype.showBonus = function(t, e) {
var o = d.RogueRoleInfo.entity;
if (o) {
var i = t.getChildByName("bonus"), s = o.id2AttributeDic[e], n = s.finalValue - s.getRawValue();
if (n) {
i.active = !0;
i.getComponent(cc.Label).string = "(" + (n > 0 ? "+" : "") + n + ")";
i.color = cc.color().fromHEX(n > 0 ? "#FF0000" : "#006200");
} else i.active = !1;
}
};
e.prototype.onClickDegree = function() {
l.default.prefabs.load("rogue/home/RogueDegreeUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
h.PopUpMgr.addPopUp(o, u.LayerMgr.popUpLayer, h.Modal.Translucent, !0);
o.addComponent("RogueDegreeUI");
});
};
e.prototype.onClickDTip = function() {
y.default.show(r.getText(6003687));
};
e.prototype.callOnClose = function() {};
return n([ _ ], e);
}(a.UIComponent));
o.default = M;
cc._RF.pop();
}, {
"../../../../scripts/battlesystem/EquipmentType": void 0,
"../../../../scripts/battlesystem/SkillTypes": void 0,
"../../../../scripts/battlesystem/utils/WeaponTypes": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../model3/vos/RogueRoleInfo": "RogueRoleInfo",
"../../../utils3/RogueUtils": "RogueUtils"
} ],