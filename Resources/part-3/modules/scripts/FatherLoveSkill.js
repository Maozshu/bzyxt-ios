FatherLoveSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "be67cz2ivRJdYH+TIpfBAcH", "FatherLoveSkill");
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
var n = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.dmgPostProcess = function(t, e) {
0 != e.age.finalValue && this._performer.age.finalValue > e.age.finalValue && (t *= 1.5);
return t;
};
return e;
}(t("./Skill"));
e.exports = n;
cc._RF.pop();
}, {
"./Skill": "Skill"
} ],