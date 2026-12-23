Ef210: [ function(t, e) {
"use strict";
cc._RF.push(e, "1a1620C3t5D07TXDqYAWulU", "Ef210");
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
var t = this.dataN, e = this.dataM, o = this.target.hasEffectID(t[0]);
if (o) {
o.nPlus = e[0] * this.numOverlap;
o.mPlus = e[1] * this.numOverlap;
}
};
i.dispose = function() {
var t = this.dataN, e = this.target.hasEffectID(t[0]);
if (e) {
e.nPlus = 0;
e.mPlus = 0;
}
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],