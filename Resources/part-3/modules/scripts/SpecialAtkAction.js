SpecialAtkAction: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c5d84RmHD1Nu5RAnEbsxP1o", "SpecialAtkAction");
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
o.SpecialAtkAction = void 0;
var r = t("../../../../../utils/EvName"), a = function(t) {
n(e, t);
function e(e, o, i, n, r) {
var a = t.call(this, e, o, i, n) || this;
a._hit = null;
a._hit = r;
return a;
}
e.prototype.action = function() {
var t = this;
this._attacker.on(r.EvName.SINGLE_ANIM_EVT, function(e) {
if (e.indexOf("hit") >= 0) {
t.playHitSfx();
t.floatDmgOnlyOnce(t._hit.dmg, t._hit.endStatus, t._hit);
}
}, this);
var e = this._atker.atk(this._skillID, this._featID);
this._lastHitReactionPromise = this._dfder.hit(this._skillID, this._featID);
return e.then(function() {
return t._lastHitReactionPromise;
});
};
return e;
}(t("./SkillActionBase").SkillActionBase);
o.SpecialAtkAction = a;
cc._RF.pop();
}, {
"../../../../../utils/EvName": "EvName",
"./SkillActionBase": "SkillActionBase"
} ],