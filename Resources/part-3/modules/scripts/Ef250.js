Ef250: [ function(t, e) {
"use strict";
cc._RF.push(e, "240b1vJnC1LLIx12oC7+xBj", "Ef250");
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
var n = function(e) {
o(i, e);
function i() {
return e.apply(this, arguments) || this;
}
i.prototype.onTrigger = function(e) {
for (var o = t("./StatusEffectFactory"), i = 0; i < this.dataN.length; i++) {
var n = o.createStatusEffect(this.dataN[i], this.target, this.target, this.pSkillID);
this.target.addStatusAtOnce(n);
}
var r = e.battleSystem;
if (this.target.defaultTarget) for (var a = r.getActingGrp(e.battleID).getAllActiveFighters(), s = 0; s < a.length; ++s) for (var l = a[s], c = 0; c < this.dataM.length; c++) {
var p = o.createStatusEffect(this.dataM[c], this.target, l, this.pSkillID);
l.addStatusAtOnce(p);
} else for (var h = 0; h < this.dataM.length; h++) {
var u = o.createStatusEffect(this.dataM[h], this.target, e, this.pSkillID);
e.addStatusAtOnce(u);
}
};
return i;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],