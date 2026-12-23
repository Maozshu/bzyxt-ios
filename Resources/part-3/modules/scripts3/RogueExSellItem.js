RogueExSellItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ef496ofT91B96fxVkEqbshH", "RogueExSellItem");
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
o.RogueExSellItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../model3/RogueModel"), l = t("../../../utils3/RogueUtil"), h = t("../../../../scripts/gui/uicomponents/Alert"), u = t("../../../mgrs3/RogueMgr"), d = t("../../../model3/vos/RogueRoleInfo"), g = cc._decorator, m = g.ccclass, f = (g.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.haveDes = null;
e.cost = null;
e.num = null;
e.notSell = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.haveDes = this.getPathByNode("haveDes").getComponent(cc.Label);
this.cost = this.getPathByNode("cost").getComponent(cc.Label);
this.num = this.getPathByNode("num").getComponent(cc.Label);
this.notSell = this.getPathByNode("notSell").getComponent(cc.Label);
this.addButtonListen(this.node, this, this.onClick);
};
e.prototype.getItemDes = function() {
var t = a.getItem(this.myData.itemId, "item");
return c.getText(t.Description);
};
e.prototype.getTreasureDes = function() {
var t = a.getItem(this.myData.treasureId, "rogue_item");
return c.getText(t.description);
};
e.prototype.getDesStr = function() {
return this.myData.itemId ? this.getItemDes() : this.myData.treasureId ? this.getTreasureDes() : "";
};
e.prototype.getHaveNum = function() {
return this.myData.itemId ? this.getItemNum() : this.myData.treasureId ? this.getTreasureNum() : 0;
};
e.prototype.getHavePriceNum = function() {
return this.getHaveNum() * this.getPrice();
};
e.prototype.buy = function(t) {
p.RogueModel.sellStore(this.myData.storeId, t);
};
e.prototype.onClick = function() {
var t = this;
if (this.myData.itemId) {
if (this.getItemNum() <= 0) {
h.default.show(c.getText(1100));
return;
}
} else if (this.myData.treasureId && !this.myData.isCanSell) {
h.default.show(c.getText(6003689));
return;
}
l.RogueUtil.showBuy({
price: this.getPrice(),
priceDes: this.getCostDes(),
notEnoughPriceTip: c.getText(1455),
havePriceNum: this.getHavePriceNum(),
haveItemNum: this.getHaveNum(),
limit: this.getHaveNum(),
name: this.nameLabel.string,
des: this.getDesStr(),
buyFunc: function(e) {
t.buy(e);
},
isSell: !0
});
};
e.prototype.getPrice = function() {
return this.myData.costNum;
};
e.prototype.getCostDes = function() {
return c.getText(35);
};
e.prototype.getItemNum = function() {
return d.RogueRoleInfo.getItemNum(this.myData.itemId);
};
e.prototype.refreshItem = function() {
var t = a.getItem(this.myData.itemId, "item");
this.nameLabel.node.color = cc.color(0, 0, 0);
this.nameLabel.string = c.getText(t.Name);
this.haveDes.node.active = !0;
this.cost.node.active = !0;
this.cost.string = this.getCostDes() + ":" + this.getPrice().toString();
this.num.node.active = !0;
this.num.string = this.getItemNum().toString();
this.notSell.node.active = !1;
};
e.prototype.getTreasureNum = function() {
return d.RogueRoleInfo.getPreciousNum(this.myData.treasureId);
};
e.prototype.refreshTreasure = function() {
var t = a.getItem(this.myData.treasureId, "rogue_item");
this.nameLabel.node.color = l.RogueUtil.getColor(t.rare);
this.nameLabel.string = c.getText(t.name);
if (this.myData.isCanSell) {
this.haveDes.node.active = !0;
this.cost.node.active = !0;
this.cost.string = this.getCostDes() + ":" + this.getPrice().toString();
this.num.node.active = !0;
this.num.string = this.getTreasureNum().toString();
this.notSell.node.active = !1;
} else {
this.haveDes.node.active = !1;
this.cost.node.active = !1;
this.num.node.active = !1;
this.notSell.node.active = !0;
}
};
e.prototype.setMyData = function() {
this.myData = u.RogueMgr.exSellShowArr[this.data];
};
e.prototype.refresh = function() {
this.setMyData();
this.myData.itemId ? this.refreshItem() : this.myData.treasureId && this.refreshTreasure();
};
return n([ m ], e);
}(r.UIComponent));
o.RogueExSellItem = f;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../mgrs3/RogueMgr": "RogueMgr",
"../../../model3/RogueModel": "RogueModel",
"../../../model3/vos/RogueRoleInfo": "RogueRoleInfo",
"../../../utils3/RogueUtil": "RogueUtil"
} ],