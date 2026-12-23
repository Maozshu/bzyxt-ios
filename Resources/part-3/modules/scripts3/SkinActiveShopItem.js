SkinActiveShopItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "fdf9b2tBCtJ5IvjCwjqPZms", "SkinActiveShopItem");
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
o.SkinActiveShopItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../utils3/RogueUtil"), h = t("../../../../scripts/core/events/MessageCenter"), u = t("../../../../scripts/utils/EvName"), d = t("../../../../scripts/gui/uicomponents/Alert"), g = t("../../../model3/SkinModel"), m = cc._decorator, f = m.ccclass, y = m.property, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.icon = null;
e.nameLabel = null;
e.priceLayout = null;
e.costNum = null;
e.freeLabel = null;
e.obtained = null;
e.btnPlay = null;
e.freeIcon = null;
e.skinId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.costNum = this.getPathByNode("priceLayout/costNum").getComponent(cc.Label);
this.freeLabel = this.getPathByNode("freeLabel").getComponent(cc.Label);
this.addButtonListen(this.node, this, this.onClick);
this.addButtonListen(this.btnPlay, this, this.onClickPlay);
this.setCf();
g.SkinModel.setIllustratePic(this.icon, this.skinCf.skill, this);
this.nameLabel.string = this.getNameStr();
if (0 == this.shopCf.price) this.freeLabel.node.active = !0; else {
this.priceLayout.active = !0;
this.costNum.string = this.shopCf.price.toString();
}
this.refresh();
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(u.EvName.SKIN_ACTIVE_SHOP_BUY, this.onBuy, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(u.EvName.SKIN_ACTIVE_SHOP_BUY, this.onBuy, this);
};
e.prototype.setCf = function() {
this.shopCf = a.getItem(this.data, "skillskin_shop");
this.skinId = this.shopCf.item;
this.skinCf = a.getItem(this.shopCf.item, "skillskin");
};
e.prototype.refresh = function() {
this.freeIcon.active = 0 == this.shopCf.price && !g.SkinModel.isHaveSkin(this.skinId);
this.obtained.active = g.SkinModel.isHaveSkin(this.skinId);
};
e.prototype.onBuy = function() {
this.refresh();
};
e.prototype.getNameStr = function() {
return c.getText(this.skinCf.name);
};
e.prototype.onClick = function() {
var t = this;
g.SkinModel.isHaveSkin(this.skinId) ? d.default.show(c.getText(6003130)) : l.RogueUtil.showBuy({
price: this.shopCf.price,
priceDes: c.getText(506),
notEnoughPriceTip: c.getText(9223),
havePriceNum: p.RoleBaseInfo.gold,
haveItemNum: 0,
limit: 1,
name: this.getNameStr(),
des: c.getText(this.skinCf.des),
buyFunc: function() {
g.SkinModel.buySingleActiveShop(t.data);
},
checkCanBuy: function() {
if (!g.SkinModel.isActiveCanBuy()) {
d.default.show(c.getText(6003633));
return !1;
}
return !0;
}
});
};
e.prototype.onClickPlay = function() {
g.SkinModel.showChangeSkinAnimation(this.skinId);
};
n([ y(cc.Node) ], e.prototype, "icon", void 0);
n([ y(cc.Node) ], e.prototype, "priceLayout", void 0);
n([ y(cc.Node) ], e.prototype, "obtained", void 0);
n([ y(cc.Node) ], e.prototype, "btnPlay", void 0);
n([ y(cc.Node) ], e.prototype, "freeIcon", void 0);
return n([ f ], e);
}(r.UIComponent);
o.SkinActiveShopItem = v;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/SkinModel": "SkinModel",
"../../../utils3/RogueUtil": "RogueUtil"
} ],