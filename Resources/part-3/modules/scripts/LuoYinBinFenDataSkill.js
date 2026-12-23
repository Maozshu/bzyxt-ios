LuoYinBinFenDataSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "fdb1atcybNNc4+zN7gzb5m1", "LuoYinBinFenDataSkill");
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
var n = function(t) {
o(e, t);
function e(e, o, i) {
var n;
void 0 === o && (o = 1);
void 0 === i && (i = 0);
(n = t.call(this, e, o, i) || this).extra = 0;
return n;
}
e.prototype.defaultContest = function(t, e) {
return 100 * this.owner.battleSystem.getRand() < e.get("Buff1Probability") + this.owner.strength.finalValue - t.strength.finalValue + this.extra;
};
return e;
}(t("./DataSkill"));
e.exports = n;
cc._RF.pop();
}, {
"./DataSkill": "DataSkill"
} ],