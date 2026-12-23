Ef253: [ function(t, e) {
"use strict";
cc._RF.push(e, "5945a35sddLjLsCfPTZYqax", "Ef253");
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
e.prototype.apply = function() {
if (this.target.hasOwnProperty("fuben") && this.target.fuben) for (var t = 0; t < this.dataN.length; t++) {
var e = r.createStatusEffect(this.dataN[t], this.target, this.target, this.pSkillID);
this.target.addStatusAtOnce(e);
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