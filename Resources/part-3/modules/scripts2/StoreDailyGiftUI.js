StoreDailyGiftUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6b814GFB+NMQ5mqCH6jaPb/", "StoreDailyGiftUI");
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
o.StoreDailyGiftUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/models/GrowthModel"), p = t("../../../scripts/models/StoreModel"), h = t("../../../scripts/gui/uicomponents/UIComponent"), d = t("../../../scripts/gui/uicomponents/Alert"), u = t("../../../scripts/models/vos/RoleBaseInfo"), g = t("../../../scripts/mgrs/BundleMgr"), f = cc._decorator, m = f.ccclass, v = (f.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.list = null;
e.itemRender = null;
e.cancelBtn = null;
e.buyBtn = null;
e.giftData = null;
e.nameLabel = null;
e.describeLabel = null;
e.btnState = !0;
e.label1 = null;
e.label2 = null;
e.sp2numNode1 = null;
e.sp2numNode2 = null;
e.useItemId = 0;
e.ratio = 1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
if (this.giftData && !Number.isNaN(Number(this.giftData.money))) {
this.getPathByNode("ItemFrame1").active = !0;
this.getPathByNode("ItemFrame2").active = !1;
this.page1();
} else if (this.giftData.coupon) {
this.getPathByNode("ItemFrame2").active = !0;
this.getPathByNode("ItemFrame1").active = !1;
this.page2();
} else {
this.getPathByNode("ItemFrame1").active = !0;
this.getPathByNode("ItemFrame2").active = !1;
this.page1();
}
};
e.prototype.page1 = function() {
this.list = this.getPathByNode("ItemFrame1/itemsScroll/view/content");
this.itemRender = this.getPathByNode("Item");
this.cancelBtn = this.getPathByNode("ItemFrame1/cancelButton");
this.buyBtn = this.getPathByNode("ItemFrame1/buyButton");
this.nameLabel = this.getPathByNode("ItemFrame1/title");
this.describeLabel = this.getPathByNode("ItemFrame1/describe");
l.GrowthModel.curIndex = 2;
};
e.prototype.page2 = function() {
var t = this;
this.list = this.getPathByNode("ItemFrame2/itemsScroll/view/content");
this.itemRender = this.getPathByNode("Item");
this.cancelBtn = this.getPathByNode("ItemFrame2/cancelButton");
this.buyBtn = this.getPathByNode("ItemFrame2/buyButton");
this.nameLabel = this.getPathByNode("ItemFrame2/title");
this.describeLabel = this.getPathByNode("ItemFrame2/describe");
l.GrowthModel.curIndex = 2;
for (var e = 0; e < 3; e++) {
var o = this.getPathByNode("ItemFrame2/ToggleContainer/toggle" + (e + 1));
if (1 == e) {
var i = u.RoleBaseInfo.getItemNum(9870);
o.getComponent(cc.Toggle).interactable = i > 0;
if (s = this.getPathByNode("ItemFrame2/ToggleContainer/toggle" + (e + 1) + "/Label1")) {
a = (a = s.getComponent(cc.Label).string).replace(/\[1\]/, r.getText(2105093));
s.getComponent(cc.Label).string = a;
}
if (n = this.getPathByNode("ItemFrame2/ToggleContainer/toggle" + (e + 1) + "/Label2")) {
a = (a = n.getComponent(cc.Label).string).replace(/\[1\]/, i + "");
n.getComponent(cc.Label).string = a;
}
this.addButtonListen(o, this, this.onToggle, 9870);
} else if (2 == e) {
var s, n;
i = u.RoleBaseInfo.getItemNum(9871);
o.getComponent(cc.Toggle).interactable = i > 0;
if (s = this.getPathByNode("ItemFrame2/ToggleContainer/toggle" + (e + 1) + "/Label1")) {
a = (a = s.getComponent(cc.Label).string).replace(/\[1\]/, r.getText(2105094));
s.getComponent(cc.Label).string = a;
}
if (n = this.getPathByNode("ItemFrame2/ToggleContainer/toggle" + (e + 1) + "/Label2")) {
var a;
a = (a = n.getComponent(cc.Label).string).replace(/\[1\]/, i + "");
n.getComponent(cc.Label).string = a;
}
this.addButtonListen(o, this, this.onToggle, 9871);
} else this.addButtonListen(o, this, this.onToggle, e + 1);
}
this.label1 = this.getPathByNode("ItemFrame2/Sprite1/Label2");
this.label2 = this.getPathByNode("ItemFrame2/Sprite2/Label2");
this.sp2numNode1 = this.getPathByNode("ItemFrame2/Sprite1");
this.sp2numNode2 = this.getPathByNode("ItemFrame2/Sprite2");
if (2 == this.giftData.money[0]) {
this.setSpriteFrame(this.sp2numNode1, "jinyuanbao", !0, null, cc.assetManager.getBundle("store"));
this.setSpriteFrame(this.sp2numNode2, "jinyuanbao", !0, function() {
t.sp2numNode2.active = !1;
}, cc.assetManager.getBundle("store"));
}
};
e.prototype.start = function() {
this.addButtonListen(this.cancelBtn, this, this.cancelCallBack);
this.addButtonListen(this.buyBtn, this, this.buyCallBack);
this.nameLabel.getComponent(cc.Label).string = r.getText(this.giftData.name2 ? this.giftData.name2 : this.giftData.Name);
this.describeLabel.getComponent(cc.Label).string = r.getText(this.giftData.des);
this.list.removeAllChildren();
for (var t = this.giftData.award.split("|"), e = 0; e < t.length; ++e) {
var o = cc.instantiate(this.itemRender), i = o.addComponent("GiftRender"), s = t[e].split(",");
i.setData(s);
o.active = !0;
this.list.addChild(o);
}
this.cancelBtn.active = this.btnState;
this.buyBtn.active = this.btnState;
this.label1 && (this.label1.getComponent(cc.Label).string = this.giftData.money[1]);
};
e.prototype.setData = function(t, e) {
void 0 === e && (e = !0);
this.giftData = t;
this.btnState = e;
};
e.prototype.buyCallBack = function() {
if (this.giftData.timeLimit) {
if (2 == this.giftData.money[0] && u.RoleBaseInfo.yuanbao < Math.floor(this.giftData.money[1] * this.ratio)) {
d.default.show(r.getText(8845));
c.PopUpMgr.removePopUp(this.node);
return;
}
if (1 == this.giftData.money[0] && u.RoleBaseInfo.gold < Math.floor(this.giftData.money[1] * this.ratio)) {
d.default.show(r.getText(9223));
c.PopUpMgr.removePopUp(this.node);
return;
}
}
if (u.RoleBaseInfo.yuanbao < Math.floor(this.giftData.money * this.ratio)) {
d.default.show(r.getText(8845));
c.PopUpMgr.removePopUp(this.node);
} else if (this.giftData.num >= this.giftData.limitnum) {
d.default.show(r.getText("7353"));
c.PopUpMgr.removePopUp(this.node);
} else {
11 == this.giftData.Type ? p.StoreModel.reqBuyAnnPassGift(this.giftData.ID) : p.StoreModel.reqBuyGiftPermanent(this.giftData.ID, this.useItemId);
c.PopUpMgr.removePopUp(this.node);
}
};
e.prototype.cancelCallBack = function() {
l.GrowthModel.curIndex = -1;
c.PopUpMgr.removePopUp(this.node);
};
e.prototype.onToggle = function(t) {
var e = parseInt(t.node.tag1);
if (1 == e) {
this.label1 && (this.label1.getComponent(cc.Label).string = this.giftData.money[1]);
this.label2 && (this.label2.getComponent(cc.Label).string = "");
this.sp2numNode2 && (this.sp2numNode2.active = !1);
this.useItemId = 0;
this.ratio = 1;
} else if (9870 == e) {
if (o = a.getItem(9870, "item")) {
this.sp2numNode2 && (this.sp2numNode2.active = !0);
if (this.label2) {
this.useItemId = 9870;
this.label2.getComponent(cc.Label).string = Math.floor(parseInt(this.giftData.money[1]) * o.Data1 / 100) + "";
this.ratio = o.Data1 / 100;
}
}
} else if (9871 == e) {
var o;
if (o = a.getItem(9871, "item")) {
this.sp2numNode2 && (this.sp2numNode2.active = !0);
if (this.label2) {
this.useItemId = 9871;
this.label2.getComponent(cc.Label).string = Math.floor(parseInt(this.giftData.money[1]) * o.Data1 / 100) + "";
this.ratio = o.Data1 / 100;
}
}
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
var e = g.default.prefabs.get("storeUI/DailyGiftUI", cc.Prefab);
e && e.decRef();
};
return n([ m ], e);
}(h.UIComponent));
o.StoreDailyGiftUI = v;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/GrowthModel": void 0,
"../../../scripts/models/StoreModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],