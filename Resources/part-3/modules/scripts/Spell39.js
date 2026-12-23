Spell39: [ function(t, e) {
"use strict";
cc._RF.push(e, "02269z+cAdHN6fiofKtKVa7", "Spell39");
function o(t, e) {
t.prototype = Object.create(e.prototype);
t.prototype.constructor = t;
i(t, e);
}
function i(t, e) {
return (i = Object.setPrototypeOf || function(t, e) {
t.__proto__ = e;
return t;
})(t, e);
}
t("../../ConfigMgr");
var n = t("../../utils/ArrayUtils"), r = t("./Spell"), a = t("./SpellUtils").spellUtils, s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.applyToSkill = function(t) {
var e = this;
this.callback = function(t, o) {
var i = e.get("parameterN"), n = e.get("parameterM")[0];
t: do {
for (var r = 0; r < i.length; ++r) if (!o.hasEffectID(i[r])) break t;
var s = a.getMax(e.owner, o, n), l = o.hp.remaining * n * .01;
console.log("39口诀类型255状态类型前:" + l);
var c = o.getStateByEffectType(255);
c && c.dataN.indexOf(e.type) >= 0 && (l *= 1 + .01 * c.dataM[0]);
l > s && (l = s);
console.log("39口诀类型255状态类型后:" + l);
t.additive += l;
} while (0);
};
t.dmgEnhancements.push(this.callback);
};
i.disposeForSkill = function(t) {
var e = t.dmgEnhancements.indexOf(this.callback);
e >= 0 && n.fastRemoveAt(e, t.dmgEnhancements);
this.callback = null;
};
return e;
}(r);
e.exports = s;
cc._RF.pop();
}, {
"../../ConfigMgr": "ConfigMgr",
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell",
"./SpellUtils": "SpellUtils"
} ],