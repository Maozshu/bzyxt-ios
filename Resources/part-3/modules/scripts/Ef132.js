Ef132: [ function(t, e) {
"use strict";
cc._RF.push(e, "f24d2JuVpVO4aqj5EhTcfaA", "Ef132");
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
n.dispose = function() {
var t = this.target.atkerHitEfOnVictim.indexOf(this);
r.fastRemoveAt(t, this.target.atkerHitEfOnVictim);
};
n.trigger = function(e, o) {
for (var i = this.dataN, n = this.dataM, r = 100 * this.target.battleSystem.getRand(), a = 0; a < n.length; a++) if (o == i[0] && r <= i[1]) {
var s = t("./StatusEffectFactory").createStatusEffect(n[a], this.target, e, 0);
e.addStatusAtOnce(s);
2070 != n[a] && e.eventBus.dispatch("statusEffectAdded", s);
}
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