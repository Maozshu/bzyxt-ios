Ef150: [ function(t, e) {
"use strict";
cc._RF.push(e, "b0492eYTqtMGrTSzQRkZqsM", "Ef150");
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
e.prototype.apply = function() {
var t = this.dataN, e = this.dataM.length > 0 ? this.dataM : [ 0 ], o = Math.floor(Math.min((this.target.hp.finalValue - this.target.hp.limit) * t[0] * .01 + e[0], this.target.hp.finalValue - this.target.hp.limit));
this.target.applyNeishang(-o);
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],