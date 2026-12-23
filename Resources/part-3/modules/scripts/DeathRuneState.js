DeathRuneState: [ function(t, e) {
"use strict";
cc._RF.push(e, "f8ccbW+/rNC05qBpKAEFswT", "DeathRuneState");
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
var n = t("./DOTEffectB"), r = t("../BattleUtils"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.takeEffect = function() {
t.prototype.takeEffect.call(this);
r.triggerState(1077, this.caster, this.target, this.pSkillID);
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../BattleUtils": "BattleUtils",
"./DOTEffectB": "DOTEffectB"
} ],