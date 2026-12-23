TransferPlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5fd70Udv1NH05tBGbR1rQ8/", "TransferPlayer");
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
o.TransferPlayer = void 0;
var r = t("../../../../utils/EvName"), a = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.transferPromise = null;
e.resolve = null;
e.ended = !1;
e.reacted = !1;
return e;
}
e.prototype.end = function() {
this.ended = !0;
this.sc1.adjustPosition();
this.sc1.idle();
this.sc1.clearAllEffects();
this.resolve();
};
e.prototype.reaction = function() {
this.transferPromise = this.sc2.transferAction();
};
e.prototype.action = function() {
var t = this;
this.sc1.atk(this.skillID, this.featID);
var e = this, o = new Promise(function(t) {
e.resolve = t;
});
this.setupListeners();
return o.then(function() {
return t.transferPromise;
});
};
e.prototype.setupListeners = function() {
var t = this;
this.attacker.on(r.EvName.SINGLE_ANIM_EVT, function(e) {
var o = e;
o.indexOf("hit") >= 0 ? t.reaction() : "atk2" === o && t.end();
}, this);
this.attacker.on(r.EvName.SINGLE_ANIM_COMPLETE, function() {
t.ended || t.end();
}, this);
};
return e;
}(t("./AttackPlayerBase").AttackPlayerBase);
o.TransferPlayer = a;
cc._RF.pop();
}, {
"../../../../utils/EvName": "EvName",
"./AttackPlayerBase": "AttackPlayerBase"
} ],