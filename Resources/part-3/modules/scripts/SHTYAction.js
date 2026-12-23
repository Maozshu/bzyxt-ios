SHTYAction: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3f095G7B4lAwalyVRWFZCIL", "SHTYAction");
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
o.SHTYAction = void 0;
var r = t("../../../../../utils/EvName"), a = t("./SkillActionBase"), s = t("../../../../../core/events/MessageCenter"), l = function(t) {
n(e, t);
function e(e, o, i, n, r) {
var a = t.call(this, e, o, i, n) || this;
a._hits = null;
a.index = 0;
a._hits = r;
return a;
}
e.prototype.action = function() {
var t = this, e = this._atker.atk(this._skillID, this._featID);
this._attacker.on(r.EvName.SINGLE_ANIM_EVT, function(e) {
var o = e;
if (o.indexOf("hit") >= 0) {
var i = t._hits[t.index++];
if (i && (i.dodged || i.parry || 0 === i.dmg)) i.dodged ? t._lastHitReactionPromise = t._dfder.dodge().then(function() {
if (i.dodgedData && i.dodgedData[0] > 0) {
if (i.dodgedData[1] == t._dfder.id) {
t._dfder.floatDmg(-i.dodgedData[0]);
t._dfder.hp -= i.dodgedData[0];
} else {
t._atker.floatDmg(-i.dodgedData[0]);
t._atker.hp -= i.dodgedData[0];
}
i.dodgedData = [];
}
}) : t._lastHitReactionPromise = t._dfder.parry(); else {
t.playHitSfx();
t._lastHitReactionPromise = t.playHitAnimWithEvent(o);
if (i) {
s.MessageCenter.dispatch(r.EvName.BATTLE_UPDATE_STATUS, i.endStatus);
t._dfder.floatDmg(-i.dmg);
t._dfder.hp -= i.dmg;
if (i.ca && i.ca.hasOwnProperty("dmg") && i.ca.dmg) {
t._atker.floatDmg(-i.ca.dmg);
t._atker.hp -= i.ca.dmg;
}
if (i.ca && i.ca.hasOwnProperty("extraDmg") && i.ca.extraDmg) {
t._atker.floatDmg(-i.ca.extraDmg);
t._atker.hp -= i.ca.extraDmg;
}
}
}
}
}, this);
return e.then(function() {
return t._lastHitReactionPromise;
});
};
return e;
}(a.SkillActionBase);
o.SHTYAction = l;
cc._RF.pop();
}, {
"../../../../../core/events/MessageCenter": "MessageCenter",
"../../../../../utils/EvName": "EvName",
"./SkillActionBase": "SkillActionBase"
} ],