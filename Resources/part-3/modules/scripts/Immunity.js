Immunity: [ function(t, e) {
"use strict";
cc._RF.push(e, "a01ccL4kshOy7q8QzFpm4PM", "Immunity");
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
var i = e.prototype;
i.apply = function() {
for (var t = this.dataN, e = 0; e < t.length; ++e) {
var o = t[e];
this.target.immuneBuffs.hasOwnProperty(o) ? ++this.target.immuneBuffs[o] : this.target.immuneBuffs[o] = 1;
for (;this.target.hasEffectID(o); ) {
var i = this.target.getStateByEffectID(o);
this.target.removeStatusEffect(i);
this.checkSeBase(o);
}
}
};
i.dispose = function() {
for (var t = this.dataN, e = 0; e < t.length; ++e) {
var o = t[e];
--this.target.immuneBuffs[o];
0 == this.target.immuneBuffs[o] && delete this.target.immuneBuffs[o];
}
};
i.checkSeBase = function(t) {
if (this.caster == this.target) for (var e = [ 2535 ], o = 0; o < e.length; o++) if (p = this.target.hasEffectID(e[o])) {
var i = p.dataN, n = p.dataM;
if (i.indexOf(t) >= 0) for (var a = 0; a < n.length; a++) r.triggerStateAtOnce(n[a], this.caster, this.target, this.pSkillID, !0);
}
if (this.target.rival && this.caster == this.target) for (var s in this.target.rival.spell87Data) {
var l = this.target.rival.spell87Data[s];
l[0] == t && this.target.rival.updateCD(s, l[1]);
}
for (var c in this.target.effIds) if (this.target.effIds[c]) {
var p;
if (p = this.target.hasEffectID(c)) {
i = p.dataN, n = p.dataM;
if (i.indexOf(t) >= 0) for (var h = 0; h < n.length; h++) r.triggerStateAtOnce(n[h], p.caster, this.target, p.pSkillID, !0);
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