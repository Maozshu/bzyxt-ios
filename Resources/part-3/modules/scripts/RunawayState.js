RunawayState: [ function(t, e) {
"use strict";
cc._RF.push(e, "f6b61MvrxZPyJ4FcWEYytAx", "RunawayState");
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
var n = t("./SEBase"), r = t("../utils/ArrayUtils"), a = t("../BattleUtils"), s = function(t) {
o(e, t);
function e() {
var e;
(e = t.call(this) || this).used = !1;
return e;
}
var i = e.prototype;
i.apply = function() {
this.target.deathResistances.push(this);
};
i.dispose = function() {
var t = this.target.deathResistances.indexOf(this);
r.fastRemoveAt(t, this.target.deathResistances);
};
i.resist = function(t) {
void 0 === t && (t = !1);
if (!this.used) {
this.used = !0;
a.triggerStateAtOnce(this.dataM[0], this.target, this.target, this.pSkillID, !0);
t ? this.target.removeStatusEffect(this) : this.setMarkForDeletion();
return !0;
}
return !1;
};
return e;
}(n);
e.exports = s;
cc._RF.pop();
}, {
"../BattleUtils": "BattleUtils",
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],