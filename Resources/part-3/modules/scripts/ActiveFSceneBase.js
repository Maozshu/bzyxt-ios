ActiveFSceneBase: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d87d2+kleFO86DVCjvg9Q44", "ActiveFSceneBase");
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
}, a = this && this.__awaiter || function(t, e, o, i) {
return new (o || (o = Promise))(function(n, r) {
function a(t) {
try {
l(i.next(t));
} catch (t) {
r(t);
}
}
function s(t) {
try {
l(i.throw(t));
} catch (t) {
r(t);
}
}
function l(t) {
t.done ? n(t.value) : (e = t.value, e instanceof o ? e : new o(function(t) {
t(e);
})).then(a, s);
var e;
}
l((i = i.apply(t, e || [])).next());
});
}, s = this && this.__generator || function(t, e) {
var o, i, n, r, a = {
label: 0,
sent: function() {
if (1 & n[0]) throw n[1];
return n[1];
},
trys: [],
ops: []
};
return r = {
next: s(0),
throw: s(1),
return: s(2)
}, "function" == typeof Symbol && (r[Symbol.iterator] = function() {
return this;
}), r;
function s(t) {
return function(e) {
return l([ t, e ]);
};
}
function l(r) {
if (o) throw new TypeError("Generator is already executing.");
for (;a; ) try {
if (o = 1, i && (n = 2 & r[0] ? i.return : r[0] ? i.throw || ((n = i.return) && n.call(i), 
0) : i.next) && !(n = n.call(i, r[1])).done) return n;
(i = 0, n) && (r = [ 2 & r[0], n.value ]);
switch (r[0]) {
case 0:
case 1:
n = r;
break;

case 4:
a.label++;
return {
value: r[1],
done: !1
};

case 5:
a.label++;
i = r[1];
r = [ 0 ];
continue;

case 7:
r = a.ops.pop();
a.trys.pop();
continue;

default:
if (!(n = a.trys, n = n.length > 0 && n[n.length - 1]) && (6 === r[0] || 2 === r[0])) {
a = 0;
continue;
}
if (3 === r[0] && (!n || r[1] > n[0] && r[1] < n[3])) {
a.label = r[1];
break;
}
if (6 === r[0] && a.label < n[1]) {
a.label = n[1];
n = r;
break;
}
if (n && a.label < n[2]) {
a.label = n[2];
a.ops.push(r);
break;
}
n[2] && a.ops.pop();
a.trys.pop();
continue;
}
r = e.call(t, a);
} catch (t) {
r = [ 6, t ];
i = 0;
} finally {
o = n = 0;
}
if (5 & r[0]) throw r[1];
return {
value: r[0] ? r[1] : void 0,
done: !0
};
}
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ActiveFSceneBase = void 0;
var l = t("../../../gameconfigs/CFMgr"), c = t("../../../gameconfigs/LangMgr"), p = t("../../../battlesystem/Flags"), h = t("../../../core/events/CustomEvent"), u = t("../../../mgrs/BattlePlayMgr"), f = t("../../../utils/EvName"), d = t("../ancient/IBattleActor"), g = t("../btcomps/ActorDir"), m = t("../FSSettings"), y = t("./FSceneBase"), v = cc._decorator.ccclass, _ = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.actions = [];
e.pos = [];
return e;
}
e.prototype.setPlaySpeed = function(t) {
u.BattlePlayMgr.juggler && (u.BattlePlayMgr.juggler.speed = t);
};
e.prototype.updateStatus = function(t) {
var e = this.player1.getComponent(d.IBattleActor), o = this.player2.getComponent(d.IBattleActor);
t.hasOwnProperty("aUnarmed") && (e.disarmed = t.aUnarmed);
t.hasOwnProperty("bUnarmed") && (o.disarmed = t.bUnarmed);
t.hasOwnProperty("aFrozen") && (e.frozen = t.aFrozen);
t.hasOwnProperty("bFrozen") && (o.frozen = t.bFrozen);
if (t.buffs && t.buffs.length > 0) {
this.updatePlayerStEf(e, t.buffs[0], t.buffs[2]);
this.updatePlayerStEf(o, t.buffs[1], t.buffs[3]);
e.entityPartner && e.entityPartner.setActionData(9, t.buffs[0], t.buffs[2]);
e.entityPartner && e.entityPartner.setActionData(10, t.buffs[1], t.buffs[3]);
o.entityPartner && o.entityPartner.setActionData(9, t.buffs[1], t.buffs[3]);
o.entityPartner && o.entityPartner.setActionData(10, t.buffs[0], t.buffs[2]);
}
var i = t.playerInfos;
if (i) {
e.hp = i[0];
o.hp = i[3];
e.mp = i[6];
o.mp = i[7];
e.sd = i[8];
o.sd = i[9];
}
};
e.prototype.updatePlayer1StEf = function(t, e, o, i, n) {
var r = this.player1.getComponent(d.IBattleActor);
this.updatePlayerStEf(r, t, e);
r.hp = o;
r.sd = i;
r.mp = n;
};
e.prototype.updatePlayer2StEf = function(t, e, o, i, n) {
var r = this.player2.getComponent(d.IBattleActor);
this.updatePlayerStEf(r, t, e);
r.hp = o;
r.sd = i;
r.mp = n;
};
e.prototype.updatePlayerStEf = function(t, e, o) {
for (var i = [], n = 0; n < e.length; ++n) i.push(e[n].id);
for (n = 0; n < o.length; ++n) i.push(o[n].id);
t.updateStatusEf(i);
};
e.prototype.playActions = function(t) {
var e = this, o = Promise.resolve(), i = t[0];
this.actions = this.actions.concat(t);
if (i && i.hasOwnProperty("eventInfos") && i.eventInfos.length > 0) for (var n = function(t) {
o = o.then(function() {
var o = i.eventInfos[t], n = e.getPlayer(o.battleID);
if ("FriendAI" == o.eventName) {
if (o.eventData.zhenping) {
var r = new h.CustomEvent(f.EvName.SHAKE_SCREEN, !0);
r.data = "zhenUP";
e.node.dispatchEvent(r);
}
return n.bubbleUpLabel(c.getText(o.eventData.text), o.eventData.bubble, o.eventData.shake);
}
});
}, r = 0; r < i.eventInfos.length; r++) n(r);
return o.then(function() {
if (e.actions.length > 0 && !e.isPlaying) {
e.isPlaying = !0;
e.playNext();
}
});
};
e.prototype.roundComplete = function(t) {
var e = new h.CustomEvent(f.EvName.ANIM_ROUND_COMPLETE, !0);
e.data = t;
this.node.dispatchEvent(e);
if (this.actions.length > 0) this.playNext(); else {
this.isPlaying = !1;
this.node.dispatchEvent(new cc.Event(f.EvName.ACTION_PLAY_FINISHED, !0));
}
};
e.prototype.playNext = function() {
var t = this, e = this.actions.shift(), o = e.length;
return this.recursionPlayNext(e, 0, o).then(function() {
return t.finishingRound().then(function() {
t.battlePanel.showTotalDmg();
}).then(function() {
t.roundComplete(e[0].r);
});
});
};
e.prototype.recursionPlayNext = function(t, e, o) {
var i = this;
if (e > o - 1) return Promise.resolve();
if (this.sceneType == y.BtSceneType.ANIMATED) if (t[e].hasOwnProperty("skid")) {
var n = l.getItem(t[e].skid, "skill");
n && n.hasOwnProperty("follow") && 1 == n.follow ? this.fsCamera.isMoveCamera = 1 : this.fsCamera.isMoveCamera = 0;
} else 0 == t[e].type ? this.fsCamera.isMoveCamera = 1 : this.fsCamera.isMoveCamera = 0;
return this.createPlayer(t[e]).play().then(function() {
var n = t[e], r = 0, a = 0;
if (p.videoEnabled) {
r = n.bID;
a = n.hID;
}
e++;
if (i.sceneType == y.BtSceneType.ANIMATED) {
r || (r = i.bs.attacker.battleID);
a || (a = i.bs.defender.battleID);
var s = i.getPlayer(r), l = i.getPlayer(a);
return i.resetNxtAttkerPos(s.node, l.node).then(function() {
i.resetNextPos();
return u.BattlePlayMgr.juggler.delayCall(.2).then(function() {
i.battlePanel.showTotalDmg();
return i.recursionPlayNext(t, e, o);
});
});
}
return i.recursionPlayNext(t, e, o);
});
};
e.prototype.resetNextPos = function() {
if (this.sceneType == y.BtSceneType.ANIMATED) if (0 != this.fsCamera.isMoveCamera) {
var t = 1.5 * m.FSSettings.unitSize;
if (0 == this.pos.length) {
this.player1.setPosition(-t, m.FSSettings.bottom);
this.player2.setPosition(t, m.FSSettings.bottom);
this.player1Sc.setDirection(g.ActorDir.RIGHT);
this.player2Sc.setDirection(g.ActorDir.LEFT);
} else {
this.player1.setPosition(this.pos[0].x, m.FSSettings.bottom);
this.player2.setPosition(this.pos[1].x, m.FSSettings.bottom);
this.player1Sc.setDirection(this.pos[2]);
this.player2Sc.setDirection(-this.pos[2]);
this.fsCamera.moveDistance(this.pos[0], this.pos[1]);
this.fsCamera.isMoveCamera = 0;
}
} else {
this.pos[0] = this.player1.position;
this.pos[1] = this.player2.position;
this.pos[2] = this.player1Sc.getDirection();
this.fsCamera.isMoveCamera = 0;
}
this.battlePanel.updateBuffBtnPos(this.player1, this.player2);
};
e.prototype.finishingRound = function() {
return Promise.resolve();
};
e.prototype.createPlayer = function() {
return null;
};
e.prototype.singleActionComplete = function() {
return Promise.resolve();
};
e.prototype.resetNxtAttkerPos = function() {
return Promise.resolve();
};
e.prototype.getPlayer = function(t) {
return this.player1Sc.entity.battleID == t ? this.player1Sc : this.player2Sc;
};
e.prototype.switchPlayer = function() {
return a(this, void 0, void 0, function() {
return s(this, function() {
return [ 2 ];
});
});
};
return r([ v ], e);
}(y.FSceneBase);
o.ActiveFSceneBase = _;
cc._RF.pop();
}, {
"../../../battlesystem/Flags": "Flags",
"../../../core/events/CustomEvent": "CustomEvent",
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../mgrs/BattlePlayMgr": "BattlePlayMgr",
"../../../utils/EvName": "EvName",
"../FSSettings": "FSSettings",
"../ancient/IBattleActor": "IBattleActor",
"../btcomps/ActorDir": "ActorDir",
"./FSceneBase": "FSceneBase"
} ],