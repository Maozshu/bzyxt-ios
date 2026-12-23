ShJianHBSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "1d7ebwle2NGQYy9dDfDR5ih", "ShJianHBSkill");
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
var n = t("../battleinfo/RecordTypes"), r = t("./ComboSkill"), a = t("../attributesystem/FinalBonus"), s = t("../statuseffects/StatusEffectFactory"), l = t("../Flags"), c = function(t) {
o(e, t);
function e() {
return t.call(this, 2) || this;
}
e.prototype.performSkill = function() {
this.beforeCalculateAtk();
if (this.specialShipoCheck()) {
this._rival.specialShipoActionState = !0;
this._rival.specialShipoCh = 0;
var t = s.createStatusEffect(2871, this._performer, this._performer, 2082);
t.numRounds = 1;
this._performer.addStatusEffect(t);
this.btInfo.shipoed = !0;
this.battleSys.dispatchRecord({
t: n.SHIPO,
d: [ this._performer.battleID, this._rival.battleID ]
});
} else if (this.shipoCheck()) {
this.btInfo.shipoed = !0;
l.recordEnabled && this.battleSys.dispatchRecord({
t: n.SHIPO,
d: [ this._performer.battleID, this._rival.battleID ]
});
} else {
var e = [], o = this._performer.attackSkillEquipped, i = this._performer.getSkill(o);
e.push(i.selectFeat());
e.push(i.selectFeat());
var r = this.dSkill.selectFeat(), c = new a(r.get("AddHit")), p = new a(r.get("HoldRes"));
this._performer.hitChance.addFinalBonus(c);
this._performer.pozhao.addFinalBonus(p);
for (var h = [], u = [], f = 0; f < e.length; ++f) {
h.push(e[f].id);
u.push(e[f].sn);
}
this.battleSys.dispatchRecord({
t: n.SHJHB,
d: [ this._performer.battleID, this._rival.battleID, h, u ]
});
var d = this._numCombos;
for (f = 0; f < this._numCombos; ++f) {
this.feat = e[f];
d--;
this.calculateAtk(d);
if (this._performer.isDead || this._rival.isDead) break;
}
this._performer.hitChance.removeFinalBonus(c);
this._performer.pozhao.removeFinalBonus(p);
}
};
return e;
}(r);
e.exports = c;
cc._RF.pop();
}, {
"../Flags": "Flags",
"../attributesystem/FinalBonus": "FinalBonus",
"../battleinfo/RecordTypes": "RecordTypes",
"../statuseffects/StatusEffectFactory": "StatusEffectFactory",
"./ComboSkill": "ComboSkill"
} ],