AttrConvertEf: [ function(t, e) {
"use strict";
cc._RF.push(e, "f3c4a8baVxCTLR3i0F57UUj", "AttrConvertEf");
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
var n = t("./SEBase"), r = t("../attributesystem/AttrConvertBonus"), a = function(t) {
o(e, t);
function e() {
var e;
(e = t.call(this) || this).bonus = new r();
return e;
}
var i = e.prototype;
i.apply = function() {
var t = this.dataM[1] / this.dataN[1];
this.bonus.dependantAttr = this._target.id2AttributeDic[this.dataN[0]];
this.bonus.param1 = t;
this._target.id2AttributeDic[this.dataM[0]].addFinalBonus(this.bonus);
};
i.dispose = function() {
this._target.id2AttributeDic[this.dataM[0]].removeFinalBonus(this.bonus);
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../attributesystem/AttrConvertBonus": "AttrConvertBonus",
"./SEBase": "SEBase"
} ],