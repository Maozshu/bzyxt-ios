Spell58: [ function(t, e) {
"use strict";
cc._RF.push(e, "e986bniiuhHm7L/VaRBO6gX", "Spell58");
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
var n = function(e) {
o(i, e);
function i() {
return e.apply(this, arguments) || this;
}
var n = i.prototype;
n.applyToSkill = function() {
var e = this.get("parameterN"), o = this.get("parameterM");
if (this.owner.neigongSkillID == e[0]) {
for (var i = !1, n = 0, r = this.owner.attackSkillEquipped, a = t("../../ConfigMgr").getItem(r, "skill").Group, s = 0; s < a.length; ++s) {
var l = a[s].split(":"), c = parseInt(l[0]);
if (this.owner.isSkillEquipped(c) && this.owner.getSkillLv(c) >= this.owner.getSkillLv(r) - 10) {
var p = parseFloat(l[1]);
if (p > n) {
n = p;
i = !0;
}
}
}
if (i) for (var h = 0; h < o.length; h++) this.func && this.func(o[h]);
}
};
n.disposeForSkill = function() {
var t = this.get("parameterN");
this.owner.neigongSkillID == t[0] && (this.func = null);
};
return i;
}(t("./Spell"));
e.exports = n;
cc._RF.pop();
}, {
"../../ConfigMgr": "ConfigMgr",
"./Spell": "Spell"
} ],