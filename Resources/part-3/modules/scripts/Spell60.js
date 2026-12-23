Spell60: [ function(t, e) {
"use strict";
cc._RF.push(e, "ee3f4aCJIdJmYrOrpjyjMs3", "Spell60");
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
var e = this.get("parameterN");
t.featMap && t.featMap.forEach(function(t) {
t.getCustomFormationType = function() {
return e[0];
};
});
};
i.disposeForSkill = function(t) {
t.featMap && t.featMap.forEach(function(t) {
t.getCustomFormationType = null;
});
};
return e;
}(t("./Spell"));
e.exports = n;
cc._RF.pop();
}, {
"./Spell": "Spell"
} ],