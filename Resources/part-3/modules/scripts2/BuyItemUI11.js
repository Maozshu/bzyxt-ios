BuyItemUI11: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b4d4dAGYipBIo/XV9TTdSNt", "BuyItemUI11");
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
o.BuyItemUI11 = void 0;
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../../scripts/models/vos/RoleBaseInfo"), p = t("../../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI"), h = t("../../../../scripts/models/HouseAdventModel"), d = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.start = function() {
this.setBuyItemUI(!0);
this.setIsGoldSprite(!1);
var t = a.getItem(this.data.itemId, "item"), e = this.data.price;
this.data.hasOwnProperty("sale") && parseInt(this.data.sale) > 0 && (e = this.data.sale);
l.RoleBaseInfo.coins < e && (this.itemNum = 0);
this.setPriceValue(e);
this.titleLabel.getComponent(cc.Label).string = r.getText(t.Name);
this.totalLabel.getComponent(cc.Label).string = (this.getPriceValue() * this.itemNum).toString();
this.btn1.getComponentInChildren(cc.Label).string = r.getText(118);
this.numLabel.getComponent(cc.Label).string = String(this.itemNum);
this.numTitleLabel2.getComponent(cc.Label).string = r.getText(113);
};
e.prototype.onChangeNumEvent = function(t) {
var e = t.node.tag1;
if (0 == e && this.itemNum >= 10) this.itemNum -= 10; else if (0 == e && this.itemNum < 10) this.itemNum = 0; else if (1 == e && this.itemNum >= 1) this.itemNum--; else if (2 == e) {
var o = this.getPriceValue() * (this.itemNum + 1);
(0 != this.data.limit && Math.ceil(this.itemNum + 1) <= parseInt(this.data.curNum) || 0 == this.data.limit) && l.RoleBaseInfo.coins >= o && this.itemNum++;
} else if (3 == e) {
o = this.getPriceValue() * (this.itemNum + 10);
if (l.RoleBaseInfo.coins >= o) 0 != this.data.limit && Math.ceil(this.itemNum + 10) <= parseInt(this.data.curNum) || 0 == this.data.limit ? this.itemNum += 10 : this.itemNum = parseInt(this.data.curNum); else if (l.RoleBaseInfo.coins < o) {
var i = Math.floor(l.RoleBaseInfo.coins / this.getPriceValue());
0 != this.data.limit && i <= parseInt(this.data.curNum) || 0 == this.data.limit ? this.itemNum = i : this.itemNum = parseInt(this.data.curNum);
}
}
this.totalLabel.getComponent(cc.Label).string = (this.getPriceValue() * this.itemNum).toString();
this.numLabel.getComponent(cc.Label).string = String(this.itemNum);
};
e.prototype.onBuyClick = function() {
if (this.itemNum <= 0) c.PopUpMgr.removePopUp(this.node); else {
c.PopUpMgr.removePopUp(this.node);
h.HouseAdventModel.reqBuyShopItem(this.data.itemId, this.itemNum);
}
};
return n([ d ], e);
}(p.ChooseItemUI);
o.BuyItemUI11 = u;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI": void 0,
"../../../../scripts/models/HouseAdventModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0
} ],