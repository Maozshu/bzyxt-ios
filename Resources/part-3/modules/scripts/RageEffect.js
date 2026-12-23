RageEffect: [ function(t, e) {
"use strict";
cc._RF.push(e, "fb5f6kjQXdDkopWl6E1+lyX", "RageEffect");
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
var n = t("./AddBnsEfBase"), r = t("../attributesystem/RageBonus"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.rageBonus = new r();
var t = this.dataN, e = this.dataM;
this.rageBonus.param1 = t.length > 0 ? t[0] : 0;
this.rageBonus.param2 = e.length > 0 ? e[0] : 0;
this.rageBonus.dependantAttr = this.target.hp;
this.addBonus2Attr(this.target.attack, this.rageBonus);
};
i.dispose = function() {
this.removeBonusFromAttr(this.target.attack, this.rageBonus);
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../attributesystem/RageBonus": "RageBonus",
"./AddBnsEfBase": "AddBnsEfBase"
} ],