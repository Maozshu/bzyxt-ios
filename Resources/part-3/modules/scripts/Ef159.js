Ef159: [ function(t, e) {
"use strict";
cc._RF.push(e, "e7e9e8PoxpKGKprcwdgWHlU", "Ef159");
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
var t = this.dataN, e = this.dataM;
if (t.indexOf(Number(this.target.neigongSkillID)) >= 0) for (var o = 0; o < e.length; o++) this.target.hasEffectID(e[o]) || r.triggerStateAtOnce(e[o], this.caster, this.target, this.pSkillID, !0);
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../BattleUtils": "BattleUtils",
"./SEBase": "SEBase"
} ],