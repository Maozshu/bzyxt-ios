Ef124: [ function(t, e) {
"use strict";
cc._RF.push(e, "652e53/FKxF1Z48k3JJr6bx", "Ef124");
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
for (var t = 0; t < this.dataN.length; ++t) {
var e = this.dataN[t];
this.target.debreakChByID[e] || (this.target.debreakChByID[e] = 0);
this.target.debreakChByID[e] = this.dataM[0];
100 == this.dataM[0] && (this.target.unDebreakBuffs[e] = !0);
}
};
i.dispose = function() {
for (var t = 0; t < this.dataN.length; ++t) {
var e = this.dataN[t];
this.target.debreakChByID[e] = 0;
delete this.target.debreakChByID[e];
100 == this.dataM[0] && delete this.target.unDebreakBuffs[e];
}
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],