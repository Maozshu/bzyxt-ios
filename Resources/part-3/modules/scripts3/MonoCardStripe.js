MonoCardStripe: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f588fjLtxBIcpEaI1RBI3D2", "MonoCardStripe");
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
o.MonoCardStripe = void 0;
var r = t("../../../../../scripts/gui/uicomponents/UIComponent"), a = cc._decorator, c = a.ccclass, p = (a.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.speed = 0;
e.acc = 0;
e.normalSpeed = 1250;
e.curId = 0;
e.cardH = 0;
e.cardArr = [];
e.state = 0;
e.desID = 0;
e.cb = null;
e.minMoveNum = 2;
e.notSetDatas = !0;
e.count = 0;
return e;
}
e.prototype.addCurId = function() {
this.curId = this.curId + 1;
this.curId > 9 && (this.curId = 0);
};
e.prototype.onLoad = function() {
this.cardH = this.node.height + 3;
var t = this.node.getChildByName("card1").getComponent(cc.Label), e = this.node.getChildByName("card2").getComponent(cc.Label);
this.cardArr = [ t, e ];
e.node.y = this.cardH;
this.curId = Math.floor(10 * Math.random());
t.getComponent(cc.Label).string = this.curId.toString();
this.addCurId();
e.getComponent(cc.Label).string = this.curId.toString();
};
e.prototype.startRoll = function() {
this.speed = this.normalSpeed;
this.setState(1);
};
e.prototype.getDis = function() {
for (var t = this.cardArr[0].node.y > 0 ? this.cardArr[0].node.y : this.cardArr[1].node.y, e = this.curId, o = 0; !(e % 10 == this.desID && o > this.minMoveNum); ) {
e++;
o++;
t += this.cardH;
}
return t;
};
e.prototype.setDatas = function() {
var t = this.getDis();
this.acc = this.normalSpeed * this.normalSpeed / (2 * t);
};
e.prototype.stopRoll = function(t, e) {
void 0 === e && (e = null);
this.desID = t;
this.cb = e;
this.setState(2);
};
e.prototype.setState = function(t) {
this.state = t;
};
e.prototype.update = function(t) {
if (0 != this.state) {
var e = 0;
if (1 == this.state) e = this.speed * t; else if (2 == this.state) {
if (this.notSetDatas) {
this.setDatas();
this.notSetDatas = !1;
}
var o = t;
this.speed - this.acc * t < 0 && (o = this.speed / this.acc);
e = this.speed * o + .5 * this.acc * o * o;
this.speed -= this.acc * t;
}
for (var i = 0; i < this.cardArr.length; ++i) {
var s = this.cardArr[i];
s.node.y -= e;
if (s.node.y < -this.cardH) {
if (2 == this.state && this.curId == this.desID && this.count > this.minMoveNum) {
this.cardArr[0].string == this.desID.toString() ? this.cardArr[0].node.y = 0 : this.cardArr[1].node.y = 0;
this.setState(0);
this.cb && this.cb();
return;
}
s.node.y += 2 * this.cardH;
this.addCurId();
2 == this.state && this.count++;
s.string = this.curId.toString();
}
}
}
};
return n([ c ], e);
}(r.UIComponent));
o.MonoCardStripe = p;
cc._RF.pop();
}, {
"../../../../../scripts/gui/uicomponents/UIComponent": void 0
} ],