DispersableNfChBonusEf: [ function(t, e) {
"use strict";
cc._RF.push(e, "3f6e3BQ+JhD6Lf0Hr0qLpxW", "DispersableNfChBonusEf");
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
var n = t("./SEBase"), r = t("../ConfigMgr"), a = t("../BattleUtils"), s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
for (var t = this._target.statusEffects.begin(); t.data; ) {
var e = t.data;
if (e.isTemporary && e.dispersable) {
var o = r.getItem(e.id, "buff");
if (1 == o.Type && 1 != o.IsDebreak) if (this._target.debreakChByID[e.id]) {
var i = this._target.debreakChByID[e.id];
if (100 * this._target.battleSystem.getRand() < 100 - i) {
this._target.removeStatusEffect(e);
this.checkSeBase(e.id);
}
} else {
this._target.removeStatusEffect(e);
this.checkSeBase(e.id);
}
}
t.next();
}
this.target.immuneDispersableNf++;
};
i.dispose = function() {
this.target.immuneDispersableNf--;
};
i.checkSeBase = function(t) {
if (this.caster == this.target) for (var e = [ 2535 ], o = 0; o < e.length; o++) {
var i = this.target.hasEffectID(e[o]);
if (i) {
var n = i.dataN, r = i.dataM;
if (n.indexOf(t) >= 0) for (var s = 0; s < r.length; s++) {
var l = a.triggerStateAtOnce(r[s], this.caster, this.target, this.pSkillID, !0);
this.target.eventBus.dispatch("statusEffectAdded", l);
}
}
}
if (this.target.rival && this.caster == this.target) for (var c in this.target.rival.spell87Data) {
var p = this.target.rival.spell87Data[c];
p[0] == t && this.target.rival.updateCD(c, p[1]);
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