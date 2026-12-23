Ef154: [ function(t, e) {
"use strict";
cc._RF.push(e, "a3206yHkXFDeoOc5DuORvSR", "Ef154");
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
var n = t("./SEBase"), r = t("../BattleUtils"), a = t("../ConfigMgr"), s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.oppTurnUpdate = function() {
var t = this.dataN, e = this.dataM, o = this.target.battleSystem, i = 0;
if (this.target.defaultTarget) {
if (o.sqGroupA) for (var n = (o.sqGroupA.getPlayer(this.target.battleID) ? o.sqGroupA : o.sqGroupB).getAllFighters(), s = 0; s < n.length; ++s) {
var l = n[s];
t.indexOf(l.attackSkillEquipped) >= 0 && !l.isDead && i++;
}
if (i > 0) for (var c = 0; c < e.length; c++) {
var p = a.getItem(e[c], "buff");
(d = this.target.hasEffectID(e[c])) && this.target.removeStatusEffect(d);
var h;
h = p.diejia > i ? i : p.diejia;
for (var u = 0; u < h; u++) r.triggerStateAtOnce(e[c], this.caster, this.target, this.pSkillID, !0);
}
} else for (var f = 0; f < e.length; f++) {
var d;
(d = this.target.hasEffectID(e[f])) || r.triggerStateAtOnce(e[f], this.caster, this.target, this.pSkillID, !0);
}
};
return e;
}(n);
e.exports = s;
cc._RF.pop();
}, {
"../BattleUtils": "BattleUtils",
"../ConfigMgr": "ConfigMgr",
"./SEBase": "SEBase"
} ],