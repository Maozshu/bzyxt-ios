StateBonus: [ function(t, e) {
"use strict";
cc._RF.push(e, "8df89gWHGVIAJX06t5zq+Iy", "StateBonus");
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
var a = t("./FinalBonus"), s = t("../ConfigMgr"), l = function(t) {
n(e, t);
function e() {
var e;
(e = t.call(this) || this).stID = 0;
e.host = null;
e.lv = 0;
e.nOrm = 0;
e.adderEnabled = !0;
e.multiplierEnabled = !1;
e.adderCoe = 1;
e.multiplierCoe = 1;
e.offset = 0;
e.parentSe = null;
return e;
}
i(e, [ {
key: "baseValue",
get: function() {
if (!this.adderEnabled) return 0;
var t = s.getItem(this.stID, "buff"), e = s.getLvDataAdj(this.lv);
return (0 == this.nOrm ? 1 == t.SkillLevel ? Number(e[this.stID]) : this.parentSe.dataN.length > 0 ? this.parentSe.dataN[0] : 0 : 2 == t.SkillLevel ? Number(e[this.stID]) : this.parentSe.dataM.length > 0 ? this.parentSe.dataM[0] : 0) * this.adderCoe * (1 + .01 * this.offset);
}
}, {
key: "baseMultiplier",
get: function() {
if (!this.multiplierEnabled) return 0;
var t = s.getItem(this.stID, "buff"), e = s.getLvDataAdj(this.lv);
return (0 == this.nOrm ? 1 == t.SkillLevel ? Number(e[this.stID]) : this.parentSe.dataN.length > 0 ? this.parentSe.dataN[0] : 0 : 2 == t.SkillLevel ? Number(e[this.stID]) : this.parentSe.dataM.length > 0 ? this.parentSe.dataM[0] : 0) * this.multiplierCoe * (1 + .01 * this.offset);
}
} ]);
return e;
}(a);
e.exports = l;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"./FinalBonus": "FinalBonus"
} ],