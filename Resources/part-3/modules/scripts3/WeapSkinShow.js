WeapSkinShow: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e2d5fMtvP1Gp6B2uowEfa5d", "WeapSkinShow");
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
o.WeapSkinShow = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = cc._decorator.ccclass, p = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.preSpr = null;
e.des_0 = null;
e.des_1 = null;
e.prefabName = "weaponAppearanceUI/WeapSkinShow";
e.btnLabel = null;
e.callBackFunc = null;
e.titleStr = "";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.preSpr = this.getPathByNode("layout/pre");
var e = this.getPathByNode("layout/l_1/btn_0");
this.addButtonListen(e, this, this.onClick, 0);
e = this.getPathByNode("layout/l_1/btn_1");
this.addButtonListen(e, this, this.onClick, 1);
this.des_0 = this.getPathByNode("layout/l_0/des_0").getComponent(cc.Label);
this.des_1 = this.getPathByNode("layout/l_2/des_1").getComponent(cc.Label);
this.btnLabel = this.getPathByNode("layout/l_1/btn_0/title_0").getComponent(cc.Label);
};
e.prototype.setData = function(t, e, o, i) {
this.data = t;
e.length > 0 && (this.btnLabel.string = e);
o && (this.callBackFunc = o);
this.titleStr = i;
};
e.prototype.start = function() {
this.des_0.string = this.titleStr;
this.setSpriteFrame(this.preSpr, "weaponskin/" + this.data.pic, !0, function() {}, cc.assetManager.getBundle("fashion"));
this.des_0._forceUpdateRenderData();
var t = this.getPathByNode("layout/l_0");
this.des_0.node.height > t.height && (t.height = this.des_0.node.height);
};
e.prototype.onClick = function(t) {
0 == t.node.tag1 && this.callBackFunc && this.callBackFunc();
a.PopUpMgr.removePopUp(this.node);
};
return n([ c ], e);
}(r.UIComponent);
o.WeapSkinShow = p;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0
} ],