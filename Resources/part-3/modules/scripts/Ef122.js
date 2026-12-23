Ef122: [ function(t, e) {
"use strict";
cc._RF.push(e, "4c292uN02hKwbQrCh4QhOAK", "Ef122");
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
var n = t("../utils/ArrayUtils"), r = function(e) {
o(i, e);
function i() {
return e.apply(this, arguments) || this;
}
var r = i.prototype;
r.apply = function() {
this.target.comboAtkOnTargetEfs.push(this);
};
r.dispose = function() {
var t = this.target.comboAtkOnTargetEfs.indexOf(this);
n.fastRemoveAt(t, this.target.comboAtkOnTargetEfs);
this.target.diejiaNum = 0;
};
r.trigger = function() {
if (100 * this.target.battleSystem.getRand() <= this.dataN[0]) {
this.target.diejiaNum++;
var e = t("./StatusEffectFactory").createStatusEffect(this.dataM[0], this.target, this.target, this.pSkillID);
this.target.addStatusEffect(e);
}
};
return i;
}(t("./TrigState"));
e.exports = r;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./StatusEffectFactory": "StatusEffectFactory",
"./TrigState": "TrigState"
} ],