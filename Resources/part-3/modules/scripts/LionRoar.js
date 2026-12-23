LionRoar: [ function(t, e) {
"use strict";
cc._RF.push(e, "24936kYyf5Lo4Hllob/8X0e", "LionRoar");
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
var n = t("./MpCompeteSkill"), r = t("../ConfigMgr"), a = t("../BattleUtils"), s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.performSkill = function() {
for (var e = this._performer.statusEffects.begin(); e.data; ) {
var o = e.data;
if (o.isTemporary && 1 == r.getItem(o.id, "buff").Type && o.dispersable) if (this._performer.debreakChByID[o.id]) {
var i = this._performer.debreakChByID[o.id];
if (100 * this._performer.battleSystem.getRand() < 100 - i) {
this._performer.removeStatusEffect(o);
this.checkSeBase(o.id);
}
} else {
this._performer.removeStatusEffect(o);
this.checkSeBase(o.id);
}
e.next();
}
t.prototype.performSkill.call(this);
};
i.reckoningSuccess = function(e) {
for (var o = this._rival.statusEffects.begin(); o.data; ) {
var i = o.data;
if (i.isTemporary && 2 == r.getItem(i.id, "buff").Type && i.dispersable) if (this._rival.debreakChByID[i.id]) {
var n = this._rival.debreakChByID[i.id];
100 * this._rival.battleSystem.getRand() < 100 - n && this._rival.removeStatusEffect(i);
} else this._rival.removeStatusEffect(i);
o.next();
}
t.prototype.reckoningSuccess.call(this, e);
};
i.checkSeBase = function(t) {
for (var e = [ 2535 ], o = 0; o < e.length; o++) {
var i = this._performer.hasEffectID(e[o]);
if (i) {
var n = i.dataN, r = i.dataM;
if (n.indexOf(t) >= 0) for (var s = 0; s < r.length; s++) a.triggerStateAtOnce(r[s], this._performer, this._performer, i.pSkillID, !0);
}
}
};
return e;
}(n);
e.exports = s;
cc._RF.pop();
}, {
"../BattleUtils": "BattleUtils",
"../ConfigMgr": "ConfigMgr",
"./MpCompeteSkill": "MpCompeteSkill"
} ],