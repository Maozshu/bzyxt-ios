Ef227: [ function(t, e) {
"use strict";
cc._RF.push(e, "d9837EwvphH5LqkNhBkVA1y", "Ef227");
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
var n = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.calculateDmg = function() {
var t = this.caster.getSkill(this.dataN[0]), e = 0;
if (t) {
var o = t.selectFeat(this.target);
e = .01 * t.calculateDmg(this.target, o, 1, !1) * this.dataM[0];
}
return Math.floor(e);
};
i.applyEffectDmg = function(t) {
t *= 1 + this.dmgMultiplier;
var e = this.target.hp.remaining, o = this.target.getStateByEffectType(254);
o && o.dataN.indexOf(this.Effect) >= 0 && (t *= 1 + .01 * o.dataM[0]);
this.caster.dealDamage(t, this.target);
this.target.extraDmg227[this.id] = [ e - this.target.hp.remaining, 0 ];
var i = this.target.battleSystem;
if (this.target.defaultTarget) for (var n = i.getActingGrp(this.target.battleID).getAllFighters(), r = 0; r < n.length; ++r) {
var a = n[r];
if (a.battleID != this.target.battleID) {
if (this.target.x - 1 >= 0 && this.target.x - 1 == a.x && this.target.y == a.y) {
e = a.hp.remaining;
this.caster.dealDamage(t, a);
a.extraDmg227[this.id] = [ e - a.hp.remaining, 0 ];
}
if (this.target.x + 1 <= 3 && this.target.x + 1 == a.x && this.target.y == a.y) {
e = a.hp.remaining;
this.caster.dealDamage(t, a);
a.extraDmg227[this.id] = [ e - a.hp.remaining, 0 ];
}
if (this.target.y + 1 <= 3 && this.target.x == a.x && this.target.y + 1 == a.y) {
e = a.hp.remaining;
this.caster.dealDamage(t, a);
a.extraDmg227[this.id] = [ e - a.hp.remaining, 0 ];
}
if (this.target.y - 1 >= 0 && this.target.x == a.x && this.target.y - 1 == a.y) {
e = a.hp.remaining;
this.caster.dealDamage(t, a);
a.extraDmg227[this.id] = [ e - a.hp.remaining, 0 ];
}
if (this.target.x - 1 >= 0 && this.target.y - 1 >= 0 && this.target.x - 1 == a.x && this.target.y - 1 == a.y) {
e = a.hp.remaining;
this.caster.dealDamage(t, a);
a.extraDmg227[this.id] = [ e - a.hp.remaining, 0 ];
}
if (this.target.x - 1 >= 0 && this.target.y + 1 <= 3 && this.target.x - 1 == a.x && this.target.y + 1 == a.y) {
e = a.hp.remaining;
this.caster.dealDamage(t, a);
a.extraDmg227[this.id] = [ e - a.hp.remaining, 0 ];
}
if (this.target.x + 1 <= 3 && this.target.y - 1 >= 0 && this.target.x + 1 == a.x && this.target.y - 1 == a.y) {
e = a.hp.remaining;
this.caster.dealDamage(t, a);
a.extraDmg227[this.id] = [ e - a.hp.remaining, 0 ];
}
if (this.target.x + 1 <= 3 && this.target.y + 1 <= 3 && this.target.x + 1 == a.x && this.target.y + 1 == a.y) {
e = a.hp.remaining;
this.caster.dealDamage(t, a);
a.extraDmg227[this.id] = [ e - a.hp.remaining, 0 ];
}
}
}
null !== this.healFun && this.healFun(t);
};
return e;
}(t("./DotEfBase"));
e.exports = n;
cc._RF.pop();
}, {
"./DotEfBase": "DotEfBase"
} ],