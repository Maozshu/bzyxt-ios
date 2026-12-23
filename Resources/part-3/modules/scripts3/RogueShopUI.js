RogueShopUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "43d58msKLVFlrBNbTPBZfLT", "RogueShopUI");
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
o.RogueShopUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../model3/RogueModel"), h = t("../../../../scripts/core/events/MessageCenter"), u = t("../../../../scripts/utils/EvName"), d = t("../../../../scripts/gui/uicomponents/UISuperLayout"), g = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), m = t("../../../../scripts/mgrs/BundleMgr"), f = t("../../../../scripts/mgrs/LayerMgr"), y = cc._decorator, v = y.ccclass, _ = y.property, M = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/shop/RogueShopUI";
e.btnBack = null;
e.costIcon3 = null;
e.num3 = null;
e.costIcon2 = null;
e.num2 = null;
e.costIcon = null;
e.num = null;
e.endTime = null;
e.scroll = null;
e.content = null;
e.lineItem = null;
e.costId3 = 9878;
e.costId2 = 9784;
e.costId = 9673;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.lineItem.removeFromParent(!1);
this.num3 = this.getPathByNode("UINode/num3").getComponent(cc.Label);
this.num2 = this.getPathByNode("UINode/num2").getComponent(cc.Label);
this.num = this.getPathByNode("UINode/num").getComponent(cc.Label);
this.endTime = this.getPathByNode("UINode/endTime").getComponent(cc.Label);
this.addButtonListen(this.btnBack, this, this.onClickBack);
this.addButtonListen(this.costIcon3, this, this.onClickCost, this.costId3);
this.addButtonListen(this.costIcon2, this, this.onClickCost, this.costId2);
this.addButtonListen(this.costIcon, this, this.onClickCost, this.costId);
this.setNum();
this.endTime.string = c.getText(6001944).replace(/\[1\]/g, this.getTimeStr());
this.scroll.active = !0;
this.content.getComponent(d.default).total(Math.ceil(l.RogueModel.shopData.length / 3));
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(u.EvName.ROGUE_SHOP_BUY, this.onBuy, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(u.EvName.ROGUE_SHOP_BUY, this.onBuy, this);
};
e.prototype.onClickCost = function(t) {
var e = a.getItem(t.node.tag1, "item");
m.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(o, i) {
var s = cc.instantiate(i);
s.getComponent("CheckItem").showDetail(e, t.node.getComponent(cc.Sprite).spriteFrame);
g.PopUpMgr.addPopUp(s, f.LayerMgr.popUpLayer, 1, !0);
});
};
e.prototype.setNum = function() {
this.num3.string = p.RoleBaseInfo.getItemNum(this.costId3).toString();
this.num2.string = p.RoleBaseInfo.getItemNum(this.costId2).toString();
this.num.string = p.RoleBaseInfo.getItemNum(this.costId).toString();
};
e.prototype.onBuy = function() {
this.setNum();
};
e.prototype.getTimeStr = function() {
var t = new Date(l.RogueModel.shopEndTime);
return t.getFullYear().toString() + c.getText(3609) + (t.getMonth() + 1).toString() + c.getText(3610) + t.getDate().toString() + c.getText(3611);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.lineItem.destroy();
};
e.prototype.refreshItemEvent = function(t, e) {
t.active = !0;
t.getComponent("RogueLineItem").setData(e);
t.getComponent("RogueLineItem").refresh();
};
e.prototype.onClickBack = function() {
g.PopUpMgr.removePopUp(this.node);
};
n([ _(cc.Node) ], e.prototype, "btnBack", void 0);
n([ _(cc.Node) ], e.prototype, "costIcon3", void 0);
n([ _(cc.Node) ], e.prototype, "costIcon2", void 0);
n([ _(cc.Node) ], e.prototype, "costIcon", void 0);
n([ _(cc.Node) ], e.prototype, "scroll", void 0);
n([ _(cc.Node) ], e.prototype, "content", void 0);
n([ _(cc.Node) ], e.prototype, "lineItem", void 0);
return n([ v ], e);
}(r.UIComponent);
o.RogueShopUI = M;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/RogueModel": "RogueModel"
} ],