Ef105: [ function(t, e) {
"use strict";
cc._RF.push(e, "8cb2caWKxBLbZmSO7FYM8jH", "Ef105");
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
var n = t("../ConfigMgr"), r = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.calculateDmg = function() {
var t = this.dataM[0], e = this.caster.attack.finalValue * t * n.getConst(419), o = Math.floor(this.target.hp.finalValue * t * .01);
return Math.min(o, e);
};
i.takeEffect = function() {
for (var e = this.dataN, o = 0; o < e.length; ++o) if (!this.target.hasEffectID(e[o])) return;
t.prototype.takeEffect.call(this);
};
return e;
}(t("./DotEfBase"));
e.exports = r;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"./DotEfBase": "DotEfBase"
} ],