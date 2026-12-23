SanhuanTaoyueSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "283f4j6mC9F24/K5GxptlHF", "SanhuanTaoyueSkill");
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
var n = t("./ComboSkill"), r = t("../attributesystem/FinalBonus"), a = t("../battleinfo/RecordTypes"), s = t("../Flags"), l = t("../statuseffects/StatusEffectFactory"), c = function(t) {
o(e, t);
function e() {
return t.call(this, 3) || this;
}
e.prototype.performSkill = function() {
this.beforeCalculateAtk();
if (this.specialShipoCheck()) {
this._rival.specialShipoActionState = !0;
this._rival.specialShipoCh = 0;
var t = l.createStatusEffect(2871, this._performer, this._performer, 2082);
t.numRounds = 1;
this._performer.addStatusEffect(t);
this.btInfo.shipoed = !0;
this.battleSys.dispatchRecord({
t: a.SHIPO,
d: [ this._performer.battleID, this._rival.battleID ]
});
} else {
if (this.shipoCheck()) {
this.btInfo.shipoed = !0;
s.recordEnabled && this.battleSys.dispatchRecord({
t: a.SHIPO,
d: [ this._performer.battleID, this._rival.battleID ]
});
} else {
var e = new r();
this._performer.hitChance.addFinalBonus(e);
var o = this._numCombos;
this._rival.spell91State = !1;
this._rival.sanDaonumHit = 0;
for (var i = 0; i < this._numCombos; ++i) {
s.recordEnabled && this.battleSys.dispatchRecord({
t: a.SHTY,
d: [ this._performer.battleID, this._rival.battleID, i, this._skillID ]
});
e.baseValue = 30 * i;
o--;
this.calculateAtk(o);
if (1 == i && this._performer.spell91State) {
this._rival.alwaysHit++;
this._rival.sanDaonumHit == i + 1 && (this._rival.spell91State = !0);
}
if (2 == i && this._performer.spell91State) {
this._rival.alwaysHit--;
this._rival.spell91State = !1;
}
if (this._performer.isDead || this._rival.isDead) break;
}
this._performer.hitChance.removeFinalBonus(e);
}
this._rival.sanDaonumHit = 0;
for (var n = 0; n < this.dSkill.endCastOnTarget.length; ++n) (0, this.dSkill.endCastOnTarget[n])();
}
};
return e;
}(n);
e.exports = c;
cc._RF.pop();
}, {
"../Flags": "Flags",
"../attributesystem/FinalBonus": "FinalBonus",
"../battleinfo/RecordTypes": "RecordTypes",
"../statuseffects/StatusEffectFactory": "StatusEffectFactory",
"./ComboSkill": "ComboSkill"
} ],