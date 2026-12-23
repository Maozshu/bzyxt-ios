AnniversaryBuildingUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "28f848J9ZhJ6qEXGcPrhfr5", "AnniversaryBuildingUI");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/core/events/MessageCenter"), h = t("../../../scripts/utils/EvName"), u = t("../../model3/AnniversaryModel"), d = t("../../../scripts/mgrs/BundleMgr"), g = t("../../../scripts/mgrs/StoryDialogMgr"), m = t("../../../scripts/mgrs/LayerMgr"), f = cc._decorator.ccclass, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.title = null;
e.spr = null;
e.itemTemplate = null;
e.bBtn = null;
e.uBtn = null;
e.uLock = null;
e.bTitle = null;
e.uTitle = null;
e.bRoot = null;
e.uRoot = null;
e.config = null;
e.prefabName = "activeUI/anniversary/AnniversaryBuildingUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = this.getPathByNode("close");
this.addButtonListen(e, this, this.onClickBack);
this.itemTemplate = this.getPathByNode("box/Item");
this.bRoot = this.getPathByNode("scrollview/view/content/basic");
this.uRoot = this.getPathByNode("scrollview/view/content/upgrade");
this.bBtn = this.getPathByNode("scrollview/view/content/basic/receive");
this.uBtn = this.getPathByNode("scrollview/view/content/upgrade/receive");
this.uLock = this.getPathByNode("scrollview/view/content/upgrade/lock");
this.addButtonListen(this.bBtn, this, this.onClickReceive, 0);
this.addButtonListen(this.uBtn, this, this.onClickReceive, 1);
this.addButtonListen(this.uLock, this, this.onClickUpgradeLock, 1);
this.bTitle = this.getPathByNode("scrollview/view/content/basic/label").getComponent(cc.Label);
this.uTitle = this.getPathByNode("scrollview/view/content/upgrade/label").getComponent(cc.Label);
};
e.prototype.start = function() {
this.config = a.getItem(this.data, "anniversary_pass_award");
this.setConst();
this.updateBasic();
this.updateUp();
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(h.EvName.ANN_UPGRADE_SUCCESS, this.onUpgrade, this);
l.MessageCenter.on(h.EvName.ANN_RECEIVE_AWARD, this.onReceiveAward, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(h.EvName.ANN_UPGRADE_SUCCESS, this.onUpgrade, this);
l.MessageCenter.off(h.EvName.ANN_RECEIVE_AWARD, this.onReceiveAward, this);
};
e.prototype.onUpgrade = function() {
this.updateUp();
};
e.prototype.onReceiveAward = function(t, e) {
e.vip > 0 ? this.updateUp() : this.updateBasic();
};
e.prototype.setConst = function() {
var t = this.getPercent(), e = this.getPathByNode("spr"), o = this.getPathByNode("name"), i = this.getPathByNode("progress");
this.getPathByNode("progress/mask").width = i.width * t;
o.getComponent(cc.Label).string = c.getText(this.config.name);
this.setSpriteFrameName(e, "anniversary_pass/anniversary", "" + this.config.picture, null, cc.assetManager.getBundle("active"));
"0" == this.config.award1 ? this.bRoot.active = !1 : this.showAwards(this.getPathByNode("scrollview/view/content/basic/container"), this.config.award1);
"0" == this.config.award2 ? this.uRoot.active = !1 : this.showAwards(this.getPathByNode("scrollview/view/content/upgrade/container"), this.config.award2);
if (this.config.award3 > 0) {
var s = this.getPathByNode("box/task"), n = cc.instantiate(s), r = this.getPathByNode("scrollview/view/content"), p = a.getItem(this.config.award3, "anniversary_pass_task");
r.addChild(n);
n.getChildByName("str").getComponent(cc.Label).string = c.getText(6007131).replace(/\[1\]/, c.getText(p.des));
}
};
e.prototype.getPercent = function() {
var t = u.AnniversaryModel.liveness;
this.getPathByNode("progress/prgLabel").getComponent(cc.Label).string = t + "/" + this.config.liveness;
var e = this.config.liveness;
return t > e ? 1 : t / e;
};
e.prototype.showAwards = function(t, e) {
for (var o = e.split("|"), i = 0; i < o.length; i++) {
var s = o[i].split(","), n = cc.instantiate(this.itemTemplate), r = n.getChildByName("Icon"), a = n.getChildByName("Amount");
t.addChild(n);
this.setItemSprite(r, parseInt(s[0]));
a.getComponent(cc.Label).string = "" + s[1];
this.addButtonListen(n, this, this.onClickItem, s[0]);
}
};
e.prototype.updateBasic = function() {
if ("0" != this.config.award1) {
var t = u.AnniversaryModel.receivedRewards.includes(this.data), e = u.AnniversaryModel.liveness >= this.config.liveness;
this.bTitle.string = c.getText(t ? 791 : e ? 593 : 7129);
this.bBtn.active = e;
this.bBtn.getComponent(cc.Button).interactable = e && !t;
}
};
e.prototype.updateUp = function() {
if ("0" != this.config.award2) {
var t = u.AnniversaryModel.isVip <= 0, e = u.AnniversaryModel.receivedVipRewards.includes(this.data), o = u.AnniversaryModel.liveness >= this.config.liveness;
this.uBtn.active = !t && o;
this.uLock.active = t;
this.uTitle.string = c.getText(e ? 791 : t ? 6004690 : o ? 593 : 7129);
t || (this.uBtn.getComponent(cc.Button).interactable = o && !e);
}
};
e.prototype.onClickItem = function(t) {
var e = t.node.tag1, o = a.getItem(e, "item"), i = t.node.getChildByName("Icon").getComponent(cc.Sprite).spriteFrame;
d.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(t, e) {
var s = cc.instantiate(e);
s.getComponent("CheckItem").showDetail(o, i);
p.PopUpMgr.addPopUp(s, m.LayerMgr.popUpLayer, 1, !0);
});
};
e.prototype.onClickReceive = function(t) {
var e = t.node.tag1;
u.AnniversaryModel.reqReceiveAnnPassAward(this.data, e);
};
e.prototype.onClickUpgradeLock = function() {
u.AnniversaryModel.openUpgradeUI();
};
e.prototype.onClickBuyBtn = function() {
g.default.addBuyItemUI({}, 29);
};
e.prototype.onClickBack = function() {
p.PopUpMgr.removePopUp(this.node);
l.MessageCenter.dispatch(h.EvName.ANN_BUILD_CLOSE);
};
return n([ f ], e);
}(r.UIComponent);
o.default = y;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../scripts/utils/EvName": void 0,
"../../model3/AnniversaryModel": "AnniversaryModel"
} ],