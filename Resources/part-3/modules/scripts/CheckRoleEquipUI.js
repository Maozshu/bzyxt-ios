CheckRoleEquipUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "42051DL4d1HTamS+b7b9gdE", "CheckRoleEquipUI");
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
o.CheckRoleEquipUI = void 0;
var a = t("../../../models/InventoryModel"), s = t("../../uicomponents/UIComponent"), l = t("../../../gameconfigs/CFMgr"), c = t("../../../models/PackageModel"), p = t("../../../utils/EqUtils"), h = t("../../../models/MakeUpModel"), u = cc._decorator, f = u.ccclass, d = u.property, g = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.desLabel = null;
e.equipIdAy = [];
e.coatAy = [];
e.equipBtnAy = [];
e.coatBtnAy = [];
e.obj = null;
e.equipmentData = null;
e.materias = {};
e.inhertEquip = null;
e.effectTypeNum = null;
e.curIndex = -1;
e.prefabName = "network/CheckRoleEquipUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = 0; e < 9; e++) {
var o = this.getPathByNode("Bg/ToggleGroup/Toggle" + (e + 1));
e < 7 ? this.equipBtnAy.push(o) : this.coatBtnAy.push(o);
}
};
e.prototype.start = function() {
this.desLabel.getComponent(cc.Widget).updateAlignment();
this.desLabel.maxWidth = this.desLabel.node.width;
this.desLabel.string = "";
var t = this.obj;
if (t.equipments) for (var e in t.equipments) {
var o = t.equipments[e];
if (parseInt(e) < 8 && o > 0) {
var i = a.InventoryModel.parseEq(o, t.equips[o]);
if (l.getItem(i.itemID, "item")) {
var n = {
id: o,
name: c.PackageModel.showEquipName(i, t.ohterInfo.inherit)
};
this.equipIdAy.push(n);
}
} else if (parseInt(e) >= 8 && o > 0) {
var r = a.InventoryModel.parseEq(o, t.equips[o]);
if (l.getItem(r.itemID, "item")) {
var s = {
id: o,
name: c.PackageModel.showEquipName(r, t.ohterInfo.inherit)
};
this.coatAy.push(s);
}
}
}
this.showItems(this.equipIdAy, 0);
this.showItems(this.coatAy, 1);
this.equipIdAy.length ? this.onShowInfo(0) : this.coatAy.length && this.onShowInfo(7);
};
e.prototype.showItems = function(t, e) {
if (0 == e) for (var o = 0; o < this.equipBtnAy.length; o++) if (o < t.length) {
this.equipBtnAy[o].active = !0;
this.equipBtnAy[o].getChildByName("name").getComponent(cc.RichText).string = t[o].name;
} else this.equipBtnAy[o].active = !1; else for (o = 0; o < this.coatBtnAy.length; o++) if (o < t.length) {
this.coatBtnAy[o].active = !0;
this.coatBtnAy[o].getChildByName("name").getComponent(cc.RichText).string = t[o].name;
} else this.coatBtnAy[o].active = !1;
};
e.prototype.setData = function(t) {
this.obj = t;
this.equipmentData = t.equips;
if (t.gemData) {
var e = t.gemData;
for (var o in e) {
var i = a.InventoryModel.parseCrystalItem(e[o]);
this.materias[o] = i;
}
}
this.inhertEquip = t.ohterInfo.inherit ? t.ohterInfo.inherit : {};
};
e.prototype.onSelected = function(t, e) {
var o = parseInt(e);
o == this.curIndex && (t.isChecked = !t.isChecked);
this.onShowInfo(o);
};
e.prototype.onShowInfo = function(t) {
this.effectTypeNum = {};
this.curIndex = t;
if (t < 7) {
for (var e = this.equipIdAy[t].id, o = this.equipmentData[e], i = a.InventoryModel.parseEq(e, o), n = p.EqUtils.equipChangeNormalEq(e, i), r = 0; r < this.equipIdAy.length; r++) {
var s = this.equipmentData[this.equipIdAy[r].id];
if (null != s) {
var c = a.InventoryModel.parseEq(this.equipIdAy[r].id, s), u = p.EqUtils.equipChangeNormalEq(this.equipIdAy[r].id, c);
if (this.inhertEquip.hasOwnProperty(u.uID)) {
var f = l.getItem(this.inhertEquip[u.uID][0], "item");
if (null != (d = l.getItem(f.Effect, "suit"))) {
null == this.effectTypeNum[d.name] && (this.effectTypeNum[d.name] = {
id: -1,
num: 0,
level: 0,
type: -1
});
this.effectTypeNum[d.name].id = d.id;
this.effectTypeNum[d.name].num++;
this.effectTypeNum[d.name].level = d.level;
this.effectTypeNum[d.name].type = d.type;
}
} else {
var d;
f = l.getItem(u.itemId, "item");
if (null != (d = l.getItem(f.Effect, "suit"))) {
null == this.effectTypeNum[d.name] && (this.effectTypeNum[d.name] = {
id: -1,
num: 0,
level: 0,
type: -1
});
this.effectTypeNum[d.name].id = d.id;
this.effectTypeNum[d.name].num++;
this.effectTypeNum[d.name].level = d.level;
this.effectTypeNum[d.name].type = d.type;
}
}
}
}
this.setItemEquipDes(p.EqUtils.getOtherEqDes(n, this.inhertEquip, this.effectTypeNum, this.materias));
} else {
t -= 7;
var g = this.coatAy[t].id, m = l.getItem(g, "item");
this.setItemEquipDes(h.MakeUpModel.getFashionAttribute(m));
}
};
e.prototype.setItemEquipDes = function(t) {
this.desLabel.string = t;
};
r([ d(cc.RichText) ], e.prototype, "desLabel", void 0);
return r([ f ], e);
}(s.UIComponent);
o.CheckRoleEquipUI = g;
cc._RF.pop();
}, {
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../models/InventoryModel": "InventoryModel",
"../../../models/MakeUpModel": "MakeUpModel",
"../../../models/PackageModel": "PackageModel",
"../../../utils/EqUtils": "EqUtils",
"../../uicomponents/UIComponent": "UIComponent"
} ],