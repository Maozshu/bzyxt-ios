ParryDodgeActionBase: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "38a78/tO+1PMI+uhogrXoQB", "ParryDodgeActionBase");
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
o.ParryDodgeActionBase = void 0;
var r = t("../../../../../utils/EvName"), a = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.resolve = null;
return e;
}
e.prototype.action = function() {
var t = this;
this._atker.atk(this._skillID, this._featID).then(function() {
t.resolve();
});
this._attacker.on(r.EvName.SINGLE_ANIM_EVT, function(e) {
var o = e;
if (o.indexOf("hit") >= 0) t.createReactionPromise(); else if ("atk" === o) {
t._atker.idle();
t.resolve();
} else if ("miss" === o) {
t._atker.idle();
t.createReactionPromise();
t.resolve();
}
}, this);
return new Promise(function(e) {
t.resolve = e;
}).then(function() {
return t._lastHitReactionPromise;
});
};
e.prototype.createReactionPromise = function() {};
return e;
}(t("./SkillActionBase").SkillActionBase);
o.ParryDodgeActionBase = a;
cc._RF.pop();
}, {
"../../../../../utils/EvName": "EvName",
"./SkillActionBase": "SkillActionBase"
} ],