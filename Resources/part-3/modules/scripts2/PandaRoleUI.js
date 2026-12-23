PandaRoleUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "61ef3asGqJNELBLQuaHKsFZ", "PandaRoleUI");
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
o.PandaRoleUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = cc._decorator.ccclass, c = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "home/PandaDressUI";
e.imageArray = [];
e.expressId = 0;
e.expressImage = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.expressImage = this.getPathByNode("experssImage");
};
e.prototype.start = function() {
this.showRoleDressUI();
};
e.prototype.setDressData = function(t) {
this.expressId = parseInt(t);
};
e.prototype.showRoleDressUI = function() {
this.setColorSpriteFrame(this.getPathByNode("fashionCoatImg"), "xiongmaoren/xmr_02");
this.setColorSpriteFrame(this.getPathByNode("headImage"), "xiongmaoren/xmr_01");
if (this.expressId > 1) {
var t = cc.assetManager.getBundle("fashion");
this.setSpriteFrame(this.expressImage, "lian/3_0_b" + this.expressId + "_0", !0, null, t);
} else this.setColorSpriteFrame(this.expressImage, "xiongmaoren/xmr_biaoqing");
};
e.prototype.changeRoleExpress = function(t) {
var e = "xmr_biaoqing";
if (t > 1) {
e = "3_0_b" + t + "_0";
var o = cc.assetManager.getBundle("fashion");
this.setSpriteFrame(this.expressImage, "lian/" + e, !0, null, o);
} else this.setColorSpriteFrame(this.expressImage, "xiongmaoren/3_0_b" + this.expressId + "_0");
};
return n([ a ], e);
}(r.UIComponent);
o.PandaRoleUI = c;
cc._RF.pop();
}, {
"../../../../scripts/gui/uicomponents/UIComponent": void 0
} ],