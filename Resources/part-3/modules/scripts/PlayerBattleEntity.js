PlayerBattleEntity: [ function(t, e) {
"use strict";
cc._RF.push(e, "6554fJvrFRCarEFbININj22", "PlayerBattleEntity");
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
var n = t("./BattleEntity"), r = t("./ConfigMgr"), a = t("./MathUtils"), s = function(t) {
o(e, t);
function e() {
var e;
(e = t.call(this) || this).numStuffed = 0;
e.numDeaths = 0;
e.appearID = 0;
e.curAge = 0;
e.type = 1;
e.titleID = 0;
e.customAIs = null;
e.pvpType = 0;
e.isPartner = !1;
return e;
}
var i = e.prototype;
i.getSkillLv = function(t) {
if (this.skillID2Level.hasOwnProperty(t)) {
var e = this.skillID2Level[t];
if (9 == t) return e;
var o = Math.floor(this.getMaxBasicSkLv() + .1 * this.perception.baseValue + .01 * (this.skillID2Level[9] ? this.skillID2Level[9] : 0));
e > 600 && (e = 600);
return Math.min(e, o) + this.getSkillLvBonus(t);
}
return 0;
};
i.setTitle = function(t) {
this.titleID && (e = r.getItem(this.titleID, "player_title")) && e.ispassive && 1 == e.effect[0] && this.detachPassiveSkill(e.effect[1]);
this.titleID = t;
if (this.titleID) {
var e;
(e = r.getItem(this.titleID, "player_title")) && (e.ispassive && 1 == e.effect[0] ? this.attachPassiveSkill(e.effect[1]) : 3 == e.effect[0] && this.pvpType && this.initBuffs.indexOf(e.effect[1]) < 0 && this.initBuffs.push(e.effect[1]));
}
};
i.appearanceScore = function() {
return a.appearanceScore(this.baseGengu, this.numDeaths, this.appearBase);
};
i.getAppearance = function() {
return a.calAppearance(this.baseGengu, this.numDeaths, this.appearBase);
};
i.getBodyType = function() {
return a.calBody(this.numStuffed);
};
i.getTotalLook = function() {
return this.getAppearance() + this.getBodyType();
};
i.customAction = function() {
var t = !1;
t: for (var e = 0; e < this.customAIs.length; ++e) {
var o = this.customAIs[e], i = o.c, n = 0 == i[0] ? this : this.opponent, a = i[1], s = r.getItem(a, "aiset"), l = !1;
switch (a) {
case 1:
var c = (h = s.details.split("|"))[i[2]], p = n.hp.remaining / n.hp.finalValue * 100;
h = c.split(",");
l = this.checkCondition(p, parseInt(h[0]), parseInt(h[1]));
break;

case 2:
c = (h = s.details.split("|"))[i[2]], p = n.mp.remaining / n.mp.finalValue * 100;
h = c.split(",");
l = this.checkCondition(p, parseInt(h[0]), parseInt(h[1]));
break;

case 3:
var h = s.details.split("|"), u = i[2];
h = (c = h[i[3]]).split(",");
var f = n.getStateByEffectID(u);
l = f && this.checkCondition(f.numOverlap, parseInt(h[0]), parseInt(h[1]));
break;

case 4:
h = (c = (h = s.details.split("|"))[i[2]]).split(",");
l = this.checkCondition(this._battleSystem.turn + 1, parseInt(h[0]), parseInt(h[1]));
break;

case 5:
for (var d = n.statusEffects.begin(); d.data; ) {
var g = d.data;
if (g.isTemporary && 1 == r.getItem(g.id, "buff").Type) {
l = !0;
break;
}
d.next();
}
break;

default:
l = !0;
}
if (l) {
var m = o.a;
switch (m[0]) {
case 2:
if (this.notBeginBreathe() || this.hasEffectType(238) || this.mp.remaining <= 0 || this.aiCdDic[e] && this.aiCdDic[e] > 0) continue t;
this.beginBreathe();
this.aiCdDic[e] = parseInt(m[1]);
t = !0;
break;

case 3:
var y = this.getAvailableSkill();
if (r.getItem(this.attackSkillEquipped, "skill").Cost > 0 && this.isMpAvailable(y)) {
this.normAttack(!0);
t = !0;
}
break;

default:
var v = m[1], _ = this.getCurrentUltimateSkills(), S = this.getSkill(v);
if (S && (!this.sealed || S.get("SpecialCast")[0]) && _.indexOf(v) >= 0 && this.isMpAvailable(v) && this.isUltimateSkillAvailable(v)) {
this.ultAttack(v);
t = !0;
}
}
if (t) break t;
}
}
t || this.normAttack();
};
i.checkCondition = function(t, e, o) {
switch (e) {
case 1:
return t > o;

case 2:
return t < o;

case 3:
return t >= o;

default:
return t <= o;
}
};
i.action = function() {
if (1 !== this.aiType) if (this.customAIs && this.customAIs.length > 0) this.customAction(); else {
var t = !1, e = this.getCurrentUltimateSkills();
if (e) {
e.sort(function(t, e) {
var o = r.getItem(t, "ai_player"), i = r.getItem(e, "ai_player");
return !o && i ? 1 : o && !i ? -1 : o || i ? o.order < i.order ? -1 : 1 : t < e ? -1 : t > e ? 1 : 0;
});
for (var o = [ 1921, 1922, 1923 ], i = 0; i < e.length; ++i) {
var n = e[i];
if (!(o.indexOf(n) >= 0 && e.indexOf(1912) < 0)) {
var a = this.getSkill(n);
if ((!this.isCreature || 0 == a.get("summon")) && (!this.sealed || a.get("SpecialCast")[0])) {
var s = !0;
if (!this.isCopiedSkill(n)) {
var l = r.getItem(n, "skill_condition");
if (l && l.usecondition.length > 0) {
l.usecondition[0];
this.getSkillLv(l.usecondition[1]) < l.usecondition[2] && (s = !1);
}
}
if (s && !(this.aiCdDic.hasOwnProperty(n) && this.aiCdDic[n] > 0)) {
var c = r.getItem(n, "ai_player");
if (this.isMpAvailable(n) && this.isUltimateSkillAvailable(n)) {
var p = !1;
if (c) for (var h = c.condition.split("|"), u = 0; u < h.length; ++u) {
for (var f = h[u].split(","), d = !0, g = 0; g < f.length; ++g) {
var m = f[g].split(":"), y = parseInt(m[1]), v = !1;
switch (parseInt(m[0])) {
case 1:
v = this.hp.remaining / this.hp.finalValue * 100 <= y;
break;

case 2:
v = this.hp.remaining / this.hp.finalValue * 100 > y;
break;

case 3:
v = this.opponent.hp.remaining / this.opponent.hp.finalValue * 100 <= y;
break;

case 4:
v = this.opponent.hp.remaining / this.opponent.hp.finalValue * 100 > y;
break;

case 5:
v = this.mp.remaining / this.mp.limit * 100 <= y;
break;

case 6:
for (var _ = this.statusEffects.begin(); _.data; ) {
if (1 == r.getItem(_.data.id, "buff").Type) {
v = !0;
break;
}
_.next();
}
break;

case 7:
v = this.opponent.hasEffectID(y);
break;

case 8:
v = this._battleSystem.turn >= y;
break;

case 9:
v = 0 === y ? this.opponent.mp.limit > this.mp.limit : this.opponent.mp.limit <= this.mp.limit;
break;

case 10:
v = 0 === y ? 1 == this.opponent.sex : 1 === y ? 0 == this.opponent.sex : 2 == this.opponent.sex;
break;

case 11:
v = 0 === y ? this.opponent.getTotalLook() > this.getTotalLook() : this.opponent.getTotalLook() <= this.getTotalLook();
break;

case 12:
v = 0 === y ? this.opponent.shenfa.finalValue > this.shenfa.finalValue : this.opponent.shenfa.finalValue <= this.shenfa.finalValue;
break;

case 13:
this.getStNumLayers(y) >= parseInt(m[2]) && (v = !0);
break;

case 14:
this.opponent.getStNumLayers(y) >= parseInt(m[2]) && (v = !0);
break;

default:
v = !0;
}
if (!v) {
d = !1;
break;
}
}
if (d) {
p = !0;
break;
}
} else p = !0;
if (p) {
this.ultAttack(n);
this.aiCdDic[n] = c ? c.interval : 0;
t = !0;
break;
}
}
}
}
}
}
}
t || (this.hp.remaining / this.hp.limit * 100 < 40 && this.mp.remaining / this.mp.limit * 100 >= 20 && !this.hasEffectType(238) && !this.notBeginBreathe() ? this.beginBreathe() : this.normAttack());
} else this.rudeAction();
};
return e;
}(n);
e.exports = s;
cc._RF.pop();
}, {
"./BattleEntity": "BattleEntity",
"./ConfigMgr": "ConfigMgr",
"./MathUtils": "MathUtils"
} ],