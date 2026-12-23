Ef139: [ function(t, e) {
"use strict";
cc._RF.push(e, "03980gzLCJAYp0F2SEHOt4G", "Ef139");
function o(t) {
if (void 0 === t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
return t;
}
function i(t, e) {
t.prototype = Object.create(e.prototype);
t.prototype.constructor = t;
n(t, e);
}
function n(t, e) {
return (n = Object.setPrototypeOf || function(t, e) {
t.__proto__ = e;
return t;
})(t, e);
}
var r = t("../EquipmentType"), a = t("../attributesystem/StateBonusSp"), s = t("./AddBnsEfBase"), l = t("../ConfigMgr"), c = function(t) {
i(e, t);
function e() {
var e;
(e = t.call(this) || this).bonus = new a();
e.bonus.parentSe = o(e);
e.allDefenders = [];
return e;
}
var n = e.prototype;
n.apply = function() {
this.bonus.stID = this.id;
this.bonus.lv = this.getLv();
this.bonus.host = this.caster;
this.bonus.nOrm = 1;
this.bonus.adderCoe = this.numOverlap;
this.addBonus2Attr(this.target.id2AttributeDic[this.dataN[0]], this.bonus);
};
n.dispose = function() {
this.removeBonusFromAttr(this.target.id2AttributeDic[this.dataN[0]], this.bonus);
};
n.getBonusValue = function() {
if (this.caster.defaultTarget && (a = this.caster.battleSystem).sqGroupA && 0 == this.allDefenders.length) for (var t = (a.sqGroupA.getPlayer(this.target.battleID) ? a.sqGroupA : a.sqGroupB).getAllFighters(), e = 0; e < t.length; e++) this.allDefenders.push(t[e]);
var o = 0;
switch (this.dataM[0]) {
case 1:
var i = this.target.getEquipment(r.WEAPON);
i && (o = l.getItem(i.data.itemID, "item").equiplevel * this.dataM[1] / 1e4);
break;

case 2:
var n = 0;
if (this.caster.defaultTarget) {
var a;
if ((a = this.caster.battleSystem).sqGroupA) {
for (var s = 0; s < this.allDefenders.length; s++) n += this.allDefenders[s].numStuffed;
n /= this.allDefenders.length;
}
} else this.caster.opponent && (n = this.caster.opponent.numStuffed);
o = this.dataM[1] + n / 100 * this.dataM[2];
break;

case 3:
var c = Math.floor(this.target.hp.remaining / this.target.hp.limit * 100), p = this.dataM[1];
c > (u = this.dataM[2]) ? c = u : c < p && (c = p);
o = (1 - (c - p) / (u - p)) * this.dataM[3];
break;

case 4:
c = Math.floor(this.target.mp.remaining / this.target.mp.limit * 100), p = this.dataM[1];
c > (u = this.dataM[2]) ? c = u : c < p && (c = p);
o = (1 - (c - p) / (u - p)) * this.dataM[3];
break;

case 5:
c = this.target.coins, p = this.dataM[1];
o = (u = this.dataM[2]) * c / p;
break;

case 6:
var h = this.target.skills, u = (p = this.dataM[1], this.dataM[2]);
c = 0;
for (var f in h) {
var d = l.getItem(f, "skill");
1 == p ? d.Type > 3 && c++ : p == d.Type && c++;
}
o = u * c;
break;

case 7:
var g = this.target.treasure;
p = this.dataM[1], c = 0;
for (var m in g) c += g[m];
o = p * c;
break;

case 8:
h = this.target.skills, p = this.dataM[1], u = this.dataM[2];
var y = this.dataM.slice(3);
c = 0;
for (var v in h) for (var _ = 0; _ < y.length; _++) if (v == y[_]) {
c += this.target.getSkillLv(v);
break;
}
o = p * Math.log(.001 * u * c / 20 + 1);
break;

case 9:
c = this.target.evilness, p = this.dataM[1], u = this.dataM[2];
c < p ? c = p : c > u && (c = u);
o = (1 - (c - p) / (u - p)) * this.dataM[3];
break;

case 10:
var S = this.target.evilness, M = 0;
this.target.opponent && (M = this.target.opponent.evilness);
c = S - M, p = this.dataM[1], u = this.dataM[2];
c < p ? c = p : c > u && (c = u);
o = (1 - (c - p) / (u - p)) * this.dataM[3];
break;

case 11:
var I = 0;
this.target.opponent && (I = this.target.opponent.defense.finalValue);
(c = (I - (p = this.dataM[1])) * (u = this.dataM[2]) * .01) < 0 && (c = 0);
o = c;
}
return Math.floor(100 * o + .5) / 100;
};
return e;
}(s);
e.exports = c;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"../EquipmentType": "EquipmentType",
"../attributesystem/StateBonusSp": "StateBonusSp",
"./AddBnsEfBase": "AddBnsEfBase"
} ],