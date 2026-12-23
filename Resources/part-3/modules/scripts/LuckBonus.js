LuckBonus: [ function(t, e) {
"use strict";
cc._RF.push(e, "8cc74orQPtEkbo29QRGEwp7", "LuckBonus");
function o(t, e) {
for (var o = 0; o < e.length; o++) {
var i = e[o];
i.enumerable = i.enumerable || !1;
i.configurable = !0;
"value" in i && (i.writable = !0);
Object.defineProperty(t, i.key, i);
}
}
function i(t, e, i) {
e && o(t.prototype, e);
i && o(t, i);
Object.defineProperty(t, "prototype", {
writable: !1
});
return t;
}
function n(t, e) {
t.prototype = Object.create(e.prototype);
t.prototype.constructor = t;
r(t, e);
}
function r(t, e) {
return (r = Object.setPrototypeOf || function(t, e) {
t.__proto__ = e;
return t;
})(t, e);
}
var a = function(t) {
n(e, t);
function e() {
var e;
(e = t.call(this) || this).parentSe = null;
return e;
}
i(e, [ {
key: "baseValue",
get: function() {
var t = this.parentSe.dataN.length > 0 ? this.parentSe.dataN[0] : 0;
return t + Math.floor(this.parentSe.target.luck * (100 - t) * .01);
}
} ]);
return e;
}(t("./FinalBonus"));
e.exports = a;
cc._RF.pop();
}, {
"./FinalBonus": "FinalBonus"
} ],