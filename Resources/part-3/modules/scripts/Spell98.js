Spell98: [ function(t, e) {
"use strict";
cc._RF.push(e, "1fdc077bvJC/Kb/pMbHJnL6", "Spell98");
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
var e = this.get("parameterN"), o = this.get("parameterM");
t.featMap && t.featMap.forEach(function(t) {
for (var i = 0; i < e.length; i++) {
var n = "Attribute" + e[i] + "AddDamege";
t.modifyMap[n] = o;
}
});
};
i.disposeForSkill = function(t) {
if (t.featMap) {
var e = this.get("parameterN");
t.featMap.forEach(function(t) {
for (var o = 0; o < e.length; o++) {
var i = "Attribute" + e[o] + "AddDamege";
delete t.modifyMap[i];
}
});
}
};
return e;
}(t("./Spell"));
e.exports = n;
cc._RF.pop();
}, {
"./Spell": "Spell"
} ],