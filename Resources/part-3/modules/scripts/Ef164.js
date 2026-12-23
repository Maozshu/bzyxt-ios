Ef164: [ function(t, e) {
"use strict";
cc._RF.push(e, "181afZhVydBq7klvMB5IpXR", "Ef164");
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
var n = function(e) {
o(i, e);
function i() {
return e.apply(this, arguments) || this;
}
var n = i.prototype;
n.apply = function() {
this.isAdd = !0;
};
n.takeRoundsEffect = function() {
var t = this.dataN, e = this.dataM, o = this.target.hasEffectID(t[0]);
if (o) {
o.numOverlap < t[1] && (this.isAdd = !0);
if (o.id == t[0] && o.numOverlap >= t[1] && this.isAdd) {
for (var i = 0; i < e.length; i++) this.takeEffect(e[i]);
this.isAdd = !1;
}
}
};
n.takeEffect = function(e) {
var o = t("./StatusEffectFactory").createStatusEffect(e, this.target, this.target, this.pSkillID);
this.target.addStatusAtOnce(o);
};
return i;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],