PrisonTimeAlert: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a5827UUvoNLlJYbTp/I6KkQ", "PrisonTimeAlert");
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
o.PrisonTimeAlert = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = cc._decorator, c = a.ccclass, l = a.property, p = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.label2 = null;
e.time1 = 0;
e.hours = 0;
e.mins = 0;
e.secs = 0;
e.prefabName = "stealUI/PrisonTimeAlert";
return e;
}
e.prototype.update = function(t) {
this.time1 -= t;
this.time1 < 0 && (this.time1 = 0);
var e = Math.floor(this.time1 / 3600), o = Math.floor((this.time1 - 3600 * e) / 60), i = Math.floor(this.time1 % 60);
if (this.hours != e || this.mins != o || this.secs != i) {
this.hours = e;
this.mins = o;
this.secs = i;
var s = o >= 10 ? o.toString() : "0" + o, n = i >= 10 ? i.toString() : "0" + i, r = e >= 10 ? e.toString() : "0" + e;
this.label2.string = r + ":" + s + ":" + n;
}
};
n([ l(cc.Label) ], e.prototype, "label2", void 0);
return n([ c ], e);
}(r.UIComponent);
o.PrisonTimeAlert = p;
cc._RF.pop();
}, {
"../../../scripts/gui/uicomponents/UIComponent": void 0
} ],