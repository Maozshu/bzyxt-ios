HuagongDFSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "3b489B6AXFF8qjrFZFVQgo1", "HuagongDFSkill");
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
var n = t("./MpCompeteSkill"), r = t("../BattleUtils"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.reckoningFailed = function() {
r.triggerState(1286, this._performer, this._performer, this._skillID);
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../BattleUtils": "BattleUtils",
"./MpCompeteSkill": "MpCompeteSkill"
} ],