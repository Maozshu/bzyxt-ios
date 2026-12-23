PoisonA: [ function(t, e) {
"use strict";
cc._RF.push(e, "65a01B+Z49DQLDlr+hY1PH1", "PoisonA");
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
var n = t("../Flags"), r = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.calculateDmg = function() {
var e = t.prototype.calculateDmg.call(this), o = this.target.poisonResistence.finalValue, i = this.caster.poisonBuff.finalValue;
n.debug && console.log("PoisonA Caster's poison bonus:" + i + "\r\nTarget's posion Resist: " + o);
o > 100 && (o = 100);
return Math.floor(e * (1 + .01 * i) * (1 - .01 * o));
};
return e;
}(t("./DamageOverTimeEffect"));
e.exports = r;
cc._RF.pop();
}, {
"../Flags": "Flags",
"./DamageOverTimeEffect": "DamageOverTimeEffect"
} ],