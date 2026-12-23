NewBuildUpUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "30102Jyek9Hu7ubYiEU9h0/", "NewBuildUpUI");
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
o.NewBuildUpUI = void 0;
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/mgrs/BundleMgr"), p = t("../../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../model3/MonopoModel"), h = t("../../../../scripts/core/events/MessageCenter"), u = t("../../../../scripts/utils/EvName"), d = cc._decorator, g = d.ccclass, m = (d.property, 
function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.gridId = 0;
t.lv = 0;
t.curIndex = 0;
t.currentNode = null;
t.curNode2 = null;
t.warnTitle = null;
t.warnTxt = null;
t.weightBg = null;
t.weightTxt = null;
t.weightData = [];
t.bagImg = null;
t.toggleAllBtn = [];
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
for (var t = 0; t < 4; t++) {
var o = this.getPathByNode("bg/ToggleContainer/toggle" + Number(t + 1).toString());
this.addButtonListen(o, this, this.onSelectionChange, t);
this.toggleAllBtn.push(o);
}
this.currentNode = this.getPathByNode("bg/BuildUpgradeUI");
this.curNode2 = this.getPathByNode("Node2");
this.weightBg = this.getPathByNode("bg/Sprite");
this.weightTxt = this.getPathByNode("bg/Sprite/label2");
this.bagImg = this.getPathByNode("bg/Sprite/iconSpr");
this.warnTitle = this.getPathByNode("bg/shopTxt");
this.warnTxt = this.getPathByNode("bg/shopTxt1");
};
o.prototype.addEventListeners = function() {
h.MessageCenter.on(u.EvName.CLOSE_MONO_UPGRADE, this.onCloseMonoUpgrade, this);
h.MessageCenter.on(u.EvName.MONO_EXSHOP_CHANGE_PAGE, this.onMonoExshopChangePage, this);
h.MessageCenter.on(u.EvName.UPDATE_MONO_BAG_DATA_NUMS, this.updateWeight, this);
};
o.prototype.removeEventListeners = function() {
h.MessageCenter.off(u.EvName.CLOSE_MONO_UPGRADE, this.onCloseMonoUpgrade, this);
h.MessageCenter.off(u.EvName.MONO_EXSHOP_CHANGE_PAGE, this.onMonoExshopChangePage, this);
h.MessageCenter.off(u.EvName.UPDATE_MONO_BAG_DATA_NUMS, this.updateWeight, this);
};
o.prototype.onCloseMonoUpgrade = function() {
l.MonopoModel.setReshowBuildState();
a.PopUpMgr.removePopUp(this.node);
};
o.prototype.onMonoExshopChangePage = function(t, e) {
var o = e;
if (this.curIndex != o) {
this.toggleAllBtn[o].getComponent(cc.Toggle).isChecked = !0;
this.curIndex = o;
this.showCurrentUI(o);
}
};
o.prototype.start = function() {
this.weightData[0] > this.weightData[1] ? cc.isValid(this.bagImg, !0) && this.setSpriteFrameName(this.bagImg, "dafuweng/trade", "bag_overweight", null, c.default.monolopBundle) : cc.isValid(this.bagImg, !0) && this.setSpriteFrameName(this.bagImg, "dafuweng/trade", "bag", null, c.default.monolopBundle);
this.showCurrentUI(this.curIndex);
};
o.prototype.setData = function(t, e) {
this.gridId = e;
this.lv = t;
this.weightData = l.MonopoModel.getWeightData();
};
o.prototype.onSelectionChange = function(t) {
var e = t.node.tag1;
if (this.curIndex != e) {
this.curIndex = e;
this.showCurrentUI(e);
}
};
o.prototype.showCurrentUI = function(t) {
var e = this;
cc.log("tag-----" + t);
var o = !1;
this.curNode2.removeAllChildren(!0);
this.currentNode.active = !1;
switch (t) {
case 0:
this.currentNode.active = !0;
this.currentNode.getComponent("BuildUpgradeUI") || this.currentNode.addComponent("BuildUpgradeUI").setData(this.lv);
break;

case 1:
for (var i = l.MonopoModel.getAllBufferShow(), s = 0; s < i.length; s++) if (13 == i[s].buffid) {
o = !0;
this.warnTxt.getComponent(cc.Label).string = r.getText(7590).replace(/\[1\]/, i[s].surplusRound);
break;
}
o || c.default.loadFrom(c.default.monolopBundle, "monopoly/MonopolyExShopUI", cc.Prefab).then(function(t) {
var o = cc.instantiate(t);
e.curNode2.addChild(o);
o.getComponent("MonopolyExShopUI").setData(e.gridId);
});
break;

case 2:
c.default.loadFrom(c.default.monolopBundle, "monopoly/MonopolyBagExUI", cc.Prefab).then(function(t) {
var o = cc.instantiate(t);
e.curNode2.addChild(o);
o.addComponent("MonopolyBagExUI");
});
break;

default:
l.MonopoModel.isBuildState = !1;
a.PopUpMgr.removePopUp(this.node);
l.MonopoModel.reqCandyData();
}
t <= 2 && (this.curIndex = t);
this.warnTxt.active = o;
this.warnTitle.active = o;
this.weightBg.active = 1 == t || 2 == t;
this.weightTxt.getComponent(cc.Label).string = this.weightData[0] + "/" + this.weightData[1];
};
o.prototype.updateWeight = function() {
this.weightData = l.MonopoModel.getWeightData();
this.weightTxt.getComponent(cc.Label).string = this.weightData[0] + "/" + this.weightData[1];
this.weightData[0] > this.weightData[1] ? cc.isValid(this.bagImg, !0) && this.setSpriteFrameName(this.bagImg, "dafuweng/trade", "bag_overweight", null, c.default.monolopBundle) : cc.isValid(this.bagImg, !0) && this.setSpriteFrameName(this.bagImg, "dafuweng/trade", "bag", null, c.default.monolopBundle);
};
o.prototype.onDestroy = function() {
e.prototype.onDestroy.call(this);
Promise.resolve().then(function() {
return t("../../../ui3/activeSystem/monopolySys/MonoplyStateMgr");
}).then(function(t) {
if (!t.MonoplyState.lockMoveState) {
l.MonopoModel.isMoveState = !1;
h.MessageCenter.dispatch(u.EvName.CLOSE_SCROLL_MOVE, !1);
}
});
};
return n([ g ], o);
}(p.UIComponent));
o.NewBuildUpUI = m;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/MonopoModel": "MonopoModel",
"../../../ui3/activeSystem/monopolySys/MonoplyStateMgr": "MonoplyStateMgr"
} ],