Ef200: [ function(t, e) {
"use strict";
cc._RF.push(e, "6da6fRcWaVJs7t9F2LE5Eby", "Ef200");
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
var n = t("./SEBase"), r = t("../utils/ArrayUtils"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.beforeCalculateAtkEfs.push(this);
};
i.dispose = function() {
var t = this.target.beforeCalculateAtkEfs.indexOf(this);
r.fastRemoveAt(t, this.target.beforeCalculateAtkEfs);
};
i.trigger = function(t) {
var e = this.dataN, o = this.dataM;
e.indexOf(t) >= 0 && this.target.updateCD(o[0]);
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],