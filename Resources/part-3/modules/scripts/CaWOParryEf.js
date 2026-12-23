CaWOParryEf: [ function(t, e) {
"use strict";
cc._RF.push(e, "26c60Wl/SBEpZEQBaQOgW3l", "CaWOParryEf");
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
var n = t("./SEBase"), r = t("../attributesystem/CaWOParryBonus"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.bonus = new r(this.dataN[0]);
this.bonus.target = this.target;
var t = this.dataM;
this.bonus.extraBonus = t.length > 0 ? t[0] : 0;
this.target.caWithoutParryCh.addFinalBonus(this.bonus);
};
i.dispose = function() {
this.target.caWithoutParryCh.removeFinalBonus(this.bonus);
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../attributesystem/CaWOParryBonus": "CaWOParryBonus",
"./SEBase": "SEBase"
} ],