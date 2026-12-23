Ef272: [ function(t, e) {
"use strict";
cc._RF.push(e, "a692aT+CalDtYqSmqTqpU4+", "Ef272");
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
t.tempDm = [];
t.dmm = [];
return t;
}
var r = n.prototype;
r.apply = function() {
for (var t = 0; t < this.dataM.length; t++) this.dmm.push(this.dataM[t]);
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
for (var a = 0; a < this.tempDm.length; a++) if (!this.target.hasEffectID(this.tempDm[a])) {
this.dmm.push(this.tempDm[a]);
this.tempDm.splice(a, 1);
}
var s = Math.floor(this.dmm.length * Math.random());
if (s < 4 && this.dmm.length > 0 && this.dmm[s]) {
var l = o.createStatusEffect(this.dmm[s], this.target, this.target, this.pSkillID);
this.target.addStatusAtOnce(l);
this.tempDm.push(this.dmm[s]);
this.dmm.splice(s, 1);
}
}
}
};
return n;
}(t("./TrigState"));
e.exports = r;
cc._RF.pop();
}, {
"./StatusEffectFactory": "StatusEffectFactory",
"./TrigState": "TrigState"
} ],