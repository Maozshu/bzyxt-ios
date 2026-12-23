StealHand: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3df48d9fCFN7IZy3/mJ2hZP", "StealHand");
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
o.StealHand = void 0;
var r = cc._decorator, a = r.ccclass, c = r.property, l = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.line = null;
e.hook = null;
e.bag = null;
return e;
}
e.prototype.onLoad = function() {
this.bag.active = !1;
};
e.prototype.setLength = function(t) {
this.line.setContentSize(cc.size(2, t));
this.hook.setPosition(this.hook.position.x, -t);
this.bag.setPosition(this.bag.position.x, -t - 15);
};
e.prototype.getLength = function() {
return -this.hook.position.y;
};
e.prototype.showBag = function() {
this.bag.active = !0;
};
n([ c(cc.Node) ], e.prototype, "line", void 0);
n([ c(cc.Node) ], e.prototype, "hook", void 0);
n([ c(cc.Node) ], e.prototype, "bag", void 0);
return n([ a ], e);
}(cc.Component);
o.StealHand = l;
cc._RF.pop();
}, {} ],