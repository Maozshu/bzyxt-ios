UnarmedEffect: [ function(t, e) {
"use strict";
cc._RF.push(e, "833e3aFQwVNb4WoB6iRX8D4", "UnarmedEffect");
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
var n = i.prototype;
n.apply = function() {
this.targetBarefist = this.target.isBareFist();
this.target.unarmed++;
if (!this.targetBarefist) {
var e = t("./StatusEffectFactory").createStatusEffect(2021, this.caster, this.target, this.pSkillID);
this.target.addStatusAtOnce(e);
}
};
n.dispose = function() {
this.target.unarmed--;
if (!this.targetBarefist && this.numRounds >= 3) {
var e = t("./StatusEffectFactory").createStatusEffect(2022, this.caster, this.target, this.pSkillID);
this.target.addStatusAtOnce(e);
}
0 == this.target.unarmed && this.clearEffect();
};
n.clearEffect = function() {
var t = this.target.hasEffectID(2021);
t && this.target.removeStatusEffect(t);
};
return i;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],