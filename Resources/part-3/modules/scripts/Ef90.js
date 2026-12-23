Ef90: [ function(t, e) {
"use strict";
cc._RF.push(e, "f2a60ShIRxJkJkv6TfmH2uY", "Ef90");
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
var n = t("../BattleUtils"), r = function(e) {
o(i, e);
function i() {
return e.apply(this, arguments) || this;
}
var r = i.prototype;
r.apply = function() {
this.effects = this.dataN;
var e = this.dataM;
this.interval = e[1];
this.effectID = e[0];
this.triggeredRound = -this.interval;
this.listener = function(e) {
if (this.round - this.triggeredRound >= this.interval) {
var o = e.data.id, i = t("../ConfigMgr").getItem(o, "buff");
if (!this.target.immuneChByType.hasOwnProperty(i.Effect) && this.effects.indexOf(i.Effect) >= 0) {
this.target.resistIds.push(o);
this.takeEffect();
}
}
}.bind(this);
this.target.eventBus.addListener("statusEffectAdded", this.listener);
};
r.takeEffect = function() {
n.triggerState(this.effectID, this.caster, this.target, this.pSkillID);
this.triggeredRound = this.round;
};
r.dispose = function() {
this.target.eventBus.removeListener(this.listener);
};
return i;
}(t("./SEBase"));
e.exports = r;
cc._RF.pop();
}, {
"../BattleUtils": "BattleUtils",
"../ConfigMgr": "ConfigMgr",
"./SEBase": "SEBase"
} ],