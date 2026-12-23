InnerScrollControl: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "27dbcN9dzZDa7wH7hO3EZXP", "InnerScrollControl");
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
o.InnerScrollControl = void 0;
var a = cc._decorator.ccclass, s = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onEnable = function() {
this.node.on(cc.Node.EventType.TOUCH_START, this.onTouchBegan, this);
this.node.on(cc.Node.EventType.TOUCH_MOVE, this.onTouchBegan, this);
this.node.on(cc.Node.EventType.TOUCH_END, this.onTouchBegan, this);
this.node.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchBegan, this);
};
e.prototype.onDisable = function() {
this.node.off(cc.Node.EventType.TOUCH_START, this.onTouchBegan, this);
this.node.off(cc.Node.EventType.TOUCH_MOVE, this.onTouchBegan, this);
this.node.off(cc.Node.EventType.TOUCH_END, this.onTouchBegan, this);
this.node.off(cc.Node.EventType.TOUCH_CANCEL, this.onTouchBegan, this);
};
e.prototype.onTouchBegan = function(t) {
t.propagationStopped = !1;
};
return r([ a ], e);
}(cc.Component);
o.InnerScrollControl = s;
cc._RF.pop();
}, {} ],