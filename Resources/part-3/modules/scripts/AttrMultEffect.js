AttrMultEffect: [ function(t, e) {
"use strict";
cc._RF.push(e, "fa556G7RvRI3KtWOLFvW6Rg", "AttrMultEffect");
function o(t) {
if (void 0 === t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
return t;
}
function i(t, e) {
t.prototype = Object.create(e.prototype);
t.prototype.constructor = t;
n(t, e);
}
function n(t, e) {
return (n = Object.setPrototypeOf || function(t, e) {
t.__proto__ = e;
return t;
})(t, e);
}
var r = t("./AddBnsEfBase"), a = t("../attributesystem/StateBonus"), s = function(t) {
i(e, t);
function e() {
var e;
(e = t.call(this) || this).bonus = new a();
e.bonus.parentSe = o(e);
e.bonuIds = {};
return e;
}
var n = e.prototype;
n.apply = function() {
var t = this.chaosAttrSplit(this.dataN[0]);
if (Object.keys(t).length > 0) for (var e in t) {
var o = new a();
o.parentSe = this;
this.bonuIds[e] = o;
o.stID = this.id;
o.lv = this.getLv();
o.host = this.caster;
o.nOrm = 1;
o.adderEnabled = !1;
o.multiplierEnabled = !0;
o.multiplierCoe = .01 * this.numOverlap;
this.addBonus2Attr(this.target.id2AttributeDic[e], o);
} else {
this.bonus.stID = this.id;
this.bonus.lv = this.getLv();
this.bonus.host = this.caster;
this.bonus.nOrm = 1;
this.bonus.adderEnabled = !1;
this.bonus.multiplierEnabled = !0;
this.bonus.multiplierCoe = .01 * this.numOverlap;
this.addBonus2Attr(this.target.id2AttributeDic[this.dataN[0]], this.bonus);
6 == this.dataN[0] && (this.target.id2AttributeDic[6].equipStateAttruteMult = this.bonus.baseMultiplier);
}
};
n.dispose = function() {
if (Object.keys(this.bonuIds).length > 0) for (var t in this.bonuIds) this.removeBonusFromAttr(this.target.id2AttributeDic[t], this.bonuIds[t]); else {
6 == this.dataN[0] && (this.target.id2AttributeDic[6].equipStateAttruteMult = -this.bonus.baseMultiplier);
this.removeBonusFromAttr(this.target.id2AttributeDic[this.dataN[0]], this.bonus);
}
this.bonuIds = {};
};
return e;
}(r);
e.exports = s;
cc._RF.pop();
}, {
"../attributesystem/StateBonus": "StateBonus",
"./AddBnsEfBase": "AddBnsEfBase"
} ],