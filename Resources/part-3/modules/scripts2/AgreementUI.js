AgreementUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "57d4cOIg8VHhbQuQ2gdmY6T", "AgreementUI");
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
o.AgreementUI = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/mgrs/LoginMgr"), l = cc._decorator.ccclass, p = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "Login/AgreementUI";
e.url = "";
e.titleStr = "";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.backBtn = this.getPathByNode("TopNode/Button");
this.addButtonListen(this.backBtn, this, this.onClick);
this.webView = this.getPathByNode("Bg/WebView");
this.title = this.getPathByNode("TopNode/label").getComponent(cc.Label);
};
e.prototype.setShowData = function(t, e) {
this.url = t;
this.titleStr = e;
};
e.prototype.start = function() {
this.title.string = this.titleStr;
this.webView.getComponent(cc.WebView).url = this.url;
};
e.prototype.onClick = function() {
r.PopUpMgr.removePopUp(this.node);
c.LoginMgr.cannotQuit = !1;
};
return n([ l ], e);
}(a.UIComponent);
o.AgreementUI = p;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/LoginMgr": void 0
} ],