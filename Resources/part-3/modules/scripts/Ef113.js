Ef113: [ function(t, e) {
"use strict";
cc._RF.push(e, "e3a4buG0JxJtaS08ShJ587p", "Ef113");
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
var n = t("./SEBase"), r = t("../ConfigMgr"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.apply = function() {
for (var t = this.target.getCurrentUltimateSkills(), e = this.dataN, o = this.dataM[0], i = 0; i < t.length; ++i) {
var n = t[i], a = r.getItem(n, "skill");
if (e.indexOf(a.Type) >= 0) {
var s = this.target.getSkillCDLeft(n);
s += o;
this.target.addToCDByAmount(n, s);
}
}
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"./SEBase": "SEBase"
} ],