Ef282: [ function(t, e) {
"use strict";
cc._RF.push(e, "104fbDY5lJIJZUwUkneXIqW", "Ef282");
function o(t, e) {
for (var o = 0; o < e.length; o++) {
var i = e[o];
i.enumerable = i.enumerable || !1;
i.configurable = !0;
"value" in i && (i.writable = !0);
Object.defineProperty(t, i.key, i);
}
}
function i(t, e, i) {
e && o(t.prototype, e);
i && o(t, i);
Object.defineProperty(t, "prototype", {
writable: !1
});
return t;
}
function n(t, e) {
t.prototype = Object.create(e.prototype);
t.prototype.constructor = t;
r(t, e);
}
function r(t, e) {
return (r = Object.setPrototypeOf || function(t, e) {
t.__proto__ = e;
return t;
})(t, e);
}
var a = t("./SEBase"), s = t("./StatusEffectFactory"), l = t("../battleinfo/RecordTypes"), c = t("../utils/ArrayUtils"), p = t("../ConfigMgr"), h = function(t) {
n(e, t);
function e() {
var e;
(e = t.call(this) || this).overlapBonus = 0;
return e;
}
var o = e.prototype;
o.apply = function() {
this.target.atkerOrCounterHitEfOnVictim.push(this);
};
o.dispose = function() {
var t = this.target.atkerOrCounterHitEfOnVictim.indexOf(this);
c.fastRemoveAt(t, this.target.atkerOrCounterHitEfOnVictim);
};
o.calculateDmg = function() {
var t = this.dataM, e = this.overlapMultiplier * this.numOverlap * (.01 * t[0] * this.caster.attack.finalValue + t[1]);
(e *= 1 + .01 * this.caster.fdmgBonus.finalValue) < 0 && (e = 0);
return Math.floor(e);
};
o.trigger = function(t, e) {
var o = this.dataN.length > 0 ? this.dataN : [ 0, 0 ];
if (e == o[0]) {
var i = this.calculateDmg(), n = t.getStateByEffectType(254);
n && n.dataN.indexOf(this.Effect) >= 0 && (i *= 1 + .01 * n.dataM[0]);
this.target.dealDamage(i, t);
t.extraDmg.push(i);
console.log("Ef282===伤害:", i);
var r = this.target.battleSystem;
if (o[1]) {
var a = s.createStatusEffect(o[1], this.target, t, this.pSkillID);
t.addStatusAtOnce(a);
r.dispatchRecord && r.dispatchRecord({
t: l.STATES,
d: [ t.battleID, o[1] ]
});
}
for (var c = this.target.statusEffects.begin(); c.data; ) {
var h = c.data;
22 == p.getItem(h.id, "buff").Effect && h.absorb(this._id, i);
c.next();
}
}
};
i(e, [ {
key: "overlapMultiplier",
get: function() {
return 1 + this.numOverlap * this.overlapBonus;
}
} ]);
return e;
}(a);
e.exports = h;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"../battleinfo/RecordTypes": "RecordTypes",
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],