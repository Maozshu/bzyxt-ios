XixiangSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "b2096hUstVM7pmnC2hqi9qD", "XixiangSkill");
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
this._performer.hp.remaining = 1;
this._performer.mp.remaining = 1;
};
return e;
}(t("./Skill"));
e.exports = n;
cc._RF.pop();
}, {
"./Skill": "Skill"
} ],