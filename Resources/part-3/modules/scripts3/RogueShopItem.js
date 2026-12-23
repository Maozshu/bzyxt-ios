RogueShopItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bebc7YvipFGxrKB1ZLn77a/", "RogueShopItem");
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
o.RogueShopItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../model3/RogueModel"), h = t("../../../utils3/RogueUtil"), u = t("../../../../scripts/core/events/MessageCenter"), d = t("../../../../scripts/utils/EvName"), g = t("../../../../scripts/gui/uicomponents/Alert"), m = t("../../../../scripts/mgrs/TimeMgr"), f = t("../../../../scripts/models/RumorModel"), y = cc._decorator, v = y.ccclass, _ = y.property, M = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.costIcon = null;
e.cost = null;
e.icon = null;
e.nameLabel = null;
e.limitBg = null;
e.limit = null;
e.rankMaskNode = null;
e.rank = null;
e.limitMaskNode = null;
e.time = null;
e.costId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.cost = this.getPathByNode("cost").getComponent(cc.Label);
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.limit = this.getPathByNode("limitBg/limit").getComponent(cc.Label);
this.rank = this.getPathByNode("rankMaskNode/rank").getComponent(cc.Label);
this.time = this.getPathByNode("time").getComponent(cc.Label);
this.addButtonListen(this.node, this, this.onClick);
var e = l.RogueModel.shopData[this.data];
this.costId = e.costitem;
this.setSpriteFrame(this.costIcon, "ui/rogue/cost" + this.costId.toString());
this.cost.string = e.cost.toString();
var o = a.getItem(e.item, "item");
this.nameLabel.string = c.getText(o.Name);
this.setItemSprite(this.icon, e.item);
this.limitBg.active = e.refresh > 0;
if (this.limitBg.active) {
this.setSpriteFrame(this.limitBg, "ui/rogue/shop" + (e.refresh < 4 ? "1" : "2"));
this.limit.string = this.getRefreshStr(e);
}
this.refreshLimitMask();
if (this.limitMaskNode.active) this.rankMaskNode.active = !1; else {
this.rankMaskNode.active = l.RogueModel.reputationLevelId < e.reputation;
if (this.rankMaskNode.active) {
var i = a.getItem(e.reputation, "rogue_reputation");
this.rank.string = "【" + c.getText(i.name) + "】";
}
}
};
e.prototype.update = function() {
var t = l.RogueModel.shopData[this.data];
if (t.closetime > 0) {
this.time.node.active = !0;
var e = Math.floor(Math.max(t.closetime - m.TimeMgr.getSTimestamp(), 0) / 1e3);
this.time.string = f.RumorModel.showSecond2DayTime(e);
} else this.time.node.active = !1;
};
e.prototype.addEventListeners = function() {
u.MessageCenter.on(d.EvName.ROGUE_SHOP_BUY, this.onBuy, this);
};
e.prototype.removeEventListeners = function() {
u.MessageCenter.off(d.EvName.ROGUE_SHOP_BUY, this.onBuy, this);
};
e.prototype.refreshLimitMask = function() {
var t = l.RogueModel.shopData[this.data];
this.limitMaskNode.active = 0 == t.refresh && t.buyCount >= t.num;
};
e.prototype.onBuy = function() {
var t = l.RogueModel.shopData[this.data];
this.limitBg.active && (this.limit.string = this.getRefreshStr(t));
this.refreshLimitMask();
};
e.prototype.getRefreshStr = function(t) {
return c.getText([ 6002707, 6002708, 6002709, 6002710 ][t.refresh - 1]).replace(/\[1\]/g, t.buyCount.toString() + "/" + t.num.toString());
};
e.prototype.getPriceDes = function() {
var t = a.getItem(this.costId, "item");
return c.getText(t.Name);
};
e.prototype.onClick = function() {
var t = l.RogueModel.shopData[this.data];
if (!this.rankMaskNode.active && !this.limitMaskNode.active) if (t.buyCount >= t.num) g.default.show(c.getText(6003610)); else if (0 != t.rank && (l.RogueModel.lastSeasonRank <= 0 || l.RogueModel.lastSeasonRank > t.rank)) g.default.show(c.getText(6002735)); else {
var e = a.getItem(t.item, "item");
h.RogueUtil.showBuy({
price: t.cost,
priceDes: this.getPriceDes(),
notEnoughPriceTip: c.getText(7863),
havePriceNum: p.RoleBaseInfo.getItemNum(this.costId),
haveItemNum: p.RoleBaseInfo.getItemNum(t.item),
limit: t.num - t.buyCount,
name: c.getText(e.Name),
des: c.getText(e.Description),
buyFunc: function(e) {
l.RogueModel.shopBuy(t.id, e);
}
});
}
};
n([ _(cc.Node) ], e.prototype, "costIcon", void 0);
n([ _(cc.Node) ], e.prototype, "icon", void 0);
n([ _(cc.Node) ], e.prototype, "limitBg", void 0);
n([ _(cc.Node) ], e.prototype, "rankMaskNode", void 0);
n([ _(cc.Node) ], e.prototype, "limitMaskNode", void 0);
return n([ v ], e);
}(r.UIComponent);
o.RogueShopItem = M;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/RogueModel": "RogueModel",
"../../../utils3/RogueUtil": "RogueUtil"
} ],