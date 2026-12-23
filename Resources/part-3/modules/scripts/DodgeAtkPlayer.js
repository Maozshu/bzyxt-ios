DodgeAtkPlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a9352RgLTpDXJYnWWhEOjGO", "DodgeAtkPlayer");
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
o.DodgeAtkPlayer = void 0;
var r = t("../../../../mgrs/BattlePlayMgr"), a = t("../../../../utils/EvName"), s = function(t) {
n(e, t);
function e(e, o, i, n, r, a) {
void 0 === a && (a = !1);
var s = t.call(this, e, o, i, n) || this;
s.resolve = null;
s.ended = !1;
s.reacted = !1;
s.hit = null;
s.isDodge = !1;
s.lastHitPromise = Promise.resolve();
s.hit = r;
s.isDodge = a;
return s;
}
e.prototype.playHit = function(t, e) {
var o = this;
this.lastHitPromise = this.sc2.hit(t, e).then(function() {
if (o.hit.dodgedData && o.hit.dodgedData[0] > 0) {
if (o.isDodge) if (o.hit.dodgedData[1] == o.sc2.id) {
o.sc2.floatDmg(-o.hit.dodgedData[0]);
o.sc2.hp -= o.hit.dodgedData[0];
} else {
o.sc1.floatDmg(-o.hit.dodgedData[0]);
o.sc1.hp -= o.hit.dodgedData[0];
}
o.hit.dodgedData = [];
}
});
};
e.prototype.end = function() {
this.ended = !0;
this.sc1.adjustPosition();
this.sc1.idle();
this.sc1.clearAllEffects();
this.resolve();
};
e.prototype.action = function() {
var t = this, e = Promise.resolve(), o = this, i = new Promise(function(t) {
o.resolve = t;
});
this.setupListeners();
return e.then(function() {
return r.BattlePlayMgr.fscene.resetNxtAttkerPos(t.attacker, t.defender).then(function() {
r.BattlePlayMgr.fscene.resetNextPos();
});
}).then(function() {
t.sc1.atk(t.skillID, t.featID);
return i.then(function() {
return t.lastHitPromise;
});
});
};
e.prototype.setupListeners = function() {
var t = this;
this.attacker.on(a.EvName.SINGLE_ANIM_EVT, function(e) {
var o = e;
o.indexOf("hit") >= 0 ? t.playHit("hit01", 0) : "atk2" === o && t.end();
}, this);
this.attacker.on(a.EvName.SINGLE_ANIM_COMPLETE, function() {
t.ended || t.end();
}, this);
};
return e;
}(t("./SkillPlayerBase").SkillPlayerBase);
o.DodgeAtkPlayer = s;
cc._RF.pop();
}, {
"../../../../mgrs/BattlePlayMgr": "BattlePlayMgr",
"../../../../utils/EvName": "EvName",
"./SkillPlayerBase": "SkillPlayerBase"
} ],