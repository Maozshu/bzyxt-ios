Ef138: [ function(t, e) {
"use strict";
cc._RF.push(e, "15855O/VY5FOqQfWKVoHjqr", "Ef138");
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
var n = t("./SEBase"), r = t("./StatusEffectFactory"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.se = null;
};
i.oppTurnUpdate = function() {
var t = this.dataN, e = this.dataM, o = e[0], i = e[1], n = e[2], a = this.target.chargeNums;
if (a.hasOwnProperty(t)) if (a[t] >= o) {
if (!this.se || this.se.markfordeletion()) {
this.se = r.createStatusEffect(n, this.target, this.target, this.pSkillID);
this.target.addStatusEffect(this.se);
}
} else if (a[t] <= i && this.se) {
this.target.removeStatusEffect(this.se);
this.se = null;
}
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],