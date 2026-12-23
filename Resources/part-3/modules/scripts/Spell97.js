Spell97: [ function(t, e) {
"use strict";
cc._RF.push(e, "e30d2RsOMhJ27yR7irpoqWz", "Spell97");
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
var n = t("../../BattleUtils"), r = t("../../utils/ArrayUtils"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.applyToSkill = function(t) {
this.callback = function(e) {
if (100 * this.owner.battleSystem.getRand() < this.get("parameterN")[0]) for (var o = this.get("parameterM"), i = 0; i < o.length; ++i) 0 !== o[i] && n.triggerStateAtOnce(o[i], this.owner, e, t.id, !0);
}.bind(this);
t.onSkillHits.push(this.callback);
};
i.disposeForSkill = function(t) {
var e = t.onSkillHits.indexOf(this.callback);
e >= 0 && r.fastRemoveAt(e, t.onSkillHits);
};
return e;
}(t("./Spell"));
e.exports = a;
cc._RF.pop();
}, {
"../../BattleUtils": "BattleUtils",
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],