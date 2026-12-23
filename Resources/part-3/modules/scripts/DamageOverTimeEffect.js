DamageOverTimeEffect: [ function(t, e) {
"use strict";
cc._RF.push(e, "569adojiYxArIDn/BbJyDEN", "DamageOverTimeEffect");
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
e.prototype.calculateDmg = function() {
var t = this.dataN, e = this.dataM, o = t.length > 0 ? t[0] : 0, i = e.length > 0 ? e[0] : 0, n = this.overlapMultiplier * this.numOverlap * (.01 * o * this.caster.attack.finalValue + i);
(n *= 1 + .01 * this.caster.fdmgBonus.finalValue) < 0 && (n = 0);
return Math.floor(n);
};
return e;
}(t("./DotEfBase"));
e.exports = n;
cc._RF.pop();
}, {
"./DotEfBase": "DotEfBase"
} ],