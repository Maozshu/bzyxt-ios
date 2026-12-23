HasteEffect: [ function(t, e) {
"use strict";
cc._RF.push(e, "03fd3tGXR1G7bYK9hQ5sbRa", "HasteEffect");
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
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.rawBonus = new r(0, .01 * this.dataN[0]);
this.target.speed.addRawBonus(this.rawBonus);
};
i.dispose = function() {
this.target.speed.removeRawBonus(this.rawBonus);
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../attributesystem/RawBonus": "RawBonus",
"./SEBase": "SEBase"
} ],