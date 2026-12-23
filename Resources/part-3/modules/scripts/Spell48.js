Spell48: [ function(t, e) {
"use strict";
cc._RF.push(e, "3d679BOrL5AJYylL0Y0Pp0G", "Spell48");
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
var n = t("../../utils/ArrayUtils"), r = t("./Spell"), a = t("./SpellUtils").spellUtils, s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.applyToSkill = function(t) {
var e = this;
this.callback = function(t, o) {
var i = e.get("parameterN"), n = e.get("parameterM")[0];
if (100 * e.owner.battleSystem.getRand() < i[0]) {
var r = a.getMax(e.owner, o, n), s = o.hp.remaining * n * .01;
console.log("48口诀类型255状态类型前:" + s);
var l = o.getStateByEffectType(255);
l && l.dataN.indexOf(e.type) >= 0 && (s *= 1 + .01 * l.dataM[0]);
s > r && (s = r);
console.log("48口诀类型255状态类型后:" + s);
t.additive += Math.floor(s);
}
};
t.dmgEnhancements.push(this.callback);
};
i.disposeForSkill = function(t) {
var e = t.dmgEnhancements.indexOf(this.callback);
e >= 0 && n.fastRemoveAt(e, t.dmgEnhancements);
this.callback = null;
};
return e;
}(r);
e.exports = s;
cc._RF.pop();
}, {
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell",
"./SpellUtils": "SpellUtils"
} ],