Ef240: [ function(t, e) {
"use strict";
cc._RF.push(e, "e1819aZ9k1Orbaw1FQfu/Hn", "Ef240");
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
};
r.trigger = function(e, o, i) {
var n = Math.floor(i / this.target.hp.limit * 100);
this.target.hasEffectType(238) && (n = Math.floor(i / (this.target.mp.finalValue * this.target.state238Data[1] / this.target.state238Data[0]) * 100));
if (n > this.dataN[0]) {
this.target.reduceDmgRd = .01 * (100 - this.dataN[1]);
var r = t("./StatusEffectFactory"), a = r.createStatusEffect(this.dataM[0], this.target, this.target, this.pSkillID);
this.target.addStatusAtOnce(a);
a = r.createStatusEffect(this.dataM[1], this.target, e, 0);
e.addStatusAtOnce(a);
}
};
r.dispose = function() {
var t = this.target.onDataSkillTriggers.indexOf(this);
n.fastRemoveAt(t, this.target.onDataSkillTriggers);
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