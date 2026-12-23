Ef145: [ function(t, e) {
"use strict";
cc._RF.push(e, "993f7l1aCxJzKjNnE9soqE6", "Ef145");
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
var t = this.dataN;
if (this.target.defaultTarget && 1983 == this.target.attackSkillEquipped) for (var e = 0; e < t.length; e++) r.triggerStateAtOnce(t[e], this.target, this.target, this.pSkillID, !0);
};
i.oppTurnUpdate = function() {
var t = 0, e = this.target.battleSystem;
if (this.target.defaultTarget && e.sqGroupA) {
for (var o = (e.sqGroupA.getPlayer(this.target.battleID) ? e.sqGroupA : e.sqGroupB).getAllFighters(), i = 0; i < o.length; ++i) {
var n = o[i];
1983 == n.attackSkillEquipped && (n.isDead || t++);
}
if (t < 3) for (var r = this.dataM, a = 0; a < o.length; ++a) {
var s = o[a];
if (1983 == s.attackSkillEquipped) for (var l = 0; l < r.length; l++) {
var c = s.hasEffectID(r[l]);
c && s.removeStatusEffect(c);
}
}
}
};
i.dispose = function() {
var t = this.dataM, e = this.target.battleSystem;
if (this.target.defaultTarget) for (var o = 0; o < t.length; o++) if (this.target.hasEffectID(t[o]) && 2366 == t[o] && e.sqGroupA) for (var i = (e.sqGroupA.getPlayer(this.target.battleID) ? e.sqGroupA : e.sqGroupB).getAllFighters(), n = 0; n < i.length; ++n) {
var r = i[n];
if (1983 == r.attackSkillEquipped && r.battleID != this.target.battleID) for (var a = 0; a < t.length; a++) {
var s = r.hasEffectID(t[a]);
s && r.removeStatusEffect(s);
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