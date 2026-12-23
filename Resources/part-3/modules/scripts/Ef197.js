Ef197: [ function(t, e) {
"use strict";
cc._RF.push(e, "86be05CYdNC6JHTffOHnNby", "Ef197");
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
var n = t("./SEBase"), r = t("../utils/ArrayUtils"), a = t("./StatusEffectFactory"), s = t("../battleinfo/RecordTypes"), l = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.beforeOperateEfs.push(this);
};
i.dispose = function() {
var t = this.target.beforeOperateEfs.indexOf(this);
r.fastRemoveAt(t, this.target.beforeOperateEfs);
};
i.trigger = function(t) {
var e = this.target.battleSystem, o = this.dataN[Math.floor(e.getRand() * this.dataN.length)], i = this.dataM[Math.floor(e.getRand() * this.dataM.length)];
if (o) {
var n = a.createStatusEffect(o, this.target, this.target, this.pSkillID);
this.target.defaultTarget ? this.target.addStatusEffect(n) : this.target.addStatusAtOnce(n);
this.target.beforeOperateEfIds.push(o);
e.dispatchRecord && e.dispatchRecord({
t: s.STATES,
d: [ this.target.battleID, o ]
});
}
if (i) {
var r = a.createStatusEffect(i, this.target, t, this.pSkillID);
this.target.defaultTarget ? t.addStatusEffect(r) : t.addStatusAtOnce(r);
t.beforeOperateEfIds.push(i);
e.dispatchRecord && e.dispatchRecord({
t: s.STATES,
d: [ t.battleID, i ]
});
}
};
return e;
}(n);
e.exports = l;
cc._RF.pop();
}, {
"../battleinfo/RecordTypes": "RecordTypes",
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],