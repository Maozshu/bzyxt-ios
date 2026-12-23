ExpContestSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "94d98XB6UxCuKXeIe48LlxU", "ExpContestSkill");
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
var n = t("./ReckoningSkill"), r = (t("../ConfigMgr"), function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
return e;
}(n));
e.exports = r;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"./ReckoningSkill": "ReckoningSkill"
} ],