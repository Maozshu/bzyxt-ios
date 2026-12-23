TeamAssemblyFightMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "fb991zLIp5LLYOgSSsYl+Gz", "TeamAssemblyFightMgr");
var i, n = this && this.__extends || (i = function(t, e) {
return (i = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
})(t, e);
}, function(t, e) {
i(t, e);
function o() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (o.prototype = e.prototype, new o());
});
Object.defineProperty(o, "__esModule", {
value: !0
});
o.WulinAssemblyFightMgr = void 0;
var r = t("../../models/vos/RoleBaseInfo"), a = t("../TimeMgr"), s = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.index = 0;
e.results = [];
return e;
}
e.prototype.doComplete = function() {
var t = this, e = this.bs, o = e.esced, i = e.finTarget, n = e.entityA, s = e.entityB;
e.entityAs && e.entityAs.length > 0 && (n = e.entityAs[0]);
e.entityBs && e.entityBs.length > 0 && (s = e.entityBs[0]);
var l = !o && i == n.battleID, c = l ? n.totalDmgReceived / n.initialHpLimit : s.totalDmgReceived / s.initialHpLimit;
c < 0 && (c = 0);
var p = this.bs.turn, h = a.TimeMgr.getSTimestamp(), u = [ l, (100 * c).toFixed(2), p, s.name, n.totalDmgReceived, s.totalDmgReceived, h - this.startT ], f = n.hp, d = n.mp, g = {
target: i,
esc: o,
data: u,
hp: f.remaining,
hplmt: f.limit,
mp: d.remaining,
aID: n.battleID,
bID: s.battleID,
bExp: s.exp,
entityA: n,
entityB: s,
seed: this.bs.seed
};
this.results.push(g);
this.startT = h;
this.index < 2 ? this.startNext() : r.RoleBaseInfo.watching ? this.endBattle(g) : this.tackleResult(g).then(function(e) {
t.endBattle(g, e);
});
};
e.prototype.startNext = function() {
this.disposePlayers();
};
e.prototype.disposePlayers = function() {
this.battleResLoader && this.battleResLoader.disposePlayer();
if (this.bs) {
this.bs.end();
this.bs = null;
}
};
return e;
}(t("./RealTimeMgr").RealTimeMgr);
o.WulinAssemblyFightMgr = s;
cc._RF.pop();
}, {
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../TimeMgr": "TimeMgr",
"./RealTimeMgr": "RealTimeMgr"
} ],