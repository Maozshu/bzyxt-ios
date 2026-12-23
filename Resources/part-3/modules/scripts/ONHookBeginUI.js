ONHookBeginUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "24320R6neZL7KqJ4F0uzO5D", "ONHookBeginUI");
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
o.ONHookBeginUI = void 0;
var a = t("../../mgrs/LoginMgr"), s = t("../uicomponents/UIComponent"), l = cc._decorator.ccclass, c = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "comUI/ONHookBeginUI";
e.sitSp = null;
e.btn = null;
e.tispBnt = null;
e.labeltitle = null;
e.labeldes = null;
e.labelSucce = null;
e.labelLevel = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.sitSp = this.getPathByNode("sit_woman");
this.btn = this.getPathByNode("Button");
this.btn.active = !1;
this.addButtonListen(this.btn, this, this.onClick);
this.tispBnt = this.getPathByNode("TispButton");
this.addButtonListen(this.tispBnt, this, this.onClickTisp);
this.tispBnt.active = !1;
this.labeltitle = this.getPathByNode("Label-title");
this.labeldes = this.getPathByNode("Label-des");
this.labelSucce = this.getPathByNode("DownNode/Label-success");
this.labelLevel = this.getPathByNode("DownNode/Label-level");
this.labeldes.getComponent(cc.Label).string = "";
this.labeltitle.getComponent(cc.Label).string = "";
this.labelSucce.getComponent(cc.Label).string = "";
this.labelLevel.getComponent(cc.Label).string = "";
(a.LoginMgr.checkMiniGame() || a.LoginMgr.checkMiniH5()) && (this.tispBnt.getComponent(cc.Widget).top += 60);
};
e.prototype.onClick = function() {};
e.prototype.onClickTisp = function() {};
e.prototype.onChangeSitSp = function(t) {
this.setSpriteFrame(this.sitSp, t);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
return r([ l ], e);
}(s.UIComponent);
o.ONHookBeginUI = c;
cc._RF.pop();
}, {
"../../mgrs/LoginMgr": "LoginMgr",
"../uicomponents/UIComponent": "UIComponent"
} ],