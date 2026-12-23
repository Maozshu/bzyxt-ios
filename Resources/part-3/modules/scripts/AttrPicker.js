AttrPicker: [ function(t, e) {
"use strict";
cc._RF.push(e, "432f0PRkL1D3rOLKxvdTa+8", "AttrPicker");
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
function e(e) {
var o;
(o = t.call(this, e) || this).type = 1;
return o;
}
var i = e.prototype;
i.calculateValue = function() {
for (var t = this._rawBonuses.concat(this._finalBonuses), e = this.baseValue, o = 0; o < t.length; ++o) {
var i = t[o].baseValue;
this.compare(i, e) && (e = i);
}
return e;
};
i.compare = function(t, e) {
return 0 === this.type ? t > e : t < e;
};
return e;
}(t("./Attribute"));
e.exports = n;
cc._RF.pop();
}, {
"./Attribute": "Attribute"
} ],