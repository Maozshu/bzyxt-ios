FashionShopNewItemUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5a6b7P6G/xKarPstH716O+b", "FashionShopNewItemUI");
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
o.FashionShopNewItemUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../scripts/utils/EvName"), p = t("../../../scripts/core/resmgr/ResMgr"), h = t("../../../scripts/gui/uicomponents/ScrollNItem"), d = t("../../../scripts/models/MakeUpModel"), u = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.chmark = null;
e.sp = null;
e.icon = null;
e.icon2 = null;
e.sp2 = null;
e.title = null;
e.goldNum = null;
e.goldNum2 = null;
e.hotSellSprite = null;
e.sellOutSprite = null;
e.ComingSprite = null;
e.tag1 = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.addButtonListen(this.node, this, this.onClickSelf);
this.sp = this.getPathByNode("Sprite");
this.sp.active = !0;
this.chmark = this.getPathByNode("checkmark");
this.chmark.active = !1;
this.icon = this.getPathByNode("icon1");
this.icon.active = !1;
this.icon2 = this.getPathByNode("icon2");
this.icon2.active = !1;
this.sp2 = this.getPathByNode("sprite2");
this.sp2.active = !1;
this.title = this.getPathByNode("label");
this.title.active = !1;
this.goldNum = this.getPathByNode("label2");
this.goldNum.active = !1;
this.goldNum2 = this.getPathByNode("label3");
this.goldNum2.active = !1;
this.hotSellSprite = this.getPathByNode("HotSellSprite");
this.hotSellSprite.active = !1;
this.sellOutSprite = this.getPathByNode("SellOutSprite");
this.sellOutSprite.active = !1;
this.ComingSprite = this.getPathByNode("ComingSprite");
this.ComingSprite.active = !1;
};
e.prototype.setData = function(t, e) {
this.data = t;
this.tag1 = e;
this.chmark.active = !1;
this.icon.active = !1;
this.icon2.active = !1;
this.sp2.active = !1;
this.title.active = !1;
this.goldNum.active = !1;
this.goldNum2.active = !1;
this.hotSellSprite.active = !1;
this.sellOutSprite.active = !1;
this.ComingSprite.active = !1;
this.onRefresh(this.data);
};
e.prototype.start = function() {};
e.prototype.onRefresh = function(t) {
var e = this;
if (0 == t.curType) {
this.goldNum.active = this.icon.active = !t.haved;
this.icon.getComponent(cc.Sprite).spriteFrame = p.ResMgr.commonAtlas.getSpriteFrame("shopgold");
this.goldNum.getComponent(cc.Label).string = t.price;
} else if (1 == t.curType) {
var o = d.MakeUpModel.getFashionTimeType(t.ID);
if (o == d.MakeUpModel.fashionTimeType.hotSell) {
this.sellOutSprite.active = !1;
this.hotSellSprite.active = !t.haved;
this.ComingSprite.active = !1;
this.icon.getComponent(cc.Sprite).spriteFrame = p.ResMgr.commonAtlas.getSpriteFrame("shopgold");
this.setSpriteFrame(this.icon2, "ui/zhounianqing/quan_xianshi", !1, function() {
e.goldNum.active = e.icon.active = e.goldNum2.active = e.icon2.active = !t.haved;
});
} else if (o == d.MakeUpModel.fashionTimeType.coming) {
this.sellOutSprite.active = !1;
this.hotSellSprite.active = !1;
this.ComingSprite.active = !t.haved;
} else if (o == d.MakeUpModel.fashionTimeType.sellOut) {
this.sellOutSprite.active = !0;
this.hotSellSprite.active = !1;
this.ComingSprite.active = !1;
}
var i = t.limit.split("|");
if (2 == i.length) {
this.goldNum.getComponent(cc.Label).string = String(i[0].split(",")[1]);
this.goldNum2.getComponent(cc.Label).string = String(i[1].split(",")[1]);
}
} else {
this.setSpriteFrame(this.icon, "ui/zhounianqing/quan_zhanling", !1, function() {
e.goldNum.active = e.icon.active = !t.haved;
});
var s = t.pass.split(",");
s.length > 0 && (this.goldNum.getComponent(cc.Label).string = s[1]);
}
var n = t.icon + "_" + c.RoleBaseInfo.sexId;
this.sp2.active = !0;
var a = "coatIcon/icon_toushi";
9 == t.EquipType && (a = "coatIcon/icon_yifu");
cc.assetManager.getBundle("fashion").load(a, cc.SpriteAtlas, function(t, o) {
o.getSpriteFrame(n) && (e.sp2.getComponent(cc.Sprite).spriteFrame = o.getSpriteFrame(n));
});
this.title.active = !0;
this.title.getComponent(cc.Label).string = r.getText(t.Name);
this.chmark.active = t.isChecked;
};
e.prototype.onClickSelf = function() {
a.MessageCenter.dispatch(l.EvName.SELECT_ITEM_EVENT, this.tag1);
};
return n([ u ], e);
}(h.ScrollNItem);
o.FashionShopNewItemUI = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/resmgr/ResMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/ScrollNItem": void 0,
"../../../scripts/models/MakeUpModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],