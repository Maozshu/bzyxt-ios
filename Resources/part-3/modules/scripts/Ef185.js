Ef185: [ function(t, e) {
"use strict";
cc._RF.push(e, "c51eacsh4dECKED/caQuMzs", "Ef185");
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
var i = e.prototype;
i.apply = function() {
this.temnumOverlap = 0;
};
i.takeRoundsEffect = function() {
this.dataN;
this.takeEffect();
};
i.oppTurnUpdate = function() {
this.dataN;
this.takeEffect();
};
i.takeEffect = function() {
var t = this.dataN, e = this.dataM, o = this.target.hasEffectID(t[0]);
if (o) {
o.numOverlap < t[1] && (this.temnumOverlap = 0);
if (0 != this.temnumOverlap && o.numOverlap >= this.temnumOverlap) return;
if (o.numOverlap >= t[1]) {
this.temnumOverlap = o.numOverlap;
for (var i = 0; i < e.length; i++) n.triggerStateAtOnce(e[i], this.target, this.target, this.pSkillID, !0);
}
}
};
return e;
}(t("./SEBase"));
e.exports = r;
cc._RF.pop();
}, {
"../BattleUtils": "BattleUtils",
"./SEBase": "SEBase"
} ],