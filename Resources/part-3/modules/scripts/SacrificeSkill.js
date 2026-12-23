SacrificeSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "2377bg4R/9BkK9D8FS3jvC9", "SacrificeSkill");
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
var e;
(e = t.call(this) || this).bonus = 0;
return e;
}
var i = e.prototype;
i.performSkill = function() {
for (var e = {
p: 1
}, o = 0; o < this.dSkill.onSacrificeSkillCasts.length; ++o) (0, this.dSkill.onSacrificeSkillCasts[o])(e);
var i = .5 * this._performer.hp.remaining, n = Math.floor(i / this._performer.hp.finalValue * 100);
this.bonus = .4 * n;
console.log("=========口诀86===N=====", e.p, i);
i *= e.p;
this._performer.dealDamage(i, this._performer, this._skillID);
t.prototype.performSkill.call(this);
};
i.dmgPostProcess = function(t) {
return t * (1 + .01 * this.bonus);
};
return e;
}(t("./Skill"));
e.exports = n;
cc._RF.pop();
}, {
"./Skill": "Skill"
} ],