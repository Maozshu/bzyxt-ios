CardStripe: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4f2abcql/ZJB7ZI0iMMhx/O", "CardStripe");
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
o.CardStripe = void 0;
var r = cc._decorator.ccclass, a = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.speed = 0;
e.acc = 500;
e.maxSpeed = 1e3;
e.innerContent = null;
e.totalH = 266;
e.cardArr = null;
e.state = 0;
e.cruiseTime = 0;
e.desID = 0;
e.cb = null;
return e;
}
e.prototype.onLoad = function() {
this.innerContent = new cc.Node();
this.node.addChild(this.innerContent);
var t = new cc.Node();
this.innerContent.addChild(t);
var e = t.addComponent("ScrollingCard");
e.setRandomCardID(Math.floor(3 * Math.random()));
var o = new cc.Node();
o.setPosition(cc.v3(0, 133, 0));
this.innerContent.addChild(o);
var i = o.addComponent("ScrollingCard");
i.setRandomCardID(Math.floor(3 * Math.random()));
this.cardArr = [ e, i ];
};
e.prototype.setData = function(t) {
this.cb = t;
};
e.prototype.startRoll = function(t) {
this.setState(1);
this.acc = 500;
this.speed = 0;
this.desID = t;
};
e.prototype.setState = function(t) {
this.state = t;
};
e.prototype.getItemPositionYInView = function(t) {
var e = t.node.getParent().convertToWorldSpaceAR(t.node.getPosition());
return this.node.getParent().convertToNodeSpaceAR(e).y;
};
e.prototype.setCardNow = function(t) {
for (var e = 0; e < this.cardArr.length; ++e) this.cardArr[e].setCardID(t);
};
e.prototype.update = function(t) {
if (0 != this.state) {
if (2 == this.state) {
this.cruiseTime += t;
if (this.cruiseTime >= 1) {
this.acc = -300;
this.setState(3);
}
}
1 != this.state && 3 != this.state || (this.speed += this.acc * t);
if (this.speed > this.maxSpeed) {
this.speed = this.maxSpeed;
this.setState(2);
}
3 == this.state && this.speed < 100 && (this.speed = 100);
var e = this.innerContent.position.y;
e -= this.speed * t;
this.innerContent.setPosition(cc.v3(0, e, 0));
for (var o = 0; o < this.cardArr.length; ++o) {
var i = this.cardArr[o];
if (this.getItemPositionYInView(i) <= -133) if (4 == this.state) {
e = this.innerContent.position.y;
e = -133 * Math.floor(e / -133);
this.innerContent.setPosition(cc.v3(0, e, 0));
this.setState(0);
this.cb();
} else {
i.node.setPosition(cc.v3(0, i.node.position.y + this.totalH));
if (3 == this.state && this.speed <= 100) {
this.speed = 100;
i.setCardID(this.desID);
this.setState(4);
} else i.setRandomCardID(Math.floor(3 * Math.random()));
}
}
}
};
return n([ r ], e);
}(cc.Component);
o.CardStripe = a;
cc._RF.pop();
}, {} ],