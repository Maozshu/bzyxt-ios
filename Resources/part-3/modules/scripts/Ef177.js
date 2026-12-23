Ef177: [ function(t, e) {
"use strict";
cc._RF.push(e, "1740ajZXLJCWJY+DkELcwtL", "Ef177");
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
var n = t("../SkillTypes"), r = function(e) {
o(i, e);
function i() {
return e.apply(this, arguments) || this;
}
i.prototype.apply = function() {
var e = this.dataN, o = this.dataM, i = t("./StatusEffectFactory");
if (this.target.skillTypeEquipped == n.FIST || this.target.skillTypeEquipped == n.HIDDEN_WEAPON) for (var r = 0; r < e.length; r++) {
var a = i.createStatusEffect(e[r], this.target, this.target, this.pSkillID);
this.target.addStatusEffect(a);
} else for (var s = 0; s < o.length; s++) if (o[s]) {
var l = i.createStatusEffect(o[s], this.target, this.target, this.pSkillID);
this.target.addStatusEffect(l);
}
};
return i;
}(t("./SEBase"));
e.exports = r;
cc._RF.pop();
}, {
"../SkillTypes": "SkillTypes",
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],