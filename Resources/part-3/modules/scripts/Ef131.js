Ef131: [ function(t, e) {
"use strict";
cc._RF.push(e, "536b7wxePxATZKsF3OL5zVn", "Ef131");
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
var n = t("../attributesystem/RawBonus"), r = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.rawBonus = new n(0);
var t = this.target.tempDmg;
0 == this.dataM.length || 0 == this.dataM[0] ? this.rawBonus.baseValue = t * this.dataN[0] * .01 : this.rawBonus.baseValue = this.dataM[0] * this.dataN[0] * .01;
var e = this.target.getStateByEffectType(279);
e && (this.rawBonus.baseValue *= .01 * e.dataN[0]);
this.target.sd.addRawBonus(this.rawBonus);
this.target.sd.init();
};
i.dispose = function() {
this.target.sd.removeRawBonus(this.rawBonus);
};
return e;
}(t("./SEBase"));
e.exports = r;
cc._RF.pop();
}, {
"../attributesystem/RawBonus": "RawBonus",
"./SEBase": "SEBase"
} ],