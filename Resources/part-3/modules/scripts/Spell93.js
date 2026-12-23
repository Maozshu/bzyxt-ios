Spell93: [ function(t, e) {
"use strict";
cc._RF.push(e, "67dadSKelpNY71z1LpCd2KI", "Spell93");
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
var n = t("../../utils/ArrayUtils"), r = function(t) {
o(e, t);
function e() {
var e;
(e = t.call(this) || this).skills = [];
return e;
}
var i = e.prototype;
i.apply = function() {
for (var t = this.get("parameterN"), e = this.get("parameterM"), o = this.owner.getSkillLv(this.owner.qingongSkillID), i = 0, n = 0; n < t.length; n++) o >= t[n] && (i = n);
if (this.skills.indexOf(e[i]) < 0) {
this.skills.push(e[i]);
this.owner.setSkill(e[i], 1);
this.owner.spell93Data.push(e[i]);
var r = this.owner.getSkill(e[i]);
this.parentSkill.addUltimateSkill(r);
}
};
i.dispose = function() {
for (var t = 0; t < this.skills.length; t++) if (this.parentSkill.ultimateSkills.has(this.skills[t])) {
this.parentSkill.ultimateSkills.delete(this.skills[t]);
var e = this.owner.spell93Data.indexOf(this.skills[t]);
e >= 0 && n.fastRemoveAt(e, this.owner.spell93Data);
}
this.skills = [];
};
return e;
}(t("./Spell"));
e.exports = r;
cc._RF.pop();
}, {
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],