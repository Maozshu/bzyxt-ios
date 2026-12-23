Ef229: [ function(t, e) {
"use strict";
cc._RF.push(e, "28e4bea3ONF7Lbof6RwCUt0", "Ef229");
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
var n = t("./SEBase"), r = t("../ConfigMgr"), a = function(e) {
o(i, e);
function i() {
return e.apply(this, arguments) || this;
}
var n = i.prototype;
n.apply = function() {
this.one = 1;
this.playerNum = 0;
};
n.startEffect = function(e) {
if (this.one) {
this.one = 0;
var o = e.battleSystem;
if (this.target.defaultTarget) {
var i = o.getActingGrp(e.battleID);
this.playerNum = i.getAllFighters().length;
for (var n = i.getSqrByPlayer(e.battleID), a = this.dataN, s = 0; s < a[0]; s++) {
var l = n.getEmptySlots4ForPlayerRow(a[2], a[3]);
if (l.length <= 0) return;
var c = a[1], p = r.getItem(c, "npc"), h = {};
for (var u in p) h[u] = p[u];
h.fistSkill = [ h.jineng[0], h.jineng[1] ];
var f = t("../multiplayersystem/MultiNpcBEB"), d = t("../../public/js/logic/InterNetMgr/npcData");
h.skillID2Level = d.getNpcSkLvDic(h);
var g = new f();
g.battleID = "npc" + o.getNextBattleID();
d.initRival(g, h);
var m = l[0];
g.npcID = c;
g.x = m.x;
g.y = m.y;
g.isCreature = !0;
g.auto = 1;
g.team = e.team;
var y = this.dataM;
g.fdmgBonus.baseValue = -100 + parseInt(y[0]);
g.finalDmgRd2.baseValue = parseInt(y[1]);
g.start(o);
o.addCreature(e, g);
}
}
}
};
n.oppTurnUpdate = function() {
var t = this.target.battleSystem;
if (this.target.defaultTarget) {
var e = t.getOppGrp(this.target.battleID), o = e.getAllDeadPlayerFighters(), i = 0;
if (o.length > 0) {
for (var n = 0; n < o.length; n++) {
var r = o[n];
r && !r.isCreature && i++;
}
this.playerNum == i && e.annihilate();
}
}
};
n.afterPassiveUpdateTurn = function() {
var t = this.target.battleSystem;
if (this.target.defaultTarget) {
var e = t.getOppGrp(this.target.battleID), o = e.getAllDeadPlayerFighters(), i = 0;
if (o.length > 0) {
for (var n = 0; n < o.length; n++) {
var r = o[n];
r && !r.isCreature && i++;
}
this.playerNum == i && e.annihilate();
}
}
};
return i;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../../public/js/logic/InterNetMgr/npcData": void 0,
"../ConfigMgr": "ConfigMgr",
"../multiplayersystem/MultiNpcBEB": void 0,
"./SEBase": "SEBase"
} ],