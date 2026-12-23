VolatileAttrFixLimit: [ function(t, e) {
"use strict";
cc._RF.push(e, "b9e4aQzjVhKMLMTyqwW4NAZ", "VolatileAttrFixLimit");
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
function e(e, o, i, n, r, a) {
var s;
(s = t.call(this, e, o, i, n, r, a) || this)._equipAttriteValue = 0;
s._equipAttriteMult = 0;
return s;
}
e.prototype.newApplyBonuses = function(t, e) {
for (var o = 0, i = 0, n = 0; n < e.length; ++n) {
var r = e[n];
o += r.baseValue;
i += r.baseMultiplier;
}
var a = (t + o - this._equipAttriteValue) * (1 + i);
return Math.ceil(a / (1 + this._equipAttriteMult));
};
i(e, [ {
key: "limit",
get: function() {
return this.finalValue;
},
set: function() {}
}, {
key: "pkLimit",
get: function() {
var t = this.getRawValue();
t = this.newApplyBonuses(t, this._rawBonuses);
return this.applyBonuses(t, this._finalBonuses);
}
}, {
key: "equipAttruteNum",
set: function(t) {
this._equipAttriteValue += t;
}
}, {
key: "equipStateAttruteMult",
set: function(t) {
this._equipAttriteMult += t;
}
} ]);
return e;
}(t("./VolatileAttribute"));
e.exports = a;
cc._RF.pop();
}, {
"./VolatileAttribute": "VolatileAttribute"
} ],