Ef220: [ function(t, e) {
"use strict";
cc._RF.push(e, "8457fpVY8xEJLTj+Bg7ymBe", "Ef220");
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
for (var t = 0; t < this.dataN.length; t++) {
this.target.notDmgAction.hasOwnProperty(this.dataN[t]) || (this.target.notDmgAction[this.dataN[t]] = 0);
this.target.notDmgAction[this.dataN[t]]++;
}
};
i.dispose = function() {
for (var t = 0; t < this.dataN.length; t++) {
this.target.notDmgAction[this.dataN[t]]--;
0 == this.target.notDmgAction[this.dataN[t]] && delete this.target.notDmgAction[this.dataN[t]];
}
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],