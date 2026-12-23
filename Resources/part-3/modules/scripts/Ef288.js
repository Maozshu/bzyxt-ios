Ef288: [ function(t, e) {
"use strict";
cc._RF.push(e, "cb517tmpYRIO51RvxAbBr8I", "Ef288");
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
this.target.beforeCalculateAtkEfs.push(this);
this.se = null;
};
r.dispose = function() {
var t = this.target.beforeCalculateAtkEfs.indexOf(this);
n.fastRemoveAt(t, this.target.beforeCalculateAtkEfs);
};
r.updateTurn = function() {
e.prototype.updateTurn.call(this);
this.se && this.target.removeStatusEffect(this.se);
};
r.trigger = function(e) {
if (this.dataN.indexOf(e) >= 0) {
var o = t("./StatusEffectFactory");
this.se = o.createStatusEffect(this.dataM[0], this.target, this.target, this.pSkillID);
this.target.addStatusAtOnce(this.se);
}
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