SpecificSkillVampBuff: [ function(t, e) {
"use strict";
cc._RF.push(e, "a7167/rFSdK8Yo60MLsTu9d", "SpecificSkillVampBuff");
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
this.target.skillID2VampMultiplier.hasOwnProperty(i) || (this.target.skillID2VampMultiplier[i] = 0);
this.target.skillID2VampMultiplier[i] += e;
}
};
i.dispose = function() {
for (var t = this.dataN, e = this.dataM[0], o = 0; o < t.length; ++o) {
var i = t[o];
this.target.skillID2VampMultiplier[i] -= e;
}
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],