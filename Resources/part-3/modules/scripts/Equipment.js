Equipment: [ function(t, e) {
"use strict";
cc._RF.push(e, "75ecfsOThFDZr5JceG2S8k6", "Equipment");
function o(t, e) {
t.prototype = Object.create(e.prototype);
t.prototype.constructor = t;
i(t, e);
}
function i(t, e) {
return (i = Object.setPrototypeOf || function(t, e) {
t.__proto__ = e;
return t;
})(t, e);
}
var n = t("./EquipmentBase"), r = t("./ConfigMgr"), a = t("./ItemUtils"), s = t("./attributesystem/RawBonus"), l = function(t) {
o(e, t);
function e(e, o) {
var i;
o || (o = 0);
(i = t.call(this, e) || this).bonuses = [];
i.randBonuses = {};
i.states = [];
i.parentID = o;
return i;
}
var i = e.prototype;
i.getDisplayID = function() {
return this.parentID ? this.parentID : this.data.itemID;
};
i.addProperty = function(t, e, o) {
var i = new s(o);
switch (e) {
case 3:
var n = t.mp.limit;
t.gengu.addRawBonus(i);
var r = t.mp.limit;
t.addEqMp += r - n;
break;

default:
t.id2AttributeDic[e].addRawBonus(i);
if (6 == e) {
t.addEqMp += i.baseValue;
t.id2AttributeDic[6].equipAttruteNum = i.baseValue;
}
}
this.bonuses.push([ e, i ]);
};
i.armDemonPart = function(t) {
if (this._data.crystalIds) {
var e = a.getDemonEquipBonus(this.getDisplayID());
for (var o in e) this.addProperty(t, parseInt(o), e[o]);
if (Object.keys(t.crystalDic).length > 0) for (var i = 0; i < this._data.crystalIds.length; i++) {
var n = this._data.crystalIds[i];
if (n > 0) {
var r = t.crystalDic[n], s = a.chaosAttrSplit(r.attrMap);
for (var l in s) this.addProperty(t, parseInt(l), parseInt(s[l]));
}
}
}
};
i.arm = function(t) {
for (var e = r.getItem(this._data.itemID, "item"), o = r.getItem(this.getDisplayID(), "item"), i = 1; i <= 5; ++i) {
var n = "Property" + i;
if (e.hasOwnProperty(n) && 0 != e[n]) {
var l = "Data" + i;
this.addProperty(t, e[n], e[l]);
}
}
this.armDemonPart(t);
for (i = 0; i < o.BuffSet.length; ++i) t.attachPassiveSkill(o.BuffSet[i]);
this.states = this.states.concat(o.BuffSet);
var c = this._data.attrs;
for (var p in c) {
var h = parseInt(p), u = c[p];
switch (h) {
case 19:
t.skillLvBonusDic.hasOwnProperty(u[0]) || (t.skillLvBonusDic[u[0]] = 0);
var f = a.getFluctdBonusVByType(h, u[1], this._data.itemID, this._data.numAttr);
t.skillLvBonusDic[u[0]] += f;
this.randBonuses[h] = f;
break;

case 7:
break;

default:
var d = new s(a.getFluctdBonusVByType(h, u, this._data.itemID, this._data.numAttr));
switch (h) {
case 1:
t.attack.addRawBonus(d);
break;

case 2:
t.defense.addRawBonus(d);
break;

case 3:
t.penetration.addRawBonus(d);
break;

case 4:
t.hp.addRawBonus(d);
break;

case 5:
t.hitChance.addRawBonus(d);
break;

case 6:
t.dodge.addRawBonus(d);
break;

case 8:
t.strength.addRawBonus(d);
break;

case 9:
t.shenfa.addRawBonus(d);
break;

case 10:
var g = t.mp.limit;
t.gengu.addRawBonus(d);
var m = t.mp.limit;
t.addEqMp += m - g;
break;

case 11:
t.perception.addRawBonus(d);
break;

case 12:
t.fistCo.addRawBonus(d);
break;

case 13:
t.swordCo.addRawBonus(d);
break;

case 14:
t.bladeCo.addRawBonus(d);
break;

case 15:
t.stickCo.addRawBonus(d);
break;

case 16:
t.whipCo.addRawBonus(d);
break;

case 17:
t.hiddenWpCo.addRawBonus(d);
break;

case 18:
t.neishangResistance.addRawBonus(d);
}
this.randBonuses[h] = d;
}
}
};
i.disarm = function(t) {
for (var e = 0; e < this.bonuses.length; e++) {
var o = this.bonuses[e][0], i = this.bonuses[e][1];
switch (o) {
case 3:
var n = t.mp.limit;
t.gengu.removeRawBonus(i);
var r = t.mp.limit;
t.addEqMp += r - n;
break;

default:
t.id2AttributeDic[o].removeRawBonus(i);
6 == o && (t.addEqMp -= i.baseValue);
}
}
for (var a = 0; a < this.states.length; ++a) t.detachPassiveSkill(this.states[a]);
for (var s in this.randBonuses) {
i = this.randBonuses[s];
switch (parseInt(s)) {
case 19:
var l = this._data.attrs[s];
t.skillLvBonusDic[l[0]] -= i;
0 == t.skillLvBonusDic[l[0]] && delete t.skillLvBonusDic[l[0]];
break;

case 7:
break;

case 1:
t.attack.removeRawBonus(i);
break;

case 2:
t.defense.removeRawBonus(i);
break;

case 3:
t.penetration.removeRawBonus(i);
break;

case 4:
t.hp.removeRawBonus(i);
break;

case 5:
t.hitChance.removeRawBonus(i);
break;

case 6:
t.dodge.removeRawBonus(i);
break;

case 8:
t.strength.removeRawBonus(i);
break;

case 9:
t.shenfa.removeRawBonus(i);
break;

case 10:
n = t.mp.limit;
t.gengu.removeRawBonus(i);
r = t.mp.limit;
t.addEqMp += r - n;
break;

case 11:
t.perception.removeRawBonus(i);
break;

case 12:
t.fistCo.removeRawBonus(i);
break;

case 13:
t.swordCo.removeRawBonus(i);
break;

case 14:
t.bladeCo.removeRawBonus(i);
break;

case 15:
t.stickCo.removeRawBonus(i);
break;

case 16:
t.whipCo.removeRawBonus(i);
break;

case 17:
t.hiddenWpCo.removeRawBonus(i);
break;

case 18:
t.neishangResistance.removeRawBonus(i);
}
}
};
return e;
}(n);
e.exports = l;
cc._RF.pop();
}, {
"./ConfigMgr": "ConfigMgr",
"./EquipmentBase": "EquipmentBase",
"./ItemUtils": "ItemUtils",
"./attributesystem/RawBonus": "RawBonus"
} ],