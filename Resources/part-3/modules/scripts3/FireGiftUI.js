FireGiftUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a99f8tAl9VHaq7UkCmH/Lmo", "FireGiftUI");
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
o.FireGiftUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../model3/FireModel"), c = t("../../../../scripts/mgrs/TimeMgr"), p = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../../scripts/models/StoreModel"), u = t("../../../../scripts/models/RumorModel"), d = t("../../../../scripts/core/events/MessageCenter"), g = t("../../../../scripts/utils/EvName"), m = cc._decorator, f = m.ccclass, y = m.property, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.yuanBaoNum = null;
e.btnYuanBaoAdd = null;
e.goldNum = null;
e.btnGoldAdd = null;
e.content = null;
e.item = null;
e.remainTime = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.yuanBaoNum = this.getPathByNode("yuanBao/yuanBaoNum").getComponent(cc.Label);
this.goldNum = this.getPathByNode("gold/goldNum").getComponent(cc.Label);
this.remainTime = this.getPathByNode("remainTime").getComponent(cc.Label);
this.addButtonListen(this.btnYuanBaoAdd, this, this.onClickYuanBaoAdd);
this.addButtonListen(this.btnGoldAdd, this, this.onClickGoldAdd);
this.refresh();
this.loadItems();
};
e.prototype.refresh = function() {
this.yuanBaoNum.string = l.RoleBaseInfo.yuanbao.toString();
this.goldNum.string = l.RoleBaseInfo.gold.toString();
};
e.prototype.addEventListeners = function() {
d.MessageCenter.on(g.EvName.BUY_FIRE_GIFT, this.refresh, this);
d.MessageCenter.on(g.EvName.REFRESH_YUANBAO_EVENT, this.refresh, this);
d.MessageCenter.on(g.EvName.SHOP_BUY_ITEM, this.refresh, this);
d.MessageCenter.on(g.EvName.GET_PRODUCT, this.refresh, this);
};
e.prototype.removeEventListeners = function() {
d.MessageCenter.off(g.EvName.BUY_FIRE_GIFT, this.refresh, this);
d.MessageCenter.off(g.EvName.REFRESH_YUANBAO_EVENT, this.refresh, this);
d.MessageCenter.off(g.EvName.SHOP_BUY_ITEM, this.refresh, this);
d.MessageCenter.off(g.EvName.GET_PRODUCT, this.refresh, this);
};
e.prototype.onClickGoldAdd = function() {
h.StoreModel.openGoldShop();
};
e.prototype.onClickYuanBaoAdd = function() {
h.StoreModel.openYuanBaoShop();
};
e.prototype.update = function() {
var t = Math.floor(Math.max(a.FireModel.giftEndTime - c.TimeMgr.getSTimestamp(), 0) / 1e3);
this.remainTime.string = p.getText(6000296).replace(/\[1\]/g, u.RumorModel.showSecond2DayTime(t));
};
e.prototype.loadItems = function() {
this.content.removeAllChildren();
for (var t = a.FireModel.giftDatas, e = 0; e < t.length; e++) {
var o = cc.instantiate(this.item);
o.getComponent("FireGiftItem").setData(e);
this.content.addChild(o);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
n([ y(cc.Node) ], e.prototype, "btnYuanBaoAdd", void 0);
n([ y(cc.Node) ], e.prototype, "btnGoldAdd", void 0);
n([ y(cc.Node) ], e.prototype, "content", void 0);
n([ y(cc.Node) ], e.prototype, "item", void 0);
return n([ f ], e);
}(r.UIComponent);
o.FireGiftUI = v;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/FireModel": "FireModel"
} ],