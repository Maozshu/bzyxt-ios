TouchableObj: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2879biHr7pM5YrTi4WOGV5F", "TouchableObj");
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
o.TouchableObj = void 0;
var a = t("../../core/events/CustomEvent"), s = t("../../utils/EvName"), l = t("./ObjectBase"), c = cc._decorator.ccclass, p = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.out = cc.v3();
e.outV2 = cc.v2();
e.onTouch = !1;
e.touchStartTime = 0;
e.touchEndTime = 0;
return e;
}
e.prototype.hitTest = function(t) {
return !!this.node.active && this.testMethod(t);
};
e.prototype.testMethod = function() {
return !1;
};
e.prototype.onTouchBegin = function() {
this.onTouch = !0;
this.touchStartTime = Date.now();
return this.touchStart();
};
e.prototype.touchStart = function() {
return !0;
};
e.prototype.touchCancel = function() {
this.onTouch = !1;
};
e.prototype.onTouchEnd = function() {
this.touchEndTime = Date.now();
var t = this.touchEnd();
this.onTouch = !1;
return t;
};
e.prototype.touchEnd = function() {
var t = new a.CustomEvent(s.EvName.SCENEOBJ_TAPPED, !0);
t.data = this.sceneID;
this.node.dispatchEvent(t);
return !0;
};
e.prototype.reaction = function() {};
e.prototype.changeNpcModel = function() {};
e.prototype.resetNpcModel = function() {};
return r([ c ], e);
}(l.ObjectBase);
o.TouchableObj = p;
cc._RF.pop();
}, {
"../../core/events/CustomEvent": "CustomEvent",
"../../utils/EvName": "EvName",
"./ObjectBase": "ObjectBase"
} ],