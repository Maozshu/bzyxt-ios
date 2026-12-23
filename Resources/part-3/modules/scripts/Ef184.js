Ef184: [ function(t, e) {
"use strict";
cc._RF.push(e, "4c5414uQIlIT4ZvRC9u/icE", "Ef184");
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
var n = t("./SEBase"), r = t("../BattleUtils"), a = t("../utils/ArrayUtils"), s = t("../skillsystem/dataskills/MpDataSkill"), l = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.beforeAtkEfs.push(this);
};
i.trigger = function(t) {
var e = this.dataN.length > 0 ? this.dataN[0] : 0, o = this.dataM, i = !1;
switch (e) {
case 1:
this.target.strength.finalValue >= t.strength.finalValue && (i = !0);
break;

case 2:
this.target.shenfa.finalValue >= t.shenfa.finalValue && (i = !0);
break;

case 3:
this.target.gengu.finalValue >= t.gengu.finalValue && (i = !0);
break;

case 4:
this.target.perception.finalValue >= t.perception.finalValue && (i = !0);
break;

case 6:
i = s.mpContest(this.target, t);
}
if (i) for (var n = 0; n < o.length; n++) r.triggerStateAtOnce(o[n], this.target, this.target, this.pSkillID, !0);
};
i.dispose = function() {
var t = this.target.beforeAtkEfs.indexOf(this);
a.fastRemoveAt(t, this.target.beforeAtkEfs);
};
return e;
}(n);
e.exports = l;
cc._RF.pop();
}, {
"../BattleUtils": "BattleUtils",
"../skillsystem/dataskills/MpDataSkill": "MpDataSkill",
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],