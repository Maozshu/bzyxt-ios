Ef93: [ function(t, e) {
"use strict";
cc._RF.push(e, "78476TQgXREQbwzDipm6GYw", "Ef93");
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
for (var t = this.dataM[0], e = 0; e < this.dataN.length; e++) {
var o = this.dataN[e];
this._target.immuneChByID[o] || (this._target.immuneChByID[o] = 0);
this._target.immuneChByID[o] += t;
}
};
i.dispose = function() {
for (var t = this.dataM[0], e = 0; e < this.dataN.length; e++) {
var o = this.dataN[e];
this._target.immuneChByID[o] -= t;
this._target.immuneChByID[o] <= 0 && delete this._target.immuneChByID[o];
}
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],