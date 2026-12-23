ManaShield: [ function(t, e) {
"use strict";
cc._RF.push(e, "9b4a8eUN2lHFqpKg/05ZeA1", "ManaShield");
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
n.updateTurn = function() {
t.prototype.updateTurn.call(this);
};
n.apply = function() {
this.bonus.stID = this._id;
this.bonus.lv = this.getLv();
this.bonus.host = this.caster;
this.bonus.nOrm = 0;
this.target.isManaShieldOn++;
this.addBonus2Attr(this.target.mpResistence, this.bonus);
};
n.dispose = function() {
this.target.isManaShieldOn--;
this.removeBonusFromAttr(this.target.mpResistence, this.bonus);
};
return e;
}(r);
e.exports = s;
cc._RF.pop();
}, {
"../attributesystem/StateBonus": "StateBonus",
"./AddBnsEfBase": "AddBnsEfBase"
} ],