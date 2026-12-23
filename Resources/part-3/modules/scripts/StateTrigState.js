StateTrigState: [ function(t, e) {
"use strict";
cc._RF.push(e, "75c59pYIQ1LJL4aJarz2vI0", "StateTrigState");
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
for (var e = t("./StatusEffectFactory"), o = 0; o < this.dataN.length; o++) {
var i = e.createStatusEffect(this.dataN[o], this.caster, this.target, this.pSkillID);
this.target.addStatusEffect(i);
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