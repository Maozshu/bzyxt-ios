Ef136: [ function(t, e) {
"use strict";
cc._RF.push(e, "05d57hrU41MqZPT7UNU+rOt", "Ef136");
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
var t = this.dataN, e = this.dataM, o = !0;
if (!this.add) {
for (var i = 0; i < t.length; i++) if (!this.target.hasEffectID(t[i])) {
o = !1;
break;
}
if (o) {
this.add = !0;
for (var n = 0; n < e.length; n++) {
var a = r.triggerStateAtOnce(e[n], this.caster, this.target, this.pSkillID, !0);
this.target.eventBus.dispatch("statusEffectAdded", a);
}
}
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