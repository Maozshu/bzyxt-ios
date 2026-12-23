DodgeAtkAction: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "973828vCnhPYJaIhH4E8H9g", "DodgeAtkAction");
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
o.DodgeAtkAction = void 0;
var r = function(t) {
n(e, t);
function e(e, o, i, n, r, a) {
void 0 === a && (a = !1);
var s = t.call(this, e, o, i, n) || this;
s._hit = null;
s.isDodge = !1;
s._hit = r;
s.isDodge = a;
return s;
}
e.prototype.createReactionPromise = function() {
var t = this;
this._lastHitReactionPromise || (this._lastHitReactionPromise = this.playHitAnimWithEvent("hit_01").then(function() {
if (t._hit.dodgedData && t._hit.dodgedData[0] > 0) {
if (t.isDodge) if (t._hit.dodgedData[1] == t._dfder.id) {
t._dfder.floatDmg(-t._hit.dodgedData[0]);
t._dfder.hp -= t._hit.dodgedData[0];
} else {
t._atker.floatDmg(-t._hit.dodgedData[0]);
t._atker.hp -= t._hit.dodgedData[0];
}
t._hit.dodgedData = [];
}
}));
};
return e;
}(t("./ParryDodgeActionBase").ParryDodgeActionBase);
o.DodgeAtkAction = r;
cc._RF.pop();
}, {
"./ParryDodgeActionBase": "ParryDodgeActionBase"
} ],