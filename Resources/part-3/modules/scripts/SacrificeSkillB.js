SacrificeSkillB: [ function(t, e) {
"use strict";
cc._RF.push(e, "5cd37/7i3tHYK2Ki59ShV9k", "SacrificeSkillB");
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
e.prototype.dmgPostProcess = function(t, e) {
console.log("技能1490增加伤害前: " + t);
var o = e.hp.finalValue, i = e.hp.remaining, n = .5 * Math.floor((o - i) / o * 100);
n < 0 && (n = 0);
t *= 1 + .01 * (n + this.bonus);
console.log("技能1490增加伤害后: " + t + "比例：" + .01 * (n + this.bonus));
return t;
};
return e;
}(t("./SacrificeSkill"));
e.exports = n;
cc._RF.pop();
}, {
"./SacrificeSkill": "SacrificeSkill"
} ],