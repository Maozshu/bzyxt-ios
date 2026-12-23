Ef201: [ function(t, e) {
"use strict";
cc._RF.push(e, "90925duGq9HibdcxzewjnzH", "Ef201");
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
var n = t("./SEBase"), r = t("./StatusEffectFactory"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.oppTurnUpdate = function() {
if (this.target.isDead) for (var t = this.target.battleSystem.getOppGrp(this.target.battleID).getAllFighters(), e = 0; e < t.length; ++e) for (var o = t[e], i = 0; i < this.dataN.length; i++) {
var n = r.createStatusEffect(this.dataN[i], this.target, o, 0);
o.addStatusAtOnce(n);
}
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],