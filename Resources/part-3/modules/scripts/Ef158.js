Ef158: [ function(t, e) {
"use strict";
cc._RF.push(e, "34002q5/rlKIbB0yyRjLzce", "Ef158");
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
i.afterUpdateTurn = function() {
var t = this.dataN, e = this.dataM;
if (!this.add && 0 == this.target.sd.remaining && 0 == this.target.sd.finalValue) {
for (var o = 0; o < t.length; o++) r.triggerStateAtOnce(t[o], this.caster, this.target, this.pSkillID, !0);
var i = this.target.opponent;
if (i) for (var n = 0; n < e.length; n++) r.triggerStateAtOnce(e[n], this.target, i, 0, !0);
this.add = !0;
}
};
i.dispose = function() {
this.add = !1;
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../BattleUtils": "BattleUtils",
"./SEBase": "SEBase"
} ],