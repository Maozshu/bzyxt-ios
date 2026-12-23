BattleSystem: [ function(t, e) {
"use strict";
cc._RF.push(e, "f81b3EtAs9HUp45GOq8f3wo", "BattleSystem");
function o(t, e) {
for (var o = 0; o < e.length; o++) {
var i = e[o];
i.enumerable = i.enumerable || !1;
i.configurable = !0;
"value" in i && (i.writable = !0);
Object.defineProperty(t, i.key, i);
}
}
function i(t, e, i) {
e && o(t.prototype, e);
i && o(t, i);
Object.defineProperty(t, "prototype", {
writable: !1
});
return t;
}
var n = t("./skills/SkillFactory"), r = t("./statuseffects/StatusEffectFactory"), a = t("./ConfigMgr"), s = t("./pcg-random"), l = t("./utils/EventBus"), c = t("./battleinfo/RecordTypes"), p = t("./Flags"), h = t("./BattleInfoRecorder"), u = function() {
function t(t, e, o, i) {
p.debug && console.log("randseed>>>>>>>" + t);
null == i && (i = 0);
this._turn = 0;
this.seed = t;
this.isPvp = i;
this.isPartner = !1;
this.over = !1;
this.esced = !1;
this.finTarget = 0;
this.actions = [];
this.dotInfos = [];
this.eventInfos = [];
this.copycats = [];
this.pcgRandom = new s(this.seed);
this.eventBus = new l();
this.stats = {};
this.outwit = !1;
this.tCounter = 0;
this.entityAs = [];
this.entityADeads = [];
this.entityBs = [];
this.entityBDeads = [];
this.entityA = e;
this.entityB = o;
this._entityA.opponent = this._entityB;
this._entityB.opponent = this._entityA;
this._entityA.start(this);
this._entityB.start(this);
this.initEffects();
if (2 == this.isPvp) {
this._entityA.addDegreeAttrite(this._entityB);
this._entityB.addDegreeAttrite(this._entityA);
}
this._entityB.startEffect(this._entityA);
this._entityA.startEffect(this._entityB);
this._entityB.startSpell();
this._entityA.startSpell();
if (this._entityA.shenfa.finalValue == this._entityB.shenfa.finalValue) {
var n = [ this._entityA.battleID ];
this._entityB.battleID > this._entityA.battleID ? n.push(this._entityB.battleID) : n.unshift(this._entityB.battleID);
this.goFirst = n[Math.floor(this.getRand() * n.length)];
} else this.goFirst = this._entityA.shenfa.finalValue > this._entityB.shenfa.finalValue ? this._entityA.battleID : this._entityB.battleID;
if (0 != parseInt(this._entityA.outwitSkill) || 0 != parseInt(this._entityB.outwitSkill)) {
parseInt(this._entityA.outwitSkill) > 0 ? this.goFirst = this._entityA.battleID : this.goFirst = this._entityB.battleID;
this.outwit = !0;
}
if (this.goFirst == this._entityA.battleID) {
this.attacker = this._entityA;
this.defender = this._entityB;
} else {
this.attacker = this._entityB;
this.defender = this._entityA;
}
this.attacker.beforeOperate(this.defender);
this.play();
}
var e = t.prototype;
e.addEntityAs = function(t) {
this.entityAs = t;
for (var e = 0; e < t.length; e++) t[e].start(this);
this.isPartner = !0;
};
e.addEntityBs = function(t) {
this.entityBs = t;
for (var e = 0; e < t.length; e++) t[e].start(this);
this.isPartner = !0;
};
e.initEffects = function(t) {
void 0 === t && (t = !0);
for (var e = 0; e < this._entityA.initOpponentDebuffs.length; ++e) if (100 * this.getRand() < this._entityA.initOpponentDebuffs[e].ch) {
var o = r.createStatusEffect(this._entityA.initOpponentDebuffs[e].id, this._entityA, this._entityB, this._entityA.initOpponentDebuffs[e].skillID);
this._entityB.addStatusEffect(o);
t && this.dispatchRecord({
t: c.STATES,
d: [ this._entityB.battleID, this._entityA.initOpponentDebuffs[e].id ]
});
}
for (e = 0; e < this._entityB.initOpponentDebuffs.length; ++e) if (100 * this.getRand() < this._entityB.initOpponentDebuffs[e].ch) {
o = r.createStatusEffect(this._entityB.initOpponentDebuffs[e].id, this._entityB, this._entityA, this._entityB.initOpponentDebuffs[e].skillID);
this._entityA.addStatusEffect(o);
t && this.dispatchRecord({
t: c.STATES,
d: [ this._entityA.battleID, this._entityB.initOpponentDebuffs[e].id ]
});
}
for (e = 0; e < this._entityA.initDeBuffs.length; ++e) {
o = r.createStatusEffect(this._entityA.initDeBuffs[e], this._entityA, this._entityB, 0);
this._entityB.addStatusEffect(o);
t && this.dispatchRecord({
t: c.STATES,
d: [ this._entityB.battleID, this._entityA.initDeBuffs[e] ]
});
}
for (e = 0; e < this._entityB.initDeBuffs.length; ++e) {
o = r.createStatusEffect(this._entityB.initDeBuffs[e], this._entityB, this._entityA, 0);
this._entityA.addStatusEffect(o);
t && this.dispatchRecord({
t: c.STATES,
d: [ this._entityA.battleID, this._entityB.initDeBuffs[e] ]
});
}
for (e = 0; e < this._entityA.initBuffs.length; ++e) {
var i = 0;
if (Array.isArray(this._entityA.initBuffs[e])) {
i = this._entityA.initBuffs[e][0];
(o = r.createStatusEffect(i, this._entityA, this._entityA, 0)).numOverlap = this._entityA.initBuffs[e][1];
this._entityA.addStatusEffect(o);
} else {
i = this._entityA.initBuffs[e];
o = r.createStatusEffect(i, this._entityA, this._entityA, 0);
this._entityA.addStatusEffect(o);
}
t && this.dispatchRecord({
t: c.STATES,
d: [ this._entityA.battleID, i ]
});
}
for (e = 0; e < this._entityB.initBuffs.length; ++e) {
var n = 0;
if (Array.isArray(this._entityB.initBuffs[e])) {
n = this._entityB.initBuffs[e][0];
(o = r.createStatusEffect(n, this._entityB, this._entityB, 0)).numOverlap = this._entityB.initBuffs[e][1];
this._entityB.addStatusEffect(o);
} else {
n = this._entityB.initBuffs[e];
o = r.createStatusEffect(n, this._entityB, this._entityB, 0);
this._entityB.addStatusEffect(o);
}
t && this.dispatchRecord({
t: c.STATES,
d: [ this._entityB.battleID, n ]
});
}
this._entityB.statusTakeEffect();
this._entityA.statusTakeEffect();
};
e.getRand = function() {
var t = this.pcgRandom.number();
p.debug && console.log("pcgRandom>>>>>" + t);
return t;
};
e.testRand = function() {
this.tCounter++;
var t = new s();
t.setState(this.pcgRandom.getState());
for (var e = 0, o = 0; o < this.tCounter; o++) e = t.number();
p.debug && console.log("testRandom>>>>>" + e);
return e;
};
e.resetTestRand = function() {
this.tCounter = 0;
};
e.addReceivedDmg = function(t, e) {
this.stats.hasOwnProperty(t) || (this.stats[t] = {
receive: 0,
hero: 0
});
this.stats[t].receive += e;
};
e.addHeroDmg = function(t, e) {
this.stats.hasOwnProperty(t) || (this.stats[t] = {
receive: 0,
hero: 0
});
this.stats[t].hero += e;
};
e.getPlayerStats = function(t) {
return this.stats.hasOwnProperty(t) ? this.stats[t] : null;
};
e.start = function() {
this.outwit || this._attacker.auto && this._attacker.action();
return this.goFirst;
};
e.revive = function(t) {
t.hp.init();
t.mp.init();
t.emotion.remaining = 0;
t.eventBus.dispatch("emotionChanged");
t.rebirth();
this.dispatchRecord({
t: c.BUY_2_REVIVE,
d: [ t.battleID ]
});
this.over = !1;
this.esced = !1;
this.finTarget = 0;
if (this.isPartner) {
var e = this.entityADeads.indexOf(t);
e >= 0 && this.entityADeads.splice(e, 1);
}
this.HandleTurnData();
this.attackerCheck();
};
e.flush = function() {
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
this.entityA.extraDmg = [];
this.entityB.extraDmg = [];
return t;
};
e.end = function() {
this._entityB.end();
this._entityA.end();
};
e.useUltimateSkill = function(t, e) {
this.castSkill(t, e);
};
e.partnerUseUltimateSkill = function(t, e) {
this.partnerCastSkill(t, e);
};
e.attack = function(t, e) {
void 0 === e && (e = !1);
this.castSkill(t, this._attacker.attackSkillEquipped, 0, e);
};
e.castSkill = function(t, e, o, i, r, s) {
void 0 === r && (r = !0);
void 0 === s && (s = !1);
if (!this.over) {
if (!s) {
o || ((u = a.getItem(e, "skill")).Type1 < 3 ? this._attacker.friendActionType.push(1) : this._attacker.friendActionType.push(2));
this._attacker.friendAction();
this._attacker.partnerAction(1, 0);
this._defender.partnerAction(2, 0);
}
var l = [ 1921, 1922, 1923 ];
l.indexOf(Number(e)) >= 0 && r && (e = 1912);
if (1912 == e && r) if (this._defender.hp.remaining <= .1 * this._defender.hp.limit) e = 1921; else {
var c = [ 1922, 1923 ];
e = c[Math.floor(this.getRand() * c.length)];
}
if ((l = [ 1993, 1986, 1988, 2082, 2124, 2165 ]).indexOf(Number(e)) >= 0 && r) {
2082 != e && this._attacker.addSkillToCD(e);
e = this._attacker.attackSkillEquipped;
}
if (this._attacker.getSkillLv(e) <= 0 && !this._attacker.isCpCandidate(e)) console.log("======castskill======没有这个技能======", e); else {
void 0 === o && (o = 0);
void 0 === i && (i = 0);
p.debug && console.log("castskill>>>>>>>battleID:" + t + ", skillID:" + e + ", itemID:" + o);
if (this._attacker.battleID == t) {
var h = n.getSkill(e);
this._attacker.curSkillID = e;
h.itemID = o;
h.useMp = i;
this._attacker.useEmotion = i;
if (!o) {
var u;
if ((u = a.getItem(e, "skill")).Type1 >= 3) {
[ 3, 5, 7 ].indexOf(u.Type1) >= 0 && this._attacker.actionTypes.push(3);
this._defender.isCopycat && this._defender.copySkill(e);
} else if (e == this._attacker.attackSkillEquipped) {
this._attacker.actionTypes.push(4);
i && this._attacker.actionTypes.push(9);
}
}
if (h.runTurn(this._attacker, this._defender, e)) {
if (p.recordEnabled) {
var f = {
type: 1,
bID: t,
hID: this._defender.battleID,
skid: Number(e),
itemid: o,
shipo: !1,
r: this.turn
};
f.btInfo = h.btInfo;
var d = this.actions.length > 0 ? this.actions[this.actions.length - 1] : null;
this.actions.push(f);
if (d && 1 === d.type && d.btInfo.shipoed) {
f.shipo = !0;
d.type = 4;
f.lastSkillID = d.btInfo.skillID;
f.lastFeatID = d.btInfo.featID;
}
}
if (!s) {
this._attacker.partnerAction(1, 1);
this._defender.partnerAction(2, 1);
this._attacker.friendActionState = 0;
this._defender.friendActionState = 0;
this._attacker.isContestSucceed = -1;
this._attacker.friendActionType = [];
}
this.turnStart();
this.turnEnds();
} else this.play();
}
}
}
};
e.partnerCastSkill = function(t, e, o, i, r) {
void 0 === r && (r = !0);
var s = this.getPlayer(t), l = this.getOppPlayer(t);
if (!this.over) {
var c = [ 1921, 1922, 1923 ];
c.indexOf(Number(e)) >= 0 && r && (e = 1912);
if (1912 == e && r) if (l.hp.remaining <= .1 * l.hp.limit) e = 1921; else {
var u = [ 1922, 1923 ];
e = u[Math.floor(this.getRand() * u.length)];
}
if ((c = [ 1993, 1986, 1988, 2082, 2124, 2165 ]).indexOf(Number(e)) >= 0 && r) {
2082 != e && s.addSkillToCD(e);
e = s.attackSkillEquipped;
}
if (s.getSkillLv(e) <= 0 && !s.isCpCandidate(e)) console.log("======partnerCastSkill======没有这个技能======", e); else {
void 0 === o && (o = 0);
void 0 === i && (i = 0);
p.debug && console.log("partnerCastSkill>>>>>>>battleID:" + t + ", skillID:" + e + ", itemID:" + o);
if (s.battleID == t) {
var f = n.getSkill(e);
s.curSkillID = e;
f.itemID = o;
f.useMp = i;
s.useEmotion = i;
if (!o) {
var d = a.getItem(e, "skill");
if (d.Type1 >= 3) {
[ 3, 5, 7 ].indexOf(d.Type1) >= 0 && s.actionTypes.push(3);
l.isCopycat && l.copySkill(e);
} else if (e == s.attackSkillEquipped) {
s.actionTypes.push(4);
i && s.actionTypes.push(9);
}
}
if (f.runTurn(s, l, e)) {
if (p.recordEnabled) {
var g = {
type: 1,
bID: t,
hID: l.battleID,
skid: Number(e),
itemid: o,
shipo: !1,
r: this.turn
};
g.btInfo = f.btInfo;
var m = this.actions.length > 0 ? this.actions[this.actions.length - 1] : null;
this.actions.push(g);
if (m && 1 === m.type && m.btInfo.shipoed) {
g.shipo = !0;
m.type = 4;
g.lastSkillID = m.btInfo.skillID;
g.lastFeatID = m.btInfo.featID;
}
}
s.statusTakeEffect();
l.statusTakeEffect();
if (p.recordEnabled) {
var y = this.actions[this.actions.length - 1], v = h.getStatus(this.entityA, this.entityB);
y.fStartStatus = v;
}
this.play();
} else this.play();
}
}
}
};
e.escape = function(t) {
if (this.over) return !1;
var e = !1;
if (this._attacker.battleID == t) {
var o = (this._attacker.exp - this._defender.exp) / a.getConst("1"), i = this._attacker.escapeCh.finalValue + (this._attacker.shenfa.finalValue - this._defender.shenfa.finalValue) * a.getConst("8") + this._attacker.luckValue * a.getConst("9") + o;
e = this._defender.isFrozen || 100 * this.getRand() < i;
if (p.recordEnabled) {
var n = {
type: 0,
bID: t,
hID: this._defender.battleID,
r: this.turn
};
n.succeed = e;
this.actions.push(n);
}
if (e) {
if (this.isPartner) {
var r = this.getActingGrp(t);
r && r.length > 0 && (t = r[0].battleID);
}
this.dispatchRecord({
t: c.ESC,
d: [ t, e ]
});
this.gameOver(!0, t);
this.play();
} else {
this.dispatchRecord({
t: c.ESC,
d: [ t, e ]
});
this.turnStart();
this.turnEnds();
}
}
return e;
};
e.breathe = function(t) {
if (!this.over && this._attacker.battleID == t) {
this._attacker.friendAction();
var e = this._attacker.breathe();
this._attacker.actionTypes.push(5);
if (p.recordEnabled) {
var o = h.getStatus(this.entityA, this.entityB);
this.actions.push({
type: 3,
bID: t,
hID: this._defender.battleID,
pstatus: o,
hpHealed: e
});
this.dispatchRecord({
t: c.BREATHE,
d: [ this._attacker.battleID ]
});
}
this.turnStart();
this.turnEnds();
}
};
e.canUseItem = function(t, e) {
return t == this.attacker.battleID && this.attacker.getItemCD(e) <= 0;
};
e.concede = function(t) {
if (!this.over && this._attacker.battleID == t) {
this.over = !0;
var e = this.defender.battleID;
if (this.isPartner) {
var o = this.getOppGrp(t);
o && o.length > 0 && (e = o[0].battleID);
}
if (p.recordEnabled) {
this.dispatchRecord({
t: c.CONCEDE,
d: [ t ]
});
this.dispatchRecord({
t: c.WIN,
d: [ e ]
});
}
this.gameOver(!1, e);
}
};
e.usePotion = function(t, e) {
if (!this.over) {
p.debug && console.log("useitem>>>>>battleID:" + t + ", itemID:" + e);
if (!(this.attacker.getItemCD(e) > 0)) {
this.attacker.add2ItemCD(e);
this._attacker.friendAction();
var o = a.getItem(e, "item");
if (33 == o.Effect) for (var i = 1; o.hasOwnProperty("Property" + i); ++i) switch (o["Property" + i]) {
case 1:
this.attacker.heal(o["Data" + i], !0);
break;

case 2:
this.attacker.recoverMp(o["Data" + i], !0);
break;

case 3:
this.attacker.hp.limit < this.attacker.hp.finalValue && (this.attacker.hp.limit += o["Data" + i]);
break;

case 4:
this.attacker.hp.init();
this.attacker.mp.init();
break;

case 5:
var n = o["Data" + i];
this.attacker.setSkill(n, 1, 0, !0);
this.castSkill(this.attacker.battleID, n, e);
} else if (24 == o.Effect) {
var r = o.Data1;
this.attacker.setSkill(r, 1, 0, !0);
this.castSkill(this._attacker.battleID, r, e);
} else {
switch (o.Effect) {
case 2:
this.attacker.heal(o.Data1, !0);
break;

case 3:
this.attacker.recoverMp(o.Data1, !0);
break;

case 6:
this.attacker.hp.limit += o.Data1;
break;

case 23:
this.attacker.hp.init();
this.attacker.mp.init();
break;

case 25:
this.attacker.heal(o.Data1, !0);
this.attacker.recoverMp(o.Data2, !0);
}
if (p.recordEnabled) {
this.dispatchRecord({
t: c.USE_POTION,
d: [ t, e ]
});
var s = h.getStatus(this.entityA, this.entityB), l = {
type: 2,
bID: t,
hID: this._defender.battleID,
pstatus: s,
r: this.turn,
itemid: e
};
this.actions.push(l);
}
this.turnStart();
this.turnEnds();
}
}
}
};
e.autoAction = function(t) {
this.over || this._attacker.battleID == t && this._attacker.action();
};
e.checkFrozen = function() {
var t = this._attacker.isFrozen || this._attacker.forbidden;
this._attacker.isFrozen && this.dispatchRecord({
t: c.FROZEN,
d: [ this._attacker.battleID ]
});
return t;
};
e.HandleTurnData = function() {
var t = 0;
if (this.isPartner) {
for (var e = 0; e < this.entityAs.length; e++) {
var o = this.entityAs[e];
if (!(this.entityADeads.indexOf(o) >= 0)) {
var i = [], n = [];
if (o.isDead && o == this.entityA) {
if (o.isPartner) {
var a = o.getStateByEffectType(302);
a && (i = a.dataN);
(a = o.getStateByEffectType(309)) && (n = a.dataN);
}
o.processDead() && this.dispatchRecord({
t: c.REBIRTH,
d: [ o.battleID ]
});
if (o.isDead) {
this.entityADeads.push(o);
if (this.entityADeads.length != this.entityAs.length) {
if (e + 1 == this.entityAs.length) for (var s = e; s >= 0; s--) {
var l = this.entityAs[s];
if (!l.isDead) {
this.entityA = l;
break;
}
} else this.entityA = this.entityAs[e + 1];
this.entityA.itemCds = o.itemCds;
this.entityA.turn = o.turn;
var u = o.getSkillCDLeft(o.partnerSkillId);
u > 0 ? this.entityA.usID2CD[o.partnerSkillId] = u : delete this.entityA.usID2CD[o.partnerSkillId];
if (o.isPartner) {
if (i.length > 0) for (var f = 0; f < i.length; f++) {
var d = r.createStatusEffect(i[f], this.entityA, this.entityB, 0);
this.entityB.addStatusAtOnce(d);
this.dispatchRecord({
t: c.STATES,
d: [ this.entityB.battleID, i[f] ]
});
}
if (n.length > 0) for (var g = 0; g < n.length; g++) {
d = r.createStatusEffect(n[g], this.entityA, this.entityA, 0);
this.entityA.addStatusAtOnce(d);
this.dispatchRecord({
t: c.STATES,
d: [ this.entityA.battleID, n[g] ]
});
}
}
this.shareBuff(o, this.entityA);
this.entityA.opponent = this.entityB;
this.entityB.opponent = this.entityA;
o == this.attacker ? this.attacker = this.entityA : this.defender = this.entityA;
if (this.entityA.isPartner && 0 == this.entityA.frequency && 1 == this.entityADeads.length) {
this.entityA.isDead = !0;
this.entityADeads.push(this.entityA);
break;
}
if (p.recordEnabled) {
this.dispatchRecord({
t: c.SWITCH_PLAYER,
d: [ o.battleID, this.entityA.battleID ]
});
var m = h.getStatus(this.entityA, this.entityB), y = this.defender.battleID;
o.battleID == y && (y = this.attacker.battleID);
var v = {
type: 6,
bID: o.battleID,
newbID: this.entityA.battleID,
hID: y,
pstatus: m,
r: this.turn
};
this.actions.push(v);
}
if (this.entityA.isPartner) {
this.entityA.fight_round = this.entityA.constFight_round;
if (1 == this.entityADeads.length) {
var _ = this.entityA.getStateByEffectType(305);
_ && this.entityA.partnerUltAttack(_.dataN[0]);
if (_ = this.entityA.getStateByEffectType(307)) {
this.entityA.isDead = !0;
this.entityADeads.push(this.entityA);
}
}
}
}
}
}
}
}
for (var S = 0; S < this.entityBs.length; S++) {
var M = this.entityBs[S];
if (!(this.entityBDeads.indexOf(M) >= 0)) {
var I = [], E = [];
if (M.isDead && M == this.entityB) {
if (M.isPartner) {
var T = M.getStateByEffectType(302);
T && (I = T.dataN);
(T = M.getStateByEffectType(309)) && (E = T.dataN);
}
M.processDead() && this.dispatchRecord({
t: c.REBIRTH,
d: [ M.battleID ]
});
if (M.isDead) {
this.entityBDeads.push(M);
if (this.entityBDeads.length != this.entityBs.length) {
if (S + 1 == this.entityBs.length) for (var b = S; b >= 0; b--) {
var C = this.entityBs[b];
if (!C.isDead) {
C.turn = this.entityB.turn;
this.entityB = C;
break;
}
} else {
this.entityBs[S + 1].turn = this.entityB.turn;
this.entityB = this.entityBs[S + 1];
}
this.entityB.itemCds = M.itemCds;
this.entityB.turn = M.turn;
var A = M.getSkillCDLeft(M.partnerSkillId);
A > 0 ? this.entityB.usID2CD[M.partnerSkillId] = A : delete this.entityB.usID2CD[M.partnerSkillId];
if (M.isPartner) {
if (I.length > 0) for (var k = 0; k < I.length; k++) {
d = r.createStatusEffect(I[k], this.entityB, this.entityA, 0);
this.entityA.addStatusAtOnce(d);
this.dispatchRecord({
t: c.STATES,
d: [ this.entityA.battleID, I[k] ]
});
}
if (E.length > 0) for (var N = 0; N < E.length; N++) {
d = r.createStatusEffect(E[N], this.entityB, this.entityB, 0);
this.entityB.addStatusAtOnce(d);
this.dispatchRecord({
t: c.STATES,
d: [ this.entityB.battleID, E[N] ]
});
}
}
this.shareBuff(M, this.entityB);
this.entityA.opponent = this.entityB;
this.entityB.opponent = this.entityA;
M == this.attacker ? this.attacker = this.entityB : this.defender = this.entityB;
if (this.entityB.isPartner && 0 == this.entityB.frequency && 1 == this.entityBDeads.length) {
this.entityB.isDead = !0;
this.entityBDeads.push(this.entityB);
break;
}
if (p.recordEnabled) {
var R = h.getStatus(this.entityA, this.entityB), D = this.defender.battleID;
M.battleID == D && (D = this.attacker.battleID);
var P = {
type: 6,
bID: M.battleID,
newbID: this.entityB.battleID,
hID: D,
pstatus: R,
r: this.turn
};
this.actions.push(P);
}
if (this.entityB.isPartner) {
this.entityB.fight_round = this.entityB.constFight_round;
if (1 == this.entityBDeads.length) {
var O = this.entityB.getStateByEffectType(305);
O && this.entityB.partnerUltAttack(O.dataN[0]);
if (O = this.entityB.getStateByEffectType(307)) {
this.entityB.isDead = !0;
this.entityBDeads.push(this.entityB);
}
}
}
}
}
}
}
}
if (this.entityADeads.length == this.entityAs.length || this.entityBDeads.length == this.entityBs.length) {
t = 0;
t = this.entityADeads.length == this.entityAs.length ? this.entityBs[0].battleID : this.entityBDeads.length == this.entityBs.length ? this.entityAs[0].battleID : this.goFirst;
this.dispatchRecord({
t: c.WIN,
d: [ t ]
});
this.gameOver(!1, t);
}
} else {
this._entityA.isDead && this._entityA.processDead() && this.dispatchRecord({
t: c.REBIRTH,
d: [ this._entityA.battleID ]
});
this._entityB.isDead && this._entityB.processDead() && this.dispatchRecord({
t: c.REBIRTH,
d: [ this._entityB.battleID ]
});
if (this._entityA.isDead || this._entityB.isDead) {
t = 0;
t = this._entityB.isDead ? this.entityA.isDead ? this.goFirst : this._entityA.battleID : this._entityB.battleID;
this.dispatchRecord({
t: c.WIN,
d: [ t ]
});
this.gameOver(!1, t);
}
}
this.play();
};
e.HandlePartnerTurnData = function() {
var t = !1, e = [], o = !1, i = [];
if (this._attacker.isPartner) {
var n = this.getDeadGrp(this._attacker.battleID), r = this.getActingGrp(this._attacker.battleID);
if (this._attacker.fight_round <= 0 && this._attacker.frequency > 0) if (1 == n.length) t = !0; else for (var a = 0; a < r.length; ++a) if (r[a] != this._attacker) {
this._attacker.switchCD = 0;
r[a].switchCD = 0;
e.push(this._attacker.battleID);
e.push(r[a].battleID);
break;
}
}
if (this._defender.isPartner) {
var s = this.getDeadGrp(this._defender.battleID), l = this.getActingGrp(this._defender.battleID);
if (this._defender.fight_round <= 0 && this._defender.frequency > 0) if (1 == s.length) o = !0; else for (var c = 0; c < l.length; ++c) if (l[c] != this._defender) {
this._defender.switchCD = 0;
l[c].switchCD = 0;
i.push(this._defender.battleID);
i.push(l[c].battleID);
break;
}
}
if (t && t == o) this._attacker.hp.remaining > this._defender.hp.remaining && (this._defender.isDead = !0); else {
t && (this._attacker.isDead = !0);
o && (this._defender.isDead = !0);
}
e.length > 0 && this.switchPlayerTow(e[0], e[1], !0);
i.length > 0 && this.switchPlayerTow(i[0], i[1], !0);
};
e.gameOver = function(t, e) {
this.over = !0;
this.esced = t;
this.finTarget = e;
};
e.changeTurns = function() {
var t = this.attacker;
this.attacker = this._defender;
this.defender = t;
};
e.updateTurns = function() {
++this._turn;
};
e.turnStart = function() {
this._attacker.updateTurnStart();
if (p.recordEnabled) {
var t = this.actions[this.actions.length - 1], e = h.getStatus(this.entityA, this.entityB);
t.fStartStatus = e;
}
};
e.turnEnds = function() {
if (this._attacker.continuousAtkSkillId) this._attacker.statusTakeEffect(); else {
this._attacker.turn++;
this._attacker.updateTurn();
this._defender.oppTurnUpdate();
var t = this._attacker, e = this._attacker.battleID;
e.indexOf("#") < 0 && (t = this.getPlayer(e + "#" + t.partner2Id));
t && t.switchCD--;
this._attacker.isPartner && this._attacker.fight_round--;
if (this._attacker.turn == this._defender.turn) {
this.updateTurns();
this._attacker.isSubHp = {};
this._defender.isSubHp = {};
this._attacker.ef278StateAdd = {};
this._defender.ef278StateAdd = {};
}
}
this.defender.beforeOperate(this.attacker);
this.HandlePartnerTurnData();
this.HandleTurnData();
if (p.recordEnabled) {
var o = this.actions[this.actions.length - 1], i = h.getStatus(this.entityA, this.entityB);
o.fStatus = i;
}
this.getDotInfos();
this.getEventInfos();
this.outwit = !1;
this._attacker.curSkillID = 0;
this._attacker.targetIDs = [];
this._attacker.actionTypes = [];
this._defender.actionTypes = [];
for (var n in this._attacker.skillID2MModelIDRemove) if (0 == this._attacker.skillID2MModelIDRemove[n] && 1097 != Number(n)) {
delete this._attacker.skillID2MModelID[n];
delete this._attacker.skillID2MModelIDRemove[n];
}
this._attacker.generalAttackNum = 0;
this._attacker.useEmotion = !1;
this._defender.specialTestParrySkillID = {};
if (this._attacker.continuousAtkSkillId) {
var r = this._attacker.continuousAtkSkillId;
this._attacker.updateCD(r, this._attacker.getSkillCDLeft(r));
this._attacker.continuousAtkSkillId = 0;
this.useUltimateSkill(this._attacker.battleID, r);
} else {
this.changeTurns();
this.dispatchRecord({
t: c.RC_INFO
});
this.attackerCheck();
}
};
e.attackerCheck = function() {
if (!this.over) if (this._attacker.specialShipoActionState) this._attacker.specialShipoAction(); else if (this.checkFrozen()) {
if (p.recordEnabled) {
var t = {
type: 4,
bID: this._attacker.battleID,
hID: this._defender.battleID,
r: this.turn
};
this.actions.push(t);
}
this.turnStart();
this.turnEnds();
} else this._attacker.shipoActionState ? this._attacker.shipoAction() : this._attacker.emotionActionState ? this._attacker.emotionAction() : this._attacker.auto && this._attacker.action();
};
e.switchPlayer = function(t, e, o) {
void 0 === o && (o = !1);
var i = this.getPlayer(t), n = this.getPlayer(e);
if (i && n && i != n && i.switchCD <= 0 && n.switchCD <= 0) {
i.switchCD = i.constSwitchCD;
n.switchCD = n.constSwitchCD;
n.itemCds = i.itemCds;
n.turn = i.turn;
if (n.isPartner) {
n.frequency--;
n.fight_round = n.constFight_round;
if (n.frequency < 0) return !1;
}
var a = i.getSkillCDLeft(i.partnerSkillId);
a > 0 ? n.usID2CD[i.partnerSkillId] = a : delete n.usID2CD[i.partnerSkillId];
this.shareBuff(i, n);
if (i == this.entityA) {
this.entityA = n;
if (!o) {
var s = n.getStateByEffectType(301);
if (s) for (var l = 0; l < s.dataN.length; l++) {
var u = r.createStatusEffect(s.dataN[l], this.entityA, this.entityB, 0);
this.entityB.addStatusAtOnce(u);
this.dispatchRecord({
t: c.STATES,
d: [ this.entityB.battleID, s.dataN[l] ]
});
}
if (s = i.getStateByEffectType(302)) for (var f = 0; f < s.dataN.length; f++) {
u = r.createStatusEffect(s.dataN[f], this.entityA, this.entityB, 0);
this.entityB.addStatusAtOnce(u);
this.dispatchRecord({
t: c.STATES,
d: [ this.entityB.battleID, s.dataN[f] ]
});
}
}
} else {
this.entityB = n;
if (!o) {
var d = n.getStateByEffectType(301);
if (d) for (var g = 0; g < d.dataN.length; g++) {
u = r.createStatusEffect(d.dataN[g], this.entityB, this.entityA, 0);
this.entityA.addStatusAtOnce(u);
this.dispatchRecord({
t: c.STATES,
d: [ this.entityA.battleID, d.dataN[g] ]
});
}
if (d = i.getStateByEffectType(302)) for (var m = 0; m < d.dataN.length; m++) {
u = r.createStatusEffect(d.dataN[m], this.entityB, this.entityA, 0);
this.entityA.addStatusAtOnce(u);
this.dispatchRecord({
t: c.STATES,
d: [ this.entityA.battleID, d.dataN[m] ]
});
}
}
}
if (!o) {
var y = n.getStateByEffectType(308);
if (y) for (var v = 0; v < y.dataN.length; v++) {
u = r.createStatusEffect(y.dataN[v], i, i, 0);
i.addStatusAtOnce(u);
this.dispatchRecord({
t: c.STATES,
d: [ i.battleID, y.dataN[v] ]
});
}
if (y = i.getStateByEffectType(309)) for (var _ = 0; _ < y.dataN.length; _++) {
u = r.createStatusEffect(y.dataN[_], n, n, 0);
n.addStatusAtOnce(u);
this.dispatchRecord({
t: c.STATES,
d: [ n.battleID, y.dataN[_] ]
});
}
}
i == this.attacker ? this.attacker = n : this.defender = n;
this.entityA.opponent = this.entityB;
this.entityB.opponent = this.entityA;
var S = null;
!o && i.isPartner && (S = i.getStateByEffectType(306)) && i.partnerUltAttack(S.dataN[0]);
if (p.recordEnabled) {
this.dispatchRecord({
t: c.SWITCH_PLAYER,
d: [ i.battleID, n.battleID ]
});
var M = h.getStatus(this.entityA, this.entityB), I = {
type: 6,
bID: i.battleID,
newbID: n.battleID,
hID: this.defender.battleID,
pstatus: M,
r: this.turn
};
this.actions.push(I);
}
this.play();
if (!o && n.isPartner) {
(S = n.getStateByEffectType(305)) && n.partnerUltAttack(S.dataN[0]);
if (S = n.getStateByEffectType(307)) {
i.switchCD = i.constSwitchCD;
n.switchCD = n.constSwitchCD;
i.itemCds = n.itemCds;
i.turn = n.turn;
n == this.entityA ? this.entityA = i : this.entityB = i;
n == this.attacker ? this.attacker = i : this.defender = i;
this.entityA.opponent = this.entityB;
this.entityB.opponent = this.entityA;
n.removeStatusEffect(S);
if (p.recordEnabled) {
this.dispatchRecord({
t: c.SWITCH_PLAYER,
d: [ n.battleID, i.battleID ]
});
var E = h.getStatus(this.entityA, this.entityB), T = {
type: 6,
bID: n.battleID,
newbID: i.battleID,
hID: this.defender.battleID,
pstatus: E,
r: this.turn
};
this.actions.push(T);
}
this.play();
this.turnStart();
this.turnEnds();
}
}
return !0;
}
return !1;
};
e.switchPlayerTow = function(t, e, o) {
void 0 === o && (o = !1);
var i = this.getPlayer(t), n = this.getPlayer(e);
if (i && n && i != n) {
i.switchCD = i.constSwitchCD;
n.switchCD = n.constSwitchCD;
n.itemCds = i.itemCds;
n.turn = i.turn;
var a = i.getSkillCDLeft(i.partnerSkillId);
a > 0 ? n.usID2CD[i.partnerSkillId] = a : delete n.usID2CD[i.partnerSkillId];
i == this.entityA ? this.entityA = n : this.entityB = n;
i == this.attacker ? this.attacker = n : this.defender = n;
if (o) {
var s = i.getStateByEffectType(309);
if (s) for (var l = 0; l < s.dataN.length; l++) {
var u = r.createStatusEffect(s.dataN[l], n, n, 0);
n.addStatusAtOnce(u);
this.dispatchRecord({
t: c.STATES,
d: [ n.battleID, s.dataN[l] ]
});
}
}
this.entityA.opponent = this.entityB;
this.entityB.opponent = this.entityA;
if (p.recordEnabled) {
this.dispatchRecord({
t: c.SWITCH_PLAYER,
d: [ i.battleID, n.battleID ]
});
var f = h.getStatus(this.entityA, this.entityB), d = this.defender.battleID;
t == d && (d = this.attacker.battleID);
var g = {
type: 6,
bID: i.battleID,
newbID: n.battleID,
hID: d,
pstatus: f,
r: this.turn
};
this.actions.push(g);
}
this.play();
return !0;
}
return !1;
};
e.dispatchRecord = function(t) {
p.recordEnabled && this.eventBus.dispatch("record", t);
};
e.shareBuff = function(t, e) {
for (var o = e.statusEffects.begin(); o.data; ) 4 == (i = o.data).TargetType ? e.removeStatusEffect(i) : o.next();
for (o = t.statusEffects.begin(); o.data; ) {
var i;
if (4 == (i = o.data).TargetType) {
var n = r.createStatusEffect(i.id, e, e, i.pSkillID);
e.addStatusAtOnce(n);
n.numOverlap = i.numOverlap;
n.round = i.round;
n.TargetType = i.TargetType;
t.removeStatusEffect(i);
} else o.next();
}
};
e.getPlayer = function(t) {
if (!this.isPartner) return this._entityA.battleID == t ? this._entityA : this._entityB;
for (var e = 0; e < this.entityAs.length; e++) {
var o = this.entityAs[e];
if (o.battleID == t) return o;
}
for (var i = 0; i < this.entityBs.length; i++) {
var n = this.entityBs[i];
if (n.battleID == t) return n;
}
return null;
};
e.getOppPlayer = function(t) {
return this._entityA.battleID == t ? this._entityB : this._entityA;
};
e.getOppGrp = function(t) {
for (var e = 0; e < this.entityAs.length; e++) if (this.entityAs[e].battleID == t) return this.entityBs;
for (var o = 0; o < this.entityBs.length; o++) if (this.entityBs[o].battleID == t) return this.entityAs;
return [];
};
e.getActingGrp = function(t) {
for (var e = 0; e < this.entityAs.length; e++) if (this.entityAs[e].battleID == t) return this.entityAs;
for (var o = 0; o < this.entityBs.length; o++) if (this.entityBs[o].battleID == t) return this.entityBs;
return [];
};
e.getDeadGrp = function(t) {
for (var e = 0; e < this.entityAs.length; e++) if (this.entityAs[e].battleID == t) return this.entityADeads;
for (var o = 0; o < this.entityBs.length; o++) if (this.entityBs[o].battleID == t) return this.entityBDeads;
return [];
};
e.searchOtherTarget = function(t) {
return t;
};
e.searchSelfTarget = function(t) {
return t;
};
e.getLastRecord = function() {
var t = this.actions.length;
return t > 0 ? this.actions[t - 1] : null;
};
e.addDotInfo = function(t) {
if (t) {
var e = {
bID: t.target.battleID,
dmg: t.dmg
};
this.dotInfos.push(e);
}
};
e.getDotInfos = function() {
var t = this.getLastRecord();
if (t) {
t.hasOwnProperty("dotInfos") || (t.dotInfos = []);
t.dotInfos = this.dotInfos;
this.dotInfos = [];
}
};
e.addEventInfos = function(t) {
t && this.eventInfos.push(t);
};
e.getEventInfos = function() {
var t = this.getLastRecord();
if (t) {
t.hasOwnProperty("eventInfos") || (t.eventInfos = []);
t.eventInfos = this.eventInfos;
this.eventInfos = [];
}
};
e.play = function() {
if (p.debug) {
var t = function(t) {
var e = {
id: t.battleID,
hp: t.hp.remaining,
hpLimit: t.hp.limit,
hpFinal: t.hp.finalValue,
mp: t.mp.remaining,
mplimit: t.mp.finalValue,
"臂力": t.strength.finalValue,
"身法": t.shenfa.finalValue,
"根骨": t.gengu.finalValue,
"悟性": t.perception.finalValue,
"命中": t.hitChance.finalValue,
"闪避": t.dodge.finalValue,
"攻击": t.attack.finalValue,
"防御": t.defense.finalValue,
"经验": t.exp,
"年龄": t.age.finalValue,
"逃跑": t.escapeCh.finalValue,
sex: t.sex,
"善恶": t.evilness,
"内伤抵抗": t.neishangResistance.finalValue,
"破防": t.penetration.finalValue,
"最终伤害加成": t.fdmgBonus.finalValue,
"最终攻击加成": t.finalAtkBonus.finalValue,
"12号属性最终伤害减免": t.finalDmgRd.finalValue,
"49号属性最终伤害减免": t.finalDmgRd2.finalValue,
"51号属性": t.counterAtkDmgMultiplier.finalValue,
"内伤几率": t.neishCh.finalValue,
"格挡": t.parryCh.finalValue,
"反击增益": t.counterAttackBonus.finalValue,
"佛法值": t.dharma.finalValue,
"状态抵抗": t.nerfResistCh.finalValue,
"缴械抵抗": t.disarmedResistance.finalValue,
"破招": t.pozhao.finalValue,
"身材值": t.numStuffed,
"护盾值": t.sd.remaining,
"银两": t.coins,
"定身": t.isFrozen,
"操作": t.inTurn,
"回合": t.turn
};
console.log(JSON.stringify(e));
};
console.log("----------------------------------");
t(this._attacker);
t(this._defender);
console.log("----------------------------------");
}
};
i(t, [ {
key: "defender",
get: function() {
return this._defender;
},
set: function(t) {
this._defender = t;
this._defender.inTurn = !1;
}
}, {
key: "attacker",
get: function() {
return this._attacker;
},
set: function(t) {
this._attacker = t;
this._attacker.inTurn = !0;
}
}, {
key: "entityA",
get: function() {
return this._entityA;
},
set: function(t) {
this._entityA = t;
}
}, {
key: "entityB",
get: function() {
return this._entityB;
},
set: function(t) {
this._entityB = t;
}
}, {
key: "turn",
get: function() {
return this._turn;
},
set: function(t) {
this._turn = t;
}
} ]);
return t;
}();
e.exports = u;
cc._RF.pop();
}, {
"./BattleInfoRecorder": "BattleInfoRecorder",
"./ConfigMgr": "ConfigMgr",
"./Flags": "Flags",
"./battleinfo/RecordTypes": "RecordTypes",
"./pcg-random": "pcg-random",
"./skills/SkillFactory": "SkillFactory",
"./statuseffects/StatusEffectFactory": "StatusEffectFactory",
"./utils/EventBus": "EventBus"
} ],