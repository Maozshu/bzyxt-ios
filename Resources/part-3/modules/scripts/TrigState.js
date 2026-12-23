TrigState: [ function(t, e) {
"use strict";
cc._RF.push(e, "f0faeGn3vhPnpWVse4bNuxU", "TrigState");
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
var e;
(e = t.call(this) || this).triggerMode = 0;
return e;
}
var i = e.prototype;
i.trigger = function(t, e, o) {
void 0 === e && (e = 0);
void 0 === o && (o = null);
100 * this.target.battleSystem.getRand() < this.dataN[0] && this.triggerEffect(t);
};
i.triggerEffect = function(t) {
var e = this.dataM, o = this.target.battleSystem;
switch (this.triggerMode) {
case 1:
r.triggerState(e[Math.floor(o.getRand() * e.length)], this.caster, t, this.pSkillID);
break;

default:
for (var i = 0; i < e.length; ++i) r.triggerState(e[i], this.caster, t, this.pSkillID);
}
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../BattleUtils": "BattleUtils",
"./SEBase": "SEBase"
} ],