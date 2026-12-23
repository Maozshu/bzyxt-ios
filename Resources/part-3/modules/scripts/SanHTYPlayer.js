SanHTYPlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1be46O+AVNCMoY+MlGod4Lo", "SanHTYPlayer");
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
o.SanHTYPlayer = void 0;
var r = t("../../../../utils/EvName"), a = t("../../../../core/events/MessageCenter"), s = function(t) {
n(e, t);
function e(e, o, i, n, r) {
var a = t.call(this, e, o, i, n) || this;
a.hits = null;
a.index = 0;
a.onIndex = 0;
a.totalDmg = 0;
a.isDisplay = !1;
a.dodgedData = null;
a.onhit = !1;
a.lastHitPromise1 = Promise.resolve();
a.hits = r;
a.onhit = !1;
return a;
}
e.prototype.action = function() {
var t = this, e = this, o = this.sc1.atk(this.skillID, this.featID).then(function() {
cc.isValid(t.attacker, !0) && t.attacker.targetOff(t);
return e.lastHitPromise.then(function() {
t.dispatchLastDmg();
if (t.dodgedData && t.dodgedData[0] > 0) {
a.MessageCenter.dispatch(r.EvName.DISPLAY_DMG, {
dmg: t.dodgedData[0],
id: t.dodgedData[1]
});
t.sc1.hp = -t.dodgedData[0];
}
cc.isValid(t.defender, !0) && t.defender.targetOff(t);
return t.lastHitPromise1;
});
});
this.setupListeners();
return o;
};
e.prototype.setupListeners = function() {
var t = this;
this.attacker.on(r.EvName.SINGLE_ANIM_EVT, function(e) {
var o = e;
if (o.indexOf("hit") >= 0) {
if (t.index >= t.hits.length) return;
var i = t.hits[t.index];
if (i.ca) {
t.sc1.animCompletCb && t.sc1.animCompletCb[1]();
t.defender.on(r.EvName.SINGLE_ANIM_EVT, function(e) {
var o = e;
if (o.indexOf("hit") >= 0) {
var i = o.split("-")[0];
t.lastHitPromise1 = t.sc1.hit(i, 0);
}
}, t);
t.onhit = !0;
t.lastHitPromise = t.sc2.atk(i.ca.skillID, i.ca.featID);
} else if (i.dodged || i.parry) if (i.dodged) {
t.dodgedData = i.dodgedData;
t.lastHitPromise = t.sc2.dodge();
} else t.lastHitPromise = t.sc2.parry(); else {
var n = o.split("-"), s = n[0];
if (n.length > 1) {
var l = 0, c = n[1];
if ("up" === c || "back" === c) {
var p = Math.floor(t.sc1.entity.strength.finalValue / t.sc2.entity.strength.finalValue * 10);
p > 50 && (p = 50);
p >= 11 && (l = .1 * p);
}
"up" === c ? t.lastHitPromise = t.sc2.hitUp(s, l) : t.playHit(s, l);
} else t.playHit(s, 0);
}
++t.index;
} else if (o.indexOf("on") >= 0) {
if (t.onIndex >= t.hits.length) return;
if (t.onhit) {
if (t.hits.length > 0) for (var h = 0; h < t.hits.length; h++) {
var u = t.hits[h];
t.totalDmg += u.dmg;
a.MessageCenter.dispatch(r.EvName.BATTLE_UPDATE_STATUS, u.endStatus);
u.endStatus && a.MessageCenter.dispatch(r.EvName.UPDATE_STATUS_WITH_SEG, {
status: u.ca ? u.ca.endStatus : u.endStatus,
index: 0,
n: 1
});
a.MessageCenter.dispatch(r.EvName.DISPLAY_DMG, {
dmg: u.dmg,
id: t.sc2.entity.battleID
});
u.hasOwnProperty("sdState") && u.sdState && a.MessageCenter.dispatch(r.EvName.DISPLAY_SD_DMG, {
sdState: !0,
id: t.sc2.entity.battleID
});
if (u.ca) {
t.sc1.hp -= u.ca.dmg;
a.MessageCenter.dispatch(r.EvName.DISPLAY_DMG, {
dmg: u.ca.dmg,
id: t.sc1.entity.battleID
});
}
u.ca && u.ca.hasOwnProperty("sdState") && u.ca.sdState && a.MessageCenter.dispatch(r.EvName.DISPLAY_SD_DMG, {
sdState: !0,
id: t.sc1.entity.battleID
});
if (u.ca && u.ca.extraDmg) {
a.MessageCenter.dispatch(r.EvName.DISPLAY_DMG, {
dmg: u.ca.extraDmg,
id: t.sc1.entity.battleID
});
t.sc1.hp -= u.ca.extraDmg;
}
}
} else {
u = t.hits[t.onIndex];
t.totalDmg += u.dmg;
a.MessageCenter.dispatch(r.EvName.BATTLE_UPDATE_STATUS, u.endStatus);
u.endStatus && a.MessageCenter.dispatch(r.EvName.UPDATE_STATUS_WITH_SEG, {
status: u.ca ? u.ca.endStatus : u.endStatus,
index: 0,
n: 1
});
a.MessageCenter.dispatch(r.EvName.DISPLAY_DMG, {
dmg: u.dmg,
id: t.sc2.entity.battleID
});
u.hasOwnProperty("sdState") && u.sdState && a.MessageCenter.dispatch(r.EvName.DISPLAY_SD_DMG, {
sdState: !0,
id: t.sc2.entity.battleID
});
}
t.playHitEf();
t.isDisplay = !0;
++t.onIndex;
}
}, this);
};
e.prototype.dispatchLastDmg = function() {
if (this.hits.length > 1 && this.isDisplay) {
this.isDisplay = !1;
a.MessageCenter.dispatch(r.EvName.DISPLAY_LAST_DMG, {
dmg: this.totalDmg,
sc: this.sc2,
sc2: this.sc1
});
}
};
return e;
}(t("./AttackPlayerBase").AttackPlayerBase);
o.SanHTYPlayer = s;
cc._RF.pop();
}, {
"../../../../core/events/MessageCenter": "MessageCenter",
"../../../../utils/EvName": "EvName",
"./AttackPlayerBase": "AttackPlayerBase"
} ],