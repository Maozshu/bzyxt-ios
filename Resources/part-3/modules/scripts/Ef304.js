Ef304: [ function(t, e) {
"use strict";
cc._RF.push(e, "76c35SL7IdE8Y2uyNITjZKk", "Ef304");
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
var n = t("../ConfigMgr"), r = t("../utils/ArrayUtils"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.victimHitEfOnAtker.push(this);
};
i.dispose = function() {
var t = this.target.victimHitEfOnAtker.indexOf(this);
r.fastRemoveAt(t, this.target.victimHitEfOnAtker);
};
i.trigger = function(t) {
var e = !1;
if (0 === n.getItem(this._id, "buff").diejia) e = !0; else if (this.numOverlap > 0) {
e = !0;
this.numOverlap--;
}
if (e) {
var o = t.id2AttributeDic[this.dataN[0]].finalValue * this.dataM[0] * .01 + this.dataM[1];
(o *= 1 + .01 * t.fdmgBonus.finalValue) < 0 && (o = 0);
o = Math.floor(o);
console.log("Ef304伤害:", o);
t.dealDamage(o, this.target);
this.target.battleSystem.addDotInfo({
target: this.target,
dmg: -o
});
}
};
return e;
}(t("./SEBase"));
e.exports = a;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],