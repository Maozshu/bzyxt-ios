MotherStateEf: [ function(t, e) {
"use strict";
cc._RF.push(e, "b3672m8hY1KoqsRlLBbZtkR", "MotherStateEf");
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
var n = t("./SEBase"), r = t("../BattleUtils"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.setMarkForDeletion = function() {
t.prototype.setMarkForDeletion.call(this);
for (var e = 0; e < this.dataN.length; e++) r.triggerState(this.dataN[e], this.caster, this.target, this.pSkillID);
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../BattleUtils": "BattleUtils",
"./SEBase": "SEBase"
} ],