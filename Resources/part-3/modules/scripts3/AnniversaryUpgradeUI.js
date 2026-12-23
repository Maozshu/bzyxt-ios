AnniversaryUpgradeUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6f5eedZmddA46t/j7YwvUDc", "AnniversaryUpgradeUI");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../model3/AnniversaryModel"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/core/events/MessageCenter"), h = t("../../../scripts/utils/EvName"), u = t("../../../scripts/mgrs/BundleMgr"), d = t("../../../scripts/mgrs/LayerMgr"), g = t("../../../scripts/models/vos/RoleBaseInfo"), m = t("../../../scripts/models/StoreModel"), f = cc._decorator.ccclass, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.conetnt = null;
e.itemTemplate = null;
e.lineTemplate = null;
e.prefabName = "activeUI/anniversary/AnniversaryUpgradeUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.conetnt = this.getPathByNode("scrollview/view/content");
this.lineTemplate = this.getPathByNode("box/line");
this.itemTemplate = this.getPathByNode("box/Item");
for (var e = 0; e < 2; e++) {
var o = this.getPathByNode("btn_" + e);
this.addButtonListen(o, this, this.onClick, e);
}
this.getPathByNode("num").getComponent(cc.Label).string = "" + a.getConstByID(554);
this.showRewards();
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(h.EvName.ANN_UPGRADE_SUCCESS, this.onUpgrade, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(h.EvName.ANN_UPGRADE_SUCCESS, this.onUpgrade, this);
};
e.prototype.onUpgrade = function() {
p.PopUpMgr.removePopUp(this.node);
};
e.prototype.showRewards = function() {
var t = a.getTable("anniversary_pass_award");
this.conetnt.destroyAllChildren();
var e = new Map();
for (var o in t) if ("0" != t[o].award2) for (var i = t[o].award2.split("|"), s = 0; s < i.length; s++) {
var n = i[s].split(","), r = e.get(n[0]);
r || (r = 0);
e.set(n[0], r + parseInt(n[1]));
}
var c = Array.from(e);
for (s = 0; s < e.size / 4; s++) {
var p = cc.instantiate(this.lineTemplate);
this.conetnt.addChild(p);
for (var l = 0; l < 4; l++) {
var h = l + 4 * s;
if (h >= e.size) break;
var u = cc.instantiate(this.itemTemplate), d = u.getChildByName("Icon");
p.addChild(u);
this.addButtonListen(u, this, this.onClickRewardItem, c[h][0]);
this.setItemSprite(d, parseInt(c[h][0]));
u.getChildByName("Amount").getComponent(cc.Label).string = "" + c[h][1];
}
}
};
e.prototype.onClickRewardItem = function(t) {
var e = t.node.tag1, o = a.getItem(e, "item"), i = t.node.getChildByName("Icon").getComponent(cc.Sprite).spriteFrame;
u.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(t, e) {
var s = cc.instantiate(e);
s.getComponent("CheckItem").showDetail(o, i);
p.PopUpMgr.addPopUp(s, d.LayerMgr.popUpLayer, 1, !0);
});
};
e.prototype.onClick = function(t) {
0 == t.node.tag1 ? a.getConstByID(554) > g.RoleBaseInfo.gold ? m.StoreModel.openChargeList() : c.AnniversaryModel.reqBuyAnnUpgradePass() : p.PopUpMgr.removePopUp(this.node);
};
return n([ f ], e);
}(r.UIComponent);
o.default = y;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/StoreModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0,
"../../model3/AnniversaryModel": "AnniversaryModel"
} ],