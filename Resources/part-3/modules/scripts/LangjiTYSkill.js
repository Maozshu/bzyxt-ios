LangjiTYSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "48109adIdRN4oT7bAkpnfeA", "LangjiTYSkill");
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
var n = t("./ReckoningSkill"), r = t("../statuseffects/StatusEffectFactory"), a = t("../battleinfo/RecordTypes"), s = t("../BattleUtils"), l = t("../BattleInfoRecorder"), c = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.reckoningSuccess = function(e) {
t.prototype.reckoningSuccess.call(this, e);
s.triggerState(1290, this._performer, this._rival, this._skillID, !0);
};
i.reckoningFailed = function() {
t.prototype.reckoningFailed.call(this);
var e = this._rival.sd.remaining, o = this.dSkill.doDamageAndSE(this._rival, this.feat, 1, this.useMp, this.dmgPostProcess.bind(this), !0), i = this._rival.sd.remaining;
this.curHit.contestFailed = !1;
this.curHit.dmg = o.dmg;
if (e > 0) {
this.curHit.dmg = o.dmg - (e - i);
this.curHit.sdState = !0;
}
this.curHit.endStatus = l.getStatus(this.battleSys.entityA, this.battleSys.entityB, !1);
var n = r.createStatusEffect(1293, this._performer, this._performer, this._skillID);
n.copyV = this._rival.shenfa.finalValue;
this._performer.addStatusEffect(n);
this.battleSys.dispatchRecord({
t: a.STATES,
d: [ this._performer.battleID, 1293 ]
});
};
return e;
}(n);
e.exports = c;
cc._RF.pop();
}, {
"../BattleInfoRecorder": "BattleInfoRecorder",
"../BattleUtils": "BattleUtils",
"../battleinfo/RecordTypes": "RecordTypes",
"../statuseffects/StatusEffectFactory": "StatusEffectFactory",
"./ReckoningSkill": "ReckoningSkill"
} ],