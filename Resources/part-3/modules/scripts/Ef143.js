Ef143: [ function(t, e) {
"use strict";
cc._RF.push(e, "10e233RdghMyaEcv//cvwRs", "Ef143");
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
var n = t("./SEBase"), r = t("../utils/ArrayUtils"), a = t("../BattleUtils"), s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.beforeAtkEfs.push(this);
this.add = !1;
};
i.trigger = function() {
var t = this.dataM;
if (!this.add && this.target.hp.remaining / this.target.hp.limit <= .01 * this.dataN[0]) {
for (var e = 0; e < t.length; e++) a.triggerStateAtOnce(t[e], this.target, this.target, this.pSkillID, !0);
this.add = !0;
}
};
i.afterUpdateTurn = function() {
if (this.target.hp.remaining / this.target.hp.limit > .01 * this.dataN[0]) {
var t = this.dataM;
if (this.target.hp.remaining / this.target.hp.limit <= .01 * this.dataN[0]) for (var e = 0; e < t.length; e++) {
var o = this.target.getStateByEffectID(t[e]);
if (o) {
this.target.removeStatusEffect(o);
this.add = !1;
}
}
}
};
i.dispose = function() {
var t = this.target.beforeAtkEfs.indexOf(this);
r.fastRemoveAt(t, this.target.beforeAtkEfs);
};
return e;
}(n);
e.exports = s;
cc._RF.pop();
}, {
"../BattleUtils": "BattleUtils",
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],