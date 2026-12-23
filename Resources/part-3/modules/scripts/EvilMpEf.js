EvilMpEf: [ function(t, e) {
"use strict";
cc._RF.push(e, "60d960sj05KEJFL0xVI/Lb2", "EvilMpEf");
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
var n = t("./AddBnsEfBase"), r = t("../attributesystem/EvilMpBonus"), a = function(t) {
o(e, t);
function e() {
var e;
(e = t.call(this) || this)._evilMpBonus = new r();
return e;
}
var i = e.prototype;
i.apply = function() {
this._evilMpBonus.mpPerEvil = this.dataN.length > 0 ? this.dataN[0] : 0;
this._evilMpBonus.target = this.target;
this.addBonus2Attr(this.target.mp, this._evilMpBonus);
};
i.dispose = function() {
this.removeBonusFromAttr(this.target.mp, this._evilMpBonus);
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../attributesystem/EvilMpBonus": "EvilMpBonus",
"./AddBnsEfBase": "AddBnsEfBase"
} ],