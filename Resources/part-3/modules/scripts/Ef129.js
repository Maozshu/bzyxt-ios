Ef129: [ function(t, e) {
"use strict";
cc._RF.push(e, "20e6dFoxElD1booIdJOr5P0", "Ef129");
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
var i = e.prototype;
i.apply = function() {
for (var t = 0; t < this.dataN.length; t++) {
this.target.mpAntiRetaRatio.hasOwnProperty(this.dataN[t]) || (this.target.mpAntiRetaRatio[this.dataN[t]] = 0);
this.target.mpAntiRetaRatio[this.dataN[t]] += this.dataM[0];
}
};
i.dispose = function() {
for (var t = 0; t < this.dataN.length; t++) this.target.mpAntiRetaRatio[this.dataN[t]] -= this.dataM[0];
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],