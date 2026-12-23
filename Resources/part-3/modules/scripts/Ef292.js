Ef292: [ function(t, e) {
"use strict";
cc._RF.push(e, "130betjRA9AHaplcMutttqa", "Ef292");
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
var n = t("../utils/ArrayUtils"), r = t("./StatusEffectFactory"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.beforeAtkEfs.push(this);
};
i.dispose = function() {
var t = this.target.beforeAtkEfs.indexOf(this);
n.fastRemoveAt(t, this.target.beforeAtkEfs);
};
i.trigger = function(t, e) {
if (this.dataN.indexOf(Number(e)) >= 0) for (var o = 0; o < this.dataM.length; o++) {
var i = r.createStatusEffect(this.dataM[o], this.target, this.target, this.pSkillID);
this.target.addStatusAtOnce(i);
}
};
return e;
}(t("./SEBase"));
e.exports = a;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],