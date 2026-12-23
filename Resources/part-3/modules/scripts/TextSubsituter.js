TextSubsituter: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "09c00HT7cxJRKmU67fapy3e", "TextSubsituter");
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
o.TextSubsituter = void 0;
var a = t("../../gameconfigs/LangMgr"), s = cc._decorator, l = s.ccclass, c = s.property, p = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.pattern = "#";
return e;
}
e.prototype.onLoad = function() {
this.traverseNode(this.node);
};
e.prototype.traverseNode = function(t) {
for (var e = t.children, o = e.length, i = 0; i < o; ++i) {
var n = e[i], r = n.getComponent(cc.Label);
if (r) {
var s = r.string;
s.length > 0 && s.charAt(0) === this.pattern && (r.string = a.getText(s.substring(1)));
}
this.traverseNode(n);
}
};
r([ c(cc.CCString) ], e.prototype, "pattern", void 0);
return r([ l ], e);
}(cc.Component);
o.TextSubsituter = p;
cc._RF.pop();
}, {
"../../gameconfigs/LangMgr": "LangMgr"
} ],