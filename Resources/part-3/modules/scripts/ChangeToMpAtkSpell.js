ChangeToMpAtkSpell: [ function(t, e) {
"use strict";
cc._RF.push(e, "1c7cb7+/phAjbX5l/ACDZkI", "ChangeToMpAtkSpell");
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
i.applyToSkill = function(t) {
if (t.get("Type1") < 3) {
t.forceMpCost = this.get("parameterM")[0];
t.forceMpAtkBonus = this.get("parameterN")[0];
}
};
i.disposeForSkill = function(t) {
if (t.get("Type1") < 3) {
t.forceMpCost = 0;
t.forceMpAtkBonus = 0;
}
};
return e;
}(t("./Spell"));
e.exports = n;
cc._RF.pop();
}, {
"./Spell": "Spell"
} ],