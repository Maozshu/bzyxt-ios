AtkInfo: [ function(t, e) {
"use strict";
cc._RF.push(e, "6e5b1wrRohLMLORcFdFvF2+", "AtkInfo");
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
(e = t.call(this) || this).skillID = 0;
e.featID = 0;
e.rvlQgID = 0;
e.mpImmuned = !1;
e.hitInfo = null;
e.beforeActionInfo = null;
e.frozen = !1;
return e;
}
return e;
}(t("./ActionInfo"));
e.exports = n;
cc._RF.pop();
}, {
"./ActionInfo": "ActionInfo"
} ],