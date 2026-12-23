Ef296: [ function(t, e) {
"use strict";
cc._RF.push(e, "b3e87STFspEAIESutqjpPiL", "Ef296");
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
var n = t("../utils/ArrayUtils"), r = t("./SEBase"), a = t("./StatusEffectFactory"), s = function(t) {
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
n.fastRemoveAt(t, this.target.beforeAtkEfs);
};
i.trigger = function(t, e) {
if (Number(this.dataN[0]) == e) for (var o = t.statusEffects.begin(); o.data; ) {
var i = o.data;
if (this.dataM.indexOf(Number(i.id)) >= 0) {
var n = a.createStatusEffect(this.dataN[1], this.target, this.target, this.pSkillID);
this.target.addStatusAtOnce(n);
break;
}
o.next();
}
};
return e;
}(r);
e.exports = s;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],