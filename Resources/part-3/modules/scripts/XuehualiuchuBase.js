XuehualiuchuBase: [ function(t, e) {
"use strict";
cc._RF.push(e, "0171dzcBz9FZovTxXlEOOp2", "XuehualiuchuBase");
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
return e;
}(t("./ComboSkill"));
e.exports = n;
cc._RF.pop();
}, {
"./ComboSkill": "ComboSkill"
} ],