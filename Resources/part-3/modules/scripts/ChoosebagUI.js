ChoosebagUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "408d08WeJVBl4bvaTT0BfaM", "ChoosebagUI");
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
o.ChoosebagUI = void 0;
var a = t("../../uicomponents/UIComponent"), s = cc._decorator.ccclass, l = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "comUI/tanchuang/ChoosebagUI";
e.titleLabel = null;
e.btn1 = null;
e.btn2 = null;
e.content = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.btn1 = this.getPathByNode("frame1/button_b_1");
this.addButtonListen(this.btn1, this, this.onClick, 0);
this.btn2 = this.getPathByNode("frame1/button_b_2");
this.addButtonListen(this.btn2, this, this.onClick, 1);
this.content = this.getPathByNode("frame1/scrollview/view/content");
this.getPathByNode("frame1").on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
};
e.prototype.start = function() {};
e.prototype.onClick = function() {};
return r([ s ], e);
}(a.UIComponent);
o.ChoosebagUI = l;
cc._RF.pop();
}, {
"../../uicomponents/UIComponent": "UIComponent"
} ],