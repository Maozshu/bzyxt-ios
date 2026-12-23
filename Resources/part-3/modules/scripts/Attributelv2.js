Attributelv2: [ function(t, e) {
"use strict";
cc._RF.push(e, "94c756drdxExKl0aAlQqhbv", "Attributelv2");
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
var a = t("./Attribute"), s = t("../ConfigMgr"), l = function(t) {
n(e, t);
function e(e, o, i, n, r, a) {
var s;
void 0 === a && (a = 0);
(s = t.call(this, a) || this).attrLv1Arr = [ e, o, i, n ];
s._relation = null;
s._ageRelation = null;
s._age = r;
return s;
}
var o = e.prototype;
o.getRawValue = function() {
var t = this.baseValue;
return (t += this.getAgeConversion()) + this.getLv1Conversion();
};
o.getAgeConversion = function() {
var t = 0;
if (this._ageRelation) {
var e = 0, o = this._age.finalValue;
o > s.getConst("36") && (o = s.getConst("36"));
o >= 13 && (e = this._ageRelation[o.toString()]);
t += e;
}
return t;
};
o.getLv1Conversion = function() {
var t = 0;
if (this._relation) for (var e = 0; e < this._relation.length; ++e) t += this.attrLv1Arr[e].finalValue * this._relation[e];
return t;
};
i(e, [ {
key: "relation",
set: function(t) {
this._relation = t;
}
}, {
key: "ageRelation",
set: function(t) {
this._ageRelation = t;
}
} ]);
return e;
}(a);
e.exports = l;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"./Attribute": "Attribute"
} ],