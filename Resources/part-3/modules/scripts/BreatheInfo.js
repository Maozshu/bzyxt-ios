BreatheInfo: [ function(t, e) {
"use strict";
cc._RF.push(e, "49014VGTChImowHwPk0j6e/", "BreatheInfo");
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
var e;
(e = t.call(this) || this).aType = 2;
e.numHealed = 0;
return e;
}
return e;
}(t("./ActionInfo"));
e.exports = n;
cc._RF.pop();
}, {
"./ActionInfo": "ActionInfo"
} ],