ExtraDmgA: [ function(t, e) {
"use strict";
cc._RF.push(e, "268a4TsvUxL65UwER0hKD5I", "ExtraDmgA");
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
var n = t("../battleinfo/RecordTypes"), r = t("../ConfigMgr"), a = t("../Flags"), s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.dmgReceived = this.caster.dmgStats[this.target.battleID] || 0;
};
i.updateRounds = function() {
t.prototype.updateRounds.call(this);
if (this.markfordeletion()) {
var e = ((this.caster.dmgStats[this.target.battleID] || 0) - this.dmgReceived) * this.dataN[0] * .01;
e *= 1 + (this.dmgMultiplier || 0);
var o = this.target.getStateByEffectType(254);
o && o.dataN.indexOf(this.Effect) >= 0 && (e *= 1 + .01 * o.dataM[0]);
this.caster.dealDamage(e, this.target);
if (!a.recordEnabled) return;
if (0 != r.getItem(this._id, "buff").EffectDes) {
var i = this.target.battleSystem;
i.dispatchRecord && i.dispatchRecord({
t: n.TIMEEF_TRIG,
d: [ this.target.battleID, this._id ]
});
}
}
};
return e;
}(t("./SEBase"));
e.exports = s;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"../Flags": "Flags",
"../battleinfo/RecordTypes": "RecordTypes",
"./SEBase": "SEBase"
} ],