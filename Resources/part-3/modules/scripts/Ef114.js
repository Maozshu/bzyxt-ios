Ef114: [ function(t, e) {
"use strict";
cc._RF.push(e, "19c99Xfo2FJcovpeob6makT", "Ef114");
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
var n = t("./TrigState"), r = t("../utils/ArrayUtils"), a = function(e) {
o(i, e);
function i() {
return e.apply(this, arguments) || this;
}
var n = i.prototype;
n.apply = function() {
this.target.victimHitEfOnAtker.push(this);
};
n.dispose = function() {
var t = this.target.victimHitEfOnAtker.indexOf(this);
r.fastRemoveAt(t, this.target.victimHitEfOnAtker);
};
n.trigger = function(e) {
if (e.shipoActionState) {
var o = t("./StatusEffectFactory").createStatusEffect(this.dataN[0], this.caster, this.target, this.pSkillID);
this.target.addStatusAtOnce(o);
}
};
return i;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./StatusEffectFactory": "StatusEffectFactory",
"./TrigState": "TrigState"
} ],