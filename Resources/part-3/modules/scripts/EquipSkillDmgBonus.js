EquipSkillDmgBonus: [ function(t, e) {
"use strict";
cc._RF.push(e, "c9531JZslZB24f6h9UQ+NPg", "EquipSkillDmgBonus");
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
(e = t.call(this) || this).skillIDs = null;
e.bonusV = 0;
e.type = 0;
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
for (var t = 0 === this.type ? this.target.opponent : this.target, e = 0; e < this.skillIDs.length; ++e) if (t.isSkillEquipped(this.skillIDs[e])) return this.bonusV;
return 0;
}
} ]);
return e;
}(t("./FinalBonus"));
e.exports = a;
cc._RF.pop();
}, {
"./FinalBonus": "FinalBonus"
} ],