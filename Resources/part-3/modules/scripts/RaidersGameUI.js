RaidersGameUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "414d2VKbdxOHrKFkj+WTdAg", "RaidersGameUI");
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
o.RaidersGameUI = void 0;
var a = t("../../../gameconfigs/LangMgr"), s = t("../../../gameconfigs/AppData"), l = t("../../uicomponents/Alert"), c = t("../../uicomponents/UIComponent"), p = t("../../../mgrs/LoginMgr"), h = cc._decorator.ccclass, u = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "network/settingUI/RaidersGameUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
if (p.LoginMgr.isMiniIos(1)) {
this.getPathByNode("Bg/Button_0").active = !1;
this.getPathByNode("Bg/Button_6").active = !1;
}
};
e.prototype.onClickBtn = function(t, e) {
var o = [ 892, 893, 894, 895, 896, 927, 4427 ];
switch (s.mode) {
case s.M_NATIVE:
0 != s.platformID && (o = [ 892, 893, 894, 895, 896, 1171, 4427 ]);
break;

case s.M_WEB:
o = [ 892, 893, 894, 895, 896, 1171, 4427 ];
}
l.default.show(a.getText(o[parseInt(e)]));
};
return r([ h ], e);
}(c.UIComponent);
o.RaidersGameUI = u;
cc._RF.pop();
}, {
"../../../gameconfigs/AppData": "AppData",
"../../../gameconfigs/LangMgr": "LangMgr",
"../../../mgrs/LoginMgr": "LoginMgr",
"../../uicomponents/Alert": "Alert",
"../../uicomponents/UIComponent": "UIComponent"
} ],