Spell83: [ function(t, e) {
"use strict";
cc._RF.push(e, "a13c8dT/b5IHahiCTmf+fLl", "Spell83");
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
e.prototype.startToSkill = function(t) {
var e = this.get("parameterN"), o = this.get("parameterM");
if (t.hasOwnProperty("spellGroups")) for (var i = 0; i < e.length; i++) {
var n = t.getSpell(e[i]);
n && n.dispose();
}
if (this.group) for (var r = 0; r < o.length; r++) if (!this.group.has(o[r])) {
this.func(o[r]);
this.group.has(o[r]) && this.group.get(o[r]).applyToOwner();
}
};
return e;
}(t("./Spell"));
e.exports = n;
cc._RF.pop();
}, {
"./Spell": "Spell"
} ],