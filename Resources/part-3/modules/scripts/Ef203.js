Ef203: [ function(t, e) {
"use strict";
cc._RF.push(e, "fa302/mzEpMyoBYbGd2UQiF", "Ef203");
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
var n = t("../utils/ArrayUtils"), r = t("./SEBase"), a = t("./StatusEffectFactory"), s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.ones = 1;
this.target.lockHpEfs.push(this);
};
i.dispose = function() {
var t = this.target.lockHpEfs.indexOf(this);
n.fastRemoveAt(t, this.target.lockHpEfs);
};
i.trigger = function() {
if (this.ones && this.target.hp.remaining < this.target.hp.limit * this.dataN[0] * .01) {
this.ones = 0;
for (var t = this.target.battleSystem.getOppGrp(this.target.battleID).getAllFighters(), e = 0; e < t.length; ++e) for (var o = t[e], i = 0; i < this.dataM.length; i++) {
var n = a.createStatusEffect(this.dataM[i], this.target, o, 0);
o.addStatusEffect(n);
}
}
};
return e;
}(r);
e.exports = s;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],