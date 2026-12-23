DugujiujianAction: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3ea58TxgcpCV7cynrS+iDc5", "DugujiujianAction");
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
o.DugujiujianAction = void 0;
var r = t("../../../../../core/events/MessageCenter"), a = t("../../../../../utils/EvName"), s = function(t) {
n(e, t);
function e(e, o, i, n, r) {
var a = t.call(this, e, o, i, n) || this;
a.lastSkillID = 0;
a.lastFeatID = 0;
a._hit = null;
a._hit = r;
return a;
}
e.prototype.action = function() {
var t = this, e = this._atker.atk(this._skillID, this._featID);
this.lastSkillID && this.lastFeatID && this._dfder.atk(this.lastSkillID, this.lastFeatID);
this._attacker.on(a.EvName.SINGLE_ANIM_EVT, function(e) {
var o = e;
if (o.indexOf("perform") >= 0) t._hit && (t._lastHitReactionPromise = t.playHitAnimWithEvent(o)); else if (o.indexOf("hit") >= 0) {
t.playHitSfx();
t.floatDmgOnlyOnce(t._hit.dmg, t._hit.endStatus, t._hit);
}
}, this);
return e.then(function() {
t._hit && t._hit.endStatus && r.MessageCenter.dispatch(a.EvName.BATTLE_UPDATE_STATUS, t._hit.endStatus);
return t._lastHitReactionPromise;
});
};
return e;
}(t("./SkillActionBase").SkillActionBase);
o.DugujiujianAction = s;
cc._RF.pop();
}, {
"../../../../../core/events/MessageCenter": "MessageCenter",
"../../../../../utils/EvName": "EvName",
"./SkillActionBase": "SkillActionBase"
} ],