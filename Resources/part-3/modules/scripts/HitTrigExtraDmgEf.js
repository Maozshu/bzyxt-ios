HitTrigExtraDmgEf: [ function(t, e) {
"use strict";
cc._RF.push(e, "e0202dtlgRBepWu26tRSar8", "HitTrigExtraDmgEf");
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
var n = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.trigger = function(t) {
if (100 * this.target.battleSystem.getRand() < this.dataN[0]) {
var e = Math.floor(t.hp.remaining * this.dataM[0] * .01);
this.caster.dealDamage(e, this.target);
}
};
return e;
}(t("./HitTriggerEf"));
e.exports = n;
cc._RF.pop();
}, {
"./HitTriggerEf": "HitTriggerEf"
} ],