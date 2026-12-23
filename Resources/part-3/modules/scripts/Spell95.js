Spell95: [ function(t, e) {
"use strict";
cc._RF.push(e, "b4ea4QesP1PsJV9kkouehSr", "Spell95");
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
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.applyToSkill = function(t) {
this.callback = function(t) {
var e = this.get("parameterN"), o = this.get("parameterM");
this.owner.spll94state = !1;
for (var i = 0; i < e.length; i++) if (t.hasEffectID(e[i])) {
var n = Math.floor((o[0] + t.mp.remaining * o[1] * .01) / (1 + t.getCurAutoValue()));
n = Math.min(t.mp.remaining, n);
t.consumeMp(n);
this.owner.recoverMp(n);
this.owner.spll95state = !0;
break;
}
}.bind(this);
t.onSkillHits.push(this.callback);
};
i.disposeForSkill = function(t) {
this.owner.spll95state = !1;
var e = t.onSkillHits.indexOf(this.callback);
e >= 0 && n.fastRemoveAt(e, t.onSkillHits);
};
return e;
}(t("./Spell"));
e.exports = r;
cc._RF.pop();
}, {
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],