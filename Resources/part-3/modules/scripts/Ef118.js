Ef118: [ function(t, e) {
"use strict";
cc._RF.push(e, "70b31jQo8pPbohxNuIs3dWu", "Ef118");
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
i.prototype.apply = function() {
for (var e = !1, o = 0; o < this.dataM.length; ++o) if (this.target.isSkillEquipped(this.dataM[o])) {
e = !0;
break;
}
if (!e) for (var i = 0; i < this.dataN.length; i++) {
var n = t("./StatusEffectFactory").createStatusEffect(this.dataN[i], this.caster, this.target, this.pSkillID);
this.target.addStatusAtOnce(n);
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