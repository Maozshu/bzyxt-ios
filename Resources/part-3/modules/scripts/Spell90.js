Spell90: [ function(t, e) {
"use strict";
cc._RF.push(e, "dd2140X6dZPD7yohI3R/yat", "Spell90");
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
var n = t("./Spell"), r = t("../../utils/ArrayUtils"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.applyToSkill = function(t) {
this.callback = function(t, e) {
var o = t.battleSystem.getActingGrp(t.battleID);
if (o) {
for (var i = o.getAllFighters(), n = [], r = 0; r < i.length; r++) {
var a = i[r];
t.battleID == a.battleID || a.isDead || n.push(a);
}
if (n && n.length && e) {
var s = n[Math.floor(n.length * Math.random())];
t.isDead && e(s);
}
}
};
t.nextCastOnTarget.push(this.callback);
};
i.disposeForSkill = function(t) {
var e = t.nextCastOnTarget.indexOf(this.callback);
e >= 0 && r.fastRemoveAt(e, t.nextCastOnTarget);
this.callback = null;
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],