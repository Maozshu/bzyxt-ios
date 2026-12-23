TOAParrier: [ function(t, e) {
"use strict";
cc._RF.push(e, "52d6evDy59PZ4US9SgGhp1+", "TOAParrier");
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
var a = t("../utils/ArrayUtils"), s = function(t) {
n(e, t);
function e() {
var e;
(e = t.call(this) || this).numLeft = 0;
return e;
}
var o = e.prototype;
o.apply = function() {
this.numLeft = this.dataM[0];
for (var t = this.dataN, e = 0; e < t.length; ++e) {
var o = t[e];
this.target.toaParriers.hasOwnProperty(o) || (this.target.toaParriers[o] = []);
this.target.toaParriers[o].push(this);
}
};
o.dispose = function() {
for (var t = this.dataN, e = 0; e < t.length; ++e) {
var o = t[e];
this.target.toaParriers.hasOwnProperty(o) || (this.target.toaParriers[o] = []);
var i = this.target.toaParriers[o], n = i.indexOf(this);
a.fastRemoveAt(n, i);
}
};
o.resist = function() {
if (this.numLeft <= 0) return !1;
--this.numLeft;
return !0;
};
i(e, [ {
key: "available",
get: function() {
return this.numLeft > 0;
}
} ]);
return e;
}(t("./SEBase"));
e.exports = s;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],