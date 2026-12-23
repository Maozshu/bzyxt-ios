NetFail: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0b729WhaeFDCpuglZNl0Ej6", "NetFail");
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
o.NetFail = void 0;
var a = cc._decorator, s = a.ccclass, l = a.property, c = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.callback = null;
e.closeBtn = null;
return e;
}
e.prototype.onClose = function() {
this.callback && this.callback(0);
};
e.prototype.onRetry = function() {
this.callback && this.callback(1);
};
e.prototype.setClosable = function(t) {
this.closeBtn.active = t;
};
e.prototype.onDisable = function() {
this.callback = null;
};
r([ l(cc.Node) ], e.prototype, "closeBtn", void 0);
return r([ s ], e);
}(cc.Component);
o.NetFail = c;
cc._RF.pop();
}, {} ],