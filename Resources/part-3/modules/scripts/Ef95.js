Ef95: [ function(t, e) {
"use strict";
cc._RF.push(e, "14270Gpvj9FLIt58aOYVibe", "Ef95");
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
var n = t("../skillsystem/spells/SpellUtils").spellUtils, r = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.checkRoundCondition = function() {
return this.numOverlap >= this.dataN[0];
};
i.takeEffect = function() {
t.prototype.takeEffect.call(this);
this.setMarkForDeletion();
};
i.calculateDmg = function() {
var t = this.dataM[0], e = this.target.hp.remaining * t * .01, o = n.getMax(this.caster, this.target, t);
e > o && (e = o);
return e;
};
return e;
}(t("./DotEfBase"));
e.exports = r;
cc._RF.pop();
}, {
"../skillsystem/spells/SpellUtils": "SpellUtils",
"./DotEfBase": "DotEfBase"
} ],