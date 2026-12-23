Ef289: [ function(t, e) {
"use strict";
cc._RF.push(e, "b8c09t/baNOL7MO85fRV5NS", "Ef289");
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
var n = function(e) {
o(i, e);
function i() {
return e.apply(this, arguments) || this;
}
i.prototype.startEffect = function() {
var e = this.dataN, o = this.dataM;
if (100 * this.target.battleSystem.getRand() <= e[0]) {
var i = t("./StatusEffectFactory").createStatusEffect(o[0], this.target, this.target, this.pSkillID);
i.numOverlap = o[1];
this.target.addStatusAtOnce(i);
}
};
return i;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],