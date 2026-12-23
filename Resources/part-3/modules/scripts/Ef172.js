Ef172: [ function(t, e) {
"use strict";
cc._RF.push(e, "68510vklnlEBpIdJVrM8IrJ", "Ef172");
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
var n = function(e) {
o(i, e);
function i() {
return e.apply(this, arguments) || this;
}
var n = i.prototype;
n.apply = function() {
this.addArr = [];
this.listener = function(e) {
var o = e.data.id, i = t("../ConfigMgr").getItem(o, "buff");
this.dataN.indexOf(i.Effect) >= 0 && !this.target.emotionLocked && !this.target._unarmedWeapon && this.addArr.push(o);
}.bind(this);
this.target.eventBus.addListener("statusEffectAdded", this.listener);
};
n.oppTurnUpdate = function() {
for (var t = 0; t < this.addArr.length; t++) (this.target.getStateByEffectID(this.addArr[t]) || this.target.resistIds.includes(this.addArr[t])) && (this.target.emotion.remaining += this.dataM[0]);
this.target.eventBus.dispatch("emotionChanged");
this.addArr = [];
this.target.resistIds = [];
};
n.dispose = function() {
this.addArr = [];
this.target.resistIds = [];
this.target.eventBus.removeListener(this.listener);
};
return i;
}(t("./SEBase"));
e.exports = n;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"./SEBase": "SEBase"
} ],