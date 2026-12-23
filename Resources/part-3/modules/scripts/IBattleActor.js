IBattleActor: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "55a87HNpB5EMYsK5jzc7AHX", "IBattleActor");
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
o.IBattleActor = void 0;
var a = cc._decorator, s = a.ccclass, l = (a.property, function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bubblepanel = null;
e.id = "";
e.frozen = !1;
e.hp = 0;
e.mp = 0;
e.sd = 0;
e._disarmed = !1;
e.helperP = cc.v3();
e.helperP2 = cc.v3();
e.markType = -1;
e._entity = null;
e._opp = null;
e._entityPartner = null;
e._oppPartner = null;
return e;
}
e.prototype.updateStatusEf = function() {};
e.prototype.setDirection = function() {};
Object.defineProperty(e.prototype, "disarmed", {
get: function() {
return this._disarmed;
},
set: function() {},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "entity", {
get: function() {
return this._entity;
},
set: function(t) {
this._entity = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "opp", {
get: function() {
return this._opp;
},
set: function(t) {
this._opp = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "entityPartner", {
get: function() {
return this._entityPartner;
},
set: function(t) {
this._entityPartner = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "oppPartner", {
get: function() {
return this._oppPartner;
},
set: function(t) {
this._oppPartner = t;
},
enumerable: !1,
configurable: !0
});
e.prototype.bubbleUpLabel = function(t, e, o) {
var i = this;
if ("" == t) return Promise.resolve();
var n = this.bubblepanel.getComponent("newSingleBubble");
n.bubbleUpLabel(t, e, !1, 0);
n.shakeBubble(o, 1);
return new Promise(function(t) {
cc.tween(i.bubblepanel).delay(1).call(function() {
n.cleanBubble();
t();
});
});
};
return r([ s ], e);
}(cc.Component));
o.IBattleActor = l;
cc._RF.pop();
}, {} ],