RogueGoldExItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "780c6eT9ulFsK7RBCc4jHmF", "RogueGoldExItem");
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
o.RogueGoldExItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../model3/RogueModel"), h = t("../../../utils3/RogueUtil"), u = t("../../../../scripts/core/events/MessageCenter"), d = t("../../../../scripts/utils/EvName"), g = t("../../../../scripts/gui/uicomponents/Alert"), m = cc._decorator, f = m.ccclass, y = (m.property, 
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
u.MessageCenter.on(d.EvName.ROGUE_GOLD_EXCHANGE, this.onExchange, this);
};
e.prototype.removeEventListeners = function() {
u.MessageCenter.off(d.EvName.ROGUE_GOLD_EXCHANGE, this.onExchange, this);
};
e.prototype.onExchange = function() {
this.num.string = this.getHaveNum().toString();
};
e.prototype.getNameStr = function() {
var t, e = a.getItem(this.data, "rogue_store"), o = "";
if (1 == e.item[0]) {
t = a.getItem(e.item[1], "item");
o = c.getText(t.Name);
}
return o;
};
e.prototype.getDesStr = function() {
var t, e = a.getItem(this.data, "rogue_store"), o = "";
if (1 == e.item[0]) {
t = a.getItem(e.item[1], "item");
o = c.getText(t.Description);
}
return o;
};
e.prototype.getHaveNum = function() {
var t = a.getItem(this.data, "rogue_store"), e = t.item[0], o = t.item[1], i = 0;
1 == e && (i = p.RoleBaseInfo.getItemNum(o));
return i;
};
e.prototype.getBuyNum = function() {
for (var t = l.RogueModel.goldExData, e = 0; e < t.length; e++) if (t[e].id == this.data) return t[e].buyNum;
return 0;
};
e.prototype.onClick = function() {
var t = this, e = a.getItem(this.data, "rogue_store"), o = this.getBuyNum();
o >= e.num ? g.default.show(c.getText(6000732)) : h.RogueUtil.showBuy({
price: this.getPrice(),
priceDes: this.getCostDes(),
notEnoughPriceTip: c.getText(9223),
havePriceNum: p.RoleBaseInfo.gold,
haveItemNum: this.getHaveNum(),
limit: e.num - o,
name: this.getNameStr(),
des: this.getDesStr(),
buyFunc: function(e) {
l.RogueModel.buyGoldStore(t.data, e);
}
});
};
e.prototype.getPrice = function() {
return a.getItem(this.data, "rogue_store").price;
};
e.prototype.getCostDes = function() {
return c.getText(506);
};
e.prototype.refresh = function() {
this.nameLabel.string = this.getNameStr();
this.num.string = this.getHaveNum().toString();
this.cost.string = this.getCostDes() + ":" + this.getPrice().toString();
};
return n([ f ], e);
}(r.UIComponent));
o.RogueGoldExItem = y;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/RogueModel": "RogueModel",
"../../../utils3/RogueUtil": "RogueUtil"
} ],