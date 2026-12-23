Spell61: [ function(t, e) {
"use strict";
cc._RF.push(e, "c11cfAcvdNDcJHJ0+XgDsiu", "Spell61");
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
var t = this.get("parameterN"), e = this.get("parameterM");
if (this.owner.neigongSkillID == t[0]) for (var o = 0; o < e.length; o++) this.func && this.func(e[o]);
};
i.disposeForSkill = function() {
var t = this.get("parameterN");
this.owner.neigongSkillID == t[0] && (this.func = null);
};
return e;
}(t("./Spell"));
e.exports = n;
cc._RF.pop();
}, {
"./Spell": "Spell"
} ],