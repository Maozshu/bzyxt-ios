StealGear: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4d7b5ui2EpByZNjbTLj8dZh", "StealGear");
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
o.StealGear = void 0;
var r = t("./StealHand"), a = cc._decorator, c = a.ccclass, l = a.property, p = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.stealHand = null;
e.state = 0;
e.a = 0;
e.time = 0;
e.stretchSpeed = 0;
e.hand = null;
return e;
}
e.prototype.onLoad = function() {
this.state = 0;
this.a = 15;
this.time = 0;
this.stretchSpeed = 200;
this.hand = this.stealHand.getComponent(r.StealHand);
};
e.prototype.update = function(t) {
switch (this.state) {
case 1:
var e = this.hand.getLength();
e += this.stretchSpeed * t;
this.hand.setLength(e);
break;

case 2:
e = this.hand.getLength();
if ((e -= this.stretchSpeed * t) <= 90) {
e = 90;
this.state = 0;
}
this.hand.setLength(e);
break;

case 3:
e = this.hand.getLength();
(e -= this.stretchSpeed * t) <= 90 && (e = 90);
this.hand.setLength(e);
break;

case 4:
cc.log("steal hand stoped");
break;

default:
this.time += t;
var o = 45 * Math.sin(3 * this.time);
this.hand.node.angle = o;
}
};
e.prototype.getHandPos = function() {
var t = this.hand.getLength(), e = this.hand.node.convertToWorldSpaceAR(cc.v3(0, -t));
return this.node.parent.convertToNodeSpaceAR(e);
};
e.prototype.stretch = function() {
0 != this.state && 4 != this.state || (this.state = 1);
};
e.prototype.handWait = function() {
0 == this.state && (this.state = 4);
};
e.prototype.unstretch = function() {
this.state = 2;
};
e.prototype.catchBag = function() {
this.state = 3;
this.hand.showBag();
};
n([ l(cc.Node) ], e.prototype, "stealHand", void 0);
return n([ c ], e);
}(cc.Component);
o.StealGear = p;
cc._RF.pop();
}, {
"./StealHand": "StealHand"
} ],