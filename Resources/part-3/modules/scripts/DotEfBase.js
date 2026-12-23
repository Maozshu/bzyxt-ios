DotEfBase: [ function(t, e) {
"use strict";
cc._RF.push(e, "39f22dGDJxKlJuLM2zEh4bb", "DotEfBase");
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
var a = t("./OverTimeEffect"), s = t("../ConfigMgr"), l = t("../Flags"), c = function(t) {
n(e, t);
function e() {
var e;
(e = t.call(this) || this).drainCoe = 1;
e.overlapBonus = 0;
e.dmgMultiplier = 0;
e.healFun = null;
return e;
}
var o = e.prototype;
o.takeEffect = function() {
var t = this.calculateDmg();
this.applyEffectDmg(t);
for (var e = this.caster.statusEffects.begin(); e.data; ) {
var o = e.data;
22 == s.getItem(o.id, "buff").Effect && o.absorb(this._id, t);
e.next();
}
};
o.drain = function() {
var t = this.calculateDmg() * (Math.floor(this.numRounds / this.interval) - Math.floor(this.round / this.interval)) * this.drainCoe;
t < 0 && (t = 0);
var e = t;
t *= this.target.reduceDmgRd;
if (1 != this.target.reduceDmgRd) {
l.debug && console.log(this.caster.name + "打出" + t + "伤害 状态234 " + this.target.reduceDmgRd);
this.target.dmgHp234x[0] += e - t;
this.target.dmgHp234x[1] = !0;
l.debug && console.log("状态234 x累计伤害 " + this.target.dmgHp234x[0]);
}
this.applyEffectDmg(t);
this.setMarkForDeletion();
for (var o = this.caster.statusEffects.begin(); o.data; ) {
var i = o.data;
22 == s.getItem(i.id, "buff").Effect && i.absorb(this._id, t);
o.next();
}
return t;
};
o.applyEffectDmg = function(t) {
t *= 1 + this.dmgMultiplier;
var e = this.target.getStateByEffectType(254);
e && e.dataN.indexOf(this.Effect) >= 0 && (t *= 1 + .01 * e.dataM[0]);
this.caster.dealDamage(t, this.target, 0, 234 == this.Effect);
null !== this.healFun && this.healFun(t);
};
o.calculateDmg = function() {
return 0;
};
i(e, [ {
key: "overlapMultiplier",
get: function() {
return 1 + this.numOverlap * this.overlapBonus;
}
} ]);
return e;
}(a);
e.exports = c;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"../Flags": "Flags",
"./OverTimeEffect": "OverTimeEffect"
} ],