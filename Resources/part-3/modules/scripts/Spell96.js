Spell96: [ function(t, e) {
"use strict";
cc._RF.push(e, "96e0apJF5dK36mAfm+KRFfY", "Spell96");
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
t.special = e[0];
t.specialData = o[0];
});
};
i.disposeForSkill = function(t) {
t.featMap && t.featMap.forEach(function(t) {
t.special = null;
t.specialData = null;
});
};
return e;
}(t("./Spell"));
e.exports = n;
cc._RF.pop();
}, {
"./Spell": "Spell"
} ],