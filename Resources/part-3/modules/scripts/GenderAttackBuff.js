GenderAttackBuff: [ function(t, e) {
"use strict";
cc._RF.push(e, "585fbo6tBBIk4is9KgXE0fX", "GenderAttackBuff");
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
var n = t("./AddBnsEfBase"), r = t("../attributesystem/GenderBonus"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.bonus = new r();
this.bonus.target = this.target;
this.bonus.bonusSex = this.dataN.length > 0 ? this.dataN[0] : 0;
this.bonus.stID = this._id;
this.bonus.lv = this.getLv();
this.addBonus2Attr(this.target.fdmgBonus, this.bonus);
};
i.dispose = function() {
this.removeBonusFromAttr(this.target.fdmgBonus, this.bonus);
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../attributesystem/GenderBonus": "GenderBonus",
"./AddBnsEfBase": "AddBnsEfBase"
} ],