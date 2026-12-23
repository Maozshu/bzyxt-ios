PlayCartoonUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ddf71xLL3BICZZ1KtInZucD", "PlayCartoonUI");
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
o.PlayCartoonUI = void 0;
var a = t("../../gameconfigs/AppData"), s = t("../../core/ui/mgrs/PopUpMgr"), l = t("../../models/vos/RoleBaseInfo"), c = t("../uicomponents/UIComponent"), p = t("../../mgrs/BundleMgr"), h = t("../../mgrs/LoginMgr"), u = cc._decorator.ccclass, f = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "comUI/PlayCartoonUI";
e.sprite = null;
e.currentIndex = 0;
e.callBack = null;
e.resKeyAy = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.currentIndex = 0;
this.callBack = null;
this.sprite = this.getPathByNode("sprite");
this.addButtonListen(this.node, this, this.nextCallBack);
};
e.prototype.setData = function(t, e) {
void 0 === e && (e = null);
this.callBack = e;
for (var o = 0; o < t.length; o++) this.resKeyAy.push(t[o]);
};
e.prototype.start = function() {
var t = this.resKeyAy[0];
t && this.showSprite(t);
};
e.prototype.showSprite = function(t) {
var e = l.RoleBaseInfo.sexId, o = a.lang, i = [ "ui/manhua/" + t, "ui/multilingual/" + o.toString() + "/pic/" + t, "ui/manhua/" + t + "_" + e, "ui/multilingual/" + o.toString() + "/pic/" + t + "_" + e ], n = "", r = cc.assetManager.getBundle("common_s");
if (h.LoginMgr.checkMiniGame() && r) {
for (var s = null, c = 0; c < i.length; c++) if (s = r.getInfoWithPath(i[c], cc.Texture2D)) {
n = i[c];
break;
}
s || (r = p.default.common);
} else r = p.default.common;
if ("" != n) this.setSpriteFrame(this.sprite, n, !0, null, r); else for (s = null, 
c = 0; c < i.length; c++) if (s = r.getInfoWithPath(i[c], cc.Texture2D)) {
this.setSpriteFrame(this.sprite, i[c], !0, null, r);
break;
}
};
e.prototype.nextCallBack = function() {
this.currentIndex++;
if (this.currentIndex < this.resKeyAy.length) {
var t = this.resKeyAy[this.currentIndex];
this.showSprite(t);
} else s.PopUpMgr.removePopUp(this.node);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.callBack && this.callBack();
};
return r([ u ], e);
}(c.UIComponent);
o.PlayCartoonUI = f;
cc._RF.pop();
}, {
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/AppData": "AppData",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/LoginMgr": "LoginMgr",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../uicomponents/UIComponent": "UIComponent"
} ],