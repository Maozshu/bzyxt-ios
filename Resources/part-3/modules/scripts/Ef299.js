Ef299: [ function(t, e) {
"use strict";
cc._RF.push(e, "85eb3KWlgRDVLfu5L7bv5XE", "Ef299");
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
var n = t("../utils/ArrayUtils"), r = function(t) {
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
var e = t.hasEffectID(this.dataN[0]), o = this.target.battleSystem;
if (e) {
var i = this.target.tempDmg * this.dataM[0] * .01;
t.dealDamage(i, this.target);
o.addDotInfo({
target: this.target,
dmg: -i
});
if (this.target.defaultTarget) for (var n = o.getActingGrp(this.target.battleID).getAllFighters(), r = 0; r < n.length; ++r) {
var a = n[r];
if (a.battleID != this.target.battleID) {
i = this.target.tempDmg * this.dataM[0] * .01;
t.dealDamage(i, a);
o.addDotInfo({
target: a,
dmg: -i
});
}
}
}
};
return e;
}(t("./SEBase"));
e.exports = r;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],