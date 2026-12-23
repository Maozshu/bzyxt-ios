Ef119: [ function(t, e) {
"use strict";
cc._RF.push(e, "aa0ecENLeBBKLjIt9+448a7", "Ef119");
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
var i = e.prototype;
i.apply = function() {
this.target.zhuixingState = !1;
this.se = null;
};
i.calculateDmg = function() {
var t = this.caster.getSkill(this.dataN[0]), e = null;
if (this.dataN.length > 1) for (var o = this.dataN.slice(1, this.dataN.length), i = 0; i < o.length && !(e = this.caster.hasEffectID(o[i])); i++) ;
var n = 0;
if (t) {
var r = t.selectFeat(this.target);
if (e) {
this.target.sd.remaining = this.target.sd.remaining / (1 + .01 * e.dataM[0]);
this.se = e;
}
n = .01 * t.calculateDmg(this.target, r, 1, !1) * this.dataM[0];
}
return Math.floor(n);
};
i.takeEffect = function() {
t.prototype.takeEffect.call(this);
this.target.zhuixingState = !0;
this.se && (this.target.sd.remaining = this.target.sd.remaining * (1 + .01 * this.se.dataM[0]));
};
return e;
}(t("./DotEfBase"));
e.exports = n;
cc._RF.pop();
}, {
"./DotEfBase": "DotEfBase"
} ],