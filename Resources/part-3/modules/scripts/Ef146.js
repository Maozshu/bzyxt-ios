Ef146: [ function(t, e) {
"use strict";
cc._RF.push(e, "980d7UVntBKQZIiE4VIEsmP", "Ef146");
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
e.prototype.apply = function() {
var t = this.dataN, e = this.dataM, o = this.target.battleSystem, i = this.target.dharma.finalValue, n = [];
if (this.target.defaultTarget && o.sqGroupA) {
for (var a = !0, s = !0, l = 0; l < t.length; l++) this.target.hasEffectID(t[l]) || (a = !1);
for (var c = 0; c < e.length; c++) this.target.hasEffectID(e[c]) || (s = !1);
for (var p = !0, h = (o.sqGroupA.getPlayer(this.target.battleID) ? o.sqGroupA : o.sqGroupB).getAllFighters(), u = 0; u < h.length; ++u) {
var f = h[u];
if (1983 == f.attackSkillEquipped) {
if (!f.isDead) {
f.battleID != this.target.battleID && n.push(Math.floor(f.dharma.finalValue));
for (var d = 0; d < t.length; d++) f.hasEffectID(t[d]) && (p = !1);
}
} else (T = f.hasEffectID(2361)) && f.removeStatusEffect(T);
}
n.sort(function(t, e) {
return e - t;
});
var g = n;
if (1983 == this.target.attackSkillEquipped && !this.target.isDead) {
g.push(Math.floor(i));
for (var m = {}, y = 0, v = 0; v < g.length; v++) {
m.hasOwnProperty(g[v]) || y++;
m[g[v]] = 1;
}
if (g.length > 2) if (y < 3) if (p) if (i >= n[0]) for (var _ = 0; _ < t.length; _++) s || (T = this.target.hasEffectID(t[_])) || r.triggerStateAtOnce(t[_], this.target, this.target, this.pSkillID, !0); else for (var S = 0; S < e.length; S++) a || (T = this.target.hasEffectID(e[S])) || r.triggerStateAtOnce(e[S], this.target, this.target, this.pSkillID, !0); else for (var M = 0; M < e.length; M++) a || (T = this.target.hasEffectID(e[M])) || r.triggerStateAtOnce(e[M], this.target, this.target, this.pSkillID, !0); else if (i > n[0]) for (var I = 0; I < t.length; I++) s || (T = this.target.hasEffectID(t[I])) || r.triggerStateAtOnce(t[I], this.target, this.target, this.pSkillID, !0); else for (var E = 0; E < e.length; E++) if (!a) {
var T;
(T = this.target.hasEffectID(e[E])) || r.triggerStateAtOnce(e[E], this.target, this.target, this.pSkillID, !0);
}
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