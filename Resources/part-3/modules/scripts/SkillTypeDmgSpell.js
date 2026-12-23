SkillTypeDmgSpell: [ function(t, e) {
"use strict";
cc._RF.push(e, "4f4a9mwcP5Fc7hnysekPUDv", "SkillTypeDmgSpell");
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
i.applyEffectToOwner = function() {
for (var t = this.get("parameterN"), e = this.get("parameterM"), o = 0; o < t.length; ++o) this.owner.increaseDmgBonusByType(t[o], e[o]);
};
i.disposeEffectForOwner = function() {
for (var t = this.get("parameterN"), e = this.get("parameterM"), o = 0; o < t.length; ++o) this.owner.decreaseDmgBonusByType(t[o], e[o]);
};
return e;
}(t("./Spell"));
e.exports = n;
cc._RF.pop();
}, {
"./Spell": "Spell"
} ],