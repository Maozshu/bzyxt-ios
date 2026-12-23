FrogCollideSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "8af3e1t75ZEEZDZTDUHkaTR", "FrogCollideSkill");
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
e.prototype.beforeCalculateAtk = function() {
t.prototype.beforeCalculateAtk.call(this);
var e = this._performer.getStateByEffectID(1283);
e && e.setMarkForDeletion();
};
return e;
}(t("./Skill"));
e.exports = n;
cc._RF.pop();
}, {
"./Skill": "Skill"
} ],