Ef111: [ function(t, e) {
"use strict";
cc._RF.push(e, "26d390ljDJIzZWWCfd53NhI", "Ef111");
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
var n = t("../utils/ArrayUtils"), r = t("./TrigState"), a = t("../ConfigMgr"), s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.mpHitTrigEffects.push(this);
};
i.dispose = function() {
var t = this.target.mpHitTrigEffects.indexOf(this);
n.fastRemoveAt(t, this.target.mpHitTrigEffects);
};
i.trigger = function(t, e) {
var o = this.target.battleSystem, i = this.dataM.length > 0 ? this.dataM[0] : 0;
if (100 * o.getRand() <= this.dataN[0]) {
var n = a.getItem(e, "skill");
n && 1 == n.Ismagicatk && this.target.recoverMp(Math.round(n.Cost * i * .01));
}
};
return e;
}(r);
e.exports = s;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"../utils/ArrayUtils": "ArrayUtils",
"./TrigState": "TrigState"
} ],