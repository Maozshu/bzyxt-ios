SummonCreatureEf: [ function(t, e) {
"use strict";
cc._RF.push(e, "db502ueesdMvboWe9DkzsLx", "SummonCreatureEf");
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
var n = t("./OverTimeEffect"), r = t("../ConfigMgr"), a = function(e) {
o(i, e);
function i() {
return e.apply(this, arguments) || this;
}
var n = i.prototype;
n.updateRounds = function() {
++this.round;
this.round % this.interval == 0 && this.takeEffect();
};
n.takeEffect = function() {
var e = this.target.battleSystem;
if (this.target.defaultTarget) {
var o = e.getActingGrp(this.target.battleID).getSqrByPlayer(this.target.battleID).getEmptySlots4ForPlayer(this.target);
if (o.length <= 0) return;
var i = this.dataN[0], n = r.getItem(i, "npc"), a = {};
for (var s in n) a[s] = n[s];
a.fistSkill = [ a.jineng[0], a.jineng[1] ];
var l = t("../../public/js/logic/InterNetMgr/npcData");
a.skillID2Level = l.getNpcSkLvDic(a);
var c = l.createNpcMpBE(a), p = o[0];
c.npcID = i;
c.x = p.x;
c.y = p.y;
c.isCreature = !0;
c.auto = 1;
c.team = this.target.team;
c.battleID = "npc" + e.getNextBattleID();
c.start(e);
e.addCreature(this.target, c);
}
};
return i;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../../public/js/logic/InterNetMgr/npcData": void 0,
"../ConfigMgr": "ConfigMgr",
"./OverTimeEffect": "OverTimeEffect"
} ],