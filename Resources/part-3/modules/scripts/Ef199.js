Ef199: [ function(t, e) {
"use strict";
cc._RF.push(e, "2d1e6k79HdLiYlx+cwKsNg1", "Ef199");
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
var n = t("../attributesystem/LuckBonus"), r = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.luckV.removeAllFinalBonus();
this.bonu = new n();
this.bonu.parentSe = this;
this.target.luckV.addFinalBonus(this.bonu);
};
i.dispose = function() {
this.target.luckV.removeFinalBonus(this.bonu);
};
return e;
}(t("./SEBase"));
e.exports = r;
cc._RF.pop();
}, {
"../attributesystem/LuckBonus": "LuckBonus",
"./SEBase": "SEBase"
} ],