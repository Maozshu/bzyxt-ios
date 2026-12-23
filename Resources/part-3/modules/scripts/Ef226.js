Ef226: [ function(t, e) {
"use strict";
cc._RF.push(e, "5b689YiWu9KQbAWM0miDG4b", "Ef226");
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
var t;
(t = e.call(this) || this).ones = 1;
return t;
}
var r = i.prototype;
r.apply = function() {
this.target.beforeOperateEfs.push(this);
};
r.dispose = function() {
var t = this.target.beforeOperateEfs.indexOf(this);
n.fastRemoveAt(t, this.target.beforeOperateEfs);
};
r.trigger = function(e) {
if (this.ones) {
var o = !1;
if (e.type && 1 == e.type) for (var i = 0; i < this.dataM.length; ++i) if (this.target.isSkillEquipped(this.dataM[i])) {
o = !0;
break;
}
if (!o) {
this.ones = 0;
for (var n = 0; n < this.dataN.length; n++) {
var r = t("./StatusEffectFactory").createStatusEffect(this.dataN[n], this.caster, this.target, this.pSkillID);
this.target.addStatusAtOnce(r);
}
}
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