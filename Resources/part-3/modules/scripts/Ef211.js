Ef211: [ function(t, e) {
"use strict";
cc._RF.push(e, "95f61DtiqxCC4vbyi2FXx6b", "Ef211");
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
var n = t("./SEBase"), r = t("../utils/ArrayUtils"), a = t("../attributesystem/FinalBonus"), s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.beforeAtkEfs.push(this);
this.bonus = new a();
this.target.fdmgBonus.addFinalBonus(this.bonus);
};
i.dispose = function() {
var t = this.target.beforeAtkEfs.indexOf(this);
r.fastRemoveAt(t, this.target.beforeAtkEfs);
if (this.bonus) {
this.target.fdmgBonus.removeFinalBonus(this.bonus);
this.bonus = null;
}
};
i.trigger = function(t, e) {
var o = this.dataN, i = this.dataM, n = o.slice(1, o.length).indexOf(e), r = this.target.mp.remaining + this.target.mpCost, a = 0;
if (n >= 0) switch (o[0]) {
case 1:
a = i[0];
break;

case 2:
a = Math.floor(Math.abs(r - t.mp.remaining) / i[0] * i[1]);
break;

case 3:
var s = r / t.mp.remaining;
s > 100 && (s = 100);
a = s * i[0] * .01;
}
this.bonus && (this.bonus.baseValue = a);
};
return e;
}(n);
e.exports = s;
cc._RF.pop();
}, {
"../attributesystem/FinalBonus": "FinalBonus",
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],