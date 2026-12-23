SpecificSkillAtkBuff: [ function(t, e) {
"use strict";
cc._RF.push(e, "7a1facHeSVPc5knb8BNYdkm", "SpecificSkillAtkBuff");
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
var i = e.prototype;
i.apply = function() {
for (var t = this.dataN, e = this.dataM[0], o = 0; o < t.length; ++o) {
var i = t[o];
this.target.skillID2DmgMultiplier.hasOwnProperty(i) || (this.target.skillID2DmgMultiplier[i] = 0);
this.target.skillID2DmgMultiplier[i] += e * this.numOverlap;
}
};
i.dispose = function() {
for (var t = this.dataN, e = this.dataM[0], o = 0; o < t.length; ++o) {
var i = t[o];
this.target.skillID2DmgMultiplier[i] -= e * this.numOverlap;
}
};
return e;
}(t("./OverlapEffect"));
e.exports = n;
cc._RF.pop();
}, {
"./OverlapEffect": "OverlapEffect"
} ],