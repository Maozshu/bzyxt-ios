DOTEffectC: [ function(t, e) {
"use strict";
cc._RF.push(e, "92b6cc/0tlCVKuyqwBymerz", "DOTEffectC");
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
e.prototype.takeEffect = function() {
var t = this.calculateDmg();
this.target.hasEffectID(1164) && (t *= 2);
this.applyEffectDmg(t);
};
return e;
}(t("./DOTEffectB"));
e.exports = n;
cc._RF.pop();
}, {
"./DOTEffectB": "DOTEffectB"
} ],