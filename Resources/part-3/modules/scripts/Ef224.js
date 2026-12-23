Ef224: [ function(t, e) {
"use strict";
cc._RF.push(e, "a834cT2GjlKmLYky1Sz3Nwn", "Ef224");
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
var n = t("./SEBase"), r = t("./StatusEffectFactory"), a = t("../battleinfo/RecordTypes"), s = t("../utils/ArrayUtils"), l = t("../ConfigMgr"), c = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.atkerOrCounterHitEfOnVictim.push(this);
};
i.dispose = function() {
var t = this.target.atkerOrCounterHitEfOnVictim.indexOf(this);
s.fastRemoveAt(t, this.target.atkerOrCounterHitEfOnVictim);
};
i.calculateDmg = function() {
var t = this.dataM, e = t.length > 0 ? t : [ 0, 0 ], o = this.target.getSkillLv(this.target.attackSkillEquipped), i = this.numOverlap * (e[1] + .01 * e[0] * o) * (1 + .01 * o);
i *= 1 + .01 * this.target.fdmgBonus.finalValue;
console.log("Ef224===参数", this.numOverlap, e[1], e[0], o, this.target.fdmgBonus.finalValue, this.pSkillID);
i < 0 && (i = 0);
return Math.floor(i);
};
i.trigger = function(t, e) {
var o = this.dataN.length > 0 ? this.dataN : [ 0, 0 ];
if (e == o[0]) {
var i = this.calculateDmg(), n = t.getStateByEffectType(254);
n && n.dataN.indexOf(this.Effect) >= 0 && (i *= 1 + .01 * n.dataM[0]);
this.target.dealDamage(i, t);
t.extraDmg.push(i);
console.log("Ef224===伤害:", i);
var s = this.target.battleSystem;
if (o[1]) {
var c = r.createStatusEffect(o[1], this.target, t, this.pSkillID);
t.addStatusAtOnce(c);
s.dispatchRecord && s.dispatchRecord({
t: a.STATES,
d: [ t.battleID, o[1] ]
});
}
for (var p = this.target.statusEffects.begin(); p.data; ) {
var h = p.data;
22 == l.getItem(h.id, "buff").Effect && h.absorb(this._id, i);
p.next();
}
}
};
return e;
}(n);
e.exports = c;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"../battleinfo/RecordTypes": "RecordTypes",
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],