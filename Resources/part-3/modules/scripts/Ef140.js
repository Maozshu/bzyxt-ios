Ef140: [ function(t, e) {
"use strict";
cc._RF.push(e, "a7ef4jdaB9BhLNlHOPnwyi7", "Ef140");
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
var n = t("../attributesystem/FinalBonus"), r = t("./SEBase"), a = t("../ConfigMgr"), s = t("../utils/ArrayUtils"), l = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.target.beforeHitEfs.push(this);
this.bonus = new n();
this.addBonus2Attr(this.target.id2AttributeDic[this.dataM[0]], this.bonus);
};
i.trigger = function(t, e) {
for (var o = 0; o < this.dataN.length; o++) if (e == this.dataN[o]) {
this.bonus.baseValue = this.dataM[1] * this.numOverlap;
console.log("140状态类型加属性：" + this.dataM[0] + "号属性  " + this.target.id2AttributeDic[this.dataM[0]].finalValue);
break;
}
};
i.oppTurnUpdate = function() {
this.bonus && (this.bonus.baseValue = 0);
};
i.dispose = function() {
var t = this.target.beforeHitEfs.indexOf(this);
s.fastRemoveAt(t, this.target.beforeHitEfs);
if (this.bonus) {
this.removeBonusFromAttr(this.target.id2AttributeDic[this.dataM[0]], this.bonus);
this.bonus = null;
}
};
i.addBonus2Attr = function(t, e) {
0 == a.getItem(this.id, "buff").round ? t.addRawBonus(e) : t.addFinalBonus(e);
};
i.removeBonusFromAttr = function(t, e) {
0 == a.getItem(this.id, "buff").round ? t.removeRawBonus(e) : t.removeFinalBonus(e);
};
return e;
}(r);
e.exports = l;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"../attributesystem/FinalBonus": "FinalBonus",
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase"
} ],