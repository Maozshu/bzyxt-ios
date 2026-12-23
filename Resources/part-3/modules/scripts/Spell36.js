Spell36: [ function(t, e) {
"use strict";
cc._RF.push(e, "0a35cebAcFIDaT8HVDI1Ftn", "Spell36");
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
++t.forceDmg;
var e = this;
this.callback = function(t) {
t.multiplier += .01 * e.get("parameterN")[0];
};
t.dmgEnhancements.push(this.callback);
};
i.disposeForSkill = function(t) {
--t.forceDmg;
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