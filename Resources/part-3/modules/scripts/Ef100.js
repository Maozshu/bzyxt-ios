Ef100: [ function(t, e) {
"use strict";
cc._RF.push(e, "a510cGL0blItq73pXT5GLlP", "Ef100");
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
var n = t("../BattleUtils"), r = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.takeEffect = function() {
var t = this.target.battleSystem, e = this.dataM;
if (100 * t.getRand() < this.dataN[0] * this.numOverlap) for (var o = 0; o < e.length; ++o) n.triggerState(e[o], this.caster, this.target, this.pSkillID, !0);
};
return e;
}(t("./OverTimeEffect"));
e.exports = r;
cc._RF.pop();
}, {
"../BattleUtils": "BattleUtils",
"./OverTimeEffect": "OverTimeEffect"
} ],