BtInfoRecorder: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "905a1Nh6vpINqKAXfJkjHQt", "BtInfoRecorder");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.BtInfoRecorder = void 0;
var i = t("../../../gameconfigs/CFMgr"), n = t("../../../gameconfigs/LangMgr"), r = function() {
function t() {
this.cache = {};
this.bs = null;
}
t.prototype.setBs = function(t) {
var e = this;
this.bs = t;
this.bs.eventBus.addListener("record", function(t) {
e.add2Frames(t.data);
});
};
t.prototype.add2Frames = function(t) {
this.addBtInfo(t);
this.cache.hasOwnProperty(t.r) || (this.cache[t.r] = {
frames: [],
r: t.r
});
this.cache[t.r].frames.push(t);
var e = this.bs;
if (e.over) {
var o = {};
o.finTarget = e.finTarget;
o.esc = e.esced;
if (!o.esc) {
o[e.entityA.battleID] = {
pctg: e.entityA.totalDmgReceived / e.entityA.initialHpLimit,
hurt: e.entityA.totalDmgReceived
};
o[e.entityB.battleID] = {
pctg: e.entityB.totalDmgReceived / e.entityB.initialHpLimit,
hurt: e.entityB.totalDmgReceived
};
}
t.finInfo = o;
}
};
t.prototype.addBtInfo = function(e) {
var o = this.bs, i = {};
i.playerInfos = [ o.entityA.hp.remaining, o.entityA.hp.limit, o.entityA.hp.finalValue, o.entityB.hp.remaining, o.entityB.hp.limit, o.entityB.hp.finalValue, o.entityA.mp.remaining, o.entityB.mp.remaining, o.entityA.sd.remaining, o.entityB.sd.remaining, o.entityA.emotion.remaining, o.entityB.emotion.remaining ];
var n = [], r = [], a = [], s = [];
t.findBuffs(n, r, o.entityA);
t.findBuffs(a, s, o.entityB);
i.buffs = [ n, a, r, s ];
e.status = i;
e.r = o.turn;
};
t.findBuffs = function(e, o, n) {
for (var r = n.statusEffects.begin(); r.data; ) {
if (0 != (l = r.data).id && (c = i.getItem(l.id, "buff")).Name && l.numRounds > 0) {
var a = {};
a.id = l.id;
a.rl = l.roundLeft;
a.ovrlp = c.diejia ? l.numOverlap : 0;
a.dj = c.diejia > 0;
if (l.isOverlap) {
a.ovrlp = l.numOverlap;
a.dj = !0;
}
270 == c.Effect ? a.dmgHp234x = l.target.dmgHp234x[0] : 247 == c.Effect && (a.dmgHp234x = l.S);
1 == c.Type && o.push(a);
2 == c.Type && e.push(a);
}
r.next();
}
for (var s = n.pendingStatusEffects.length - 1; s >= 0; --s) {
var l;
if (0 != (l = n.pendingStatusEffects[s]).id) {
var c;
if ((c = i.getItem(l.id, "buff")).Name && l.numRounds > 0) {
1 == c.Type && t.processPendingSE(l, o);
2 == c.Type && t.processPendingSE(l, e);
}
}
}
};
t.processPendingSE = function(t, e) {
for (var o = -1, n = 0; n < e.length; ++n) if (e[n].id == t.id) {
o = n;
break;
}
var r = i.getItem(t.id, "buff");
if (o >= 0) {
var a = e[o];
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
270 == r.Effect ? s.dmgHp234x = t.target.dmgHp234x[0] : 247 == r.Effect && (s.dmgHp234x = t.S);
e.push(s);
}
};
t.prototype.genStateEffectDes = function(t) {
for (var e = "", o = 0; o < t.length && !(o > 3); ++o) {
var r = t[o], a = i.getItem(r.id, "buff");
e += "[" + n.getText(a.Name) + r.rl + "]";
r.dj && (e += "*" + r.ovrlp);
}
return e;
};
t.prototype.flush = function() {
var t = [];
for (var e in this.cache) t.push(parseInt(e));
t.sort(function(t, e) {
return t < e ? -1 : t > e ? 1 : 0;
});
for (var o = [], i = 0; i < t.length; ++i) o.push(this.cache[t[i]]);
this.cache = {};
return o;
};
return t;
}();
o.BtInfoRecorder = r;
cc._RF.pop();
}, {
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../gameconfigs/LangMgr": "LangMgr"
} ],