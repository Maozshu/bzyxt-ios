Ef151: [ function(t, e) {
"use strict";
cc._RF.push(e, "5ec7dY8LmFGJoj07VvNbGlC", "Ef151");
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
var n = t("./SEBase"), r = t("../attributesystem/RawBonus"), a = t("../attributesystem/SDAttr"), s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
var t = this.dataN, e = Math.floor(this.target.hp.finalValue * t[0] * .01), o = this.target.getStateByEffectType(279);
o && (e *= .01 * o.dataN[0]);
if (this.target.sd.remaining < e) {
this.target.sd = new a(0);
this.bonus = new r(Math.floor(e));
this.target.sd.addRawBonus(this.bonus);
this.target.sd.init();
}
};
i.oppTurnUpdate = function() {
0 == this.target.sd.remaining && this.target.removeStatusEffect(this);
};
i.dispose = function() {
if (this.bonus) {
this.target.sd.removeRawBonus(this.bonus);
this.bonus = null;
}
};
return e;
}(n);
e.exports = s;
cc._RF.pop();
}, {
"../attributesystem/RawBonus": "RawBonus",
"../attributesystem/SDAttr": "SDAttr",
"./SEBase": "SEBase"
} ],