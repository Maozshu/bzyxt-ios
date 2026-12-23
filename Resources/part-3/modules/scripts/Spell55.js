Spell55: [ function(t, e) {
"use strict";
cc._RF.push(e, "dcfd6FXQHVDZ6CmEf5zw0TK", "Spell55");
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
var n = t("./Spell"), r = t("../../utils/ArrayUtils"), a = t("../../BattleUtils"), s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.applyToSkill = function(t) {
var e = this;
this.callback = function() {
for (var t = e.get("parameterN"), o = 0; o < t.length; ++o) if (0 !== t[o]) {
var i = a.triggerState(t[o], e.owner, e.owner, e.parentSkill.id, !0);
i && (i.numOverlap = e.get("parameterM")[0]);
}
}.bind(this);
t.onSkillCasts.push(this.callback);
};
i.disposeForSkill = function(t) {
var e = t.onSkillCasts.indexOf(this.callback);
e >= 0 && r.fastRemoveAt(e, t.onSkillCasts);
};
return e;
}(n);
e.exports = s;
cc._RF.pop();
}, {
"../../BattleUtils": "BattleUtils",
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],