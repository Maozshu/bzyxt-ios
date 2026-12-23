Spell31: [ function(t, e) {
"use strict";
cc._RF.push(e, "a03addq7m9Fn4i96nYlfIV2", "Spell31");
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
t.mpContestOffset += this.get("parameterN")[0];
};
i.disposeForSkill = function(t) {
t.mpContestOffset -= this.get("parameterN")[0];
};
return e;
}(t("./Spell"));
e.exports = n;
cc._RF.pop();
}, {
"./Spell": "Spell"
} ],