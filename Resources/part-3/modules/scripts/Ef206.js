Ef206: [ function(t, e) {
"use strict";
cc._RF.push(e, "829b2ogOWtMXqXZ+tR3/5Ht", "Ef206");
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
e.prototype.apply = function() {
var t = this.dataN;
t.length > 0 && this.target.setSkill(t[0], 1);
this.target.battleSystem.lineEfDatas.hasOwnProperty(this.target.battleID) || (this.target.battleSystem.lineEfDatas[this.target.battleID] = []);
this.target.battleSystem.lineEfDatas[this.target.battleID][1] = [ this.dataN[0], this.dataN, this.Effect, this.dataM, this.pSkillID ];
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],