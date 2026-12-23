Alert4: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "18eb1NhavRGxqyGz8yxqd0p", "Alert4");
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
o.Alert4 = void 0;
var a = t("./UIComponent"), s = cc._decorator.ccclass, l = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "Alert4";
e.label = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.label = this.getPathByNode("Label");
};
e.prototype.start = function() {
var t = this.node.width - 70, e = this.label.getComponent(cc.Label), o = this.data.split("\n"), i = Math.floor(t / 25), n = !1;
if (o.length > 1) for (var r = 0; r < o.length; r++) {
var a = String(o[r]).replace(/[^\x00-\xff]/g, "aa").length;
if (Math.floor(a / 2) + 1 >= i) {
n = !0;
break;
}
} else {
a = String(this.data).replace(/[^\x00-\xff]/g, "aa").length;
Math.floor(a / 2) + 1 >= i && (n = !0);
}
e.horizontalAlign = n ? cc.Label.HorizontalAlign.LEFT : cc.Label.HorizontalAlign.CENTER;
this.label.width = t;
e.overflow = cc.Label.Overflow.RESIZE_HEIGHT;
e.string = this.data;
};
return r([ s ], e);
}(a.UIComponent);
o.Alert4 = l;
cc._RF.pop();
}, {
"./UIComponent": "UIComponent"
} ],