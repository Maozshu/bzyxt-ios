FinalDmgRdEf: [ function(t, e) {
"use strict";
cc._RF.push(e, "9f771cZggBNPZb3kkN8DUp0", "FinalDmgRdEf");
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
return e;
}
var n = e.prototype;
n.apply = function() {
this.bonus.stID = this._id;
this.bonus.lv = this.getLv();
this.bonus.host = this.caster;
this.bonus.nOrm = 0;
this.bonus.adderCoe = this.numOverlap;
this.addBonus2Attr(this.target.finalDmgRd2, this.bonus);
};
n.dispose = function() {
this.removeBonusFromAttr(this.target.finalDmgRd2, this.bonus);
};
return e;
}(r);
e.exports = s;
cc._RF.pop();
}, {
"../attributesystem/StateBonus": "StateBonus",
"./AddBnsEfBase": "AddBnsEfBase"
} ],