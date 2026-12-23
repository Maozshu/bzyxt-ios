Ef225: [ function(t, e) {
"use strict";
cc._RF.push(e, "ad4cfn6P29P57PUHxy9QenS", "Ef225");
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
var n = t("./SEBase"), r = t("./StatusEffectFactory"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.one = 1;
};
i.dispose = function() {
this.listenerA && this.target.removeEventListener(this.listenerA);
};
i.startEffect = function() {
var t = this;
if (this.one) {
this.one = 0;
this.takeEffect();
this.listenerA = function() {
for (var e = t.target.battleSystem.getActingGrp(t.target.battleID).getAllActiveFighters(), o = t.dataN, i = 0, n = 0; n < e.length; n++) {
var r = e[n];
r.npcID != t.target.npcID && o.indexOf(Number(r.npcID)) >= 0 && !r.isDead && i++;
}
if (0 == i) for (var a = 0; a < t.dataM.length; a++) {
var s = t.target.hasEffectID(t.dataM[a]);
s && t.target.removeStatusEffect(s);
}
};
this.target.addEventListener("dead", this.listenerA);
}
};
i.takeEffect = function() {
for (var t = this.target.battleSystem.getActingGrp(this.target.battleID).getAllActiveFighters(), e = this.dataN, o = 0, i = 0; i < t.length; i++) {
var n = t[i];
n.npcID != this.target.npcID && e.indexOf(Number(n.npcID)) >= 0 && !n.isDead && o++;
}
if (o > 0) for (var a = 0; a < this.dataM.length; a++) {
var s = r.createStatusEffect(this.dataM[a], this.target, this.target, 0);
this.target.addStatusAtOnce(s);
}
};
i.updateTurnStart = function() {
t.prototype.updateTurnStart.call(this);
this.takeEffect();
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],