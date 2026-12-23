Ef256: [ function(t, e) {
"use strict";
cc._RF.push(e, "8812bV0zbJFHr/oTEzTRERn", "Ef256");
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
this.one = 1;
};
i.startEffect = function() {
if (this.one) {
this.one = 0;
for (var t = this.target.getAllEffSuitNum(), e = 0; e < this.dataN.length; e++) if (this.dataM[0] - t > 0) {
var o = r.createStatusEffect(this.dataN[e], this.target, this.target, this.pSkillID);
o.numOverlap = this.dataM[0] - t;
this.target.addStatusAtOnce(o);
this.ones = 0;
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