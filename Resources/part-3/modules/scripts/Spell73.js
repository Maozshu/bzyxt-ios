Spell73: [ function(t, e) {
"use strict";
cc._RF.push(e, "c7ffbfE+apFpL0FVEDueqSD", "Spell73");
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
var n = t("./Spell"), r = t("../../utils/ArrayUtils"), a = function(e) {
o(i, e);
function i() {
return e.apply(this, arguments) || this;
}
var n = i.prototype;
n.applyToSkill = function(e) {
var o = this.get("parameterN"), i = this.get("parameterM"), n = this;
this.callback = function(r) {
if (0 == o[0] || n.owner.hasEffectID(o[0])) for (var a = 0; a < i.length; a++) {
var s = t("../../statuseffects/StatusEffectFactory").createStatusEffect(i[a], r, n.owner, e.id);
n.owner.addStatusAtOnce(s);
n.owner.eventBus.dispatch("statusEffectAdded", s);
}
};
e.beforeCastOnTarget.push(this.callback);
};
n.disposeForSkill = function(t) {
var e = t.beforeCastOnTarget.indexOf(this.callback);
e >= 0 && r.fastRemoveAt(e, t.beforeCastOnTarget);
};
return i;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../../statuseffects/StatusEffectFactory": "StatusEffectFactory",
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],