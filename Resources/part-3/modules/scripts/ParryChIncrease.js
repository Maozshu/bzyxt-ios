ParryChIncrease: [ function(t, e) {
"use strict";
cc._RF.push(e, "6341f9TDAJN4ob2qYpBZFfS", "ParryChIncrease");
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
var n = t("./AddBnsEfBase"), r = t("../attributesystem/FinalBonus"), a = function(t) {
o(e, t);
function e() {
var e;
(e = t.call(this) || this).bonus = new r();
return e;
}
var i = e.prototype;
i.apply = function() {
this.bonus.baseValue = this.dataN.length > 0 ? this.dataN[0] : 0;
this.addBonus2Attr(this.target.parryCh, this.bonus);
};
i.dispose = function() {
this.removeBonusFromAttr(this.target.parryCh, this.bonus);
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../attributesystem/FinalBonus": "FinalBonus",
"./AddBnsEfBase": "AddBnsEfBase"
} ],