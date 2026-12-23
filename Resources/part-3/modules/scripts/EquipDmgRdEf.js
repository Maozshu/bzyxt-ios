EquipDmgRdEf: [ function(t, e) {
"use strict";
cc._RF.push(e, "61404UHc+9MMJU56ymk65K4", "EquipDmgRdEf");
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
var n = t("./SEBase"), r = t("../attributesystem/EquipSkillDmgBonus"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
var t = this.dataN, e = this.dataM, o = new r();
o.target = this.target;
o.skillIDs = t;
o.bonusV = -e[0];
o.type = 1;
this.target.fdmgBonus.addFinalBonus(o);
this.bonus = o;
};
i.dispose = function() {
this.target.fdmgBonus.removeFinalBonus(this.bonus);
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../attributesystem/EquipSkillDmgBonus": "EquipSkillDmgBonus",
"./SEBase": "SEBase"
} ],