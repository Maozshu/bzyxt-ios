RogueExBuyItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "627e3O9YfxHCYlVsYPrOXsk", "RogueExBuyItem");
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
o.RogueExBuyItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../model3/RogueModel"), l = t("../../../utils3/RogueUtil"), h = t("../../../../scripts/core/events/MessageCenter"), u = t("../../../../scripts/utils/EvName"), d = t("../../../../scripts/gui/uicomponents/Alert"), g = t("../../../model3/vos/RogueRoleInfo"), m = cc._decorator, f = m.ccclass, y = (m.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.cost = null;
e.num = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.cost = this.getPathByNode("cost").getComponent(cc.Label);
this.num = this.getPathByNode("num").getComponent(cc.Label);
this.addButtonListen(this.node, this, this.onClick);
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(u.EvName.ROGUE_EXCHANGE, this.onExchange, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(u.EvName.ROGUE_EXCHANGE, this.onExchange, this);
};
e.prototype.onExchange = function() {
this.num.string = this.getHaveNum().toString();
};
e.prototype.getCf = function() {
var t = this.getData();
return a.getItem(t.id, "rogue_store");
};
e.prototype.setNameColor = function() {
l.RogueUtil.setExItemNameColor(this.getCf(), this.nameLabel.node);
};
e.prototype.getNameStr = function() {
return l.RogueUtil.getExItemNameStr(this.getCf());
};
e.prototype.getDesStr = function() {
return l.RogueUtil.getExItemDesStr(this.getCf());
};
e.prototype.getHaveNum = function() {
return l.RogueUtil.getExItemHaveNum(this.getCf());
};
e.prototype.getLimit = function() {
return this.getCf().num - this.getData().buyNum;
};
e.prototype.onClick = function() {
var t = this;
this.getLimit() <= 0 ? d.default.show(c.getText(998)) : l.RogueUtil.showBuy({
price: this.getPrice(),
priceDes: this.getCostDes(),
notEnoughPriceTip: c.getText(3589),
havePriceNum: g.RogueRoleInfo.coins,
haveItemNum: this.getHaveNum(),
limit: this.getLimit(),
name: this.getNameStr(),
des: this.getDesStr(),
buyFunc: function(e) {
p.RogueModel.storeBuy(t.getData().id, e);
},
buyBtnStr: c.getText(118)
});
};
e.prototype.getData = function() {
return p.RogueModel.exBuyData[this.data];
};
e.prototype.getDiscountStr = function() {
var t = "";
!p.RogueModel.isRobbed && g.RogueRoleInfo.trGainBuff[1] && (t = "(" + c.getText(6003690).replace(/\[1\]/g, this.getData().costNum) + ")");
return t;
};
e.prototype.getPrice = function() {
var t = this.getData().costNum;
if (p.RogueModel.isRobbed) t = 0; else if (g.RogueRoleInfo.trGainBuff[1]) {
t = t * (100 + g.RogueRoleInfo.trGainBuff[1]) / 100;
t = Math.floor(t);
}
return t;
};
e.prototype.getCostDes = function() {
return c.getText(35);
};
e.prototype.refresh = function() {
this.setNameColor();
this.nameLabel.string = this.getNameStr();
this.num.string = this.getHaveNum().toString();
this.cost.string = this.getCostDes() + ":" + this.getPrice().toString() + this.getDiscountStr();
};
return n([ f ], e);
}(r.UIComponent));
o.RogueExBuyItem = y;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/RogueModel": "RogueModel",
"../../../model3/vos/RogueRoleInfo": "RogueRoleInfo",
"../../../utils3/RogueUtil": "RogueUtil"
} ],