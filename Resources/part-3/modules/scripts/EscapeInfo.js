EscapeInfo: [ function(t, e) {
"use strict";
cc._RF.push(e, "0d76duRI+RHbY75n2M2JzSZ", "EscapeInfo");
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
(e = t.call(this) || this).successful = !1;
return e;
}
return e;
}(t("./ActionInfo"));
e.exports = n;
cc._RF.pop();
}, {
"./ActionInfo": "ActionInfo"
} ],