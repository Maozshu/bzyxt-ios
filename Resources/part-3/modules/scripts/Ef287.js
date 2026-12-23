Ef287: [ function(t, e) {
"use strict";
cc._RF.push(e, "fd16cYO0TRMC79NRGePwEP0", "Ef287");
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
var n = t("../utils/ArrayUtils"), r = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.calculateAtkEfs.push(this);
var t = this.target.getSkill(this.target.attackSkillEquipped);
this.target.setSkill(this.dataM[0], 1);
this.target.getSkill(this.dataM[0]).mainSkillID = t.mainSkillID;
};
i.dispose = function() {
var t = this.target.calculateAtkEfs.indexOf(this);
n.fastRemoveAt(t, this.target.calculateAtkEfs);
this.target.continuousAtkSkillId = 0;
};
i.trigger = function(t, e) {
e == this.dataN[0] && 100 * this.target.battleSystem.getRand() <= this.dataN[1] && (this.target.continuousAtkSkillId = this.dataM[0]);
};
return e;
}(t("./SEBase"));
e.exports = r;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],