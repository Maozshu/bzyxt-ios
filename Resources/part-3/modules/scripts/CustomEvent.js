CustomEvent: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a74a7+kz+1OPaxCSWWhBuC4", "CustomEvent");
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
});
Object.defineProperty(o, "__esModule", {
value: !0
});
o.CustomEvent = void 0;
var r = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.data = null;
e.cb = null;
return e;
}
return e;
}(cc.Event);
o.CustomEvent = r;
cc._RF.pop();
}, {} ],