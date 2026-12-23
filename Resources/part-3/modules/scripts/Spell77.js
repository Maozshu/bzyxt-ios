Spell77: [ function(t, e) {
"use strict";
cc._RF.push(e, "294aaIVpItJP57Jjn721hpw", "Spell77");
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
var n = t("./Spell"), r = t("../../utils/ArrayUtils"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.applyToSkill = function(t) {
var e = this.get("parameterN"), o = this.get("parameterM"), i = this;
this.callback = function() {
var t = i.owner.hasEffectID(e[0]);
if (t) if (t.numOverlap >= o[0] && t.numOverlap <= o[1]) {
if (i.func && !i.group.has(o[2])) {
i.func(o[2]);
i.group.has(o[2]) && i.group.get(o[2]).applyEffectToOwner();
}
} else i.group.has(o[2]) && i.group.removeSpell(o[2]);
}.bind(this);
t.onSkillCasts.push(this.callback);
};
i.disposeForSkill = function(t) {
var e = t.onSkillCasts.indexOf(this.callback);
e >= 0 && r.fastRemoveAt(e, t.onSkillCasts);
this.func = null;
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],