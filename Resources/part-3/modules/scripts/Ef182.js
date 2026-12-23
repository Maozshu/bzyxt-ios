Ef182: [ function(t, e) {
"use strict";
cc._RF.push(e, "90a46ZttQ1PHbmXuh2ne2nt", "Ef182");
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
for (var t = this.dataN, e = this.dataM[0], o = 0; o < t.length; o++) {
this.target.cdSteps.hasOwnProperty(t[o]) || (this.target.cdSteps[t[o]] = 0);
this.target.cdSteps[t[o]] += e + 1;
}
};
i.dispose = function() {
for (var t = this.dataN, e = this.dataM[0], o = 0; o < t.length; o++) this.target.cdSteps.hasOwnProperty(t[o]) && (this.target.cdSteps[t[o]] -= e + 1);
};
return e;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"./SEBase": "SEBase"
} ],