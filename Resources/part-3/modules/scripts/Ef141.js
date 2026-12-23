Ef141: [ function(t, e) {
"use strict";
cc._RF.push(e, "c23c7gZabxFBZOPugrEM0X4", "Ef141");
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
var n = t("./SEBase"), r = t("../ConfigMgr"), a = t("../utils/ArrayUtils"), s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.beforeAtkEfs.push(this);
this.skillIds = {};
};
i.trigger = function(t, e) {
if (!this.skillIds.hasOwnProperty(e)) {
var o = r.getItem(e, "skill");
if (o && this.dataN.indexOf(o.Type1) >= 0) {
this.skillIds[e] = 1;
this.target.atkSkillType1FnDmgBonus.hasOwnProperty(e) || (this.target.atkSkillType1FnDmgBonus[e] = 0);
this.target.atkSkillType1FnDmgBonus[e] += this.dataM.length > 0 ? this.dataM[0] : 0;
}
}
};
i.dispose = function() {
var t = this.target.beforeAtkEfs.indexOf(this);
a.fastRemoveAt(t, this.target.beforeAtkEfs);
for (var e in this.skillIds) if (this.skillIds[e] && this.target.atkSkillType1FnDmgBonus.hasOwnProperty(e)) {
this.target.atkSkillType1FnDmgBonus[e] -= this.dataM.length > 0 ? this.dataM[0] : 0;
0 == this.target.atkSkillType1FnDmgBonus[e] && delete this.target.atkSkillType1FnDmgBonus[e];
}
this.skillIds = {};
};
return e;
}(n);
e.exports = s;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],