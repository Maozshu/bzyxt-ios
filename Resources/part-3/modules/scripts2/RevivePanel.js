RevivePanel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f760dGx7m1HiqX90wGPbqTv", "RevivePanel");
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
o.RevivePanel = void 0;
var r = cc._decorator, a = r.ccclass, c = r.property, l = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.description = null;
e.callback = null;
return e;
}
e.prototype.onBtnClick = function(t, e) {
this.callback(Number(e));
};
e.prototype.setCb = function(t) {
this.callback = t;
};
n([ c(cc.Label) ], e.prototype, "description", void 0);
return n([ a ], e);
}(cc.Component);
o.RevivePanel = l;
cc._RF.pop();
}, {} ],