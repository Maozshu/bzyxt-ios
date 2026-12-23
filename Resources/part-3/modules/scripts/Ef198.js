Ef198: [ function(t, e) {
"use strict";
cc._RF.push(e, "ec2f82+aY1KPYoMt6114Mf9", "Ef198");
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
var n = t("./SEBase"), r = t("../utils/ArrayUtils"), a = t("./StatusEffectFactory"), s = function(t) {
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
r.fastRemoveAt(t, this.target.beforeAtkEfs);
};
i.trigger = function(t) {
for (var e = this.dataN, o = this.dataM, i = 0, n = 0, r = 0; r < e.length; ++r) {
var s = this.target.hasEffectID(e[r]);
s && (i = s.dataN.length > 0 ? s.dataN[0] : 0);
var l = t.hasEffectID(e[r]);
l && (n = l.dataN.length > 0 ? l.dataN[0] : 0);
}
if (this.target.defaultTarget) for (r = 0; r < o.length; r++) {
var c = a.createStatusEffect(o[r], this.target, this.target, this.pSkillID);
this.target.addStatusAtOnce(c);
} else if (i > 0 && i >= n) for (r = 0; r < o.length; r++) {
var p = a.createStatusEffect(o[r], this.target, this.target, this.pSkillID);
this.target.addStatusAtOnce(p);
}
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