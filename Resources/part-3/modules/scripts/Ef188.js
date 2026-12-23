Ef188: [ function(t, e) {
"use strict";
cc._RF.push(e, "cd9a1JQFfVBWLTeIt2KH6I+", "Ef188");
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
var n = t("./SEBase"), r = t("../BattleUtils"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.add = !1;
};
i.oppTurnUpdate = function() {
this.takeEffect();
};
i.takeEffect = function() {
if (!this.target._unarmedWeapon) {
var t = this.dataM;
if (this.add) {
if (this.target.hp.remaining / this.target.hp.finalValue > .01 * this.dataN[0]) for (var e = this.dataM, o = 0; o < e.length; o++) {
var i = this.target.getStateByEffectID(e[o]);
if (i) {
this.target.removeStatusEffect(i);
this.add = !1;
}
}
} else if (this.target.hp.remaining / this.target.hp.finalValue <= .01 * this.dataN[0]) {
for (var n = 0; n < t.length; n++) {
var a = r.triggerStateAtOnce(t[n], this.target, this.target, this.pSkillID, !0);
this.target.eventBus.dispatch("statusEffectAdded", a);
}
this.add = !0;
}
}
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../BattleUtils": "BattleUtils",
"./SEBase": "SEBase"
} ],