ReplaceUltSkillSpell: [ function(t, e) {
"use strict";
cc._RF.push(e, "050bbsK3ZpKi7Vd3Lc91Zki", "ReplaceUltSkillSpell");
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
var i = e.prototype;
i.apply = function() {
for (var t = this.get("parameterN"), e = 0; e < t.length; ++e) this.parentSkill.ultimateSkills.has(t[e]) && this.parentSkill.ultimateSkills.delete(t[e]);
for (var o = this.get("parameterM"), i = 0; i < o.length; ++i) {
var n = o[i];
this.owner.setSkill(n, 1);
var r = this.owner.getSkill(n);
this.parentSkill.addUltimateSkill(r);
}
};
i.dispose = function() {
for (var t = this.get("parameterN"), e = 0; e < t.length; ++e) if (t[0] > 0 && !this.parentSkill.ultimateSkills.has(t[e])) {
var o = t[e];
this.owner.setSkill(o, 1);
var i = this.owner.getSkill(o);
this.parentSkill.addUltimateSkill(i);
}
for (var n = this.get("parameterM"), r = 0; r < n.length; ++r) this.parentSkill.ultimateSkills.has(n[r]) && this.parentSkill.ultimateSkills.delete(n[r]);
};
return e;
}(t("./Spell"));
e.exports = n;
cc._RF.pop();
}, {
"./Spell": "Spell"
} ],