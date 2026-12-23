Ef92: [ function(t, e) {
"use strict";
cc._RF.push(e, "9c682WbVVpAJ4OpXjBQLUw3", "Ef92");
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
var n = t("../BattleUtils"), r = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.updateRounds = function() {
t.prototype.updateRounds.call(this);
for (var e = this.dataN, o = 0; o < e.length; ++o) if (!this.target.hasEffectID(e[o])) return;
for (var i = this.dataM, r = 0; r < i.length; ++r) n.triggerState(i[r], this.caster, this.target, this.pSkillID, !0);
};
return e;
}(t("./SEBase"));
e.exports = r;
cc._RF.pop();
}, {
"../BattleUtils": "BattleUtils",
"./SEBase": "SEBase"
} ],