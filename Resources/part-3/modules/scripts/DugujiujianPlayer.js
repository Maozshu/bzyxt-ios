DugujiujianPlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "beeadVJDl1Nt5QGg6rNyIfe", "DugujiujianPlayer");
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
o.DugujiujianPlayer = void 0;
var r = t("../../../../utils/EvName"), a = t("../../../../core/events/MessageCenter"), s = function(t) {
n(e, t);
function e(e, o, i, n, r) {
var a = t.call(this, e, o, i, n) || this;
a.lastSkillID = 0;
a.lastFeatID = 0;
a.isDisplay = !1;
a.hit = null;
a.segIndex = 0;
a.numSegs = 1;
a.dodgedData = null;
a.hit = r;
return a;
}
e.prototype.play = function() {
var t = this;
this.setupListeners();
var e = Promise.resolve();
this.lastSkillID && this.lastFeatID && this.sc2.atk(this.lastSkillID, this.lastFeatID);
return e.then(function() {
return t.move2AtkPos(t.attacker, t.defender, t.findDistance(t.skillID));
}).then(function() {
return t.sc1.atk(t.skillID, t.featID);
}).then(function() {
return t.lastHitPromise;
}).then(function() {
if (t.dodgedData && t.dodgedData[0] > 0) {
a.MessageCenter.dispatch(r.EvName.DISPLAY_DMG, {
dmg: t.dodgedData[0],
id: t.dodgedData[1]
});
t.sc1.hp -= t.dodgedData[0];
}
t.dispose();
});
};
e.prototype.setupListeners = function() {
var t = this;
this.attacker.on(r.EvName.SINGLE_ANIM_EVT, function(e) {
var o = e;
if (o.indexOf("hit") >= 0) {
var i = (n = o.split("-"))[0];
t.playHit(i, 0);
} else if (0 == o.indexOf("on")) {
if (t.segIndex >= t.numSegs) return;
var n;
(n = o.split("_")).length > 1 && (t.numSegs = Number(n[1]));
t.hit.endStatus && a.MessageCenter.dispatch(r.EvName.UPDATE_STATUS_WITH_SEG, {
status: t.hit.endStatus,
index: t.segIndex++,
n: t.numSegs
});
a.MessageCenter.dispatch(r.EvName.DISPLAY_DMG, {
dmg: t.hit.dmg / t.numSegs,
id: t.sc2.entity.battleID
});
t.hit.hasOwnProperty("sdState") && t.hit.sdState && a.MessageCenter.dispatch(r.EvName.DISPLAY_SD_DMG, {
sdState: !0,
id: t.sc2.entity.battleID
});
if (t.hit.extraDmg) {
a.MessageCenter.dispatch(r.EvName.DISPLAY_DMG, {
dmg: t.hit.extraDmg,
id: t.sc1.entity.battleID
});
t.sc1.hp -= t.hit.extraDmg;
t.hit.extraDmg = 0;
}
t.isDisplay = !0;
t.playHitEf();
} else if (o.indexOf("checkpoint") >= 0) {
t.sc2.adjustPosition();
if (t.hit.dodged) {
t.dodgedData = t.hit.dodgedData;
t.lastHitPromise = t.sc2.dodge();
} else t.hit.parry && (t.lastHitPromise = t.sc2.parry());
}
}, this);
};
e.prototype.dispatchLastDmg = function() {
if (this.numSegs > 1 && this.isDisplay) {
this.isDisplay = !1;
a.MessageCenter.dispatch(r.EvName.DISPLAY_LAST_DMG, {
dmg: this.hit.dmg,
sc: this.sc2,
sc2: this.sc1
});
}
};
return e;
}(t("./AttackPlayerBase").AttackPlayerBase);
o.DugujiujianPlayer = s;
cc._RF.pop();
}, {
"../../../../core/events/MessageCenter": "MessageCenter",
"../../../../utils/EvName": "EvName",
"./AttackPlayerBase": "AttackPlayerBase"
} ],