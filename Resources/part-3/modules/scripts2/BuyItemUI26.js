BuyItemUI26: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3378ceCx3lOjIpcn2WAO/5i", "BuyItemUI26");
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
o.BuyItemUI26 = void 0;
var r = t("../../../../scripts/core/resmgr/ResMgr"), a = t("../../../../scripts/mgrs/BundleMgr"), c = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/gui/uiComSCript/tanchuang/StoreSelectBox"), h = t("../../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../../scripts/models/InnManageModel"), u = t("../../../../scripts/gui/uicomponents/Alert"), g = t("../../../../scripts/core/events/MessageCenter"), f = t("../../../../scripts/utils/EvName"), m = t("../../../../scripts/models/StoreModel"), v = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), y = cc._decorator, I = y.ccclass, b = (y.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.config = null;
e.total = 0;
e.max = 0;
return e;
}
e.prototype.start = function() {
t.prototype.start.call(this);
this.setPriceValue(this.data[2]);
this.config = c.getItem(this.data[0], "sim_shopconfig");
this.itemNum = 0;
this.max = this.data[3] - this.data[4];
1 == this.data[1] ? this.total = h.RoleBaseInfo.getItemNum(8114) : this.total = h.RoleBaseInfo.gold;
this.total > this.getPriceValue() && this.max > 0 && (this.itemNum = 1);
this.titleLabel.getComponent(cc.Label).string = l.getText(this.config.name);
this.desLabel.getComponent(cc.Label).string = l.getText(this.config.des);
this.numLabel.getComponent(cc.Label).string = String(this.itemNum);
this.totalLabel.getComponent(cc.Label).string = this.getPriceValue() * this.itemNum + "/" + this.total;
this.setIsGoldSprite(2 == this.data[1]);
};
e.prototype.setIsGoldSprite = function(t) {
a.default.common.get("ui/sim/dice_xxb", cc.SpriteFrame).getOriginalSize;
this.costItem.getComponent(cc.Sprite).spriteFrame = t ? r.ResMgr.commonAtlas.getSpriteFrame("shopgold") : a.default.common.get("ui/sim/dice_xxb", cc.SpriteFrame);
};
e.prototype.addEventListeners = function() {
g.MessageCenter.on(f.EvName.INN_BUY_SUCCESS, this.onBuySuccess, this);
};
e.prototype.removeEventListeners = function() {
g.MessageCenter.off(f.EvName.INN_BUY_SUCCESS, this.onBuySuccess, this);
};
e.prototype.onBuySuccess = function() {
cc.log("close buy ui.");
v.PopUpMgr.removePopUp(this.node);
};
e.prototype.onChangeNumEvent = function(t) {
var e = t.node.tag1, o = this.itemNum;
switch (e) {
case 0:
o -= 10;
break;

case 1:
o -= 1;
break;

case 2:
o += 1;
break;

case 3:
o += 10;
}
o > this.max ? this.itemNum = this.max : this.itemNum = o <= 0 ? 1 : o;
this.numLabel.getComponent(cc.Label).string = String(this.itemNum);
this.totalLabel.getComponent(cc.Label).string = this.itemNum * this.getPriceValue() + "/" + this.total;
};
e.prototype.onBuyClick = function() {
this.itemNum * this.getPriceValue() > this.total ? 2 == this.data[1] ? m.StoreModel.openChargeList() : u.default.show(l.getText(202201181)) : d.InnManageModel.reqInnShopBuy(this.data[0], this.itemNum);
};
return n([ I ], e);
}(p.StoreSelectBox));
o.BuyItemUI26 = b;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/resmgr/ResMgr": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uiComSCript/tanchuang/StoreSelectBox": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/models/InnManageModel": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0
} ],