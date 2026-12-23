Ef215: [ function(t, e) {
"use strict";
cc._RF.push(e, "16a393PHTpPSJmgCbFSGEGm", "Ef215");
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
var n = t("../ConfigMgr"), r = t("./StatusEffectFactory"), a = t("../battleinfo/RecordTypes"), s = t("./SEBase"), l = t("../utils/ArrayUtils"), c = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.beforeOperateEfs.push(this);
};
i.dispose = function() {
var t = this.target.beforeOperateEfs.indexOf(this);
l.fastRemoveAt(t, this.target.beforeOperateEfs);
};
i.calculateDmg = function() {
var t = n.getItem(this._id, "buff"), e = this.dataN, o = e.length > 0 ? e : [ 0, 0 ], i = this.getLv(), r = this.numOverlap * ((o[1] + .01 * o[0] * i) * (1 + .01 * i) - this.target.mp.limit / (n.getConst("6") * t.round));
(r *= 1 + .01 * this.caster.fdmgBonus.finalValue) < 0 && (r = 0);
return Math.floor(r);
};
i.trigger = function() {
var t = this.calculateDmg();
this.target.applyNeishang(t);
this.caster.dealDamage(t, this.target);
var e = this.dataM, o = this.target.battleSystem;
if (this.target.defaultTarget) for (var i = o.getActingGrp(this.target.battleID).getAllFighters(), n = 0; n < i.length; ++n) {
var s = i[n];
if (s.battleID != this.target.battleID) {
var l = t * e[0] * .01;
this.caster.dealDamage(l, s);
}
var c = r.createStatusEffect(e[1], this.caster, s, this.pSkillID);
s.addStatusAtOnce(c);
o.dispatchRecord && o.dispatchRecord({
t: a.STATES,
d: [ s.battleID, e[1] ]
});
} else {
var p = r.createStatusEffect(e[1], this.caster, this.target, this.pSkillID);
this.target.addStatusAtOnce(p);
o.dispatchRecord && o.dispatchRecord({
t: a.STATES,
d: [ this.target.battleID, e[1] ]
});
}
};
return e;
}(s);
e.exports = c;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"../battleinfo/RecordTypes": "RecordTypes",
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],