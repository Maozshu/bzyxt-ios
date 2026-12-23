Ef241: [ function(t, e) {
"use strict";
cc._RF.push(e, "6719cnRg/ZC4auyRE3YSC+h", "Ef241");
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
var n = t("../ConfigMgr"), r = t("../BattleUtils"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
for (var t = this._target.statusEffects.begin(); t.data; ) {
var e = t.data;
if (e.isTemporary && e.dispersable) {
var o = n.getItem(e.id, "buff");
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
var n = i.dataN, a = i.dataM;
if (n.indexOf(t) >= 0) for (var s = 0; s < a.length; s++) {
var l = r.triggerStateAtOnce(a[s], this.caster, this.target, this.pSkillID, !0);
l.round++;
this.target.eventBus.dispatch("statusEffectAdded", l);
}
}
}
};
return e;
}(t("./SEBase"));
e.exports = a;
cc._RF.pop();
}, {
"../BattleUtils": "BattleUtils",
"../ConfigMgr": "ConfigMgr",
"./SEBase": "SEBase"
} ],