EquipSplitSelectUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "fca92N4CbhD147yJOlKJOKv", "EquipSplitSelectUI");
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
o.EquipSplitSelectUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/utils/EqUtils"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/core/events/MessageCenter"), l = t("../../../../scripts/utils/EvName"), h = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../../../scripts/models/InventoryModel"), d = t("../../../../scripts/gui/uicomponents/Alert"), g = t("../../../../scripts/mgrs/BundleMgr"), m = t("../../../../scripts/mgrs/LayerMgr"), f = t("../../../../scripts/models/InhertEquipModel"), y = t("../../../../scripts/gameconfigs/CFMgr"), v = t("../../../../scripts/utils/MadUtilsTS"), _ = t("../../../model3/EquipSplitModel"), M = cc._decorator, C = M.ccclass, I = (M.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/EquipSplitSelectUI";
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
e.countdown = null;
e.needCountDown = !1;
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
this.countdown = this.getPathByNode("sprite/countdown").getComponent(cc.Label);
for (var e = 1; e < 8; e++) {
var o = this.getPathByNode("sprite/LeftNode/Button" + e);
this.addButtonListen(o, this, this.onSelectTableItem, e - 1, 0);
this.tableItems.push(o);
}
this.checkSplitCD();
};
e.prototype.checkSplitCD = function() {
var t = _.EquipSplitModel.isInCD();
this.countdown.node.active = t;
this.needCountDown = t;
};
e.prototype.refreshCountDown = function() {
var t = _.EquipSplitModel.getRemainTime();
t <= 0 ? this.checkSplitCD() : this.countdown.string = _.EquipSplitModel.getCountdownText(t);
};
e.prototype.update = function() {
this.needCountDown && this.refreshCountDown();
};
e.prototype.start = function() {
this.getCurrentEquip();
this.onLocateTableItem(0);
this.equipDes.active = !1;
};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(l.EvName.SELECT_EQUIP_EVENT, this.onSelectSuccessCallBack, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(l.EvName.SELECT_EQUIP_EVENT, this.onSelectSuccessCallBack, this);
};
e.prototype.onOpenTipsUi = function() {
d.default.show(c.getText("9674"));
};
e.prototype.onClickConfirmBtn = function() {
if (this.selectItemIndex > -1) {
var t = [], e = [ 2, this.equipTypeList[this.selectItemIndex].uID, this.equipTypeList[this.selectItemIndex].numbers ];
t.push(e);
var o = u.InventoryModel.checkSaleIsWeaponSkin(t);
o.length > 0 ? d.default.showSaleShopItemListDialog({
callFunc: this.equipSplitCallBackFun.bind(this),
strName: o,
reqData: {
saleArr: t
},
newNameStr: c.getText("6016377")
}) : this.equipSplitCallBackFun();
} else d.default.show(c.getText("9691"));
};
e.prototype.equipSplitCallBackFun = function() {
var t = this;
this.selectItemIndex > -1 ? g.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.addComponent("EquipSplitBgUI").setData(t.equipTypeList[t.selectItemIndex]);
h.PopUpMgr.addPopUp(i, m.LayerMgr.popUpLayer);
}) : d.default.show(c.getText("9691"));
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
u.InventoryModel.checkEquipLocked(o.uID) || this._equipDataList.push(o);
}
};
e.prototype.divisionEquip = function(t) {
this.equipTypeList = [];
for (var e = 0; e < this._equipDataList.length; e++) if (!a.EqUtils.isDemonedEquip(this._equipDataList[e]) && f.InhertEquipModel.allInhertEquips.hasOwnProperty(this._equipDataList[e].uID)) {
var o = y.getItem(this._equipDataList[e].itemId, "item");
if (o && o.EquipType == t) {
var i = v.MadUtilsTS.copyDataToNewData(this._equipDataList[e]), s = a.EqUtils.equipNum(i.uID);
if (s > 0) {
i.numbers = s;
this.equipTypeList.push(i);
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
var o = t.getComponent("SplitSelectItem");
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
(o = t.addComponent("SplitSelectItem")).selectEvent(!1);
this.equipTypeList[e].selectBg = o.selectBg;
o.setData(this.equipTypeList[e], e);
}
}
};
return n([ C ], e);
}(r.UIComponent));
o.EquipSplitSelectUI = I;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/models/InhertEquipModel": void 0,
"../../../../scripts/models/InventoryModel": void 0,
"../../../../scripts/utils/EqUtils": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../../scripts/utils/MadUtilsTS": void 0,
"../../../model3/EquipSplitModel": "EquipSplitModel"
} ],