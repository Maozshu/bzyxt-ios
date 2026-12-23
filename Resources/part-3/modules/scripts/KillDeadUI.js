KillDeadUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "13b1a71hFZKwJN741HcaxfW", "KillDeadUI");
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
o.KillDeadUI = void 0;
var a = t("../../core/ui/mgrs/PopUpMgr"), s = t("../uicomponents/UIComponent"), l = cc._decorator.ccclass, c = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "comUI/KillDeadUI";
e.bg = null;
e.label = null;
e.timeIdAy = [];
e.callBack = null;
e.wordIndex = 0;
e.isComplete = !1;
e.currentShowStr = "";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.timeIdAy = [];
this.callBack = null;
this.wordIndex = 0;
this.bg = this.getPathByNode("Bg");
this.label = this.getPathByNode("Bg/Label");
this.label.getComponent(cc.Label).string = "";
this.node.flag = 1;
};
e.prototype.start = function() {
var t = this;
this.data.hasOwnProperty("clearValue") || a.PopUpMgr.cleanup();
this.data.hasOwnProperty("str") && (this.currentShowStr = this.data.str);
this.data.hasOwnProperty("callBack") && (this.callBack = this.data.callBack);
var e = this.label.getComponent(cc.Label);
this.typerEffect(e, this.currentShowStr, 120, function() {
t.backFun();
});
this.node.on(cc.Node.EventType.TOUCH_END, function(e) {
e.stopPropagation();
if (t.isComplete) {
t.isComplete = !1;
t.callBack && t.callBack();
a.PopUpMgr.removePopUp(t.node);
} else if (t.label.getComponent(cc.Label).string.length < t.currentShowStr.length) {
t.label.getComponent(cc.Label).string = t.currentShowStr;
t.backFun();
}
}, this);
};
e.prototype.backFun = function() {
this.isComplete = !0;
for (var t = this.currentShowStr.split("").length, e = 0; e < t; e++) clearTimeout(this.timeIdAy[e]);
this.wordIndex = 0;
this.timeIdAy = [];
};
e.prototype.typerEffect = function(t, e, o, i) {
for (var n = this, r = e.split(""), a = r.length, s = 0; s < a; ++s) {
var l = setTimeout(function() {
t.string = t.string + r[n.wordIndex++];
n.wordIndex > a - 1 && null != i && i();
}, o * s);
this.timeIdAy.push(l);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
for (var e = 0; e < this.timeIdAy.length; e++) clearTimeout(this.timeIdAy[e]);
this.currentShowStr = "";
this.wordIndex = 0;
this.timeIdAy = [];
};
return r([ l ], e);
}(s.UIComponent);
o.KillDeadUI = c;
cc._RF.pop();
}, {
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../uicomponents/UIComponent": "UIComponent"
} ],