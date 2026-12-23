NormalAtkAction: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "59b19BfbJlIXpAkDb6X7aH+", "NormalAtkAction");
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
o.NormalAtkAction = void 0;
var r = t("./SkillActionBase"), a = t("../../../../../gameconfigs/CFMgr"), s = t("../../../../../utils/EvName"), l = t("../../../../../core/events/MessageCenter"), c = function(t) {
n(e, t);
function e(e, o, i, n, r) {
var a = t.call(this, e, o, i, n) || this;
a._hit = null;
a._hit = r;
return a;
}
e.prototype.action = function() {
var t = this, e = this._atker.atk(this._skillID, this._featID);
this._attacker.on(s.EvName.SINGLE_ANIM_EVT, function(e) {
var o = e;
if (o.indexOf("hit") >= 0 && t._hit) {
if (0 === a.getItem(t._featID, "feat").NoHurt && 0 === t._hit.dmg || t._hit.contestFailed) t._hit.hasOwnProperty("sdState") && t._hit.sdState ? t._lastHitReactionPromise = t.playHitAnimWithEvent(o) : t._lastHitReactionPromise = t._dfder.parry(); else {
t.playHitSfx();
t._lastHitReactionPromise = t.playHitAnimWithEvent(o);
t.floatDmgOnlyOnce(t._hit.dmg, t._hit.endStatus, t._hit);
}
t._hit.hasOwnProperty("sdState") && t._hit.sdState && t._dfder.floatSdDmg();
}
}, this);
return e.then(function() {
t._hit && t._hit.endStatus && l.MessageCenter.dispatch(s.EvName.BATTLE_UPDATE_STATUS, t._hit.endStatus);
return t._lastHitReactionPromise;
});
};
return e;
}(r.SkillActionBase);
o.NormalAtkAction = c;
cc._RF.pop();
}, {
"../../../../../core/events/MessageCenter": "MessageCenter",
"../../../../../gameconfigs/CFMgr": "CFMgr",
"../../../../../utils/EvName": "EvName",
"./SkillActionBase": "SkillActionBase"
} ],