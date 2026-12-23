Ef202: [ function(t, e) {
"use strict";
cc._RF.push(e, "86a711Np4ZEMbCeedVY6Ac3", "Ef202");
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
this.target.lockHpEfs.push(this);
this.add = !0;
};
i.dispose = function() {
var t = this.target.lockHpEfs.indexOf(this);
n.fastRemoveAt(t, this.target.lockHpEfs);
};
i.trigger = function() {
if (this.target.hp.remaining < Math.floor(this.target.hp.limit * this.dataN[0] * .01)) {
this.target.hp.remaining = Math.floor(this.target.hp.limit * this.dataN[0] * .01);
if (this.add) {
this.add = !1;
for (var t = 0; t < this.dataM.length; t++) {
var e = a.createStatusEffect(this.dataM[t], this.caster, this.target, this.pSkillID);
this.target.addStatusEffect(e);
e.parentId = this.id;
}
}
} else this.target.hp.remaining > Math.floor(this.target.hp.limit * this.dataN[0] * .01) && (this.add = !0);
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