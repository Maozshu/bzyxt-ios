Add2TriggerEf: [ function(t, e) {
"use strict";
cc._RF.push(e, "8c2f2wN9MZAsJIL3euWczJU", "Add2TriggerEf");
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
var n = t("./SEBase"), r = t("../ConfigMgr"), a = function(e) {
o(i, e);
function i() {
return e.apply(this, arguments) || this;
}
var n = i.prototype;
n.apply = function() {
var e = this.dataN, o = this.dataM;
this.listener = function(i) {
var n = t("./StatusEffectFactory"), a = i.data, s = r.getItem(a.id, "buff");
if (e.indexOf(s.Effect) >= 0) for (var l = 0; l < o.length; ++l) {
var c = n.createStatusEffect(o[l], this.target, this.target, a.skillID);
this.target.addStatusEffect(c);
}
}.bind(this);
this.target.eventBus.addListener("statusEffectAdded", this.listener);
};
n.dispose = function() {
this.target.eventBus.removeListener(this.listener);
};
return i;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],