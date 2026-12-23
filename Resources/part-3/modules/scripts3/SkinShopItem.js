SkinShopItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "cf114+TdFVJFZJJ8OT5AMnb", "SkinShopItem");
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
o.SkinShopItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../utils3/RogueUtil"), h = t("../../../../scripts/core/events/MessageCenter"), u = t("../../../../scripts/utils/EvName"), d = t("../../../../scripts/gui/uicomponents/Alert"), g = t("../../../model3/SkinModel"), m = cc._decorator, f = m.ccclass, y = m.property, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.icon = null;
e.nameLabel = null;
e.costNum = null;
e.obtained = null;
e.btnPlay = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.costNum = this.getPathByNode("layout/costNum").getComponent(cc.Label);
this.addButtonListen(this.node, this, this.onClick);
this.addButtonListen(this.btnPlay, this, this.onClickPlay);
this.setCf();
this.setIcon();
this.nameLabel.string = this.getNameStr();
this.costNum.string = this.cf.price.toString();
this.setObtained();
this.btnPlay.active = 2 == this.cf.type;
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(u.EvName.SKIN_SHOP_BUY, this.onBuy, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(u.EvName.SKIN_SHOP_BUY, this.onBuy, this);
};
e.prototype.setCf = function() {
var t = g.SkinModel.goodsData[this.data];
this.cf = a.getItem(t.id, "skillskin_shop");
1 == this.cf.type ? this.itemCf = a.getItem(this.cf.item, "item") : this.skinCf = a.getItem(this.cf.item, "skillskin");
};
e.prototype.setIcon = function() {
1 == this.cf.type ? this.setSpriteFrameName(this.icon, "storeUI", "shop" + this.itemCf.Name, null, cc.assetManager.getBundle("store")) : g.SkinModel.setIllustratePic(this.icon, this.skinCf.skill, this);
};
e.prototype.setObtained = function() {
1 == this.cf.type ? this.obtained.active = p.RoleBaseInfo.getItemNum(this.cf.item) > 0 : this.obtained.active = g.SkinModel.isHaveSkin(this.cf.item);
};
e.prototype.onBuy = function() {
this.setObtained();
};
e.prototype.getHaveNum = function() {
var t = 0;
1 == this.cf.type && (t = p.RoleBaseInfo.getItemNum(this.cf.item));
return t;
};
e.prototype.getNameStr = function() {
return 1 == this.cf.type ? c.getText(this.itemCf.Name) : c.getText(this.skinCf.name);
};
e.prototype.getDesStr = function() {
return 1 == this.cf.type ? c.getText(this.itemCf.Description) : c.getText(this.skinCf.des);
};
e.prototype.onClick = function() {
if (2 == this.cf.type && g.SkinModel.isHaveSkin(this.cf.item)) d.default.show(c.getText(6003130)); else {
var t = g.SkinModel.goodsData[this.data];
if (t.buyNum >= g.SkinModel.maxBuyNum) d.default.show(c.getText(6003131)); else {
var e = a.getItem(t.id, "skillskin_shop");
l.RogueUtil.showBuy({
price: e.price,
priceDes: c.getText(506),
notEnoughPriceTip: c.getText(9223),
havePriceNum: p.RoleBaseInfo.gold,
haveItemNum: this.getHaveNum(),
limit: g.SkinModel.maxBuyNum - t.buyNum,
name: this.getNameStr(),
des: this.getDesStr(),
buyFunc: function() {
g.SkinModel.buy(t.id);
}
});
}
}
};
e.prototype.onClickPlay = function() {
g.SkinModel.showSkinAnimation(this.cf.item);
};
n([ y(cc.Node) ], e.prototype, "icon", void 0);
n([ y(cc.Node) ], e.prototype, "obtained", void 0);
n([ y(cc.Node) ], e.prototype, "btnPlay", void 0);
return n([ f ], e);
}(r.UIComponent);
o.SkinShopItem = v;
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