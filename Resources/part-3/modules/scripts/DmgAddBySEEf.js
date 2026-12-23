DmgAddBySEEf: [ function(t, e) {
"use strict";
cc._RF.push(e, "9cb8cmzJoBEKY4IUsSXAwOA", "DmgAddBySEEf");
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
var n = t("./AddBnsEfBase"), r = t("../attributesystem/DmgAddBySEBonus"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.bonus = new r();
this.bonus.target = this._target;
var t = this.dataM, e = this.dataN;
this.bonus.bonusV = t.length > 0 ? t[0] : 0;
this.bonus.seList = e;
this.addBonus2Attr(this._target.fdmgBonus, this.bonus);
};
i.dispose = function() {
this.removeBonusFromAttr(this._target.fdmgBonus, this.bonus);
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../attributesystem/DmgAddBySEBonus": "DmgAddBySEBonus",
"./AddBnsEfBase": "AddBnsEfBase"
} ],