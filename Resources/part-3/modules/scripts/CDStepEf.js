CDStepEf: [ function(t, e) {
"use strict";
cc._RF.push(e, "e35bfT+DSNFPIVA4/ZY5Xoj", "CDStepEf");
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
return t.call(this) || this;
}
var i = e.prototype;
i.apply = function() {
this.dn = this.dataN[0];
this.target.cdStep += this.dn;
};
i.dispose = function() {
this.target.cdStep -= this.dn;
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],