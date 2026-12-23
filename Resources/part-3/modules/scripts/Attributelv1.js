Attributelv1: [ function(t, e) {
"use strict";
cc._RF.push(e, "f72dd/K7SpCG7xD3CupSfNA", "Attributelv1");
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
function e(e, o) {
var i;
void 0 === o && (o = 0);
(i = t.call(this, o) || this)._ageRelation = null;
i._basicSkillLv = 0;
i._age = e;
return i;
}
e.prototype.getRawValue = function() {
var t = s.getConst("36"), e = this.baseValue;
e += Math.floor(this._basicSkillLv / 10);
if (this._ageRelation) {
var o = 0, i = this._age.finalValue;
i > t && (i = t);
i >= 13 && (o = this._ageRelation[i.toString()]);
e += o;
}
return e;
};
i(e, [ {
key: "ageRelation",
set: function(t) {
this._ageRelation = t;
}
}, {
key: "basicSkillLv",
get: function() {
return this._basicSkillLv;
},
set: function(t) {
this._basicSkillLv = t;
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