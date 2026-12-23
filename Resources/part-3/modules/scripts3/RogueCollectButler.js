RogueCollectButler: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "db35103ebNHkIw1tLxtPrGn", "RogueCollectButler");
var i, s = this && this.__extends || (i = function(t, e) {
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
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
var r = t("../../model3/RogueModel"), a = t("./ButlerAvatar"), c = cc._decorator.ccclass, p = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._state = "stand";
return e;
}
Object.defineProperty(e.prototype, "helperId", {
get: function() {
return r.RogueModel.butlerId;
},
enumerable: !1,
configurable: !0
});
e.prototype.changeState = function(t) {
this._state = t;
this.setAnimation(t, "stand" == t || "finish" == t);
};
e.prototype.setAnimation = function(t, e) {
var o = this;
void 0 === e && (e = !1);
this.animation = t;
this._loop = e;
if (this.skeleton && this.skeleton.skeletonData) {
var i = this.findRandomAnim(this._state);
this.skeleton.setAnimation(0, i, e);
"finish" != this._state && this.skeleton.setCompleteListener(function() {
"stand" != o._state && o.changeState("stand");
});
}
};
return n([ c ], e);
}(a.ButlerAvatar);
o.default = p;
cc._RF.pop();
}, {
"../../model3/RogueModel": "RogueModel",
"./ButlerAvatar": "ButlerAvatar"
} ],