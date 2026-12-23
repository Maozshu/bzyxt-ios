LicensesUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "044feTV2qRBx7yHfaiChz/y", "LicensesUI");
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
o.LicensesUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/utils/EvName"), p = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "notice/NoticeUI";
e.url = "";
e.titleStr = "";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.backBtn = this.getPathByNode("UINode/TopNode/button");
this.addButtonListen(this.backBtn, this, this.onClick);
this.webView = this.getPathByNode("UINode/Bg/WebView");
this.title = this.getPathByNode("UINode/label").getComponent(cc.Label);
};
e.prototype.setShowData = function(t, e) {
this.url = t;
this.titleStr = e;
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(l.EvName.CLOSE_CUSTOM_SERVICE, this.closeCustomUI, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(l.EvName.CLOSE_CUSTOM_SERVICE, this.closeCustomUI, this);
};
e.prototype.start = function() {
var t;
this.title.string = this.titleStr;
var e = cc.sys.getSafeAreaRect();
null === (t = this.webView) || void 0 === t || t.setContentSize(cc.size(e.width, e.height - 120));
this.webView.getComponent(cc.WebView).url = this.url;
};
e.prototype.closeCustomUI = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClick = function() {
a.PopUpMgr.removePopUp(this.node);
};
return n([ p ], e);
}(c.UIComponent);
o.LicensesUI = h;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/utils/EvName": void 0
} ],