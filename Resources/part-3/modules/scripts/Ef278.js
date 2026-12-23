Ef278: [ function(t, e) {
"use strict";
cc._RF.push(e, "f0949T/LnpEtJg4tw6JyDXj", "Ef278");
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
var n = t("../utils/ArrayUtils"), r = t("./SEBase"), a = t("./StatusEffectFactory"), s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.onHurtTriggers.push(this);
this.target.ef278State = !0;
};
i.dispose = function() {
var t = this.target.onHurtTriggers.indexOf(this);
n.fastRemoveAt(t, this.target.onHurtTriggers);
this.target.ef278State = !1;
this.target.ef278StateAdd = {};
var e = this.target.battleSystem;
if (this.target.defaultTarget) {
var o = e.getActingGrp(this.target.battleID);
if (o) {
var i = o.getAllFighters();
if (i) for (var r = 0; r < i.length; r++) {
var a = i[r];
if (a.battleID != this.target.battleID) {
t = a.onHurtTriggers.indexOf(this);
n.fastRemoveAt(t, a.onHurtTriggers);
a.ef278State = !1;
}
}
}
}
};
i.startEffect = function() {
var t = this.target.battleSystem;
if (this.target.defaultTarget) {
var e = t.getActingGrp(this.target.battleID);
if (e) {
var o = e.getAllFighters();
if (o) for (var i = 0; i < o.length; i++) {
var n = o[i];
if (n.battleID != this.target.battleID && n.onHurtTriggers.indexOf(this) < 0) {
n.onHurtTriggers.push(this);
n.ef278State = !0;
}
}
}
}
};
i.trigger = function(t, e) {
if (e.isSubHp.hasOwnProperty(t.battleID) && !this.target.ef278StateAdd[t.battleID]) {
this.target.ef278StateAdd[t.battleID] = !0;
for (var o = 0; o < this.dataN.length; o++) {
var i = a.createStatusEffect(this.dataN[o], this.target, this.target, this.pSkillID);
this.target.addStatusAtOnce(i);
}
}
};
return e;
}(r);
e.exports = s;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],