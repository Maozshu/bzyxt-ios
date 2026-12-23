Spell17: [ function(t, e) {
"use strict";
cc._RF.push(e, "19604tnz9ZBdK4yl1mxAqFf", "Spell17");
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
var n = t("./Spell"), r = t("../../attributesystem/FinalBonus"), a = t("../../utils/ArrayUtils"), s = t("../../Flags"), l = t("../dataskills/MpDataSkill"), c = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.applyToSkill = function(t) {
var e = this;
this.callback = function(t) {
var o = new r();
if (l.mpContest(e.owner, t)) {
o.baseValue = -e.get("parameterM")[0];
o.baseMultiplier = .01 * -e.get("parameterN")[0];
}
t.defense.addFinalBonus(o);
e.bonus = o;
s.debug && console.log("防御减少后:" + t.defense.finalValue);
};
this.callback2 = function(t) {
t.defense.removeFinalBonus(e.bonus);
e.bonus = null;
};
t.beforeCastOnTarget.push(this.callback);
t.afterCastOnTarget.push(this.callback2);
};
i.disposeForSkill = function(t) {
var e = t.beforeCastOnTarget.indexOf(this.callback);
e >= 0 && a.fastRemoveAt(e, t.beforeCastOnTarget);
(e = t.afterCastOnTarget.indexOf(this.callback2)) >= 0 && a.fastRemoveAt(e, t.afterCastOnTarget);
this.callback = this.callback2 = null;
};
return e;
}(n);
e.exports = c;
cc._RF.pop();
}, {
"../../Flags": "Flags",
"../../attributesystem/FinalBonus": "FinalBonus",
"../../utils/ArrayUtils": "ArrayUtils",
"../dataskills/MpDataSkill": "MpDataSkill",
"./Spell": "Spell"
} ],