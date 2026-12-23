Ef248: [ function(t, e) {
"use strict";
cc._RF.push(e, "05848ID95JOG48TnQu9QpnJ", "Ef248");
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
var n = t("../Flags"), r = t("../battleinfo/RecordTypes"), a = t("../utils/ArrayUtils"), s = t("../ConfigMgr"), l = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.onDofgedTriggers.push(this);
};
i.trigger = function(t, e) {
void 0 === e && (e = 0);
var o = this.target.hasEffectType(251);
if (t && !o) {
var i = 0, n = this.target.getSkillLv(this.target.qingongSkillID) - t.getSkillLv(t.qingongSkillID), r = this.dataM[1];
n > this.dataN[1] && (n = this.dataN[1]);
n < this.dataN[0] && (n = this.dataN[0]);
if (n >= this.dataN[0] && n <= this.dataN[1]) {
var a = this.target.hasEffectID(this.dataM[0]);
if (a && a.hasOwnProperty("S") && a.S) {
i = (1 + .01 * n * r * .01) * a.S;
a.S = 0;
this.onTrigger(t);
console.log(t.name + "状态248伤害前: " + i);
var s = t.getStateByEffectType(254);
s && s.dataN.indexOf(this.Effect) >= 0 && (i *= 1 + .01 * s.dataM[0]);
i > 5e4 && (i = 5e4);
console.log(t.name + "状态248伤害: " + i);
console.log("清理247 S: " + a.S);
if (a.parentId) {
(a = this.target.hasEffectID(a.parentId)).ZData = [];
console.log("清理246累计伤害");
}
this.showDes();
this.target.dealDamage(i, t);
}
}
}
};
i.onTrigger = function(t) {
for (var e = this.target.statusEffects.begin(); e.data; ) {
var o = e.data;
250 != o.Effect && 249 != o.Effect || o.onTrigger(t);
e.next();
}
};
i.dispose = function() {
var t = this.target.onDofgedTriggers.indexOf(this);
a.fastRemoveAt(t, this.target.onDofgedTriggers);
};
i.showDes = function() {
if (n.recordEnabled && 0 != s.getItem(this._id, "buff").EffectDes) {
var t = this.target.battleSystem;
t.dispatchRecord && t.dispatchRecord({
t: r.TIMEEF_TRIG,
d: [ this.target.battleID, this._id ]
});
}
};
return e;
}(t("./SEBase"));
e.exports = l;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"../Flags": "Flags",
"../battleinfo/RecordTypes": "RecordTypes",
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],