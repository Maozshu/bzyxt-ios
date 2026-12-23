Ef191: [ function(t, e) {
"use strict";
cc._RF.push(e, "73beek6Nr9CH4PxD6dIXeh0", "Ef191");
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
var n = t("./SEBase"), r = t("./StatusEffectFactory"), a = t("../utils/ArrayUtils"), s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.trigger = function(t, e) {
var o = this.dataM[0];
if (e == this.dataN[0]) {
var i = r.createStatusEffect(o, this.target, this.target, this.pSkillID);
i.numOverlap = this.numOverlap;
this.target.addStatusAtOnce(i);
}
};
i.apply = function() {
this.target.beforeHitEfs.push(this);
};
i.dispose = function() {
var t = this.target.beforeHitEfs.indexOf(this);
a.fastRemoveAt(t, this.target.beforeHitEfs);
};
return e;
}(n);
e.exports = s;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],