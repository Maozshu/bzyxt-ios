Spell47: [ function(t, e) {
"use strict";
cc._RF.push(e, "e42ba2MVp9DnYlnjzwg/JbN", "Spell47");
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
var n = t("../../utils/ArrayUtils"), r = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.applyToSkill = function(t) {
var e = this;
this.callback = function(t, o) {
var i = e.get("parameterN"), n = e.get("parameterM"), r = o.getStateByEffectID(i[0]);
if (r) {
t.multiplier += r.numOverlap * n[0] * .01;
o.removeStatusEffect(r);
}
};
t.dmgEnhancements.push(this.callback);
};
i.disposeForSkill = function(t) {
var e = t.dmgEnhancements.indexOf(this.callback);
e >= 0 && n.fastRemoveAt(e, t.dmgEnhancements);
this.callback = null;
};
return e;
}(t("./Spell"));
e.exports = r;
cc._RF.pop();
}, {
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],