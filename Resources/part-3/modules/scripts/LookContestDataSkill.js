LookContestDataSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "7c86awMrElA97+kaTolRAMM", "LookContestDataSkill");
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
e.prototype.defaultContest = function(t) {
return this.owner.getTotalLook() >= t.getTotalLook();
};
return e;
}(t("./DataSkill"));
e.exports = n;
cc._RF.pop();
}, {
"./DataSkill": "DataSkill"
} ],