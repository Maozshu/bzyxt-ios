Ef217: [ function(t, e) {
"use strict";
cc._RF.push(e, "5a98f5DnPhDzaMGFJDeqjWX", "Ef217");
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
var i = e.prototype;
i.apply = function() {
this.add = !1;
};
i.oppTurnUpdate = function() {
if (this.target.hp.remaining < this.target.hp.limit * this.dataN[0] * .01 && !this.add) {
this.add = !0;
for (var t = this.target.battleSystem.getActingGrp(this.target.battleID).getAllFighters(), e = 0; e < t.length; ++e) for (var o = t[e], i = 0; i < this.dataM.length; i++) {
var n = r.createStatusEffect(this.dataM[i], this.target, o, 0);
o.addStatusEffect(n);
}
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