HealResistEf: [ function(t, e) {
"use strict";
cc._RF.push(e, "f8a86TWKJBOOa8elDizTIe6", "HealResistEf");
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
var n = t("./SEBase"), r = t("../attributesystem/ResistBonus"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
var t = this.dataN.length > 0 ? this.dataN[0] : 0, e = this.dataM.length > 0 ? this.dataM[0] : 0;
this.hpResist = new r();
this.hpResist.value = t;
this.hpResist.se = this;
this.mpResist = new r();
this.mpResist.value = e;
this.mpResist.se = this;
this.target.hpHealResist.addFinalBonus(this.hpResist);
this.target.mpHealResist.addFinalBonus(this.mpResist);
};
i.dispose = function() {
this.target.hpHealResist.removeFinalBonus(this.hpResist);
this.target.mpHealResist.removeFinalBonus(this.mpResist);
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../attributesystem/ResistBonus": "ResistBonus",
"./SEBase": "SEBase"
} ],