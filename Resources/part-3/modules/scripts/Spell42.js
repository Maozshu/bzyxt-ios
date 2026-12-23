Spell42: [ function(t, e) {
"use strict";
cc._RF.push(e, "9f85fprjUZAHLXkCym7cALp", "Spell42");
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
var n = t("./Spell"), r = t("../../attributesystem/FinalBonus"), a = t("../../utils/ArrayUtils"), s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.applyToSkill = function(t) {
var e = this;
this.callback = function(t) {
var o = e.get("parameterN"), i = new r();
if (t.hp.finalValue > t.hp.limit) {
var n = e.get("parameterM");
i.baseValue = n[0];
i.baseMultiplier = .01 * n[1];
}
e.owner.id2AttributeDic[o[0]].addFinalBonus(i);
e.bonus = i;
};
t.beforeCastOnTarget.push(this.callback);
this.callback2 = function() {
var t = e.get("parameterN");
e.owner.id2AttributeDic[t[0]].removeFinalBonus(e.bonus);
e.bonus = null;
};
t.afterCastOnTarget.push(this.callback2);
};
i.disposeForSkill = function(t) {
var e = t.afterCastOnTarget.indexOf(this.callback2);
e >= 0 && a.fastRemoveAt(e, t.afterCastOnTarget);
(e = t.beforeCastOnTarget.indexOf(this.callback)) >= 0 && a.fastRemoveAt(e, t.beforeCastOnTarget);
};
return e;
}(n);
e.exports = s;
cc._RF.pop();
}, {
"../../attributesystem/FinalBonus": "FinalBonus",
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],