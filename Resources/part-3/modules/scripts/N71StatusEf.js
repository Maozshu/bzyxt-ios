N71StatusEf: [ function(t, e) {
"use strict";
cc._RF.push(e, "4a373jkd8FLioME5hu4h9JH", "N71StatusEf");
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
this.listener = function(e) {
var o = t("./StatusEffectFactory"), i = e.data, n = i.id, a = this.dataM[0];
if (!(this.target.getSkillLv(a) <= 0)) {
var s = this.dataN[0];
if (i.target === this.target) {
var l = r.getItem(n, "buff");
if ("" != l.Name && 0 != l.Name && 1 == l.Type && this.target.getSkillCDLeft(a) <= 0) {
var c = o.createStatusEffect(s, this.target, this.target, a);
this.target.addStatusEffect(c);
this.target.addSkillToCD(a);
}
}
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