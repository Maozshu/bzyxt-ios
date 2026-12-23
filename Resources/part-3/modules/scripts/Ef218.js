Ef218: [ function(t, e) {
"use strict";
cc._RF.push(e, "1f52e0l/CBITZKvLHcA6GgA", "Ef218");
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
for (var t = this.target.battleSystem.getActingGrp(this.target.battleID).getAllActiveFighters(), e = t.length, o = 0, i = 0; i < t.length; ++i) if (t[i].hasEffectID(this.dataN[0]) && e == ++o) for (var n = 0; n < this.dataM.length; n++) {
var a = r.createStatusEffect(this.dataM[n], this.target, this.target, 0);
this.target.addStatusAtOnce(a);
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