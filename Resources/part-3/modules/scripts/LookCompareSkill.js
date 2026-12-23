LookCompareSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "5e6958fZktKkJ2x+R3jecTe", "LookCompareSkill");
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
return e;
}(t("./ReckoningSkill"));
e.exports = n;
cc._RF.pop();
}, {
"./ReckoningSkill": "ReckoningSkill"
} ],