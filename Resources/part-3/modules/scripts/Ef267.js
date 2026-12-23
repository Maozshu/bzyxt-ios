Ef267: [ function(t, e) {
"use strict";
cc._RF.push(e, "55d288V9iJDDYDp9qrgWofC", "Ef267");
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
var n = t("../utils/ArrayUtils"), r = t("./SEBase"), a = t("../ConfigMgr"), s = t("./StatusEffectFactory"), l = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.beforeHitEfs.push(this);
};
i.dispose = function() {
var t = this.target.beforeHitEfs.indexOf(this);
n.fastRemoveAt(t, this.target.beforeHitEfs);
};
i.trigger = function(t, e) {
if (a.getItem(e, "skill").Type1 >= 3) {
var o = s.createStatusEffect(this.dataN[0], this.target, this.target, this.pSkillID);
this.target.addStatusAtOnce(o);
}
};
return e;
}(r);
e.exports = l;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],