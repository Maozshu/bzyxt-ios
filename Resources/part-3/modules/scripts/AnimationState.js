AnimationState: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4f794qrk8JAnZByCTiYT7cs", "AnimationState");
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.AnimationState = o.ActionState = void 0;
var a, s = cc._decorator.ccclass;
(function(t) {
t[t.STATE_IDLE = 0] = "STATE_IDLE";
t[t.STATE_MOVE = 1] = "STATE_MOVE";
t[t.STATE_STUDY = 2] = "STATE_STUDY";
})(a = o.ActionState || (o.ActionState = {}));
var l = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._state = a.STATE_IDLE;
return e;
}
e.prototype.onLoad = function() {};
Object.defineProperty(e.prototype, "state", {
get: function() {
return this._state;
},
set: function(t) {
this._state = t;
},
enumerable: !1,
configurable: !0
});
return r([ s ], e);
}(cc.Component);
o.AnimationState = l;
cc._RF.pop();
}, {} ],