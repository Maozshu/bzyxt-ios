Victim2CloseAEf2: [ function(t, e) {
"use strict";
cc._RF.push(e, "5dbb9tYD9NHf4KYok8ZVyga", "Victim2CloseAEf2");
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
var n = t("./Victim2CloseAtkerTrigEf"), r = t("../ConfigMgr"), a = t("../battleinfo/RecordTypes"), s = t("../Flags"), l = t("../BattleUtils"), c = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.trigger = function(t) {
var e = this.target.battleSystem, o = this.target.mp.limit / t.mp.limit - this.dataM[0];
if (e.getRand() < o) if (e.getRand() < .5) l.triggerState(1288, this.target, t, 0); else {
var i = Math.min(this.dataN[0], t.mp.remaining);
t.consumeMp(i);
this.target.recoverMp(i);
if (s.recordEnabled && 0 != r.getItem(this.id, "buff").EffectDes) {
var n = t.battleSystem;
n.dispatchRecord && n.dispatchRecord({
t: a.TIMEEF_TRIG,
d: [ this.target.battleID, this.id ]
});
}
}
};
return e;
}(n);
e.exports = c;
cc._RF.pop();
}, {
"../BattleUtils": "BattleUtils",
"../ConfigMgr": "ConfigMgr",
"../Flags": "Flags",
"../battleinfo/RecordTypes": "RecordTypes",
"./Victim2CloseAtkerTrigEf": "Victim2CloseAtkerTrigEf"
} ],