Ef298: [ function(t, e) {
"use strict";
cc._RF.push(e, "b3a8cEt5zxL/pDtnqqyX30X", "Ef298");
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
e.prototype.apply = function() {
var t = this.target.hasEffectID(this.dataN[0]), e = 0;
if (t) {
e = (this.caster.id2AttributeDic[this.dataM[0]].finalValue * this.dataM[1] * .01 + this.dataM[2]) * t.numOverlap;
this.target.removeStatusEffect(t);
}
console.log("Ef298状态伤害:" + e);
this.caster.dealDamage(e, this.target);
var o = this.caster.getStateByEffectType(303);
if (o) {
console.log("Ef303状态回血:" + e * o.dataM[0] * .01);
this.caster.heal(e * o.dataM[0] * .01);
}
this.target.battleSystem.addDotInfo({
target: this.target,
dmg: -e
});
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],