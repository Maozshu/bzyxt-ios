DollGrear: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5913agIDFBG2KQ41CE39Z09", "DollGrear");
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
o.DollGear = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/utils/EvName"), p = cc._decorator, l = p.ccclass, h = (p.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.hand = null;
e.handNode = null;
e.state = 0;
e.a = 15;
e.time = 0;
e.stretchSpeed = 200;
e.limit = 1;
return e;
}
e.prototype.onLoad = function() {
this.hand = this.node.addComponent("DollHand");
this.handNode = this.node.getChildByName("hand");
};
e.prototype.updateStick = function(t) {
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
r.MessageCenter.dispatch(c.EvName.CATCH_DOLL_LOCK, {
lockData: !1
});
}
this.hand.setLength(e);
break;

case 3:
e = this.hand.getLength();
if ((e -= this.stretchSpeed * t) <= 90) {
e = 90;
this.state = 4;
}
this.hand.setLength(e);
break;

case 4:
case 5:
break;

default:
this.time += t;
var o = 45 * Math.sin(3 * this.time);
this.handNode.angle = o;
}
};
e.prototype.getHandPos = function() {
return this.node.parent.convertToNodeSpaceAR(this.handNode.convertToWorldSpaceAR(cc.v2(0, -this.hand.getLength())));
};
e.prototype.stretch = function(t) {
if (0 == this.state) {
this.limit = t;
this.state = 1;
this.stretchSpeed = 200;
this.hand.stopAni();
r.MessageCenter.dispatch(c.EvName.CATCH_DOLL_LOCK, {
lockData: !0
});
}
};
e.prototype.unstretch = function() {
this.stretchSpeed = 300;
this.state = 3;
};
e.prototype.changeHand = function(t) {
this.hand.changeHand(t);
this.hand.clearBage();
this.state = 0;
};
e.prototype.playDrawAni = function(t) {
var e = this;
this.state = 5;
this.hand.playDrawAni(function() {
t();
e.state = 3;
});
};
e.prototype.catchBag = function(t, e) {
this.limit--;
this.hand.toBag(t);
if (this.limit <= 0 && 1 != e) {
this.stretchSpeed = 300;
this.state = 3;
}
};
return n([ l ], e);
}(a.UIComponent));
o.DollGear = h;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/utils/EvName": void 0
} ],