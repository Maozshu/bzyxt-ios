BattleSystemRogue: [ function(t, e) {
"use strict";
cc._RF.push(e, "dc005KD1hhC8L8Zyi0L3eyQ", "BattleSystemRogue");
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
var n = function(t) {
o(e, t);
function e(e, o, i, n) {
var r;
(r = t.call(this, e, o, i, n) || this).npcEntitys = {};
r.shapeState = !1;
r.shapeshiftingNpcID = 0;
return r;
}
var i = e.prototype;
i.initEffects = function(e) {
for (var o in this._entityA.maxNumOverlapBuffIds) this._entityB.maxNumOverlapBuffIds[o] = this._entityA.maxNumOverlapBuffIds[o];
for (var i in this._entityB.maxNumOverlapBuffIds) this._entityA.maxNumOverlapBuffIds[i] = this._entityB.maxNumOverlapBuffIds[i];
t.prototype.initEffects.call(this, e);
};
i.nextInit = function() {
var t = this.npcEntitys[this.shapeshiftingNpcID];
delete this.npcEntitys[this.shapeshiftingNpcID];
this.shapeshiftingNpcID = 0;
t.turn = this.entityB.turn;
t.battleID = this.entityB.battleID;
this.entityB = t;
this.isPartner && this.addEntityBs([ t ]);
this._entityA.opponent = this._entityB;
this._entityB.opponent = this._entityA;
for (var e = this._entityA.statusEffects.begin(); e.data; ) {
e.data && this._entityA.removeStatusEffect(e.data);
e.next();
}
this._entityA.usID2CD = {};
this._entityA.aiCdDic = {};
this._entityA.itemCds = {};
this._entityA.unarmed = 0;
this._entityA._skillCD2Add = [];
this._entityA._sealed = !1;
this._entityA.restMainSkill("_qingongSkillID", this._entityA.qingongSkillID);
this._entityA.restMainSkill("_neigongSkillID", this._entityA.neigongSkillID);
this._entityA.restMainSkill("_attackSkillEquipped", this._entityA.attackSkillEquipped);
this.initEffects(!1);
if (this.attacker.battleID != this._entityA.battleID) {
this.attacker = this._entityB;
this.defender = this._entityA;
} else {
this.attacker = this._entityA;
this.defender = this._entityB;
}
this.play();
};
i.flush = function() {
for (var t = [], e = [], o = -1, i = 0; i < this.actions.length; ++i) {
var n = this.actions[i];
if (n.r !== o) {
o = n.r;
e = [];
t.push(e);
}
e.push(n);
}
this.actions.length = 0;
this.entityA.spell67Dmg = 0;
this.entityB.spell67Dmg = 0;
this.shapeshifting();
return t;
};
i.shapeshifting = function() {
var t = this.npcEntitys[this.shapeshiftingNpcID];
this.shapeState && t && this.nextInit();
};
return e;
}(t("./BattleSystem"));
e.exports = n;
cc._RF.pop();
}, {
"./BattleSystem": "BattleSystem"
} ],