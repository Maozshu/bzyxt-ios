Ef137: [ function(t, e) {
"use strict";
cc._RF.push(e, "e917dX9IyJNtJxN5cmoXYJn", "Ef137");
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
e.prototype.updateRounds = function() {
t.prototype.updateRounds.call(this);
var e = this.dataN, o = this.dataM;
if (o[0] <= 0 || this.target.hasEffectType(o[0])) {
var i = this.target.chargeNums;
i.hasOwnProperty(e) || (i[e] = 0);
i[e] += o[1];
i[e] < 0 && (i[e] = 0);
}
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],