BuyItemUI6: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5f61ct7sZlM7a8/66n4MK8N", "BuyItemUI6");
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
o.BuyItemUI6 = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI"), l = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../../scripts/models/ActiveModel"), d = t("../../../../scripts/gui/uicomponents/Alert"), u = t("../../../../scripts/models/StoreModel"), g = cc._decorator.ccclass, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.itemObj = {};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemObj = {};
this.setBuyItemUI(!0);
this.setIsGoldSprite(!0);
this.numTitleLabel2.getComponent(cc.Label).string = a.getText("113");
};
e.prototype.setData = function(t) {
this.itemObj = t;
var e = r.getItem(this.itemObj.itemId, "item"), o = this.itemObj.price;
this.itemObj.hasOwnProperty("sale") && parseInt(this.itemObj.sale) > 0 && (o = this.itemObj.sale);
p.RoleBaseInfo.gold < o && (this.itemNum = 0);
this.setPriceValue(o);
this.itemName.string = a.getText(e.Name);
this.priceText.string = (this.getPriceValue() * this.itemNum).toString();
this.saleBtn.string = a.getText(118);
this.numText.string = this.itemNum.toString();
};
e.prototype.onChangeNumEvent = function(t) {
var e = t.node.tag1;
if (0 == e && this.itemNum >= 10) this.itemNum -= 10; else if (0 == e && this.itemNum < 10) this.itemNum = 0; else if (1 == e && this.itemNum >= 1) this.itemNum--; else if (2 == e) {
var o = this.getPriceValue() * (this.itemNum + 1);
(0 != this.itemObj.limit && Math.ceil(this.itemNum + 1) <= parseInt(this.itemObj.curNum) || 0 == this.itemObj.limit) && p.RoleBaseInfo.gold >= o && this.itemNum++;
p.RoleBaseInfo.gold < o && u.StoreModel.openChargeList();
} else if (3 == e) {
o = this.getPriceValue() * (this.itemNum + 10);
if (p.RoleBaseInfo.gold >= o) 0 != this.itemObj.limit && Math.ceil(this.itemNum + 10) <= parseInt(this.itemObj.curNum) || 0 == this.itemObj.limit ? this.itemNum += 10 : this.itemNum = parseInt(this.itemObj.curNum); else if (p.RoleBaseInfo.gold < o) {
var i = Math.floor(p.RoleBaseInfo.gold / this.getPriceValue());
0 != this.itemObj.limit && i <= parseInt(this.itemObj.curNum) || 0 == this.itemObj.limit ? this.itemNum = i : this.itemNum = parseInt(this.itemObj.curNum);
}
}
this.priceText.string = (this.getPriceValue() * this.itemNum).toString();
this.numText.string = this.itemNum.toString();
};
e.prototype.onBuyClick = function() {
if (this.itemNum <= 0) l.PopUpMgr.removePopUp(this.node); else {
var t = r.getItem(this.itemObj.itemId, "item"), e = a.getText(4643).replace(/\[1\]/, this.itemNum).replace(/\[2\]/, a.getText(t.Name));
e += "\n" + a.getText(4645) + p.RoleBaseInfo.getItemNum(this.itemObj.itemId);
var o = this, i = this.getPriceValue() * this.itemNum;
if (p.RoleBaseInfo.gold < i || 0 == p.RoleBaseInfo.gold) {
d.default.show(a.getText("9223"));
l.PopUpMgr.removePopUp(this.node);
} else d.default.show(e, [ {
flag: 0,
name: a.getText("332")
}, {
flag: 1,
name: a.getText("333")
} ], function(t) {
if (0 == t) {
h.ActiveModel.reqBuyActiveItem(o.itemObj.itemId, o.itemNum, o.itemObj.isserver);
l.PopUpMgr.removePopUp(o.node);
}
});
}
};
return n([ g ], e);
}(c.ChooseItemUI);
o.BuyItemUI6 = f;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/models/ActiveModel": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0
} ],