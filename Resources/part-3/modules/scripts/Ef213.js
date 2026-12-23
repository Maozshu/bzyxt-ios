Ef213: [ function(t, e) {
"use strict";
cc._RF.push(e, "a79ed7Ia9JLhKCyg8/zAuo1", "Ef213");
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
var n = t("./SEBase"), r = t("../utils/ArrayUtils"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.beforeAtkEfs.push(this);
this.x = {};
};
i.dispose = function() {
var t = this.target.beforeAtkEfs.indexOf(this);
r.fastRemoveAt(t, this.target.beforeAtkEfs);
for (var e = 1; e < this.dataN.length; e++) {
var o = this.dataN[e];
if (this.target.skillID2DmgMultiplier.hasOwnProperty(o)) {
this.x.hasOwnProperty(o) || (this.x[o] = 0);
this.target.skillID2DmgMultiplier[o] -= this.x[o];
}
}
};
i.trigger = function(t, e) {
var o = this.dataN, i = this.dataM, n = o.slice(1, o.length).indexOf(e), r = this.target.mp.remaining + this.target.mpCost;
if (n >= 0) {
var a = 0;
switch (o[0]) {
case 1:
a = i[0];
break;

case 2:
a = Math.floor(Math.abs(r - t.mp.remaining) / i[0] * i[1]);
break;

case 3:
var s = 100 * Math.floor(r / this.target.mp.limit);
s > 100 && (s = 100);
a = s * i[0] * .01;
}
this.target.skillID2DmgMultiplier.hasOwnProperty(e) || (this.target.skillID2DmgMultiplier[e] = 0);
this.x.hasOwnProperty(e) || (this.x[e] = 0);
this.target.skillID2DmgMultiplier[e] -= this.x[e];
this.target.skillID2DmgMultiplier[e] += a;
console.log("========Ef213=======", a);
this.x[e] = a;
}
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],