StateBonusSp: [ function(t, e) {
"use strict";
cc._RF.push(e, "f9376bMS15Hp7sALvNOSoPJ", "StateBonusSp");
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
(e = t.call(this) || this).stID = 0;
e.host = null;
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
return this.adderEnabled ? this.parentSe.getBonusValue() * this.adderCoe * (1 + .01 * this.offset) : 0;
}
}, {
key: "baseMultiplier",
get: function() {
return this.multiplierEnabled ? this.parentSe.getBonusValue() * this.multiplierCoe * (1 + .01 * this.offset) : 0;
}
} ]);
return e;
}(t("./FinalBonus"));
e.exports = a;
cc._RF.pop();
}, {
"./FinalBonus": "FinalBonus"
} ],