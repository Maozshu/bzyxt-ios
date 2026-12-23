AttackPlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f0ec11ivzhOmLDWzIgkDkTD", "AttackPlayer");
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
o.AttackPlayer = void 0;
var r = t("../../../../core/events/MessageCenter"), a = t("../../../../utils/EvName"), s = function(t) {
n(e, t);
function e(e, o, i, n, r) {
var a = t.call(this, e, o, i, n) || this;
a.hit = null;
a.segIndex = 0;
a.numSegs = 1;
a.isDisplay = !1;
a.hit = r;
return a;
}
e.prototype.action = function() {
var t = this, e = this.sc1.atk(this.skillID, this.featID).then(function() {
r.MessageCenter.dispatch(a.EvName.BATTLE_UPDATE_STATUS, t.hit.endStatus);
return t.lastHitPromise;
});
this.setupListeners();
return e;
};
e.prototype.setupListeners = function() {
var t = this;
this.attacker.on(a.EvName.SINGLE_ANIM_EVT, function(e) {
var o = e;
if (o.indexOf("hit") >= 0) {
var i = (c = o.split("-"))[0];
if (c.length > 1) {
var n = 0, s = c[1];
if ("up" === s || "back" === s) {
var l = Math.floor(t.sc1.entity.strength.finalValue / t.sc2.entity.strength.finalValue * 10);
l > 50 && (l = 50);
l >= 11 && (n = .1 * l);
}
"up" === s ? t.lastHitPromise = t.sc2.hitUp(i, n) : t.playHit(i, n);
} else t.playHit(i, 0);
} else if (0 == o.indexOf("on")) {
if (t.segIndex >= t.numSegs) return;
var c;
(c = o.split("_")).length > 1 && (t.numSegs = Number(c[1]));
t.hit.hitNum;
t.hit.endStatus && r.MessageCenter.dispatch(a.EvName.UPDATE_STATUS_WITH_SEG, {
status: t.hit.endStatus,
index: t.segIndex++,
n: t.numSegs
});
r.MessageCenter.dispatch(a.EvName.DISPLAY_DMG, {
dmg: t.hit.dmg / t.numSegs,
id: t.sc2.entity.battleID
});
t.hit.hasOwnProperty("sdState") && t.hit.sdState && r.MessageCenter.dispatch(a.EvName.DISPLAY_SD_DMG, {
sdState: !0,
id: t.sc2.entity.battleID
});
if (t.hit.hasOwnProperty("extraDmg") && t.hit.extraDmg) {
r.MessageCenter.dispatch(a.EvName.DISPLAY_DMG, {
dmg: t.hit.extraDmg,
id: t.sc2.entity.battleID
});
t.sc2.hp -= t.hit.extraDmg;
}
t.isDisplay = !0;
t.playHitEf();
}
}, this);
};
e.prototype.dispatchLastDmg = function() {
if (this.numSegs > 1 && this.isDisplay) {
this.isDisplay = !1;
r.MessageCenter.dispatch(a.EvName.DISPLAY_LAST_DMG, {
dmg: this.hit.dmg,
sc: this.sc2,
sc2: this.sc1
});
}
};
return e;
}(t("./AttackPlayerBase").AttackPlayerBase);
o.AttackPlayer = s;
cc._RF.pop();
}, {
"../../../../core/events/MessageCenter": "MessageCenter",
"../../../../utils/EvName": "EvName",
"./AttackPlayerBase": "AttackPlayerBase"
} ],