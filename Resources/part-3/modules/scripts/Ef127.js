Ef127: [ function(t, e) {
"use strict";
cc._RF.push(e, "065cb8W1YlClqpnOzgTvMJ+", "Ef127");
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
var n = t("../utils/ArrayUtils"), r = function(e) {
o(i, e);
function i() {
return e.apply(this, arguments) || this;
}
var r = i.prototype;
r.apply = function() {
this.target.comboHitOnTargetEfs.push(this);
this.isCombos = !1;
};
r.dispose = function() {
var t = this.target.comboHitOnTargetEfs.indexOf(this);
n.fastRemoveAt(t, this.target.comboHitOnTargetEfs);
this.target.numHit = 0;
};
r.trigger = function(e, o) {
this.isCombos || (o > this.dataN[0] ? this.isCombos = !0 : this.target.numHit + o > this.dataN[0] && (this.isCombos = !0));
if (this.target.numHit == this.dataN[0] && !this.target.specialShipoActionState) {
var i = t("./StatusEffectFactory").createStatusEffect(this.dataM[0], e, this.target, this.pSkillID);
this.target.addStatusAtOnce(i);
if (this.isCombos) {
i.numRounds = i.numRounds - 1;
this.isCombos = !1;
}
}
};
return i;
}(t("./TrigState"));
e.exports = r;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./StatusEffectFactory": "StatusEffectFactory",
"./TrigState": "TrigState"
} ],