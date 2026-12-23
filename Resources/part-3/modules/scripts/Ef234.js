Ef234: [ function(t, e) {
"use strict";
cc._RF.push(e, "065e4ZtBNJIFZ/tXUGdWMkd", "Ef234");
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
var n = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.reduceDmgRd = .01 * (100 - this.dataN[0]);
this.dmg = 0;
};
i.dispose = function() {
this.target.reduceDmgRd = 1;
this.target.dmgHp234x = [ 0, !1 ];
this.dmg = 0;
};
i.updateRounds = function() {
this.target.reduceDmgRd = .01 * (100 - this.dataN[0]);
if (!this.permanent) if (this.pending) this.pending = !1; else if (0 === this.countMode) {
++this.round;
(this.round < 0 || this.round >= this.numRounds) && this.setMarkForDeletion();
} else {
--this.numOverlap;
this.numOverlap <= 0 && this.setMarkForDeletion();
}
};
i.afterPassiveUpdateTurn = function() {
this.takeEffect();
};
i.calculateDmg = function() {
var t = this.dataM, e = t.length > 0 ? t[0] : 0, o = this.dmg;
if (this.target.dmgHp234x[1]) {
o = this.target.dmgHp234x[0] / e;
this.target.dmgHp234x[1] = !1;
}
0 == this.target.dmgHp234x[0] && (o = 0);
this.dmg = o;
this.target.dmgHp234x[0] -= o;
console.log("状态234 x剩余伤害 " + this.target.dmgHp234x[0]);
var i = this.target.getStateByEffectType(236);
i && (o *= .01 * i.dataN[0]);
this.target.dmgHp234x[0] < 0 && (this.target.dmgHp234x[0] = 0);
console.log("状态234 dot伤害 " + Math.floor(o));
return Math.floor(o);
};
return e;
}(t("./DotEfBase"));
e.exports = n;
cc._RF.pop();
}, {
"./DotEfBase": "DotEfBase"
} ],