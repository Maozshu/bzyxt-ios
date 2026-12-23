Spell43: [ function(t, e) {
"use strict";
cc._RF.push(e, "5fd30LOhypOypeqwt6oZe0B", "Spell43");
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
t.customContest = function(t) {
return this.owner.mp.finalValue / t.mp.finalValue * 100 >= this.get("parameterN")[0];
}.bind(this);
};
i.disposeForSkill = function(t) {
t.customContest = null;
};
return e;
}(t("./Spell"));
e.exports = n;
cc._RF.pop();
}, {
"./Spell": "Spell"
} ],