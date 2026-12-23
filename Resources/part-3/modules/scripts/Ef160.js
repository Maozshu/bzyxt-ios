Ef160: [ function(t, e) {
"use strict";
cc._RF.push(e, "8ff96NeEp1CpYVJZxXDS7Zx", "Ef160");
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
var n = t("./SEBase"), r = t("./../utils/ArrayUtils"), a = function(e) {
o(i, e);
function i() {
return e.apply(this, arguments) || this;
}
var n = i.prototype;
n.apply = function() {
for (var t = this.dataN, e = this.target.seDecDic, o = 0; o < t.length; ++o) {
var i = t[o];
e.hasOwnProperty(i) || (e[i] = []);
e[i].push(this.decorator.bind(this));
}
};
n.dispose = function() {
for (var t = this.dataN, e = this.target.seDecDic, o = 0; o < t.length; ++o) {
var i = t[o], n = e[i];
if (n) {
var a = n.indexOf(this.decorator);
a >= 0 && r.fastRemoveAt(a, n);
n.length <= 0 && delete e[i];
}
}
};
n.decorator = function(e) {
if (this.dataN.indexOf(e.id) >= 0) for (var o = this.dataM, i = this.target.hasEffectID(e.id), n = t("./StatusEffectFactory"), r = 0; r < o.length; ++r) if (0 !== o[r]) {
var a = this.target.hasEffectID(o[r]);
if (a) {
var s = n.createStatusEffect(o[r], this.target, e.target, this.pSkillID);
if (s && i && a.numOverlap < i.numOverlap + 1) {
s.numOverlap = Math.abs(i.numOverlap - a.numOverlap + 1);
this.target.addStatusAtOnce(s);
}
} else {
var l = n.createStatusEffect(o[r], this.target, e.target, this.pSkillID);
if (l) {
l.numOverlap = e.numOverlap;
this.target.addStatusAtOnce(l);
}
}
}
};
return i;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"./../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],