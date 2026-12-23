Ef149: [ function(t, e) {
"use strict";
cc._RF.push(e, "80eb1O6ow9MSqBEa5c9nj1N", "Ef149");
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
var n = t("./SEBase"), r = t("../BattleUtils"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.oppTurnUpdate = function() {
for (var t = this, e = this.dataN, o = this.dataM, i = 0; i < e.length; i++) {
var n = this.target.hasEffectID(e[i]);
if (n) {
n.fun = function() {
for (var e = 0; e < o.length; e++) t.target.hasEffectID(o[e]) || r.triggerStateAtOnce(o[e], t.caster, t.target, t.pSkillID, !0);
};
for (var a = 0; a < o.length; a++) (l = this.target.hasEffectID(o[a])) && this.target.removeStatusEffect(l);
} else for (var s = 0; s < o.length; s++) {
var l;
(l = this.target.hasEffectID(o[s])) || r.triggerStateAtOnce(o[s], this.caster, this.target, this.pSkillID, !0);
}
}
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../BattleUtils": "BattleUtils",
"./SEBase": "SEBase"
} ],