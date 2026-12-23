Spell49: [ function(t, e) {
"use strict";
cc._RF.push(e, "6d56dam/gFAI6p954za4U3a", "Spell49");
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
this.callback = function(t) {
if (100 * this.owner.battleSystem.getRand() < this.get("parameterN")[0]) for (var e = this.get("parameterM"), o = 0; o < e.length; ++o) 0 !== e[o] && a.triggerState(e[o], this.owner, t, this.parentSkill.id, !0);
}.bind(this);
t.beforeCastOnTarget.push(this.callback);
};
i.disposeForSkill = function(t) {
var e = t.beforeCastOnTarget.indexOf(this.callback);
e >= 0 && r.fastRemoveAt(e, t.beforeCastOnTarget);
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