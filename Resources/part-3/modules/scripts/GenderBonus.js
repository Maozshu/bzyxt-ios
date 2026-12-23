GenderBonus: [ function(t, e) {
"use strict";
cc._RF.push(e, "3c998Wg5KxNwI1hwU/JpPAy", "GenderBonus");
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
e.lv = 0;
return e;
}
i(e, [ {
key: "target",
get: function() {
return this._target;
},
set: function(t) {
this._target = t;
}
}, {
key: "baseValue",
get: function() {
var t = 0;
this._target.opponent && this._target.opponent.sex == this._bonusSex && (t = this.param);
return t;
}
}, {
key: "param",
get: function() {
var t = s.getItem(this.stID, "buff"), e = s.getLvDataAdj(this.lv);
return 2 == t.SkillLevel ? Number(e[this.stID]) : t.DataM[0];
}
}, {
key: "bonusSex",
get: function() {
return this._bonusSex;
},
set: function(t) {
this._bonusSex = t;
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