N70Ef: [ function(t, e) {
"use strict";
cc._RF.push(e, "642ecxsQKZAsJSbw3f/42E5", "N70Ef");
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
var r = function(e) {
i(n, e);
function n() {
var t;
(t = e.call(this) || this).numDeaths = 0;
t.listener = t.deathListener.bind(o(t));
return t;
}
var r = n.prototype;
r.apply = function() {
this.target.eventBus.addListener("dead", this.listener);
};
r.dispose = function() {
this.target.eventBus.removeListener(this.listener);
};
r.deathListener = function(e) {
var o = t("./StatusEffectFactory"), i = this.target.battleSystem, n = e.data;
if (i.getPlayer(n).team != this.target.team) {
this.numDeaths++;
var r = this.dataN[0];
if (this.numDeaths % r == 0) {
var a = o.createStatusEffect(this.dataM[0], this.target, this.target, this.pSkillID);
this.target.addStatusEffect(a);
}
}
};
return n;
}(t("./SEBase"));
e.exports = r;
cc._RF.pop();
}, {
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],