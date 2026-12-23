EvilBonusSpell: [ function(t, e) {
"use strict";
cc._RF.push(e, "28d23tSXEtMjph03yhEjvrq", "EvilBonusSpell");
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
var e = this;
this.callback = function(t, o) {
var i = o.evilness;
i < 0 && (t.multiplier += Math.abs(i) / e.get("parameterN")[0] * e.get("parameterM")[0] * .01);
};
t.dmgEnhancements.push(this.callback);
};
i.disposeForSkill = function(t) {
var e = t.dmgEnhancements.indexOf(this.callback);
e >= 0 && n.fastRemoveAt(e, t.dmgEnhancements);
this.callback = null;
};
return e;
}(t("./Spell"));
e.exports = r;
cc._RF.pop();
}, {
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],