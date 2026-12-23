Spell75: [ function(t, e) {
"use strict";
cc._RF.push(e, "b501a7MjP9ArJOkqC1VRNwN", "Spell75");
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
var n = t("../../BattleUtils"), r = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.decorator = function(t) {
var e = this.get("parameterN"), o = this.get("parameterM");
if (e.indexOf(t.id) >= 0) for (var i = 0; i < o.length; ++i) if (0 !== o[i]) {
var r = n.triggerState(o[i], this.owner, t.target, this.parentSkill.id, !1);
if (r) {
r.maxNumOverlap = t.maxNumOverlap;
t.sideEffects.push(r);
}
}
};
return e;
}(t("./SEDecoratorSpellBase"));
e.exports = r;
cc._RF.pop();
}, {
"../../BattleUtils": "BattleUtils",
"./SEDecoratorSpellBase": "SEDecoratorSpellBase"
} ],