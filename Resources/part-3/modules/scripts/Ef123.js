Ef123: [ function(t, e) {
"use strict";
cc._RF.push(e, "faa3axYhkBATYjmYTC6ZTxI", "Ef123");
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
var n = t("../utils/ArrayUtils"), r = function(e) {
o(i, e);
function i() {
return e.apply(this, arguments) || this;
}
var r = i.prototype;
r.apply = function() {
this.target.atkerHitEfOnVictim.push(this);
this.se = null;
};
r.dispose = function() {
var t = this.target.atkerHitEfOnVictim.indexOf(this);
n.fastRemoveAt(t, this.target.atkerHitEfOnVictim);
};
r.updateTurn = function() {
e.prototype.updateTurn.call(this);
this.se && this.target.removeStatusEffect(this.se);
};
r.trigger = function(e, o) {
if (this.dataN.indexOf(o) >= 0) {
var i = t("./StatusEffectFactory");
this.se = i.createStatusEffect(this.dataM[0], this.target, this.target, this.pSkillID);
this.target.addStatusAtOnce(this.se);
}
};
return i;
}(t("./SEBase"));
e.exports = r;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],