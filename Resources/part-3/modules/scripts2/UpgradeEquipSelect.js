UpgradeEquipSelect: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "32df9ler5JGIY2H9EXQnFNP", "UpgradeEquipSelect");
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
o.UpgradeEquipSelect = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/utils/EqUtils"), c = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/core/events/MessageCenter"), h = t("../../../scripts/utils/EvName"), d = t("../../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../../scripts/models/InventoryModel"), g = t("../../../scripts/utils/MadUtilsTS"), f = t("../../../scripts/gui/uicomponents/Alert"), m = t("../../../scripts/mgrs/BundleMgr"), v = t("../../../scripts/mgrs/LayerMgr"), y = cc._decorator, I = y.ccclass, b = (y.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/UpgradeSelectionUI";
e.equipType = 0;
e.selectBtnIndex = 0;
e.selectItemIndex = -1;
e.selectBtnBg = null;
e.selectItem = null;
e.confirmBtn = null;
e.tipsBtn = null;
e.equipDes = null;
e.content = null;
e.tableItems = [];
e._equipDataList = [];
e.equipTypeList = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.confirmBtn = this.getPathByNode("sprite/button");
this.addButtonListen(this.confirmBtn, this, this.onClickConfirmBtn);
this.selectBtnBg = this.getPathByNode("sprite/LeftNode/title_bg");
this.tipsBtn = this.getPathByNode("sprite/buttonTip");
this.addButtonListen(this.tipsBtn, this, this.onOpenTipsUi);
this.equipDes = this.getPathByNode("sprite/TopBg/TitleScrollView/view/content/item");
this.content = this.getPathByNode("sprite/RightNode/ScrollView/view/content");
for (var e = 1; e < 8; e++) {
var o = this.getPathByNode("sprite/LeftNode/Button" + e);
this.addButtonListen(o, this, this.onSelectTableItem, e - 1, 0);
this.tableItems.push(o);
}
};
e.prototype.start = function() {
this.getCurrentEquip();
this.onLocateTableItem(0);
this.equipDes.active = !1;
};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(h.EvName.SELECT_EQUIP_EVENT, this.onSelectSuccessCallBack, this);
p.MessageCenter.on(h.EvName.REFRESH_UPGRADE_EQUIP_LIST_UI, this.refreshItemEquipList, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(h.EvName.SELECT_EQUIP_EVENT, this.onSelectSuccessCallBack, this);
p.MessageCenter.off(h.EvName.REFRESH_UPGRADE_EQUIP_LIST_UI, this.refreshItemEquipList, this);
};
e.prototype.onOpenTipsUi = function() {
f.default.show(l.getText("4689"));
};
e.prototype.onClickConfirmBtn = function() {
if (this.selectItemIndex > -1) {
var t = [], e = [ 2, this.equipTypeList[this.selectItemIndex].uID, this.equipTypeList[this.selectItemIndex].numbers ];
t.push(e);
var o = u.InventoryModel.checkSaleIsWeaponSkin(t);
o.length > 0 ? f.default.showSaleShopItemListDialog({
callFunc: this.equipSplitCallBackFun.bind(this),
strName: o,
reqData: {
saleArr: t
},
newNameStr: l.getText("6016378")
}) : this.equipSplitCallBackFun();
} else f.default.show(l.getText("4676"));
};
e.prototype.equipSplitCallBackFun = function() {
var t = this;
this.selectItemIndex > -1 ? m.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
d.PopUpMgr.addPopUp(i, v.LayerMgr.popUpLayer);
i.addComponent("UpgradeEquipLayerUI").setData({
obj: t.equipTypeList[t.selectItemIndex],
equipType: t.selectBtnIndex,
type: t.equipType
});
}) : f.default.show(l.getText("4676"));
};
e.prototype.refreshItemEquipList = function() {
this.selectBtnIndex = 0;
this.selectItemIndex = -1;
this.getCurrentEquip();
this.onLocateTableItem(0);
};
e.prototype.onSelectSuccessCallBack = function(t, e) {
this.equipDes.active = !0;
if (this.selectItemIndex != e.index) {
null != this.selectItem && this.selectItem.selectEvent(!1);
this.selectItemIndex = e.index;
this.selectItem = e.target;
this.selectItem.selectEvent(!0);
}
var o = this.equipTypeList[this.selectItemIndex];
this.setItemEquipDes(a.EqUtils.getEqDes(o));
};
e.prototype.onSelectTableItem = function(t) {
var e = parseInt(t.node.tag1);
if (e != this.selectBtnIndex) {
this.onLocateTableItem(e);
this.selectBtnIndex = e;
this.selectItemIndex = -1;
this.selectItem = null;
}
};
e.prototype.onLocateTableItem = function(t) {
this.selectBtnBg.setPosition(this.tableItems[t].x + 10, this.tableItems[t].y - 5);
this.showEquipInfoUI(t);
};
e.prototype.showEquipInfoUI = function(t) {
this.divisionEquip(t + 1);
this.showEquipUI();
};
e.prototype.getCurrentEquip = function() {
this._equipDataList = [];
var t = u.InventoryModel.equipmentDic;
for (var e in t) {
var o = a.EqUtils.equipChangeNormalEq(e, t[e]);
5 != o.numAttr || u.InventoryModel.checkEquipLocked(o.uID) || a.EqUtils.isDemonedEquip(o) || this._equipDataList.push(o);
}
};
e.prototype.divisionEquip = function(t) {
this.equipTypeList = [];
for (var e = 0; e < this._equipDataList.length; e++) {
var o = c.getItem(this._equipDataList[e].itemId, "equip_up"), i = c.getItem(this._equipDataList[e].itemId, "item");
if (o && i && i.EquipType == t && 0 == o.type) {
var s = g.MadUtilsTS.copyDataToNewData(this._equipDataList[e]), n = a.EqUtils.equipNum(s.uID);
if (n > 0) {
s.numbers = n;
this.equipTypeList.push(s);
}
}
}
};
e.prototype.showEquipUI = function() {
this.selectItemIndex = -1;
this.selectItem = null;
this.content.getComponent("UISuperLayout").total(this.equipTypeList.length);
};
e.prototype.setItemEquipDes = function(t) {
this.equipDes.getComponent(cc.RichText).string = "<color=#000000>" + t + "</color>";
};
e.prototype.onRefreshEvent = function(t, e) {
if (this.equipTypeList[e]) {
t.active = !0;
var o = t.getComponent("UpgradeEquipItem");
if (o) {
o.selectEvent(!1);
if (e == this.selectBtnIndex) {
o.selectEvent(!0);
this.selectItem = o;
this.selectItemIndex = e;
} else o.selectEvent(!1);
this.equipTypeList[e].selectBg = o.selectBg;
o.setData(this.equipTypeList[e], e);
o.start();
} else {
(o = t.addComponent("UpgradeEquipItem")).selectEvent(!1);
this.equipTypeList[e].selectBg = o.selectBg;
o.setData(this.equipTypeList[e], e);
}
}
};
return n([ I ], e);
}(r.UIComponent));
o.UpgradeEquipSelect = b;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/utils/EqUtils": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/MadUtilsTS": void 0
} ],