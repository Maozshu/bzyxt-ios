Spell23: [ function(t, e) {
"use strict";
cc._RF.push(e, "dddc1SsVXlK05edHDu9mYLR", "Spell23");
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
var e = this.get("parameterM"), o = 0 === e.length;
1 === e.length && 0 === e[0] && (o = !0);
for (var i = 0; i < e.length; ++i) {
var n = e[i];
if (0 !== n && this.owner.isSkillEquipped(n)) {
o = !0;
break;
}
}
this.effected = o;
o && ++t.unshipoable;
var r = this;
this.callback = function(t) {
o && (t.multiplier += .01 * r.get("parameterN")[0]);
};
t.dmgEnhancements.push(this.callback);
};
i.disposeForSkill = function(t) {
this.effected && --t.unshipoable;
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