Ef121: [ function(t, e) {
"use strict";
cc._RF.push(e, "f2bbdHsqqlG8q7AGAgWE889", "Ef121");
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
var n = function(e) {
o(i, e);
function i() {
return e.apply(this, arguments) || this;
}
var n = i.prototype;
n.apply = function() {
var t = this.dataN, e = this.dataM, o = !1, i = this;
this.listener = function(n) {
if (n.data.id == t[0] && this.target.diejiaNum >= t[1] && !o) {
o = !0;
this.target.diejiaNum = 0;
i.takeEffect(e[0]);
}
}.bind(this);
this.target.eventBus.addListener("statusEffectAdded", this.listener);
};
n.takeEffect = function(e) {
var o = t("./StatusEffectFactory").createStatusEffect(e, this.target, this.target, this.pSkillID);
this.target.addStatusEffect(o);
};
n.dispose = function() {
this.target.eventBus.removeListener(this.listener);
};
return i;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],