StateTrigRandState: [ function(t, e) {
"use strict";
cc._RF.push(e, "f3b07SbUvFPJrteyJ3V8IDc", "StateTrigRandState");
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
var n = function(e) {
o(i, e);
function i() {
return e.apply(this, arguments) || this;
}
i.prototype.takeEffect = function() {
var e = this.target.battleSystem;
if (!this.target.isFrozen && !this.target.sealed && 100 * e.getRand() < this.dataM[0]) {
var o = this.dataN, i = Math.floor(e.getRand() * o.length), n = t("./StatusEffectFactory").createStatusEffect(o[i], this.caster, this.target, this.pSkillID);
this.target.addStatusEffect(n);
}
};
return i;
}(t("./OverTimeEffect"));
e.exports = n;
cc._RF.pop();
}, {
"./OverTimeEffect": "OverTimeEffect",
"./StatusEffectFactory": "StatusEffectFactory"
} ],