Ef155: [ function(t, e) {
"use strict";
cc._RF.push(e, "31f81ke5TBDXJ8ZCoFA6UJT", "Ef155");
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
var n = t("./SEBase"), r = t("../BattleUtils"), a = t("../utils/ArrayUtils"), s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.beforeCalculateAtkEfs.push(this);
};
i.dispose = function() {
var t = this.target.beforeCalculateAtkEfs.indexOf(this);
a.fastRemoveAt(t, this.target.beforeCalculateAtkEfs);
};
i.trigger = function(t) {
var e = this.dataM;
if (this.dataN.indexOf(Number(t)) >= 0) for (var o = 0; o < e.length; o++) r.triggerStateAtOnce(e[o], this.caster, this.target, t, !0);
};
return e;
}(n);
e.exports = s;
cc._RF.pop();
}, {
"../BattleUtils": "BattleUtils",
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],