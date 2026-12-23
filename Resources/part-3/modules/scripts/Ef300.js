Ef300: [ function(t, e) {
"use strict";
cc._RF.push(e, "223bfeTgyNEJZgAdf7ZiOUD", "Ef300");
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
var n = t("../utils/ArrayUtils"), r = t("../ConfigMgr"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.atkerOrCounterHitEfOnVictim.push(this);
};
i.dispose = function() {
var t = this.target.atkerOrCounterHitEfOnVictim.indexOf(this);
n.fastRemoveAt(t, this.target.atkerOrCounterHitEfOnVictim);
};
i.trigger = function(t) {
if (t.getStateByEffectType(this.dataN[0])) {
var e = Math.floor(t.hp.remaining * this.dataM[0] * .01), o = t.getStateByEffectType(254);
o && o.dataN.indexOf(this.Effect) >= 0 && (e *= 1 + .01 * o.dataM[0]);
var i = this.target.attack.finalValue * this.dataM[0] * t.hp.remaining / t.hp.finalValue * r.getConst(419);
(e = Math.min(e, i)) < 0 && (e = 0);
console.log("Ef300伤害:", e);
this.target.dealDamage(e, t);
this.target.battleSystem.addDotInfo({
target: t,
dmg: -e
});
}
};
return e;
}(t("./SEBase"));
e.exports = a;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],