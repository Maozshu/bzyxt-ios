Ef285: [ function(t, e) {
"use strict";
cc._RF.push(e, "cfdadhImoNKL5RHT6L/mrrH", "Ef285");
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
var n = t("../utils/ArrayUtils"), r = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.calculateAtkEfs.push(this);
};
i.dispose = function() {
var t = this.target.calculateAtkEfs.indexOf(this);
n.fastRemoveAt(t, this.target.calculateAtkEfs);
};
i.trigger = function(t, e) {
if (this.dataN.indexOf(Number(e)) >= 0) {
this.target.ef285States[e] = this.numOverlap;
this.numOverlap = 1;
}
};
return e;
}(t("./SEBase"));
e.exports = r;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],