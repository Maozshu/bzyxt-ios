Spell52: [ function(t, e) {
"use strict";
cc._RF.push(e, "8df30QzrkBJEab8ZY8CMy30", "Spell52");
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
var n = t("../../utils/ArrayUtils"), r = function(e) {
o(i, e);
function i() {
return e.apply(this, arguments) || this;
}
var r = i.prototype;
r.applyToSkill = function(e) {
var o = this.get("parameterN"), i = this.get("parameterM"), n = this;
this.callback = function(e) {
if (100 * n.owner.battleSystem.getRand() <= o[0]) {
var r = t("../../statuseffects/StatusEffectFactory").createStatusEffect(i[0], n.owner, e, n.parentSkill.id);
e.addStatusAtOnce(r);
}
};
e.onMissOnTarget.push(this.callback);
};
r.disposeForSkill = function(t) {
var e = t.onMissOnTarget.indexOf(this.callback);
e >= 0 && n.fastRemoveAt(e, t.onMissOnTarget);
this.callback = null;
};
return i;
}(t("./Spell"));
e.exports = r;
cc._RF.pop();
}, {
"../../statuseffects/StatusEffectFactory": "StatusEffectFactory",
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],