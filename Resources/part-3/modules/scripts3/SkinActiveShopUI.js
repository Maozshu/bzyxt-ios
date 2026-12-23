SkinActiveShopUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d737aR6afJAcYcC53TfX8LO", "SkinActiveShopUI");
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
o.SkinActiveShopUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/core/events/MessageCenter"), l = t("../../../../scripts/utils/EvName"), h = t("../../../model3/SkinModel"), u = t("../../../../scripts/models/RumorModel"), d = t("../../../../scripts/models/SkillTable"), g = t("../../../../scripts/models/RoleOtherInfo"), m = t("../../../../scripts/gui/uicomponents/UISuperLayout"), f = t("../../../../scripts/mgrs/TimeMgr"), y = cc._decorator, v = y.ccclass, _ = y.property, M = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.pic = null;
e.endTime = null;
e.scroll = null;
e.content = null;
e.btnAllBuy = null;
e.allBuyDes = null;
e.bgspr = null;
e.bgspr1 = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.endTime = this.getPathByNode("endTime").getComponent(cc.Label);
this.allBuyDes = this.getPathByNode("allBuyDes").getComponent(cc.Label);
this.addButtonListen(this.btnAllBuy, this, this.onClickAllBuy);
var e = a.getItem(h.SkinModel.activeShopIdArr[0], "skillskin_shop");
this.setSpriteFrame(this.pic, "ui/skin/" + e.pic);
this.scroll.active = !0;
this.content.getComponent(m.default).total(Math.ceil(h.SkinModel.activeShopIdArr.length / 3));
this.bgspr = this.getPathByNode("woodback");
this.bgspr1 = this.getPathByNode("woodback1");
this.setAllBuy();
};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(l.EvName.SKIN_ACTIVE_SHOP_BUY, this.onBuy, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(l.EvName.SKIN_ACTIVE_SHOP_BUY, this.onBuy, this);
};
e.prototype.update = function() {
var t = Math.floor(Math.max(h.SkinModel.activeEndTime - f.TimeMgr.getSTimestamp(), 0) / 1e3);
this.endTime.string = c.getText(6003625).replace(/\[1\]/g, u.RumorModel.showSecond2DayTime(t).toString());
};
e.prototype.refreshItemEvent = function(t, e) {
t.active = !0;
t.getComponent("SkinActiveLineItem").setData(e);
t.getComponent("SkinActiveLineItem").refresh();
};
e.prototype.onBuy = function() {
this.setAllBuy();
};
e.prototype.isHaveOne = function() {
for (var t = !1, e = h.SkinModel.activeShopIdArr, o = 0; o < e.length; o++) {
var i = a.getItem(e[o], "skillskin_shop");
if (h.SkinModel.isHaveSkin(i.item) && 0 != i.price) {
t = !0;
break;
}
}
return t;
};
e.prototype.isCanBuy = function() {
return d.SkillTable.getMyRoleArtLv() > a.getConstByID(543) || g.RoleOtherInfo.reBirthTime > 1;
};
e.prototype.setAllBuy = function() {
var t = this.isHaveOne();
this.btnAllBuy.active = !t;
this.allBuyDes.node.active = this.btnAllBuy.active;
if (t) {
this.scroll.getComponent(cc.Widget).bottom = 150;
this.scroll.height = 650;
this.bgspr1.active = !0;
this.bgspr.active = !1;
}
};
e.prototype.onClickAllBuy = function() {
h.SkinModel.showActiveAllBuy();
};
n([ _(cc.Node) ], e.prototype, "pic", void 0);
n([ _(cc.Node) ], e.prototype, "scroll", void 0);
n([ _(cc.Node) ], e.prototype, "content", void 0);
n([ _(cc.Node) ], e.prototype, "btnAllBuy", void 0);
return n([ v ], e);
}(r.UIComponent);
o.SkinActiveShopUI = M;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/models/SkillTable": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/SkinModel": "SkinModel"
} ],