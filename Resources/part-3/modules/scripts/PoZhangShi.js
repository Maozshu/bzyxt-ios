PoZhangShi: [ function(t, e) {
"use strict";
cc._RF.push(e, "5ebf2D9XB9MSZoaNfAZ0zzH", "PoZhangShi");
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
}(t("./Skill"));
e.exports = n;
cc._RF.pop();
}, {
"./Skill": "Skill"
} ],