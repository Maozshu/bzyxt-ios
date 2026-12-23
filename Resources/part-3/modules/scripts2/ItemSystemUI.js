ItemSystemUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8e21cZj+DhHOoH+PwGdne7v", "ItemSystemUI");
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
o.ItemSystemUI = void 0;
var r = t("../../../scripts/battlesystem/Equipment"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/core/events/MessageCenter"), p = t("../../../scripts/models/InhertEquipModel"), h = t("../../../scripts/models/InventoryDB"), d = t("../../../scripts/models/InventoryModel"), u = t("../../../scripts/models/PackageModel"), g = t("../../../scripts/models/SpecialAdventureModel"), f = t("../../../scripts/models/TaskSystemMgr"), m = t("../../../scripts/models/TowerModel"), v = t("../../../scripts/models/vos/RoleBaseInfo"), y = t("../../../scripts/gui/uicomponents/UIComponent"), I = t("../../../scripts/utils/EqUtils"), b = t("../../../scripts/gui/uicomponents/Alert"), C = t("../../../scripts/models/UserModel"), _ = t("../../../scripts/mgrs/BundleMgr"), M = t("../../../scripts/core/ui/mgrs/PopUpMgr"), B = t("../../../scripts/utils/EvName"), N = t("../../../scripts/models/OneUnloadModel"), S = t("../../../scripts/mgrs/LayerMgr"), T = t("../../../scripts/utils/MadUtilsTS"), L = t("../../../scripts/gui/guidUI/GuideMgr"), P = t("../../../scripts/mgrs/LoginMgr"), U = t("../../../scripts/models/MarryModel"), k = t("../../../scripts/models/CopyFightModel"), E = t("../../../scripts/net/HttpConst"), R = t("../../../scripts/core/resmgr/ResMgr"), O = cc._decorator.ccclass, w = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bg = null;
e.desLabel = null;
e.desLabel1 = null;
e.timesLabel = null;
e.selectBtnBg = null;
e.toggles = [];
e.tableBtns = [];
e.settingBtn = null;
e.totalLabel = null;
e.sv = null;
e.contentDes = null;
e.contentDes1 = null;
e.content = null;
e.svList = [];
e.lineH = null;
e.titleLabel = null;
e.titleNumLabel = null;
e.quickBtn = null;
e.quickBtn1 = null;
e.loadBtn = null;
e.equipLabel = null;
e.itemPane = null;
e.ItemCell = null;
e.btnInlay = null;
e.currentIndex = 0;
e.currentScrollIndex = -1;
e._currentSelectItem = null;
e.itemTypeValue = 0;
e._itemDataList = [];
e._equipDataList = [];
e.curLastIndex = 0;
e.typeValue = 0;
e.tagIndex = -1;
e.itemIndex = -1;
e.newItems = [];
e.newEquips = [];
e.newMaterias = [];
e.checkNewArr = [];
e.needUpdate = !1;
e.inlayEquipInfo = null;
e.mFilterBtn = null;
e.topMask = null;
e.filterItem = null;
e.qualityLayout = null;
e.typeLayout = null;
e.exQualities = new Set();
e.showTypes = null;
e.typeArr = [];
e.mFilterInited = !1;
e.weaponSkintip = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
L.GuideMgr.addGuidePage(this);
this.ItemCell = this.getPathByNode("Bg/RightNode/ScrollView/ItemCell");
this.bg = this.getPathByNode("Bg");
this.contentDes = this.getPathByNode("Bg/TopBg/ScrollView/view/content");
this.contentDes1 = this.getPathByNode("Bg/TopBg/ScrollView/view/content1");
this.desLabel = this.getPathByNode("Bg/TopBg/ScrollView/view/content/item");
this.desLabel1 = this.getPathByNode("Bg/TopBg/ScrollView/view/content1/item");
this.timesLabel = this.getPathByNode("Bg/TopBg/timesLabel");
for (var e = 1; e < 5; e++) {
var o = this.getPathByNode("ToggleGroup/Toggle" + e);
this.addButtonListen(o, this, this.onChangePage, e - 1);
this.toggles.push(o);
}
this.totalLabel = this.getPathByNode("Bg/RightNode/TotalLabel");
this.totalLabel.getComponent(cc.Label).string = "";
this.lineH = this.getPathByNode("Bg/RightNode/line_H");
this.titleLabel = this.getPathByNode("Bg/RightNode/ScrollView/TitleLabel");
this.titleNumLabel = this.getPathByNode("Bg/RightNode/ScrollView/NumLabel");
this.quickBtn = this.getPathByNode("Bg/RightNode/QuickButton");
this.addButtonListen(this.quickBtn, this, this.onQuickClick);
this.quickBtn1 = this.getPathByNode("Bg/RightNode/Quickbag");
this.addButtonListen(this.quickBtn1, this, this.onQuickClick);
this.selectBtnBg = this.getPathByNode("Bg/LeftNode/title_bg");
for (e = 1; e < 8; e++) {
o = this.getPathByNode("Bg/LeftNode/Button" + e);
this.addButtonListen(o, this, this.onTableClickBtn, e - 1);
this.tableBtns.push(o);
}
this.settingBtn = this.getPathByNode("Bg/LeftNode/SettingBtn");
this.addButtonListen(this.settingBtn, this, this.onSettingBtnClick);
this.sv = this.getPathByNode("Bg/RightNode/ScrollView");
this.content = this.getPathByNode("Bg/RightNode/ScrollView/view/content");
this.itemPane = this.getPathByNode("Bg/RightNode/ScrollView/title_frame");
this.addButtonListen(this.itemPane, this, this.onClickPane);
this.loadBtn = this.getPathByNode("Bg/RightNode/ScrollView/title_frame/Button");
this.loadBtn.getComponentInChildren(cc.Label).string = a.getText(60);
this.addButtonListen(this.loadBtn, this, this.unLoadEquipFunc);
this.equipLabel = this.getPathByNode("Bg/RightNode/ScrollView/title_frame/Label");
P.LoginMgr.checkMiniGame() && (this.equipLabel.getComponent(cc.LabelOutline).width = 0);
this.ItemCell.removeFromParent(!1);
this.checkNewItems();
this.topMask = this.getPathByNode("topMask");
if (this.topMask) {
this.topMask.active = !1;
this.mFilterBtn = this.getPathByNode("Bg/RightNode/filterBtn");
this.filterItem = this.getPathByNode("box/filterItem");
this.qualityLayout = this.getPathByNode("topMask/materiaFilter/qLayout");
this.typeLayout = this.getPathByNode("topMask/materiaFilter/tLayout");
this.btnInlay = this.getPathByNode("Bg/TopBg/btnInlay");
this.mFilterBtn.getChildByName("tip").active = !1;
this.addButtonListen(this.topMask, this, this.onClickFilterRoot);
this.addButtonListen(this.mFilterBtn, this, this.onClickMateriaFilter);
this.addButtonListen(this.btnInlay, this, this.onClickInlay);
}
this.weaponSkintip = this.getPathByNode("Bg/RightNode/ScrollView/title_frame/Label/skinSprit");
};
e.prototype.onClickInlay = function() {
var t = this, e = c.getItem(this.inlayEquipInfo.itemId, "item"), o = C.UserModel.entity.getEquipment(e.EquipType);
o && o.id == this.inlayEquipInfo.uID ? b.default.show(a.getText(6015891)) : _.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.addComponent("CrystalInlayBgUI").setData(t.inlayEquipInfo);
M.PopUpMgr.addPopUp(i, S.LayerMgr.popUpLayer);
});
};
e.prototype.checkNewItems = function() {
this.newItems = d.InventoryModel.getNewItemList();
this.newEquips = d.InventoryModel.getNewItemList(1);
this.newMaterias = d.InventoryModel.getNewItemList(3);
for (var t = this.newItems.length - 1; t > 0; t--) {
var e = this.newItems[t], o = c.getItem(e, "item");
o && k.CopyFightModel.copyType <= 0 && 75 == o.Effect && this.newItems.splice(t, 1);
}
this.checkNewArr = this.divideNewToFour();
for (t = 0; t < this.tableBtns.length; t++) this.tableBtns[t].getChildByName("TipIcon").active = this.checkNewArr[this.currentIndex][t] && !d.InventoryModel.getTipSettingCheck(this.currentIndex, t);
for (t = 0; t < this.toggles.length; t++) {
for (var i = !1, s = 0; s < this.checkNewArr[t].length; s++) if (this.checkNewArr[t][s] && !d.InventoryModel.getTipSettingCheck(t, s)) {
i = !0;
break;
}
this.toggles[t].getChildByName("TipIcon").active = i;
}
this.toggles[this.currentIndex].getChildByName("Checkmark").active = !0;
};
e.prototype.divideNewToFour = function() {
for (var t = [], e = 0; e < 4; e++) 1 == e ? t.push(this.divideNewEquip()) : t.push(this.divideNewItem(e));
return t;
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(B.EvName.USED_ITEM_EVENT, this.clickItemEvent, this);
l.MessageCenter.on(B.EvName.USE_EQUIP_EVENT, this.putOnEquipFunc, this);
l.MessageCenter.on(B.EvName.REWARD_ITEM, this.updateItemFunc, this);
l.MessageCenter.on(B.EvName.USE_NEW_ITEM_EVENT, this.onUseItemCallBack, this);
l.MessageCenter.on(B.EvName.MULTIP_USE_ITEM_EVENT, this.onUseMulItemCallBack, this);
l.MessageCenter.on(B.EvName.SELECTED_ITEM_OR_EQUIP_EVENT, this.selectedItemOrEquipEvent, this);
l.MessageCenter.on(B.EvName.REFRESH_LOCK_ARRAY, this.onLockEvent, this);
l.MessageCenter.on(B.EvName.SHOW_NEW_ITEMS, this.onGetNewItems, this);
l.MessageCenter.on(B.EvName.TIP_SETTING_UPDATE, this.onTipSettingUpdate, this);
l.MessageCenter.on(B.EvName.UPDATE_ITEM_DES, this.onUpdateDesEvt, this);
l.MessageCenter.on(E.HttpConst.SET_PLAYER_ITEMSORT, this.onTopUpEvt, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(B.EvName.USED_ITEM_EVENT, this.clickItemEvent, this);
l.MessageCenter.off(B.EvName.USE_EQUIP_EVENT, this.putOnEquipFunc, this);
l.MessageCenter.off(B.EvName.REWARD_ITEM, this.updateItemFunc, this);
l.MessageCenter.off(B.EvName.USE_NEW_ITEM_EVENT, this.onUseItemCallBack, this);
l.MessageCenter.off(B.EvName.MULTIP_USE_ITEM_EVENT, this.onUseMulItemCallBack, this);
l.MessageCenter.off(B.EvName.SELECTED_ITEM_OR_EQUIP_EVENT, this.selectedItemOrEquipEvent, this);
l.MessageCenter.off(B.EvName.REFRESH_LOCK_ARRAY, this.onLockEvent, this);
l.MessageCenter.off(B.EvName.SHOW_NEW_ITEMS, this.onGetNewItems, this);
l.MessageCenter.off(B.EvName.TIP_SETTING_UPDATE, this.onTipSettingUpdate, this);
l.MessageCenter.off(B.EvName.UPDATE_ITEM_DES, this.onUpdateDesEvt, this);
l.MessageCenter.off(E.HttpConst.SET_PLAYER_ITEMSORT, this.onTopUpEvt, this);
};
e.prototype.onUpdateDesEvt = function() {
this.checkNewItems();
if (this.currentScrollIndex < 0) this.inlayEquipInfo && this.setItemEquipDes(this.inlayEquipInfo ? I.EqUtils.getEqDes(this.inlayEquipInfo) : ""); else if (1 == this.currentIndex) {
this.getCurrentEquip();
var t = this._itemDataList[this.currentScrollIndex];
this.setItemEquipDes(t ? I.EqUtils.getEqDes(t) : "");
} else {
var e, o = c.getItem(this._itemDataList[this.currentScrollIndex].itemId, "item");
e = 74 == o.Effect ? I.EqUtils.getMateriaDesByUID(this._itemDataList[this.currentScrollIndex].uID) : I.EqUtils.getEquipDesc2(o);
this.setItemEquipDes(e);
}
};
e.prototype.onTipSettingUpdate = function() {
this.checkNewItems();
for (var t = 0; t < this.content.children.length; t++) this.content.children[t].getComponent("ItemCell").updateData();
};
e.prototype.onGetNewItems = function() {
this.checkNewItems();
};
e.prototype.onLockEvent = function() {
1 == this.currentIndex ? this.divisionEquip(this.itemTypeValue + 1) : this.divisionItem(this.currentIndex, this.itemTypeValue);
this.cancleSelect();
this.update_Recode();
};
e.prototype.onTopUpEvt = function(t, e) {
v.RoleBaseInfo.itemSort = e.itemSort;
this.cancleSelect();
this.divisionItem(this.currentIndex, this.itemTypeValue);
this.update_Recode();
};
e.prototype.start = function() {
var t = cc.view.getVisibleSize(), e = cc.sys.getSafeAreaRect(), o = (t.height - e.height) / 2, i = this.getPathByNode("Bg/TopBg/ScrollView");
i.getComponent(cc.Widget).updateAlignment();
i.height -= o;
this.showItemOrEquipUI(this.currentIndex);
};
e.prototype.setItemEquipDes = function(t) {
this.desLabel.getComponent(cc.RichText).string = "<color=#000000>" + t + "</color>";
this.desLabel1.getComponent(cc.RichText).string = "<color=#000000>" + t + "</color>";
for (var e = (this.contentDes.active ? this.desLabel : this.desLabel1).getComponent(cc.RichText), o = e._labelSegments, i = .26 * e.lineHeight, s = 0; s < o.length; s++) i += o[s].height;
if (i > this.contentDes1.height) {
this.getPathByNode("Bg/TopBg/ScrollView").getComponent(cc.ScrollView).scrollToTop();
this.contentDes.active = !0;
this.contentDes1.active = !1;
} else {
this.contentDes.active = !1;
this.contentDes1.active = !0;
}
};
e.prototype.onChangePage = function(t) {
var e = parseInt(t.node.tag1);
if (this.currentIndex != e) {
this.curLastIndex = this.currentIndex;
this.toggles[this.currentIndex].getChildByName("Checkmark").active = !1;
this.currentIndex = e;
this.toggles[this.currentIndex].getChildByName("Checkmark").active = !0;
this.showItemOrEquipUI(this.currentIndex);
}
};
e.prototype.onTableClickBtn = function(t) {
var e = parseInt(t.node.tag1);
if (e != this.itemTypeValue) {
this.checkPageItems(this.currentIndex);
this.checkInitMateriaFilter(e);
1 == this.currentIndex ? this.showEquipInfoUI(e) : this.itemClassfityShow(e);
}
};
e.prototype.onSettingBtnClick = function() {
_.default.loadFrom(_.default.prefabs, "itemsUI/TipSettingUI", cc.Prefab).then(function(t) {
var e = cc.instantiate(t);
M.PopUpMgr.addPopUp(e, S.LayerMgr.popUpLayer);
});
};
e.prototype.onClickPane = function(t) {
var e = t.node.eqid;
if (e) {
var o = d.InventoryModel.getEquipmentInfo(e), i = I.EqUtils.equipChangeNormalEq(e, o);
this.setItemEquipDes(I.EqUtils.getEqDes(i));
this.showBtnInlay(i);
} else {
this.setItemEquipDes(a.getText("462"));
this.hideBtnInlay();
}
if (this._currentSelectItem) {
this._currentSelectItem.selectEvent(!1);
this._currentSelectItem = null;
this.currentScrollIndex = -1;
this.tagIndex = -1;
this.itemIndex = -1;
}
this.timesLabel.active = !1;
};
e.prototype.showItemOrEquipUI = function(t) {
this.checkPageItems(this.curLastIndex);
if (1 == t) {
this.mFilterBtn.active = !1;
this.itemPane.active = 1 == t;
this.quickBtn.active = 1 == t;
this.lineH.active = 1 == t;
this.titleLabel.active = 0 == t;
this.titleNumLabel.active = 0 == t;
this.quickBtn.getComponentInChildren(cc.Label).string = a.getText(3326);
this.quickBtn1.active = !1;
this.getCurrentEquip();
this.showEquipInfoUI(0);
} else {
this.quickBtn.active = !1;
this.itemPane.active = 1 == t;
this.quickBtn1.active = 0 == t;
this.lineH.active = 0 == t;
this.titleLabel.active = 0 == t;
this.titleNumLabel.active = 0 == t;
this.checkInitMateriaFilter(0);
this.itemClassfityShow(0);
}
for (var e = 0; e < this.checkNewArr[t].length; e++) this.tableBtns[e].getChildByName("TipIcon").active = this.checkNewArr[t][e] && !d.InventoryModel.getTipSettingCheck(t, e);
};
e.prototype.divideNewItem = function(t) {
var e = {
0: {},
2: {},
3: {}
}, o = [];
e[0] = c.getItem(1, "effectcategory");
e[2] = c.getItem(3, "effectcategory");
e[3] = c.getItem(4, "effectcategory");
for (var i = e[t].page.split("|"), s = 0; s < i.length + (0 == t ? 1 : 0); s++) o.push(!1);
var n = [ "8", "13", "49", "50", "57" ], r = [ "18", "26", "30", "44", "52", "67", "70" ];
for (s = 0; s < i.length; s++) {
for (var a = i[s].split(","), l = 0; l < this.newItems.length; l++) {
var p = c.getItem(this.newItems[l], "item");
p && 2 == p.Type && e.hasOwnProperty(t) && (0 == t && 4 == s ? (n.indexOf(p.Effect.toString()) >= 0 || r.indexOf(p.Effect.toString()) >= 0 || a.indexOf(p.Effect.toString()) >= 0) && (o[s] = !0) : a.indexOf(p.Effect.toString()) >= 0 && (o[s] = !0));
}
(a.includes("74") || a.includes(74)) && (o[s] = this.newMaterias.length > 0);
}
return o;
};
e.prototype.divideNewEquip = function() {
for (var t = [], e = 0; e < 7; e++) t.push(!1);
for (e = 0; e < this.newEquips.length; e++) {
var o = d.InventoryModel.getEquipmentInfo(this.newEquips[e]);
if (o) {
var i = c.getItem(o.itemID, "item");
i && i.EquipType > 0 && i.EquipType < 8 && (t[i.EquipType - 1] = !0);
}
}
return t;
};
e.prototype.showEquipInfoUI = function(t) {
this.selectBtnBg.setPosition(cc.v3(this.tableBtns[t].position.x, this.tableBtns[t].position.y));
if (C.UserModel.entity.getEquipment(t + 1)) {
var e = C.UserModel.entity.getEquipment(t + 1).id, o = d.InventoryModel.getEquipmentInfo(e), i = I.EqUtils.equipChangeNormalEq(e, o);
this.equipLabel.getComponent(cc.Label).string = "【" + u.PackageModel.getEquipOrItemName(i) + "】";
this.equipLabel.color = cc.color(u.PackageModel.getItemLabelColor(i));
this.loadBtn.active = !0;
this.itemPane.eqid = e;
this.checkWeapSkinState(i);
} else {
this.loadBtn.active = !1;
this.equipLabel.getComponent(cc.Label).string = "【" + a.getText("127") + "】";
this.equipLabel.color = cc.color(u.PackageModel.getItemLabelColor(0));
this.itemPane.eqid = null;
this.checkWeapSkinState(null);
}
this.itemTypeValue = t;
this.setTableBtnLabel([ 68, 63, 62, 64, 65, 66, 67 ]);
this.divisionEquip(t + 1);
this.showEquipUI();
this.showOneBtnState(t + 1);
this.addItem(this.itemTypeValue, !1);
};
e.prototype.showEquipUI = function() {
this._currentSelectItem = null;
this.currentScrollIndex = -1;
this.tagIndex = -1;
this.itemIndex = -1;
};
e.prototype.divisionEquip = function(t) {
this._itemDataList = [];
for (var e = 0; e < this._equipDataList.length; e++) {
var o = c.getItem(this._equipDataList[e].itemId, "item");
if (o && o.EquipType == t) {
var i = T.MadUtilsTS.copyDataToNewData(this._equipDataList[e]), s = I.EqUtils.equipNum(i.uID);
if (s > 0) {
i.numbers = s;
this._itemDataList.push(i);
}
}
}
this._itemDataList.sort(function(t, e) {
var o = t.newTag ? t.newTag : 0, i = e.newTag ? e.newTag : 0;
return o < i ? 1 : o > i ? -1 : 0;
});
};
e.prototype.showOneBtnState = function(t) {
C.UserModel.entity.getEquipment(t) ? this.quickBtn.getComponentInChildren(cc.Label).string = a.getText(3326) : this.quickBtn.getComponentInChildren(cc.Label).string = a.getText(3327);
};
e.prototype.onQuickClick = function() {
if (1 == this.currentIndex) if (C.UserModel.entity.getEquipment(this.itemTypeValue + 1)) {
this.oneUnLoadEquipFunc();
N.OneUnloadModel.reqUnLoadEquip();
this.quickBtn.getComponentInChildren(cc.Label).string = a.getText(3327);
b.default.show(a.getText(3328));
} else if (cc.sys.localStorage.getItem(v.RoleBaseInfo.roleID + "unLoadEquip")) {
this.putOnEquipAllFunc();
N.OneUnloadModel.reqPutonAllEquip();
C.UserModel.entity.getEquipment(this.itemTypeValue + 1) && (this.quickBtn.getComponentInChildren(cc.Label).string = a.getText(3326));
} else b.default.show(a.getText(3331)); else _.default.prefabs.load("itemsUI/QuickItemsUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
M.PopUpMgr.addPopUp(o, S.LayerMgr.popUpLayer, 1, !1);
o.addComponent("QuickItemsUI");
});
};
e.prototype.oneUnLoadEquipFunc = function() {
var t = C.UserModel.entity.getEquipment(this.itemTypeValue + 1), e = !1;
if (t) {
for (var o = 0; o < this._itemDataList.length; ++o) if (this._itemDataList[o].uID == t.id) {
this._itemDataList[o].numbers = this._itemDataList[o].numbers + 1;
e = !0;
break;
}
if (!e) {
var i = d.InventoryModel.equipmentDic;
if (i.hasOwnProperty(t.id) && i[t.id]) {
var s = I.EqUtils.equipChangeNormalEq1(t.id, i[t.id]);
this._itemDataList.push(s);
}
var n = m.TowerModel.getTowerEquips();
if (n.hasOwnProperty(t.id) && n[t.id]) {
s = I.EqUtils.equipChangeNormalEq1(t.id, n[t.id]);
this._itemDataList.push(s);
}
}
}
if (C.UserModel.entity.getEquipment(this.itemTypeValue + 1)) {
this.equipLabel.getComponent(cc.Label).string = "【" + a.getText("127") + "】";
this.equipLabel.color = cc.color(u.PackageModel.getItemLabelColor(0));
this.loadBtn.active = !1;
this._currentSelectItem || this.setItemEquipDes(a.getText("462"));
this.showOneBtnState(this.itemTypeValue + 1);
this.checkWeapSkinState(null);
}
this.refreshSort();
this.timesLabel.active = !1;
};
e.prototype.putOnEquipAllFunc = function() {
var t = N.OneUnloadModel.getCurEquipsData(this.itemTypeValue + 1);
if (t) {
var e = d.InventoryModel.getEquipmentInfo(t.uID);
if (f.default.judgeUseEquipCondition(e)) {
if (this._currentSelectItem) {
this._currentSelectItem.selectEvent(!1);
this._currentSelectItem = null;
this.currentScrollIndex = -1;
this.tagIndex = -1;
this.itemIndex = -1;
}
var o = c.getItem(t.itemId, "item"), i = C.UserModel.entity.getEquipment(o.EquipType);
if (i) {
if (i.id != t.uID) {
for (var s = 0; s < this._itemDataList.length; s++) {
var n = this._itemDataList[s].uID, r = this._itemDataList[s].numbers;
if (n == t.uID) {
0 == --r ? this._itemDataList.splice(s, 1) : this._itemDataList[s].numbers = r;
break;
}
}
for (var a = !1, l = 0; l < this._itemDataList.length; ++l) {
var p = this._itemDataList[l].uID;
r = this._itemDataList[l].numbers;
if (p == i.id) {
a = !0;
r++;
this._itemDataList[l].numbers = r;
break;
}
}
if (!a) {
var h = d.InventoryModel.equipmentDic;
if (h.hasOwnProperty(i.id) && h[i.id].num > 0) {
var g = I.EqUtils.equipChangeNormalEq(i.id, h[i.id]);
this._itemDataList.push(g);
}
var v = m.TowerModel.getTowerEquips();
if (v.hasOwnProperty(i.id) && v[i.id].num > 0) {
var y = I.EqUtils.equipChangeNormalEq(i.id, v[i.id]);
this._itemDataList.push(y);
}
}
}
} else for (var b = 0; b < this._itemDataList.length; b++) if (t.uID == this._itemDataList[b].uID) {
if (1 == this._itemDataList[b].numbers) this._itemDataList.splice(b, 1); else {
var _ = this._itemDataList[b].numbers - 1;
this._itemDataList[b].numbers = _;
}
break;
}
this.equipLabel.getComponent(cc.Label).string = "【" + u.PackageModel.getEquipOrItemName(t) + "】";
this.equipLabel.color = cc.color(u.PackageModel.getItemLabelColor(t));
this.loadBtn.active = !0;
this.showOneBtnState(o.EquipType);
this.refreshSort();
this.checkWeapSkinState(t);
}
}
};
e.prototype.unLoadEquipFunc = function() {
var t = C.UserModel.entity.putOffEquipment(this.itemTypeValue + 1);
d.InventoryModel.reqPutOnEquipment(this.itemTypeValue + 1, 0, 0);
var e = !1;
if (t) {
for (var o = 0; o < this._itemDataList.length; ++o) if (this._itemDataList[o].uID == t.id) {
this._itemDataList[o].numbers = this._itemDataList[o].numbers + 1;
e = !0;
break;
}
if (!e) {
var i = d.InventoryModel.equipmentDic;
if (i.hasOwnProperty(t.id) && i[t.id]) {
var s = I.EqUtils.equipChangeNormalEq(t.id, i[t.id]);
this._itemDataList.push(s);
}
var n = m.TowerModel.getTowerEquips();
if (n.hasOwnProperty(t.id) && n[t.id]) {
var r = I.EqUtils.equipChangeNormalEq(t.id, n[t.id]);
this._itemDataList.push(r);
}
}
}
if (!C.UserModel.entity.getEquipment(this.itemTypeValue + 1)) {
this.equipLabel.getComponent(cc.Label).string = "【" + a.getText("127") + "】";
this.equipLabel.color = cc.color(u.PackageModel.getItemLabelColor(0));
this.loadBtn.active = !1;
this._currentSelectItem || this.setItemEquipDes(a.getText("462"));
this.showOneBtnState(this.itemTypeValue + 1);
this.checkWeapSkinState(null);
}
this.itemPane.eqid = null;
this.onClickPane(this.itemPane.getComponent(cc.Button));
this.refreshSort();
this.timesLabel.active = !1;
};
e.prototype.onUseItemCallBack = function(t, e) {
if (1 == e.eRet || 15 == e.eRet) {
var o = this._itemDataList[this.currentScrollIndex], i = v.RoleBaseInfo.getItemNum(o.itemId);
c.getItem(o.itemId, "lh_temporary") && (i = m.TowerModel.getTowerItemNum(o.itemId));
if (0 == i) {
this._itemDataList.splice(this.currentScrollIndex, 1);
this._currentSelectItem && this._currentSelectItem.selectEvent(!1);
this._currentSelectItem = null;
this.currentScrollIndex = -1;
this.tagIndex = -1;
this.itemIndex = -1;
this.needUpdate = !0;
} else {
this._itemDataList[this.currentScrollIndex].numbers = i;
if (!this.needUpdate && this._currentSelectItem) {
var s = this._currentSelectItem;
s.setData(this._itemDataList[this.tagIndex], this.currentIndex, this.tagIndex, this.typeValue, this.tagIndex, s.selectTag);
s.start();
}
}
if (4435 == o.itemId || 4436 == o.itemId) {
var n = c.getItem(o.itemId, "item"), r = 0;
if (4435 == n.ID) {
U.MarryModel.cycleData[3].pTims++;
r = U.MarryModel.cycleData[3].pTims;
} else if (4436 == n.ID) {
U.MarryModel.cycleData[3].eTims++;
r = U.MarryModel.cycleData[3].eTims;
}
var l = Math.max(n.Data3 - r, 0);
this.timesLabel.getComponent(cc.Label).string = a.getText("7886").replace(/\[1\]/, l);
this.timesLabel.active = !0;
} else this.timesLabel.active = !1;
} else 2 == e.eRet && b.default.show("数量不足");
if (this.needUpdate) {
this.update_Recode();
this.needUpdate = !1;
}
};
e.prototype.onUseMulItemCallBack = function(t, e) {
var o = this._itemDataList[this.currentScrollIndex];
if (c.judgeAdventureItem(o.itemId, 6)) {
if (u.PackageModel.judgePackageLimit()) return;
g.SpecialAdventureModel.reqItemAdventure(o.itemId, 6, null, "", 2);
} else h.InventoryDB.useUseMulItem(o.itemId, e);
};
e.prototype.selectedItemOrEquipEvent = function(t, e) {
this.tagIndex = e.tag;
this.itemIndex = e.index;
e.type ? this.selectedItemEvent(e) : this.selectedEquipEvent(e);
};
e.prototype.selectedItemEvent = function(t) {
var e, o = c.getItem(this._itemDataList[t.tag].itemId, "item");
if (this.currentScrollIndex != t.tag) {
if (this._currentSelectItem) {
this._currentSelectItem.selectEvent(!1);
this._itemDataList[this.currentScrollIndex].selectTag = !1;
}
this.currentScrollIndex = t.tag;
this._currentSelectItem = t.target;
this._currentSelectItem.selectEvent(!0);
this._itemDataList[this.currentScrollIndex].selectTag = !0;
this.newItemsChecked([ this.currentScrollIndex ], 74 == o.Effect ? 3 : 0);
}
e = 74 == o.Effect ? I.EqUtils.getMateriaDesByUID(this._itemDataList[this.currentScrollIndex].uID) : I.EqUtils.getEquipDesc2(o);
this.setItemEquipDes(e);
if (4435 == o.ID || 4436 == o.ID) {
var i = 4435 == o.ID ? U.MarryModel.cycleData[3].pTims : U.MarryModel.cycleData[3].eTims, s = Math.max(o.Data3 - i, 0);
this.timesLabel.getComponent(cc.Label).string = a.getText("7886").replace(/\[1\]/, s);
this.timesLabel.active = !0;
} else this.timesLabel.active = !1;
this.hideBtnInlay();
};
e.prototype.cancleSelect = function() {
if (this.currentScrollIndex >= 0) {
this._itemDataList[this.currentScrollIndex] && (this._itemDataList[this.currentScrollIndex].selectTag = !1);
this._currentSelectItem && this._currentSelectItem.selectEvent(!1);
this._currentSelectItem = null;
this.currentScrollIndex = -1;
this.tagIndex = -1;
this.itemIndex = -1;
}
};
e.prototype.selectedEquipEvent = function(t) {
if (this.currentScrollIndex != t.tag) {
if (this._currentSelectItem) {
this._currentSelectItem.selectEvent(!1);
this._itemDataList[this.currentScrollIndex].selectTag = !1;
}
this.currentScrollIndex = t.tag;
this._currentSelectItem = t.target;
this._currentSelectItem.selectEvent(!0);
this._itemDataList[this.currentScrollIndex].selectTag = !0;
this.newItemsChecked([ this.currentScrollIndex ], 1);
}
var e = this._itemDataList[this.currentScrollIndex];
this.setItemEquipDes(I.EqUtils.getEqDes(e));
this.timesLabel.active = !1;
this.showBtnInlay(e);
};
e.prototype.hideBtnInlay = function() {
this.btnInlay.active = !1;
};
e.prototype.showBtnInlay = function(t) {
if (t.crystalIds) {
this.btnInlay.active = !0;
this.inlayEquipInfo = t;
} else this.btnInlay.active = !1;
};
e.prototype.checkPageItems = function(t) {
var e = 0;
1 == t ? e = 1 : c.getItem({
0: 1,
2: 3,
3: 4
}[t], "effectcategory").page.split("|")[this.itemTypeValue].indexOf("74") >= 0 && (e = 3);
if (!(this._itemDataList.length <= 0)) {
for (var o = this.content.getComponent("UISuperLayout").checkedEndIdx, i = [], s = 0; s <= o; s++) this._itemDataList[s] && this._itemDataList[s].newTag > 0 && i.push(s);
i.length > 0 && this.newItemsChecked(i, e);
}
};
e.prototype.newItemsChecked = function(t, e) {
for (var o = [], i = 0; i < t.length; i++) if (this._itemDataList[t[i]].newTag > 0) {
this._itemDataList[t[i]].newTag = 0;
if (0 == e) o.push(this._itemDataList[t[i]].itemId); else if (1 == e) {
o.push(parseInt(this._itemDataList[t[i]].uID));
for (var s = 0; s < this._equipDataList.length; s++) parseInt(this._equipDataList[s].uID) == this._itemDataList[t[i]].uID && (this._equipDataList[s].newTag = 0);
} else 3 == e && o.push(this._itemDataList[t[i]].uID);
}
d.InventoryModel.setItemChecked(o, e);
o.length > 0 && this.checkNewItems();
};
e.prototype.clickItemEvent = function(t, e) {
var o = this._itemDataList[e], i = c.getItem(o.itemId, "item");
if (parseInt(o.numbers) > 0 && 2 == i.Type) if (c.judgeAdventureItem(o.itemId, 6)) {
if (u.PackageModel.judgePackageLimit()) return;
g.SpecialAdventureModel.reqItemAdventure(o.itemId, 6, null, "", 1);
} else d.InventoryModel.itemUsePopLayer(o);
};
e.prototype.putOnEquipFunc = function(t, e) {
var o = this._itemDataList[e], i = c.getItem(o.itemId, "item"), s = d.InventoryModel.getEquipmentInfo(o.uID);
if (f.default.judgeUseEquipCondition(s)) {
this._currentSelectItem && this._currentSelectItem.selectEvent(!1);
this._currentSelectItem = null;
this.currentScrollIndex = -1;
this.tagIndex = -1;
this.itemIndex = -1;
var n = 0, a = C.UserModel.entity.putOffEquipment(i.EquipType);
if (a) {
if (a.id != o.uID) {
for (var l = 0; l < this._itemDataList.length; l++) {
var h = this._itemDataList[l].uID, g = this._itemDataList[l].numbers;
if (h == o.uID) {
0 == --g ? this._itemDataList.splice(l, 1) : this._itemDataList[l].numbers = g;
break;
}
}
for (var v = !1, y = 0; y < this._itemDataList.length; ++y) {
var _ = this._itemDataList[y].uID;
g = this._itemDataList[y].numbers;
if (_ == a.id) {
v = !0;
g++;
this._itemDataList[y].numbers = g;
break;
}
}
if (!v) {
var M = d.InventoryModel.equipmentDic;
if (M.hasOwnProperty(a.id) && M[a.id].num > 0) {
var B = I.EqUtils.equipChangeNormalEq(a.id, M[a.id]);
this._itemDataList.push(B);
}
var N = m.TowerModel.getTowerEquips();
if (N.hasOwnProperty(a.id) && N[a.id].num > 0) {
var S = I.EqUtils.equipChangeNormalEq(a.id, N[a.id]);
this._itemDataList.push(S);
}
}
}
n = a._data.itemID;
} else for (var T = 0; T < this._itemDataList.length; T++) if (o.uID == this._itemDataList[T].uID) {
if (1 == this._itemDataList[T].numbers) this._itemDataList.splice(T, 1); else {
var L = I.EqUtils.equipNum(this._itemDataList[T].uID) - 1;
this._itemDataList[T].numbers = L;
}
break;
}
var P = d.InventoryModel.getEquipmentInfo(o.uID), U = {
id: P.id,
type: P.type,
itemID: P.itemID,
attrs: P.attrs,
numAttr: P.numAttr,
crystalIds: P.crystalIds
}, k = p.InhertEquipModel.allInhertEquips, E = k.hasOwnProperty(P.id) ? k[P.id] : 0;
C.UserModel.entity.putOnEquipment(new r(U, E), i.EquipType);
d.InventoryModel.reqPutOnEquipment(i.EquipType, U.id, n);
this.equipLabel.getComponent(cc.Label).string = "【" + u.PackageModel.getEquipOrItemName(o) + "】";
this.equipLabel.color = cc.color(u.PackageModel.getItemLabelColor(o));
this.loadBtn.active = !0;
this.itemPane.eqid = o.uID;
this.onClickPane(this.itemPane.getComponent(cc.Button));
this.showOneBtnState(i.EquipType);
this.refreshSort();
this.checkWeapSkinState(o);
} else {
var R = i, O = f.default.ApprenticeMasterCheck(R, 1);
b.default.show(O);
}
};
e.prototype.updateItemFunc = function(t, e) {
var o = [];
o = e;
for (var i = 0; i < o.length; ++i) {
for (var s = !0, n = 0; n < this._itemDataList.length; ++n) if (this._itemDataList[n].itemId == o[i].itemId) {
s = !1;
var r = this._itemDataList[n].numbers;
r += parseInt(o[i].numbers);
this._itemDataList[n].numbers = r;
break;
}
if (s && this.itemTypeValue >= 0) {
var a = c.getItem(o[i].itemId, "item"), l = c.getItem(1, "effectcategory").page.split("|");
if (2 == a.Type && l[this.itemTypeValue].split(",").indexOf(a.Effect.toString()) >= 0) {
var p = this.newItems.indexOf(o[i].itemId);
o[i].newTag = p >= 0 ? o[i].newTag = p + 1 : 0;
this._itemDataList.unshift(o[i]);
if (this.currentScrollIndex >= 0) {
this.currentScrollIndex++;
this.tagIndex++;
this.itemIndex++;
}
}
}
}
this.needUpdate = !0;
};
e.prototype.getCurrentEquip = function() {
this._equipDataList = [];
var t = d.InventoryModel.equipmentDic;
for (var e in t) {
var o = I.EqUtils.equipChangeNormalEq(e, t[e]);
(n = this.newEquips.indexOf(parseInt(o.uID))) >= 0 && (o.newTag = n + 1);
this._equipDataList.push(o);
}
var i = m.TowerModel.getTowerEquipMap();
for (var s in i) {
var n, r = m.TowerModel.towerCurEquipObj(s, i[s]);
(n = this.newEquips.indexOf(parseInt(r.uID))) >= 0 && (r.newTag = n + 1);
this._equipDataList.push(r);
}
var a = p.InhertEquipModel.allInhertEquips;
this._equipDataList.sort(function(t, e) {
var o = a.hasOwnProperty(t.uID), i = a.hasOwnProperty(e.uID);
return 2 == t.type ? o && !i ? -1 : !o && i ? 1 : t.numAttr > e.numAttr ? -1 : t.numAttr < e.numAttr ? 1 : t.type > e.type ? 1 : t.type < e.type ? -1 : t.itemId > e.itemId ? -1 : t.itemId < e.itemId ? 1 : 0 : t.numAttr < e.numAttr ? 1 : t.numAttr > e.numAttr ? -1 : t.type > e.type ? 1 : t.type < e.type ? -1 : t.itemId > e.itemId ? -1 : t.itemId < e.itemId ? 1 : 0;
});
this.totalLabel.active = !0;
this.totalLabel.getComponent(cc.Label).string = u.PackageModel.getPackageNum() + "/" + u.PackageModel.getMaxPackageNum();
};
e.prototype.itemClassfityShow = function(t) {
this.titleLabel.active = !0;
this.titleNumLabel.active = !0;
this.totalLabel.active = !1;
this.itemTypeValue = t;
this.selectBtnBg.setPosition(cc.v3(this.tableBtns[t].position.x, this.tableBtns[t].position.y));
this.divisionItem(this.currentIndex, t);
this.showItemUI();
this.addItem(t, !1);
};
e.prototype.showItemUI = function() {
this._currentSelectItem = null;
this.currentScrollIndex = -1;
this.tagIndex = -1;
this.itemIndex = -1;
};
e.prototype.divisionItem = function(t, e) {
this._itemDataList = [];
var o = v.RoleBaseInfo.getStorableItemObj(), i = m.TowerModel.getTowerUseItems(), s = k.CopyFightModel.getCopyItems();
for (var n in i) o[n] = i[n];
for (var n in s) o[n] = s[n];
for (var r = 0; r < this.newItems.length; r++) o[this.newItems[r]] && (o[this.newItems[r]].newTag = r + 1);
var a = {
0: {},
2: {},
3: {}
};
a[0] = c.getItem(1, "effectcategory");
a[2] = c.getItem(3, "effectcategory");
a[3] = c.getItem(4, "effectcategory");
var l = a[t].page.split("|")[e].split(","), p = a[t].name;
this.setTableBtnLabel(p);
var h = [], u = [], g = [ "8", "13", "49", "50", "57" ], f = [ "18", "26", "30", "44", "52", "67", "70" ];
for (var y in o) if (o[y].numbers > 0) {
var I = c.getItem(o[y].itemId, "item");
if (I && 2 == I.Type && a.hasOwnProperty(t)) if (0 == t && 4 == e) g.indexOf(I.Effect.toString()) >= 0 ? h.push(o[y]) : f.indexOf(I.Effect.toString()) >= 0 ? u.push(o[y]) : l.indexOf(I.Effect.toString()) >= 0 && this._itemDataList.push(o[y]); else {
if (76 == I.Effect && k.CopyFightModel.copyType != k.CopyFightModel.copyTypeMap.shadowValley) continue;
l.indexOf(I.Effect.toString()) >= 0 && this._itemDataList.push(o[y]);
}
}
if (l.indexOf("74") >= 0) {
var b = d.InventoryModel.getMateriaShowList(this.exQualities, this.showTypes);
this._itemDataList = this._itemDataList.concat(b);
}
if (h.length > 0 || u.length > 0) {
h.sort(function(t, e) {
return 2 == t.type ? t.numAttr > e.numAttr ? -1 : 1 : t.quality < e.quality ? -1 : t.quality > e.quality ? 1 : void 0;
});
u.sort(function(t, e) {
return 2 == t.type ? t.numAttr > e.numAttr ? -1 : 1 : t.quality < e.quality ? -1 : t.quality > e.quality ? 1 : void 0;
});
this._itemDataList = this._itemDataList.concat(h, u);
}
0 == this.currentIndex && 4 == this.itemTypeValue || this._itemDataList.sort(function(t, e) {
return 2 == t.type ? t.numAttr > e.numAttr ? -1 : 1 : t.quality < e.quality ? 1 : t.quality > e.quality ? -1 : void 0;
});
this._itemDataList.sort(function(e, o) {
var i = e.newTag ? e.newTag : 0, s = o.newTag ? o.newTag : 0;
if (0 == t || 2 == t) {
e.hasOwnProperty("topup") || (e.topup = 0);
o.hasOwnProperty("topup") || (o.topup = 0);
}
if (i - s != 0) return s - i;
if (0 == t || 2 == t) {
var n = v.RoleBaseInfo.itemSort.indexOf(e.itemId), r = v.RoleBaseInfo.itemSort.indexOf(o.itemId);
e.topup = 0;
o.topup = 0;
n >= 0 && (e.topup = 1);
r >= 0 && (o.topup = 1);
return n >= 0 && r >= 0 ? n - r : r - n;
}
});
};
e.prototype.setTableBtnLabel = function(t) {
for (var e = 0; e < 7; e++) {
e < t.length && (this.tableBtns[e].getComponentInChildren(cc.Label).string = a.getText(t[e]));
this.tableBtns[e].active = e < t.length;
}
};
e.prototype.refreshSort = function() {
0 == this.currentIndex && 4 == this.itemTypeValue || this._itemDataList.sort(function(t, e) {
return 2 == t.type ? t.numAttr > e.numAttr ? -1 : 1 : t.quality > e.quality ? -1 : t.quality > e.quality ? 1 : void 0;
});
this.load_recode();
};
e.prototype.addItem = function(t) {
void 0 === t && (t = 0);
this.typeValue = t;
this.load_recode();
};
e.prototype.update_Recode = function() {
this.content.getComponent("UISuperLayout").changetotal(this._itemDataList.length);
};
e.prototype.load_recode = function() {
this._currentSelectItem = null;
this.currentScrollIndex = -1;
this.tagIndex = -1;
this.itemIndex = -1;
if (L.GuideMgr.checkGuidingState()) for (var t = 0; t < this._itemDataList.length; t++) if (4221 == this._itemDataList[t].itemId) {
var e = this._itemDataList[t];
this._itemDataList.splice(t, 1);
this._itemDataList.splice(0, 0, e);
break;
}
this.content.getComponent("UISuperLayout").total(this._itemDataList.length);
};
e.prototype.onRefreshEvent = function(t, e) {
if (this._itemDataList[e]) {
t.active = !0;
var o = t.getComponent("ItemCell");
if (o) {
o.selectTag = !1;
if (e == this.tagIndex && e == this.itemIndex) {
o.selectTag = !0;
this._currentSelectItem = o;
this.currentScrollIndex = e;
} else o.selectTag = !1;
this._itemDataList[e].selectTag = o.selectTag;
o.setData(this._itemDataList[e], this.currentIndex, e, this.typeValue, e, o.selectTag);
o.start();
} else {
(o = t.addComponent("ItemCell")).selectTag = !1;
this._itemDataList[e].selectTag = o.selectTag;
o.setData(this._itemDataList[e], this.currentIndex, e, this.typeValue, e, o.selectTag);
}
}
};
e.prototype.checkOldItems = function() {};
e.prototype.update = function() {
this.checkOutOfList(this.currentIndex);
};
e.prototype.checkOutOfList = function() {};
e.prototype.checkInitMateriaFilter = function(t) {
var e = !1;
if (1 != this.currentIndex) {
var o = {
0: {},
2: {},
3: {}
};
o[0] = c.getItem(1, "effectcategory");
o[2] = c.getItem(3, "effectcategory");
o[3] = c.getItem(4, "effectcategory");
var i = o[this.currentIndex].page.split("|")[t];
if (!i) return;
e = i.indexOf("74") >= 0;
}
this.mFilterBtn.active = e;
};
e.prototype.initMateriaFilter = function() {
if (!this.mFilterInited) {
this.loadType();
this.loadQuality();
this.qualityLayout.y = this.typeLayout.y + this.typeLayout.height + 5;
this.getPathByNode("topMask/materiaFilter/tLabel").y = this.typeLayout.y + this.typeLayout.height - this.filterItem.height / 2;
this.getPathByNode("topMask/materiaFilter/qLabel").y = this.qualityLayout.y + this.qualityLayout.height - this.filterItem.height / 2;
this.getPathByNode("topMask/materiaFilter").height = this.qualityLayout.height + this.typeLayout.height + 40;
this.mFilterInited = !0;
}
};
e.prototype.loadQuality = function() {
this.qualityLayout.destroyAllChildren();
this.exQualities.clear();
for (var t = [ 7210, 6015770, 6015771, 6015772 ], e = 0; e < t.length; e++) {
var o = cc.instantiate(this.filterItem);
this.qualityLayout.addChild(o);
this.addButtonListen(o, this, this.onClickQuality, e);
var i = a.getText(t[e]), s = o.getComponentInChildren(cc.Label);
s.string = i;
s._forceUpdateRenderData();
o.getChildByName("bg").getChildByName("checkmark").active = !0;
o.getComponent(cc.Layout).updateLayout();
}
this.qualityLayout.getComponent(cc.Layout).updateLayout();
};
e.prototype.loadType = function() {
this.typeLayout.destroyAllChildren();
var t = c.getTable("gemgenerate"), e = [ [ -1, 7210 ] ];
this.showTypes = {};
this.typeArr.length = 0;
for (var o in t) {
var i = t[o].type[0];
if (!e.includes(i)) {
e.push([ i, t[o].typename ]);
this.typeArr.push(i);
this.showTypes[i] = !0;
}
}
for (var s = 0; s < e.length; s++) {
var n = cc.instantiate(this.filterItem);
this.typeLayout.addChild(n);
i = e[s][0];
n.getChildByName("bg").getComponent(cc.Sprite).spriteFrame = R.ResMgr.commonAtlas.getSpriteFrame("B_round");
n.getChildByName("bg").getChildByName("checkmark").active = !0;
var r = n.getComponentInChildren(cc.Label);
r.string = a.getText(i < 0 ? 7210 : e[s][1]);
r._forceUpdateRenderData();
this.addButtonListen(n, this, this.onClickType, i);
n.getComponent(cc.Layout).updateLayout();
}
this.typeLayout.getComponent(cc.Layout).updateLayout();
};
e.prototype.checkAllFilterSelected = function() {
var t = !0;
if (this.exQualities.size > 0) t = !1; else for (var e in this.showTypes) if (!this.showTypes[e]) {
t = !1;
break;
}
this.mFilterBtn.getChildByName("tip").active = !t;
};
e.prototype.onClickQuality = function(t) {
var e = !t.node.getChildByName("bg").getChildByName("checkmark").active, o = t.node.tag1;
if (0 == o) if (e) this.exQualities.clear(); else for (var i = 1; i < 4; i++) this.exQualities.add(i); else e ? this.exQualities.delete(o) : this.exQualities.add(o);
var s = this.qualityLayout.children;
s[0].getChildByName("bg").getChildByName("checkmark").active = this.exQualities.size <= 0;
for (i = 1; i < s.length; i++) s[i].getChildByName("bg").getChildByName("checkmark").active = !this.exQualities.has(i);
this.checkPageItems(this.currentIndex);
this.itemClassfityShow(this.itemTypeValue);
this.checkAllFilterSelected();
};
e.prototype.onClickType = function(t) {
var e = t.node.getChildByName("bg").getChildByName("checkmark"), o = e.active, i = t.node.tag1, s = this.typeLayout.children;
if (-1 == i) {
o = !o;
for (var n in this.showTypes) this.showTypes[n] = o;
s[0].getChildByName("bg").getChildByName("checkmark").active = o;
for (var r = 0; r < s.length - 1; r++) s[r + 1].getChildByName("bg").getChildByName("checkmark").active = this.showTypes[this.typeArr[r]];
} else {
if (o) s[0].getChildByName("bg").getChildByName("checkmark").active = !1; else {
var a = !0;
for (var n in this.showTypes) if (!this.showTypes[n] && i != parseInt(n)) {
a = !1;
break;
}
s[0].getChildByName("bg").getChildByName("checkmark").active = a;
}
e.active = !o;
this.showTypes[i] = !o;
}
this.checkPageItems(this.currentIndex);
this.itemClassfityShow(this.itemTypeValue);
this.checkAllFilterSelected();
};
e.prototype.onClickFilterRoot = function() {
this.topMask.active = !1;
};
e.prototype.onClickMateriaFilter = function() {
this.topMask.active = !0;
this.initMateriaFilter();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
L.GuideMgr.deleteGuidePage(this.node.name);
this.ItemCell.destroy();
};
e.prototype.checkWeapSkinState = function(t) {
this.weaponSkintip.active = !0;
if (t && t.hasOwnProperty("weaponSkinId") && t.weaponSkinId > 0) {
this.equipLabel.getComponent(cc.Label)._forceUpdateRenderData();
this.weaponSkintip.active = !0;
var e = this.equipLabel.getComponent(cc.Label);
e.fontSize * e.string.length < this.equipLabel.width ? this.weaponSkintip.x = this.equipLabel.x + e.fontSize * e.string.length * .5 + this.weaponSkintip.width + 45 : this.weaponSkintip.x = this.equipLabel.x + .5 * this.equipLabel.width + this.weaponSkintip.width + 50;
} else this.weaponSkintip.active = !1;
};
return n([ O ], e);
}(y.UIComponent);
o.ItemSystemUI = w;
cc._RF.pop();
}, {
"../../../scripts/battlesystem/Equipment": void 0,
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/resmgr/ResMgr": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/guidUI/GuideMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/LoginMgr": void 0,
"../../../scripts/models/CopyFightModel": void 0,
"../../../scripts/models/InhertEquipModel": void 0,
"../../../scripts/models/InventoryDB": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/OneUnloadModel": void 0,
"../../../scripts/models/PackageModel": void 0,
"../../../scripts/models/SpecialAdventureModel": void 0,
"../../../scripts/models/TaskSystemMgr": void 0,
"../../../scripts/models/TowerModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/net/HttpConst": void 0,
"../../../scripts/utils/EqUtils": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/MadUtilsTS": void 0
} ],