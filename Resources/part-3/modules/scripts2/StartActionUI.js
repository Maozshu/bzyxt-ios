StartActionUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8b776Gu8BNAGaPemrUu4aS+", "StartActionUI");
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
o.StartActionUI = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/mgrs/LocalStorageMgr"), c = t("../../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../scripts/models/RoleOtherInfo"), h = cc._decorator, d = h.ccclass, u = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.normalP = null;
e.rebirthP = null;
e.nameLabel = null;
e.pages = [];
e.currentPage = 0;
e.callback = null;
e.childName = "";
e.prefabName = "taskUI/StartActionUI_";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.prefabName += c.RoleBaseInfo.sexId;
var e = cc.assetManager.getBundle("common_s");
if (cc.sys.platform == cc.sys.BYTEDANCE_GAME && e && e.getInfoWithPath("StartActionUI/zh/twoPage_c_4", cc.Texture2D)) {
var o = this.getPathByNode("Sprite2/averageBg/Sprite2_3");
this.setSpriteFrame(o, "StartActionUI/zh/twoPage_c_4", !0, function() {
o.active = !0;
}, e);
}
};
e.prototype.setData = function(t, e, o) {
void 0 === o && (o = "");
this.currentPage = t;
this.callback = e;
this.childName = o;
};
e.prototype.start = function() {
this.onNextPage();
};
e.prototype.onNextPage = function() {
if (3 != this.currentPage) {
for (var t = 0; t < this.pages.length; t++) this.pages[t].active = !1;
this.pages[this.currentPage].active = !0;
if (0 == this.currentPage) {
var e = this.childName.length > 0 ? this.childName : c.RoleBaseInfo.userName;
this.nameLabel.string = this.nameLabel.string.replace(/1/, p.RoleOtherInfo.changeInputWordStr(e));
if (a.LocalStorageMgr.getItem("Legacy" + c.RoleBaseInfo.roleID)) {
this.normalP.active = !1;
this.rebirthP.active = !0;
} else {
this.normalP.active = !0;
this.rebirthP.active = !1;
}
}
this.currentPage++;
} else {
r.PopUpMgr.removePopUp(this.node);
this.callback && this.callback();
}
};
n([ u(cc.Node) ], e.prototype, "normalP", void 0);
n([ u(cc.Node) ], e.prototype, "rebirthP", void 0);
n([ u(cc.Label) ], e.prototype, "nameLabel", void 0);
n([ u(cc.Node) ], e.prototype, "pages", void 0);
return n([ d ], e);
}(l.UIComponent);
o.StartActionUI = g;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/LocalStorageMgr": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0
} ],