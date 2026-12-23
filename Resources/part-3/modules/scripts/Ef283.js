Ef283: [ function(t, e) {
"use strict";
cc._RF.push(e, "9aa6e4/FM9HILzakfFH6juP", "Ef283");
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
var n = t("../utils/ArrayUtils"), r = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.multiHitTrigEffects.push(this);
};
i.dispose = function() {
var t = this.target.multiHitTrigEffects.indexOf(this);
n.fastRemoveAt(t, this.target.multiHitTrigEffects);
};
i.trigger = function(t, e, o) {
var i = this.target.battleSystem;
if (this.target.defaultTarget) {
var n = o.feat.getTargetTotal();
if (this.dataN.indexOf(e) >= 0 && 1 == n) {
for (var r = i.defendingGroup.getAllPlayers(), a = [], s = 0; s < r.length; ++s) r[s].battleID != t.battleID && a.push(r[s]);
a.sort(function() {
return Math.random() - .5;
});
a.length >= this.dataM[0] && (a = a.slice(0, this.dataM[0]));
for (var l = 0; l < a.length; l++) {
var c = a[l], p = this.target.tempDmg * this.dataM[1] * .01;
console.log("=====Ef283===额外伤害======", c.battleID, p);
this.target.dealDamage(p, c);
var h = {};
h[c.battleID] = [ [ c.hp.remaining, c.hp.limit, c.mp.remaining, c.sd.remaining ], 1 ];
o.skillInfo[5].push(h);
}
}
}
};
return e;
}(t("./SEBase"));
e.exports = r;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],