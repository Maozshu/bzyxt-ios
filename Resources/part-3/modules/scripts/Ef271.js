Ef271: [ function(t, e) {
"use strict";
cc._RF.push(e, "db7958j/F1JZJJhdKaY6vqu", "Ef271");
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
this.num = 0;
};
r.dispose = function() {
var t = this.target.comboHitOnTargetEfs.indexOf(this);
n.fastRemoveAt(t, this.target.comboHitOnTargetEfs);
};
r.updateTurn = function() {
e.prototype.updateTurn.call(this);
this.num = 0;
this.target.multinumHit = 0;
};
r.trigger = function(e, o) {
this.isCombos || (o > this.dataN[0] ? this.isCombos = !0 : this.target.multinumHit + o > this.dataN[0] && (this.isCombos = !0));
if (this.num == this.dataN[0] && !this.target.specialShipoActionState) {
var i = t("./StatusEffectFactory").createStatusEffect(this.dataM[0], e, this.target, this.pSkillID);
this.target.addStatusAtOnce(i);
this.isCombos && (i.numRounds = i.numRounds - 1);
}
this.num++;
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