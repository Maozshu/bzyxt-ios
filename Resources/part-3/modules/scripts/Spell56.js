Spell56: [ function(t, e) {
"use strict";
cc._RF.push(e, "7ee0ep8ZXhJjLjKyW1izDcq", "Spell56");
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
var e = this;
this.callback = function(o, i) {
for (var n = e.get("parameterN"), r = e.get("parameterM").length > 0 ? e.get("parameterM") : [ 0 ], a = 0; a < n.length; ++a) if (0 !== n[a]) {
var s = e.owner.getStateByEffectID(n[a]);
if (s) if (1 == r[0]) {
if (t.get("Type1") < 3) {
s.numOverlap--;
s.changAtkBonu();
0 == s.numOverlap && e.owner.removeStatusEffect(s);
}
} else if (2 == r[0] && t.id == i) {
s.numOverlap--;
s.changAtkBonu();
0 == s.numOverlap && e.owner.removeStatusEffect(s);
}
}
}.bind(this);
t.afterCastOnTarget.push(this.callback);
};
i.disposeForSkill = function(t) {
var e = t.afterCastOnTarget.indexOf(this.callback);
e >= 0 && r.fastRemoveAt(e, t.afterCastOnTarget);
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],