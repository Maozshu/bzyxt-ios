TransitionCover: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "694987zcG9B24/XUOhqmofb", "TransitionCover");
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
var a = cc._decorator, s = a.ccclass, l = a.property, c = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.anim = null;
e._delayP = null;
return e;
}
e.prototype.onLoad = function() {
var t = cc.view.getVisibleSize(), e = 1;
t.height / this.anim.node.height > e ? e = t.height / this.anim.node.height : t.width / this.anim.node.width > e && (e = t.width / this.anim.node.width);
this.anim.node.setScale(e, e);
};
e.prototype.showStart = function() {
var t = this;
this.anim.setAnimation(0, "start", !1);
return new Promise(function(e) {
t.anim.setCompleteListener(function() {
t.anim.setCompleteListener(null);
t.loop();
e();
});
});
};
e.prototype.loop = function() {
this.anim.setAnimation(0, "conversion", !0);
var t = this;
this._delayP = new Promise(function(e) {
t.scheduleOnce(function() {
t._delayP = null;
e();
}, 5);
});
};
e.prototype.end = function() {
var t = this, e = function() {
return new Promise(function(e) {
t.anim.setCompleteListener(function() {
t.anim.setAnimation(0, "end", !1);
t.anim.setCompleteListener(function() {
e();
});
});
});
};
return this._delayP ? this._delayP.then(e) : e();
};
r([ l(sp.Skeleton) ], e.prototype, "anim", void 0);
return r([ s ], e);
}(cc.Component);
o.default = c;
cc._RF.pop();
}, {} ],