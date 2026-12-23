Ef209: [ function(t, e) {
"use strict";
cc._RF.push(e, "2524aznU65O/a6G/10pRUNH", "Ef209");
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
var n = t("./SEBase"), r = t("../utils/ArrayUtils"), a = function(e) {
o(i, e);
function i() {
return e.apply(this, arguments) || this;
}
var n = i.prototype;
n.apply = function() {
this.target.atkerHitEfOnVictim.push(this);
};
n.trigger = function(e, o) {
void 0 === o && (o = 0);
var i = this.dataN, n = this.dataM;
if (o == i[0] && 100 * this.target.battleSystem.getRand() <= i[1]) for (var r = 0; r < n.length; r++) {
var a = t("./StatusEffectFactory").createStatusEffect(n[r], this.target, e, this.pSkillID);
e.addStatusAtOnce(a);
e.eventBus.dispatch("statusEffectAdded", a);
}
};
n.dispose = function() {
var t = this.target.atkerHitEfOnVictim.indexOf(this);
r.fastRemoveAt(t, this.target.atkerHitEfOnVictim);
};
return i;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],