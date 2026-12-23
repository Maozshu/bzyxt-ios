JizijueSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "6cb67FEPtdLbZWblBMuufLh", "JizijueSkill");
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
var n = t("./MpCompeteSkill"), r = t("../statuseffects/StatusEffectFactory"), a = t("../battleinfo/RecordTypes"), s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.reckoningFailed = function() {
var t = r.createStatusEffect(1001, this._performer, this._performer, this._skillID);
this._performer.addStatusEffect(t);
this.battleSys.dispatchRecord({
t: a.STATES,
d: [ this._performer.battleID, 1001 ]
});
};
return e;
}(n);
e.exports = s;
cc._RF.pop();
}, {
"../battleinfo/RecordTypes": "RecordTypes",
"../statuseffects/StatusEffectFactory": "StatusEffectFactory",
"./MpCompeteSkill": "MpCompeteSkill"
} ],