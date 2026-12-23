BirthPlaceUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6f58eGlTVxHIqMhD5ktmrz4", "BirthPlaceUI");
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
o.BirthPlaceUI = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/mgrs/BundleMgr"), c = t("../../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../../scripts/gui/uicomponents/Alert"), p = t("../../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../../scripts/gameconfigs/LangMgr"), d = t("../../../../scripts/mgrs/SaveDataMgr"), u = t("../../../../scripts/mgrs/LayerMgr"), g = cc._decorator.ccclass, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "Login/BirthPlaceUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
d.SaveDataMgr.resetRoleAllData();
c.RoleBaseInfo.initBaseData();
};
e.prototype.start = function() {};
e.prototype.onSelectEvent = function(t, e) {
var o = e;
if (o > 269) {
u.LayerMgr.popUpLayer = u.LayerMgr.popUpLayer1 = this.node.parent;
l.default.show(h.getText(272));
} else {
c.RoleBaseInfo.birthIdId = parseInt(o);
r.PopUpMgr.removePopUp(this.node);
a.default.prefabs.load("Login/SelectSexUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
r.PopUpMgr.addPopUp(o, u.LayerMgr.topLayer, 0);
});
}
};
return n([ g ], e);
}(p.UIComponent);
o.BirthPlaceUI = f;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/SaveDataMgr": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0
} ],