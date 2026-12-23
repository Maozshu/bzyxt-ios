QingTianYiZhuDataSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "d2cd5wtveBD3LW9qz/CBrr5", "QingTianYiZhuDataSkill");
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
e.prototype.calculateDmg = function(e, o, i, n) {
var r = this.owner.strength.finalValue, a = e.strength.finalValue;
a < 1 && (a = 1);
var s = (r - a) / a * o.get("SpecialData") * .01;
s < 0 ? s = 0 : s > .5 && (s = .5);
i += s;
return t.prototype.calculateDmg.call(this, e, o, i, n);
};
return e;
}(t("./DataSkill"));
e.exports = n;
cc._RF.pop();
}, {
"./DataSkill": "DataSkill"
} ],