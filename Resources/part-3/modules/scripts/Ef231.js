Ef231: [ function(t, e) {
"use strict";
cc._RF.push(e, "198faI5zhxBrJY6PzV00Oht", "Ef231");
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
e.prototype.apply = function() {
this.target.isDead = !0;
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],