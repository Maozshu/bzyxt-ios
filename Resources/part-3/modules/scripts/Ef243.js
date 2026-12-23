Ef243: [ function(t, e) {
"use strict";
cc._RF.push(e, "012f4/6F+dO2aI9mxjorCwF", "Ef243");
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
var t = this.dataN, e = this.dataM[0];
this.mtoal = {};
for (var o = 0; o < t.length; ++o) {
var i = t[o];
this.target.hasOwnProperty(i) || (this.target.dmgMod2SkillSpecialLogic[i] = 0);
this.mtoal[i] = this.numOverlap * e;
this.target.dmgMod2SkillSpecialLogic[i] += this.mtoal[i];
}
};
i.dispose = function() {
for (var t = this.dataN, e = 0; e < t.length; ++e) {
var o = t[e];
if (this.mtoal && this.mtoal.hasOwnProperty(o)) {
this.target.dmgMod2SkillSpecialLogic[o] -= this.mtoal[o];
this.target.dmgMod2SkillSpecialLogic[o] <= 0 && delete this.target.dmgMod2SkillSpecialLogic[o];
}
}
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],