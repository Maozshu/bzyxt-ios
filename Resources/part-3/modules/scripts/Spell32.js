Spell32: [ function(t, e) {
"use strict";
cc._RF.push(e, "46eafh9aetLRbF91nCrOkYp", "Spell32");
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
for (var i = e.get("parameterN"), n = 0; n < i.length; ++n) if (o.hasEffectID(i[n])) {
console.log("口诀32类型伤害提高前: ", t.multiplier);
t.multiplier += .01 * e.get("parameterM")[0];
console.log("口诀32类型伤害提高后: ", t.multiplier);
break;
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
}(t("./Spell"));
e.exports = r;
cc._RF.pop();
}, {
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],