BuyItemUI20: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "681eb0yEK1NWp03qdnFEwYa", "BuyItemUI20");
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
o.BuyItemUI20 = void 0;
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gui/uiComSCript/tanchuang/StoreSelectBox"), c = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../../scripts/models/StoreModel"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../../scripts/gui/uicomponents/Alert"), d = t("../../../../scripts/gameconfigs/CFMgr"), u = t("../../../../scripts/models/InventoryModel"), g = cc._decorator.ccclass, f = function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
};
e.prototype.start = function() {
t.prototype.start.call(this);
p.RoleBaseInfo.gold < this.data.price && (this.itemNum = 0);
this.setPriceValue(this.data.price * Math.floor(1 + l.StoreModel.buyTimes / 10));
this.titleLabel.getComponent(cc.Label).string = r.getText(this.data.Name);
this.totalLabel.getComponent(cc.Label).string = (this.getPriceValue() * this.itemNum).toString() + " " + r.getText("506");
this.buyBtn.getComponentInChildren(cc.Label).string = r.getText(118);
this.numLabel.getComponent(cc.Label).string = this.itemNum.toString();
if (6 == this.data.Type) {
var e = d.getItem(this.data.Data[0], "item");
this.desLabel.getComponent(cc.Label).string = r.getText(this.data.Description) + u.InventoryModel.getCycleNotRemainDes(e);
} else this.desLabel.getComponent(cc.Label).string = r.getText(this.data.Description);
1 == this.data.Type && (this.amountLabel.getComponent(cc.Label).string = r.getText(1016).replace(/\[1\]/, Math.ceil(l.StoreModel.buyTimes % 10)));
};
e.prototype.onChangeNumEvent = function(t) {
var e = t.node.tag1;
if (0 == e) if (this.itemNum >= 10) {
this.itemNum -= 10;
0 == this.itemNum && (this.itemNum = 1);
} else this.itemNum < 10 && (this.itemNum = 1); else if (1 == e) this.itemNum > 1 && this.itemNum--; else if (2 == e) {
var o = this.getPriceValue() * (this.itemNum + 1);
if (p.RoleBaseInfo.gold >= o && this.itemNum < 10 - Math.ceil(l.StoreModel.buyTimes % 10)) this.itemNum++; else if (p.RoleBaseInfo.gold < o) {
l.StoreModel.openChargeList();
c.PopUpMgr.removePopUp(this.node);
}
} else if (3 == e) {
o = this.getPriceValue() * (this.itemNum + 10);
if (p.RoleBaseInfo.gold >= o) Math.ceil(this.itemNum + 10) <= 10 - Math.ceil(l.StoreModel.buyTimes % 10) ? this.itemNum += 10 : this.itemNum = Math.ceil(10 - Math.ceil(l.StoreModel.buyTimes % 10)); else if (p.RoleBaseInfo.gold < o) {
var i = Math.floor(p.RoleBaseInfo.gold / this.getPriceValue());
if (this.itemNum == i) {
l.StoreModel.openChargeList();
c.PopUpMgr.removePopUp(this.node);
}
i < Math.ceil(10 - Math.ceil(l.StoreModel.buyTimes % 10)) ? this.itemNum = i : this.itemNum = Math.ceil(10 - Math.ceil(l.StoreModel.buyTimes % 10));
}
}
if (1 == this.data.limitType) {
var s = this.data.num - this.data.buyCount;
if (s + 1 - this.itemNum < 1) {
this.itemNum = s;
h.default.show(r.getText(5077));
}
}
this.totalLabel.getComponent(cc.Label).string = this.getPriceValue() * this.itemNum + " " + r.getText("506");
this.numLabel.getComponent(cc.Label).string = this.itemNum.toString();
};
e.prototype.onBuyClick = function() {
if (this.itemNum <= 0) c.PopUpMgr.removePopUp(this.node); else {
c.PopUpMgr.removePopUp(this.node);
l.StoreModel.reqBuyItem(this.data.ID, Math.ceil(this.itemNum));
}
};
return n([ g ], e);
}(a.StoreSelectBox);
o.BuyItemUI20 = f;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uiComSCript/tanchuang/StoreSelectBox": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/models/InventoryModel": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0
} ],