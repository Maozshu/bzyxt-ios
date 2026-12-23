HgThComsumeReduce: [ function(t, e) {
"use strict";
cc._RF.push(e, "f2d5fsZWaxOW4MtUn1J8ixM", "HgThComsumeReduce");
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
var n = t("./SEBase"), r = t("../attributesystem/RawBonus"), a = function(t) {
o(e, t);
function e() {
var e;
(e = t.call(this) || this).bonus = new r();
return e;
}
var i = e.prototype;
i.apply = function() {
this.bonus = new r(0, .01 * -this.dataN[0]);
this.target.hungerConsumingSpeed.addRawBonus(this.bonus);
};
i.dispose = function() {
this.target.hungerConsumingSpeed.removeRawBonus(this.bonus);
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../attributesystem/RawBonus": "RawBonus",
"./SEBase": "SEBase"
} ],