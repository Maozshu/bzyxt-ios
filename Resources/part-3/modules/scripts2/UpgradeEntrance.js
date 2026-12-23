UpgradeEntrance: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8c6b2ZfZudPfZcibg/dXlXG", "UpgradeEntrance");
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
o.UpgradeEntrance = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/mgrs/BundleMgr"), c = t("../../../scripts/mgrs/LayerMgr"), l = t("../../../scripts/gui/uicomponents/UIComponent"), p = cc._decorator, h = p.ccclass, d = (p.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/UpgradeEntrance";
e.generalEquip = null;
e.packageEquip = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.generalEquip = this.getPathByNode("sprite/button1");
this.addButtonListen(this.generalEquip, this, this.onClickGeneralEquip);
this.packageEquip = this.getPathByNode("sprite/button2");
this.addButtonListen(this.packageEquip, this, this.onClickPackageEquip);
};
e.prototype.onClickGeneralEquip = function() {
r.PopUpMgr.removePopUp(this.node);
a.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
r.PopUpMgr.addPopUp(o, c.LayerMgr.popUpLayer);
o.addComponent("UpgradeEquipUI");
});
};
e.prototype.onClickPackageEquip = function() {
r.PopUpMgr.removePopUp(this.node);
a.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
r.PopUpMgr.addPopUp(o, c.LayerMgr.popUpLayer);
o.addComponent("UpgradePackageEquipUI");
});
};
return n([ h ], e);
}(l.UIComponent));
o.UpgradeEntrance = d;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0
} ],