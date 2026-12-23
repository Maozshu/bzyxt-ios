Hp2MpBonusEf: [ function(t, e) {
"use strict";
cc._RF.push(e, "c10fbJqxRdF+oy7+fj4C6AV", "Hp2MpBonusEf");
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
var n = t("./AddBnsEfBase"), r = t("../attributesystem/FinalBonus"), a = t("../battleinfo/RecordTypes"), s = t("../Flags"), l = function(t) {
o(e, t);
function e() {
var e;
(e = t.call(this) || this).increased = !1;
e._bonus = new r();
return e;
}
var i = e.prototype;
i.afterUpdateTurn = function() {
if (!this.increased && this.target.hp.remaining / this.target.hp.finalValue <= .01 * this.dataN[0]) {
this._bonus.baseMultiplier = .01 * this.dataM[0];
this.increased = !0;
var t = this.target.battleSystem;
s.recordEnabled && t.dispatchRecord({
t: a.HP_ENH_MP,
d: [ this.target.battleID ]
});
}
};
i.apply = function() {
this.addBonus2Attr(this.target.mp, this._bonus);
};
i.dispose = function() {
this.removeBonusFromAttr(this.target.mp, this._bonus);
};
return e;
}(n);
e.exports = l;
cc._RF.pop();
}, {
"../Flags": "Flags",
"../attributesystem/FinalBonus": "FinalBonus",
"../battleinfo/RecordTypes": "RecordTypes",
"./AddBnsEfBase": "AddBnsEfBase"
} ],