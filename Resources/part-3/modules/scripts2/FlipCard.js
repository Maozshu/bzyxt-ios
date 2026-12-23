FlipCard: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "925eeR/zyFC3osj4z3HtoSG", "FlipCard");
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
o.FlipCard = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = cc._decorator, c = a.ccclass, l = (a.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.sprite1 = null;
e.callBack = null;
e.spriteIcon = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.sprite1 = this.getPathByNode("Item");
this.sprite1.active = !0;
this.spriteIcon = this.getPathByNode("Icon");
this.spriteIcon.active = !1;
};
e.prototype.setCard = function(t) {
this.setSpriteFrameName(this.spriteIcon, "ui/chuochuoLuck/aboutmoney", "shop" + t);
};
e.prototype.closeCard = function() {
this.spriteIcon.active = !1;
this.sprite1.active = !0;
};
e.prototype.changeFlip = function(t) {
this.node.getComponent(cc.Button).interactable = t;
};
e.prototype.openCard = function(t, e) {
this.sprite1.active = !1;
this.spriteIcon.active = !0;
this.setCard(t);
this.node.getComponent(cc.Button).interactable = !1;
e && e();
};
e.prototype.moveAction = function(t) {
var e = this;
cc.tween(this.node).delay(.5).to(.3, {
position: cc.v3(0, 0, 0)
}).delay(.3).to(.3, {
position: cc.v3(t)
}).call(function() {
e.node.getComponent(cc.Button).interactable = !0;
}).start();
};
return n([ c ], e);
}(r.UIComponent));
o.FlipCard = l;
cc._RF.pop();
}, {
"../../../scripts/gui/uicomponents/UIComponent": void 0
} ],