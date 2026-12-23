EvilContestDataSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "6ce23BeHANMHZYJf6aRwPyN", "EvilContestDataSkill");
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
e.prototype.defaultContest = function(t, e) {
return this.owner.evilness >= t.evilness || 100 * this.owner.battleSystem.getRand() < e.get("MPCompetition");
};
return e;
}(t("./DataSkill"));
e.exports = n;
cc._RF.pop();
}, {
"./DataSkill": "DataSkill"
} ],