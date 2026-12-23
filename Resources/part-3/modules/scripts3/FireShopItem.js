FireShopItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "955387HEH9K1ZVLSMpZLDOR", "FireShopItem");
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
o.FireShopItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../../scripts/mgrs/LayerMgr"), h = t("../../../model3/FireModel"), u = t("../../../../scripts/gui/uicomponents/Alert"), d = cc._decorator, g = d.ccclass, m = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.icon = null;
e.limit = null;
e.costIcon = null;
e.costNum = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.limit = this.getPathByNode("limit").getComponent(cc.Label);
this.costNum = this.getPathByNode("costNum").getComponent(cc.Label);
this.addButtonListen(this.node, this, this.onClick);
var e = h.FireModel.shopData[this.data[0]][this.data[1]], o = e[1][0], i = a.getItem(o, "item");
if (i) {
this.nameLabel.string = c.getText(i.Name);
var s = e[1][1];
parseInt(s) > 1 && (this.nameLabel.string += "*" + s);
var n = cc.assetManager.getBundle("store");
this.setSpriteFrameName(this.icon, "precious", "precious" + o, null, n);
this.setSpriteFrameName(this.costIcon, "precious", "precious" + e[2][0], null, n);
this.costNum.string = e[2][1];
}
};
e.prototype.onClick = function() {
var t = this, e = h.FireModel.shopData[this.data[0]][this.data[1]];
e[4] >= e[3] ? u.default.show(c.getText(6000515)) : cc.assetManager.getBundle("prefabs").load("activeUI/fire/FireShopAlertUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.getComponent("FireShopAlertUI").setData(t.data);
p.PopUpMgr.addPopUp(i, l.LayerMgr.popUpLayer, 2, !0);
});
};
e.prototype.refresh = function() {
var t = h.FireModel.shopData[this.data[0]][this.data[1]], e = c.getText(5074).replace(/\[1\]/g, (t[3] - t[4]).toString());
e = e.replace(/\[2\]/g, t[3].toString());
this.limit.string = e;
};
n([ m(cc.Node) ], e.prototype, "icon", void 0);
n([ m(cc.Node) ], e.prototype, "costIcon", void 0);
return n([ g ], e);
}(r.UIComponent);
o.FireShopItem = f;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../model3/FireModel": "FireModel"
} ],