GoodEvilShopItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4ea85f06mtKrK8dxgVib662", "GoodEvilShopItem");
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
o.GoodEvilShopItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../model3/GoodEvilModel"), p = t("../../../gamescenes3/maputils3/GoodEvilUtil"), l = t("../../../../scripts/gui/uicomponents/Alert"), h = t("../../../../scripts/mgrs/BundleMgr"), u = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../../scripts/mgrs/LayerMgr"), g = t("../../../../scripts/core/events/MessageCenter"), m = t("../../../../scripts/utils/EvName"), f = t("../../../../scripts/models/vos/RoleBaseInfo"), y = cc._decorator, v = y.ccclass, _ = y.property, M = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.icon = null;
e.costIcon = null;
e.costNum = null;
e.limit = null;
e.lvBg = null;
e.lv = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.addButtonListen(this.node, this, this.onClick);
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.costNum = this.getPathByNode("costNum").getComponent(cc.Label);
this.limit = this.getPathByNode("limit").getComponent(cc.Label);
this.lv = this.getPathByNode("lvBg/lv").getComponent(cc.Label);
this.refresh();
};
e.prototype.addEventListeners = function() {
g.MessageCenter.on(m.EvName.GOOD_EVIL_REFRESH_SHOP, this.refreshAfterBuy, this);
};
e.prototype.removeEventListeners = function() {
g.MessageCenter.off(m.EvName.GOOD_EVIL_REFRESH_SHOP, this.refreshAfterBuy, this);
};
e.prototype.refreshAfterBuy = function(t, e) {
var o = c.GoodEvilModel.shopData[this.data];
if (o.id == e && o.rankNum > 0) {
var i = a.getText(5074);
i = (i = i.replace(/\[1\]/g, (o.rankNum - o.buyCount).toString())).replace(/\[2\]/g, o.rankNum.toString());
this.limit.string = i;
}
};
e.prototype.onClick = function() {
var t = this, e = c.GoodEvilModel.shopData[this.data];
e.rankNum > 0 && e.buyCount >= e.rankNum ? l.default.show(a.getText(6000732)) : h.default.prefabs.load("goodEvil/goodEvilShop/GoodEvilBuyUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.getComponent("GoodEvilBuyUI").setData(t.data);
u.PopUpMgr.addPopUp(i, d.LayerMgr.popUpLayer, u.Modal.Translucent, !0);
});
};
e.prototype.refresh = function() {
var t = c.GoodEvilModel.shopData[this.data];
this.nameLabel.string = a.getText(t.Name);
this.setSpriteFrameName(this.icon, "storeUI", "shop" + t.Name, null, cc.assetManager.getBundle("store"));
var e = p.GoodEvilUtil.getMyPrestigeLv() >= t.rankopen;
this.limit.node.active = e && t.rankNum > 0;
if (this.limit.node.active) {
var o = a.getText(5074);
o = (o = o.replace(/\[1\]/g, (t.rankNum - t.buyCount).toString())).replace(/\[2\]/g, t.rankNum.toString());
this.limit.string = o;
}
this.lvBg.active = !e;
var i = f.RoleBaseInfo.goodEvilCamp == f.RoleBaseInfo.goodCamp ? "label_2" : "label_1";
this.setSpriteFrameName(this.lvBg, "ui/ge/ge_store", i);
this.lv.string = p.GoodEvilUtil.getPrestigeLvDes(t.rankopen);
this.setSpriteFrame(this.costIcon, f.RoleBaseInfo.goodEvilCamp == f.RoleBaseInfo.goodCamp ? "ui/ge/g_icon" : "ui/ge/e_icon");
this.costNum.string = t.Price;
};
n([ _(cc.Node) ], e.prototype, "icon", void 0);
n([ _(cc.Node) ], e.prototype, "costIcon", void 0);
n([ _(cc.Node) ], e.prototype, "lvBg", void 0);
return n([ v ], e);
}(r.UIComponent);
o.GoodEvilShopItem = M;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../gamescenes3/maputils3/GoodEvilUtil": "GoodEvilUtil",
"../../../model3/GoodEvilModel": "GoodEvilModel"
} ],