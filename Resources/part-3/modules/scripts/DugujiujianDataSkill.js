DugujiujianDataSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "c03af5zZLRKx46fvl2hNIo+", "DugujiujianDataSkill");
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
e.prototype.getLv4DmgCal = function(e) {
var o = t.prototype.getLv4DmgCal.call(this, e), i = e.getAvailableSkill();
if (o < 400 && 1099 !== i) {
var n = e.getSkillLv(i);
if (o < n) {
o += Math.floor(.2 * this.owner.perception.finalValue);
o = Math.min(n, o, 400);
}
}
return o;
};
return e;
}(t("./DataSkill"));
e.exports = n;
cc._RF.pop();
}, {
"./DataSkill": "DataSkill"
} ],