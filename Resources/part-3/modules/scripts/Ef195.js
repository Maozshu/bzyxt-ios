Ef195: [ function(t, e) {
"use strict";
cc._RF.push(e, "f1a7aHWtV1DMrwlsZlMBDtl", "Ef195");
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
this.target.atkerHitEfOnVictim.push(this);
};
i.trigger = function(t, e) {
void 0 === e && (e = 0);
if (e == this.dataN[0]) {
var o = this.target.getSkill(this.dataN[0]);
o && (this.target.mp.remaining += Math.round(o.mpCost));
}
};
i.dispose = function() {
var t = this.target.atkerHitEfOnVictim.indexOf(this);
n.fastRemoveAt(t, this.target.atkerHitEfOnVictim);
};
return e;
}(t("./SEBase"));
e.exports = r;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],