Ef246: [ function(t, e) {
"use strict";
cc._RF.push(e, "8b5411Scf5EsZ3l+K5uKZJY", "Ef246");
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
var n = t("../utils/ArrayUtils"), r = function(e) {
o(i, e);
function i() {
return e.apply(this, arguments) || this;
}
var r = i.prototype;
r.apply = function() {
this.target.onDataSkillTriggers.push(this);
this.ZData = [];
};
r.trigger = function(e, o, i) {
if (!this.target.hasEffectType(251)) for (var n = 0; n < this.dataM.length; n++) {
var r = t("./StatusEffectFactory").createStatusEffect(this.dataM[n], this.target, this.target, this.pSkillID);
this.target.addStatusAtOnce(r);
r.parentId = this.id;
console.log("状态246 伤害前 " + i + " 当前伤害 " + (i + Number(this.dataN[0])) * r.dataN[0] * .01 + " 246 N " + this.dataN[0] + " 247 N " + r.dataN[0] + " 技能 " + this.pSkillID + " 技能等级 " + this.getLv());
this.ZData.push((i + Number(this.dataN[0])) * r.dataN[0] * .01);
this.get247S(r);
}
};
r.get247S = function(t) {
var e = this.ZData.slice(0, t.numOverlap);
console.log("========状态246============", e);
for (var o = 0, i = 0; i < e.length; i++) o += e[i];
t.S = o;
console.log("状态246 累计伤害 " + o);
};
r.dispose = function() {
var t = this.target.onDataSkillTriggers.indexOf(this);
n.fastRemoveAt(t, this.target.onDataSkillTriggers);
this.ZData = [];
};
return i;
}(t("./SEBase"));
e.exports = r;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],