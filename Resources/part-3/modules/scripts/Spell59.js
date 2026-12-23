Spell59: [ function(t, e) {
"use strict";
cc._RF.push(e, "4b0ee8DKf9CfbXoJXsitb2x", "Spell59");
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
i.applyToSkill = function() {
for (var t = this.get("parameterN"), e = 0; e < t.length; e++) {
this.owner.sealedSkillId.hasOwnProperty(t[e]) || (this.owner.sealedSkillId[t[e]] = 0);
this.owner.sealedSkillId[t[e]]++;
}
};
i.disposeForSkill = function() {
for (var t = this.get("parameterN"), e = 0; e < t.length; e++) this.owner && this.owner.sealedSkillId.hasOwnProperty(t[e]) && delete this.owner.sealedSkillId[t[e]];
};
return e;
}(t("./Spell"));
e.exports = n;
cc._RF.pop();
}, {
"./Spell": "Spell"
} ],