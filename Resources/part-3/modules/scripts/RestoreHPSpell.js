RestoreHPSpell: [ function(t, e) {
"use strict";
cc._RF.push(e, "ef643bgDKxH2LpKVBwFFLD7", "RestoreHPSpell");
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
var e;
(e = t.call(this) || this).succ = !0;
return e;
}
var i = e.prototype;
i.applyToSkill = function(t) {
this.callback = function() {
var t = this.owner.battleSystem, e = this.get("parameterN")[0];
this.succ || (e += this.owner.probabilitys[this.id] ? this.owner.probabilitys[this.id][0] : 0);
if (100 * t.getRand() < e) {
var o = this.get("parameterM"), i = this.owner.hp.finalValue, n = Math.floor(i * o[0] * .01);
this.owner.heal(n);
this.owner.probabilitys[this.id] && (this.owner.probabilitys[this.id][0] = 0);
this.succ = !0;
} else {
this.succ = !1;
this.owner.probabilitys[this.id] && (this.owner.probabilitys[this.id][0] += this.owner.probabilitys[this.id][1]);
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
e.exports = a;
cc._RF.pop();
}, {
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],