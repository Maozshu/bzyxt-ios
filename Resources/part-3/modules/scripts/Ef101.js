Ef101: [ function(t, e) {
"use strict";
cc._RF.push(e, "43268lLgWpOMbqNU+CHuOsM", "Ef101");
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
i.prototype.apply = function() {
var e = this.target.battleSystem;
if (e && 100 * e.getRand() < this.dataN[0]) {
var o = this.dataM, i = o[Math.floor(e.getRand() * o.length)], n = t("./StatusEffectFactory").createStatusEffect(i, this.caster, this.target, this.pSkillID);
this.target.addStatusAtOnce(n);
this.target.eventBus.dispatch("statusEffectAdded", n);
}
};
return i;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],