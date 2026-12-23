RecoverAttribute: [ function(t, e) {
"use strict";
cc._RF.push(e, "6cf72WH3+VCwZCGbNP41Lj3", "RecoverAttribute");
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
var a = t("../ConfigMgr"), s = function(t) {
n(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.calculateValue = function() {
var t = .01 * a.getConst("11") * (1 + this._gengu.finalValue / a.getConst("10"));
t = this.applyBonuses(t, this._rawBonuses);
return this.applyBonuses(t, this._finalBonuses);
};
i(e, [ {
key: "gengu",
set: function(t) {
this._gengu = t;
}
}, {
key: "finalValue",
get: function() {
return this.calculateValue();
}
} ]);
return e;
}(t("./Attribute"));
e.exports = s;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"./Attribute": "Attribute"
} ],