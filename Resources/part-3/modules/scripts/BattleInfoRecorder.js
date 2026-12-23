BattleInfoRecorder: [ function(t, e) {
"use strict";
cc._RF.push(e, "dacf5dnHGJF0Zut01qigWK4", "BattleInfoRecorder");
t("./battleinfo/AnimInfo");
var o = t("./ConfigMgr"), i = t("./Flags"), n = function() {
function t() {}
t.getStatus = function(t, e, o) {
void 0 === o && (o = !0);
if (!i.recordEnabled) return null;
var n = t, r = e, a = [], s = [], l = [], c = [];
this.findBuffs(a, s, n);
this.findBuffs(l, c, r);
var p = n.spell67Dmg, h = r.spell67Dmg;
return {
aID: t.battleID,
bID: e.battleID,
playerInfos: [ n.hp.remaining, n.hp.limit, n.hp.finalValue, r.hp.remaining, r.hp.limit, r.hp.finalValue, n.mp.remaining, r.mp.remaining, n.sd.remaining, r.sd.remaining, n.emotion.remaining, r.emotion.remaining ],
buffs: o ? [ a, l, s, c ] : [],
aUnarmed: n.unarmed > 0,
bUnarmed: r.unarmed > 0,
aFrozen: n.isFrozen > 0,
bFrozen: r.isFrozen > 0,
aSpell67Dmg: p,
bspell67Dmg: h
};
};
t.findBuffs = function(t, e, i) {
for (var n = i.statusEffects.begin(); n.data; ) {
if (0 != (s = n.data).id && (l = o.getItem(s.id, "buff")).Name) {
var r = {};
r.id = s.id;
r.rl = s.roundLeft;
r.ovrlp = l.diejia ? s.numOverlap : 0;
r.dj = l.diejia > 0;
if (s.isOverlap) {
r.ovrlp = s.numOverlap;
r.dj = !0;
}
270 == l.Effect ? r.dmgHp234x = s.target.dmgHp234x[0] : 247 == l.Effect && (r.dmgHp234x = s.S);
if (s.numRounds > 0) {
1 == l.Type && s.numOverlap > 0 && e.push(r);
2 == l.Type && s.numOverlap > 0 && t.push(r);
} else if (89 == l.Effect && 2 == l.Type && s.numOverlap > 0) {
r.cj = !0;
t.push(r);
}
}
n.next();
}
for (var a = i.pendingStatusEffects.length - 1; a >= 0; --a) {
var s;
if (0 != (s = i.pendingStatusEffects[a]).id) {
var l;
if ((l = o.getItem(s.id, "buff")).Name && s.numRounds > 0) {
1 == l.Type && this.processPendingSE(s, e);
2 == l.Type && this.processPendingSE(s, t);
}
}
}
};
t.processPendingSE = function(t, e) {
for (var i = -1, n = 0; n < e.length; ++n) if (e[n].id == t.id) {
i = n;
break;
}
var r = o.getItem(t.id, "buff");
if (i >= 0) {
var a = e[i];
a.rl = t.roundLeft;
if (r.diejia) {
a.ovrlp += t.numOverlap;
a.ovrlp > t.maxNumOverlap && (a.ovrlp = t.maxNumOverlap);
}
} else {
var s = {};
s.id = t.id;
s.rl = t.roundLeft;
s.ovrlp = r.diejia ? t.numOverlap : 0;
s.dj = r.diejia > 0;
if (t.isOverlap) {
s.ovrlp = t.numOverlap;
s.dj = !0;
}
270 == r.Effect ? s.dmgHp234x = t.target.dmgHp234x[0] : 247 == r.Effect ? s.dmgHp234x = t.S : 89 == r.Effect && (s.cj = !0);
e.push(s);
}
};
return t;
}();
e.exports = n;
cc._RF.pop();
}, {
"./ConfigMgr": "ConfigMgr",
"./Flags": "Flags",
"./battleinfo/AnimInfo": "AnimInfo"
} ],