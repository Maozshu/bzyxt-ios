DOTEffectB: [ function(t, e) {
"use strict";
cc._RF.push(e, "93db6N3xlFNkbi9im8hKXwB", "DOTEffectB");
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
var n = t("./DotEfBase"), r = t("../ConfigMgr"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.calculateDmg = function() {
var t = r.getItem(this._id, "buff"), e = this.dataN, o = this.dataM, i = e.length > 0 ? e[0] : 0, n = o.length > 0 ? o[0] : 0, a = this.getLv(), s = this.overlapMultiplier * this.numOverlap * ((n + .01 * i * a) * (1 + .01 * a) - this.target.mp.limit / (r.getConst("6") * t.round));
(s *= 1 + .01 * this.caster.fdmgBonus.finalValue) < 0 && (s = 0);
return Math.floor(s);
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"./DotEfBase": "DotEfBase"
} ],