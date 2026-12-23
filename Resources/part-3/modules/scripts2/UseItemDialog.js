UseItemDialog: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6c782FefgVFQLeSs/XJ49cE", "UseItemDialog");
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
o.UseItemDialog = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/models/PackageModel"), c = t("../../../../scripts/core/events/MessageCenter"), l = t("../../../../scripts/utils/EvName"), p = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../../scripts/gameconfigs/LangMgr"), d = t("../../../../scripts/models/TowerModel"), u = t("../../../../scripts/models/vos/RoleBaseInfo"), g = t("../../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI"), f = t("../../../../scripts/gui/uicomponents/Alert"), m = t("../../../../scripts/models/InventoryModel"), v = cc._decorator.ccclass, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "comUI/tanchuang/ChooseItemUI";
e.itemObj = {};
e.maxNum = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemObj = {};
this.setBuyItemUI(!0);
this.setIsGoldSprite(!1);
this.numTitleLabel2.getComponent(cc.Label).string = h.getText("113");
this.numTitleLabel2.active = !1;
this.maxBtn.active = !0;
this.numTitleLabel2.active = !0;
};
e.prototype.setData = function(t) {
this.itemObj = t;
u.RoleBaseInfo.gold < this.itemObj.price && (this.itemNum = 0);
r.getItem(this.itemObj.itemId, "lh_temporary") ? this.maxNum = d.TowerModel.getTowerItemNum(this.itemObj.itemId) : this.maxNum = u.RoleBaseInfo.getItemNum(this.itemObj.itemId);
var e = r.getItem(this.itemObj.itemId, "item");
this.setPriceValue(this.itemObj.price);
this.itemName.string = h.getText("821");
this.priceText.string = (this.getPriceValue() * this.itemNum).toString();
this.priceText.node.active = !1;
this.titleLabel.getComponent(cc.Label).string = h.getText(e.Name);
this.saleBtn.string = h.getText(3531);
this.btn1.getComponent(cc.Widget).isAlignHorizontalCenter = !0;
this.goldSp.active = !1;
this.moneyLabel.active = !1;
this.numText.string = this.itemNum.toString();
};
e.prototype.onChangeNumEvent = function(t) {
var e = t.node.tag1;
0 == e && this.itemNum >= 10 ? this.itemNum -= 10 : 0 == e && this.itemNum < 10 ? this.itemNum = 0 : 1 == e && this.itemNum >= 1 ? this.itemNum-- : 2 == e && this.maxNum > this.itemNum ? this.itemNum++ : 3 == e && this.maxNum >= this.itemNum + 10 ? this.itemNum += 10 : 3 == e && this.maxNum < this.itemNum + 10 && (this.itemNum = this.maxNum);
this.numText.string = this.itemNum.toString();
};
e.prototype.onMaxClick = function(e) {
t.prototype.onMaxClick.call(this, e);
this.itemNum = this.maxNum;
this.numText.string = this.itemNum.toString();
};
e.prototype.onBuyClick = function() {
p.PopUpMgr.removePopUp(this.node);
if (!(this.itemNum <= 0)) {
var t = r.getItem(this.itemObj.itemId, "item");
if (77 == t.Effect || !a.PackageModel.judgePackageLimit()) if (r.getItem(this.itemObj.itemId, "lh_temporary")) if (t.Data2 > 0 && d.TowerModel.getTowerItemNum(t.Data2) <= 0) {
var e = h.getText("988").replace(/\[1\]/, t.Data3), o = r.getItem(t.Data2, "item");
e = e.replace(/\[2\]/, h.getText(o.Name));
f.default.show(e);
} else t.Data4 > 0 ? c.MessageCenter.dispatch(l.EvName.MULTIP_USE_ITEM_EVENT, this.itemNum) : m.InventoryModel.reqUseItems(this.itemObj.itemId, this.itemNum); else if (t.Data2 > 0 && u.RoleBaseInfo.getItemNum(t.Data2) <= 0 && 77 != t.Effect) {
e = h.getText("988").replace(/\[1\]/, t.Data3);
o = r.getItem(t.Data2, "item");
e = e.replace(/\[2\]/, h.getText(o.Name));
f.default.show(e);
} else t.Data4 > 0 ? c.MessageCenter.dispatch(l.EvName.MULTIP_USE_ITEM_EVENT, this.itemNum) : m.InventoryModel.reqUseItems(this.itemObj.itemId, this.itemNum);
}
};
return n([ v ], e);
}(g.ChooseItemUI);
o.UseItemDialog = y;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/models/InventoryModel": void 0,
"../../../../scripts/models/PackageModel": void 0,
"../../../../scripts/models/TowerModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0
} ],