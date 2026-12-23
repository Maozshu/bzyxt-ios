Ef157: [ function(t, e) {
"use strict";
cc._RF.push(e, "30ba9oKh6pNFrtuEzc8SGT/", "Ef157");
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
var t = this.dataN;
if (this.target.sd.remaining > 0) {
if (this.add) return;
for (var e = 0; e < t.length; e++) r.triggerStateAtOnce(t[e], this.caster, this.target, this.pSkillID, !0);
this.add = !0;
}
};
i.afterUpdateTurn = function() {
var t = this.dataN;
if (this.target.sd.remaining > 0) {
if (this.add) return;
for (var e = 0; e < t.length; e++) r.triggerStateAtOnce(t[e], this.caster, this.target, this.pSkillID, !0);
this.add = !0;
} else for (var o = 0; o < t.length; o++) {
var i = this.target.hasEffectID(t[o]);
i && this.target.removeStatusEffect(i);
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