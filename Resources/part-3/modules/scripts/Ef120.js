Ef120: [ function(t, e) {
"use strict";
cc._RF.push(e, "4f227k+yG9LLJ2rzrCvb+bB", "Ef120");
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
var n = t("./TrigState"), r = t("../utils/ArrayUtils"), a = t("../ConfigMgr"), s = function(e) {
o(i, e);
function i() {
return e.apply(this, arguments) || this;
}
var n = i.prototype;
n.apply = function() {
this.target.onPassivetriggers.push(this);
this.isAdd = !1;
};
n.dispose = function() {
var t = this.target.onPassivetriggers.indexOf(this);
r.fastRemoveAt(t, this.target.onPassivetriggers);
this.isAdd = !1;
};
n.trigger = function() {
if (!this.isAdd) {
var e = !1, o = this.target.getSkill(this.target.attackSkillEquipped);
if (o) {
for (var i = a.getItem(this.target.attackSkillEquipped, "skill"), n = 0; n < this.dataM.length; n++) if (i.Type1 < 3 && o.hasSpell(this.dataM[n])) {
e = !0;
break;
}
if (e) {
this.isAdd = !0;
for (var r = 0; r < this.dataN.length; r++) {
var s = t("./StatusEffectFactory").createStatusEffect(this.dataN[r], this.caster, this.target, this.pSkillID);
this.target.addStatusAtOnce(s);
}
}
}
}
};
return i;
}(n);
e.exports = s;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"../utils/ArrayUtils": "ArrayUtils",
"./StatusEffectFactory": "StatusEffectFactory",
"./TrigState": "TrigState"
} ],