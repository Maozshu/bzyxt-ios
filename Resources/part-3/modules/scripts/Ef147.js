Ef147: [ function(t, e) {
"use strict";
cc._RF.push(e, "e83ee2lxsJNm58dwam4SEl8", "Ef147");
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
var n = t("./SEBase"), r = t("../attributesystem/RawBonus"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.bonus = null;
var t = this.dataN, e = this.target.battleSystem, o = this.target.dharma.finalValue, i = [];
if (this.target.defaultTarget) {
if (e.sqGroupA) {
for (var n = (e.sqGroupA.getPlayer(this.target.battleID) ? e.sqGroupA : e.sqGroupB).getAllFighters(), a = 0; a < n.length; ++a) {
var s = n[a];
s.battleID != this.target.battleID && i.push(s.dharma.finalValue);
}
i.sort(function(t, e) {
return e - t;
});
}
if (i.length > 0 && this.target.attackSkillEquipped == t[0]) {
var l = o - i[0];
if (l < 0) {
this.bonus = new r(Number(-l));
this.target.id2AttributeDic[45].addRawBonus(this.bonus);
}
}
}
};
i.dispose = function() {
this.bonus && this.target.id2AttributeDic[45].removeRawBonus(this.bonus);
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../attributesystem/RawBonus": "RawBonus",
"./SEBase": "SEBase"
} ],