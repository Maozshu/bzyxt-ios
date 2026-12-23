Spell46: [ function(t, e) {
"use strict";
cc._RF.push(e, "fede3Zc0slL6rEE0qMDlBVM", "Spell46");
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
var n = t("../../ConfigMgr"), r = t("../../utils/ArrayUtils"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.applyToSkill = function(t) {
var e = this;
this.callback = function(t) {
var o = e.get("parameterN"), i = e.get("parameterM"), r = e.owner.getBodyType(), a = n.getItem(r, "body");
t.multiplier += a.weight * i[0] / o[0] * .01;
};
t.dmgEnhancements.push(this.callback);
};
i.disposeForSkill = function(t) {
var e = t.dmgEnhancements.indexOf(this.callback);
e >= 0 && r.fastRemoveAt(e, t.dmgEnhancements);
this.callback = null;
};
return e;
}(t("./Spell"));
e.exports = a;
cc._RF.pop();
}, {
"../../ConfigMgr": "ConfigMgr",
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],