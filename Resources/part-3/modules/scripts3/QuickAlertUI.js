QuickAlertUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1e557qsD0RGM5CjzQv2s6g8", "QuickAlertUI");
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
o.QuickAlertUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/PackageModel"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/models/InventoryModel"), l = cc._decorator, h = l.ccclass, u = l.property, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/QuickAlertUI";
e.titleRed = null;
e.content = null;
e.btnCancel = null;
e.btnSure = null;
e.item = null;
e.itemInfos = [];
e.isHaveGoodEquip = !1;
return e;
}
e.prototype.setData = function(t, e) {
this.itemInfos = t;
this.isHaveGoodEquip = e;
};
e.prototype.onClickSure = function() {
var t = [];
this.itemInfos.forEach(function(e) {
t.push(e.uID);
});
p.InventoryModel.reqBatchResolveEquip(t);
c.PopUpMgr.removePopUp(this.node);
};
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
this.getPathByNode("Bg/TitleRed").active = this.isHaveGoodEquip;
this.item = this.getPathByNode("Bg/scrollview/view/content/item");
this.item.removeFromParent();
this.loadItems();
this.addButtonListen(this.btnCancel, this, function() {
c.PopUpMgr.removePopUp(e.node);
});
this.addButtonListen(this.btnSure, this, this.onClickSure);
};
e.prototype.loadItems = function() {
for (var t = 0; t < this.itemInfos.length; t++) {
var e = cc.instantiate(this.item), o = this.itemInfos[t];
e.getComponent(cc.Label).string = a.PackageModel.getEquipOrItemName(o);
e.color = cc.color(a.PackageModel.getItemLabelColor(o));
this.content.addChild(e);
}
};
n([ u(cc.Node) ], e.prototype, "content", void 0);
n([ u(cc.Node) ], e.prototype, "btnCancel", void 0);
n([ u(cc.Node) ], e.prototype, "btnSure", void 0);
return n([ h ], e);
}(r.UIComponent);
o.QuickAlertUI = d;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/PackageModel": void 0
} ],