Ef165: [ function(t, e) {
"use strict";
cc._RF.push(e, "59545Rlv3pKB60u+n39NU71", "Ef165");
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
i.apply = function() {
var t = this.dataN[0], e = this.dataM[0], o = this.dataM[1];
this.target.dmgMayMod2Skill.hasOwnProperty(t) || (this.target.dmgMayMod2Skill[t] = {
chance: 0,
bonus: 0
});
var i = this.target.dmgMayMod2Skill[t];
i.chance += e;
i.bonus += o;
};
i.dispose = function() {
var t = this.dataN[0], e = this.dataM[0], o = this.dataM[1];
if (this.target.dmgMayMod2Skill.hasOwnProperty(t)) {
var i = this.target.dmgMayMod2Skill[t];
i.chance -= e;
i.bonus -= o;
}
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],