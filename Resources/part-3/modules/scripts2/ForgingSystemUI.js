ForgingSystemUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7f6e76gcLxPQ7fevqfoORBV", "ForgingSystemUI");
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
o.ForgingSystemUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/core/events/MessageCenter"), p = t("../../../scripts/models/RecastModel"), h = t("../../../scripts/utils/EqUtils"), d = t("../../../scripts/models/InventoryModel"), u = t("../../../scripts/utils/EvName"), g = t("../../../scripts/mgrs/BundleMgr"), f = t("../../../scripts/core/ui/mgrs/PopUpMgr"), m = t("../../../scripts/mgrs/LayerMgr"), v = t("../../../scripts/utils/MadUtilsTS"), y = cc._decorator.ccclass, I = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bg = null;
e.desLabel = null;
e.btnBgs = [];
e.tableBtns = [];
e.sv = null;
e.content = null;
e.svList = [];
e.childNode = null;
e.ItemCell2 = null;
e.selectBoxUI1 = null;
e.selectBoxUI2 = null;
e.selectBoxUI3 = null;
e.selectBtnBg = null;
e.currentIndex = 0;
e.currentScrollIndex = -1;
e._currentSelectItem = null;
e.itemTypeValue = -1;
e._itemDataList = [];
e._equipDataList = [];
e.curLastIndex = 0;
e.selectBoxLayer = null;
e.tagIndex = -1;
e.itemIndex = -1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.ItemCell2 = this.getPathByNode("ItemCell2");
this.selectBoxUI1 = this.getPathByNode("Bg/childNode/SelectBoxUI1");
this.selectBoxUI2 = this.getPathByNode("Bg/childNode/SelectBoxUI2");
this.selectBoxUI3 = this.getPathByNode("Bg/childNode/SelectBoxUI3");
this.selectBoxUI1.active = !1;
this.selectBoxUI2.active = !1;
this.selectBoxUI3.active = !1;
this.bg = this.getPathByNode("Bg");
this.desLabel = this.getPathByNode("Bg/TopBg/ScrollView/view/content/item");
for (var e = 1; e < 4; e++) {
var o = this.getPathByNode("BtnNodes/Button" + e);
this.addButtonListen(o, this, this.onChangePage, e - 1);
this.btnBgs.push(o);
}
this.selectBtnBg = this.getPathByNode("Bg/LeftNode/title_bg");
for (e = 1; e < 5; e++) {
o = this.getPathByNode("Bg/LeftNode/Button" + e);
this.addButtonListen(o, this, this.onTableClickBtn, e - 1);
this.tableBtns.push(o);
}
this.sv = this.getPathByNode("Bg/RightNode/ScrollView");
this.content = this.getPathByNode("Bg/RightNode/ScrollView/view/content");
this.childNode = this.getPathByNode("Bg/childNode");
this.ItemCell2.removeFromParent(!1);
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(u.EvName.SELECTED_ITEM_OR_EQUIP_EVENT, this.selectedItemOrEquipEvent, this);
l.MessageCenter.on(u.EvName.BEGIN_CAST_EVENT, this.beginEnterCast, this);
l.MessageCenter.on(u.EvName.END_CAST_EVENT, this.finishCastEvent, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(u.EvName.SELECTED_ITEM_OR_EQUIP_EVENT, this.selectedItemOrEquipEvent, this);
l.MessageCenter.off(u.EvName.BEGIN_CAST_EVENT, this.beginEnterCast, this);
l.MessageCenter.off(u.EvName.END_CAST_EVENT, this.finishCastEvent, this);
};
e.prototype.start = function() {
if (this.data.data) this.checkStateCallBack(this.data.data); else {
this.currentIndex = 0;
this.btnBgs[this.currentIndex].getChildByName("Background").active = !1;
this.btnBgs[this.currentIndex].getChildByName("checkmark").active = !0;
this.showItemOrEquipUI(this.currentIndex);
}
};
e.prototype.setItemEquipDes = function(t) {
this.desLabel.getComponent(cc.RichText).string = "<color=#000000>" + t + "</color>";
};
e.prototype.onChangePage = function(t) {
var e = t.node.tag1;
if (this.currentIndex != e) {
this.selectBoxUI1.active = !1;
this.selectBoxUI2.active = !1;
this.selectBoxUI3.active = !1;
this.selectBoxLayer = null;
this.itemTypeValue = -1;
this.btnBgs[this.currentIndex].getChildByName("Background").active = !0;
this.btnBgs[this.currentIndex].getChildByName("checkmark").active = !1;
this.currentIndex = e;
this.btnBgs[this.currentIndex].getChildByName("checkmark").active = !0;
this.btnBgs[this.currentIndex].getChildByName("Background").active = !1;
this.showItemOrEquipUI(this.currentIndex);
this.setItemEquipDes("");
}
};
e.prototype.onTableClickBtn = function(t) {
var e = t.node.tag1;
if (e != this.itemTypeValue) {
this.itemTypeValue = e;
this.selectBoxUI1.active = !1;
this.selectBoxUI2.active = !1;
this.selectBoxUI3.active = !1;
0 == this.currentIndex ? this.showRecastItemUI(e) : 1 == this.currentIndex ? this.showMakeItemUI(e) : this.showAlchemyItemUI(e);
this.selectBoxLayer && this.selectBoxLayer.resetUI();
this.setItemEquipDes("");
}
};
e.prototype.setTableBtnLabel = function(t) {
for (var e = 0; e < 4; e++) {
e < t.length && (this.tableBtns[e].getComponentInChildren(cc.Label).string = a.getText(t[e]));
this.tableBtns[e].active = e < t.length;
}
};
e.prototype.getCurrentEquip = function() {
this._equipDataList = [];
var t = d.InventoryModel.equipmentDic;
for (var e in t) {
var o = h.EqUtils.equipChangeNormalEq(e, t[e]), i = h.EqUtils.equipNum(o.uID), s = r.getItem(o.itemId, "item");
if (i > 0 && o.numAttr < 5 && parseInt(s.EquipType) >= 1 && parseInt(s.EquipType) <= 7 && 1 == s.canwash && !d.InventoryModel.checkEquipLocked(o.uID) && !h.EqUtils.isDemonedEquip(o)) {
o.numbers = i;
this._equipDataList.push(o);
}
}
};
e.prototype.getCurrentItem = function() {
this._equipDataList = [];
this._equipDataList = p.RecastModel.formulaArr;
};
e.prototype.showItemOrEquipUI = function(t, e) {
void 0 === e && (e = 0);
if (0 == t) {
this.getCurrentEquip();
this.showRecastItemUI(e);
} else if (1 == t) {
this.getCurrentItem();
this.showMakeItemUI(e);
} else {
this.getCurrentItem();
this.showAlchemyItemUI(e);
}
};
e.prototype.showRecastItemUI = function(t) {
this.selectBtnBg.setPosition(cc.v3(this.tableBtns[t].position.x + 9, this.tableBtns[t].position.y - 8));
this._currentSelectItem = null;
this.currentScrollIndex = -1;
this.itemTypeValue = t;
this.setTableBtnLabel([ 68, 1295, 1296 ]);
this.showItemUI();
this.divisionEquip(t + 1);
this.sv.getComponent(cc.ScrollView).scrollToTop();
this._itemDataList.sort(function(t, e) {
return 2 == t.type ? t.numAttr > e.numAttr ? -1 : 1 : t.quality > e.quality ? -1 : t.quality > e.quality ? 1 : void 0;
});
this.load_recode(this.curLastIndex);
};
e.prototype.showItemUI = function() {
this._currentSelectItem = null;
this.currentScrollIndex = -1;
this.curLastIndex = 0;
};
e.prototype.divisionEquip = function(t) {
this._itemDataList = [];
for (var e = 0; e < this._equipDataList.length; e++) {
var o = r.getItem(this._equipDataList[e].itemId, "item");
if (1 == t) {
if (o && o.EquipType == t) {
var i = v.MadUtilsTS.copyDataToNewData(this._equipDataList[e]);
if ((s = h.EqUtils.equipNum(i.uID)) > 0) {
i.numbers = s;
this._itemDataList.push(i);
}
}
} else if (2 == t) {
if (o && o.EquipType > 1 && o.EquipType < 6) {
i = v.MadUtilsTS.copyDataToNewData(this._equipDataList[e]);
if ((s = h.EqUtils.equipNum(i.uID)) > 0) {
i.numbers = s;
this._itemDataList.push(i);
}
}
} else if (o && o.EquipType > 5) {
var s;
i = v.MadUtilsTS.copyDataToNewData(this._equipDataList[e]);
if ((s = h.EqUtils.equipNum(i.uID)) > 0) {
i.numbers = s;
this._itemDataList.push(i);
}
}
}
};
e.prototype.showMakeItemUI = function(t) {
this.selectBtnBg.setPosition(cc.v3(this.tableBtns[t].position.x + 9, this.tableBtns[t].position.y - 8));
this._currentSelectItem = null;
this.currentScrollIndex = -1;
this.itemTypeValue = t;
this.setTableBtnLabel([ 68, 1295, 1296, 1297 ]);
this.showItemUI();
this.divisionItem(t + 1);
this.sv.getComponent(cc.ScrollView).scrollToTop();
this._itemDataList.sort(function(t, e) {
return 2 == t.type ? t.numAttr > e.numAttr ? -1 : 1 : t.quality > e.quality ? -1 : t.quality > e.quality ? 1 : void 0;
});
this.load_recode(this.curLastIndex);
};
e.prototype.divisionItem = function(t) {
this._itemDataList = [];
for (var e = 0; e < this._equipDataList.length; e++) {
var o = r.getItem(this._equipDataList[e], "formula");
if (t == o.type) {
var i = {
itemId: o.id,
numbers: 1,
name: o.name,
item: o.item
};
this._itemDataList.push(i);
}
}
};
e.prototype.showAlchemyItemUI = function(t) {
this.selectBtnBg.setPosition(cc.v3(this.tableBtns[t].position.x + 9, this.tableBtns[t].position.y - 8));
this._currentSelectItem = null;
this.currentScrollIndex = -1;
this.itemTypeValue = t;
this.setTableBtnLabel([ 1438, 1439 ]);
this.showItemUI();
this.divisionItem(t + 5);
this.sv.getComponent(cc.ScrollView).scrollToTop();
this._itemDataList.sort(function(t, e) {
return 2 == t.type ? t.numAttr > e.numAttr ? -1 : 1 : t.quality > e.quality ? -1 : t.quality > e.quality ? 1 : void 0;
});
this.load_recode(this.curLastIndex);
};
e.prototype.selectedItemOrEquipEvent = function(t, e) {
e.type ? this.selectedItemEvent(e) : this.selectedEquipEvent(e);
};
e.prototype.selectedItemEvent = function(t) {
this.tagIndex = t.tag;
this.itemIndex = t.index;
if (this.currentScrollIndex != t.tag) {
if (this._currentSelectItem) {
this._currentSelectItem.selectEvent(!1);
this._itemDataList[this.currentScrollIndex].selectTag = !1;
}
this.currentScrollIndex = t.tag;
var e = t.target;
if (e) {
this._currentSelectItem = e;
this._currentSelectItem.selectEvent(!0);
this._itemDataList[this.currentScrollIndex].selectTag = !0;
var o = r.getItem(this._itemDataList[this.currentScrollIndex].item, "item");
this.setItemEquipDes(h.EqUtils.getEquipDesc1(o));
this.showSelectBox({
itemId: this._currentSelectItem.getCurrentId()
});
} else {
this.selectBoxUI1.active = !1;
this.selectBoxUI2.active = !1;
this.selectBoxUI3.active = !1;
}
}
};
e.prototype.showSelectBox = function(t) {
var e = null, o = "";
if (0 == this.currentIndex) {
e = this.selectBoxUI1;
o = "SelectBoxUI1";
this.selectBoxUI1.active = !0;
} else if (1 == this.currentIndex) {
e = this.selectBoxUI2;
o = "SelectBoxUI2";
this.selectBoxUI2.active = !0;
} else if (2 == this.currentIndex) {
e = this.selectBoxUI3;
o = "SelectBoxUI3";
this.selectBoxUI3.active = !0;
}
if (this.selectBoxLayer) {
this.selectBoxLayer.setData(t, this.currentIndex);
this.selectBoxLayer.start();
} else {
e.active = !0;
if (null == e.getComponent(o)) {
var i = e.addComponent(o);
i.setData(t, this.currentIndex);
this.selectBoxLayer = i;
} else {
this.selectBoxLayer = e.getComponent(o);
this.selectBoxLayer.setData(t, this.currentIndex);
this.selectBoxLayer.start();
}
}
};
e.prototype.selectedEquipEvent = function(t) {
this.tagIndex = t.tag;
this.itemIndex = t.index;
if (this.currentScrollIndex != t.tag) {
if (this._currentSelectItem) {
this._currentSelectItem.selectEvent(!1);
this._itemDataList[this.currentScrollIndex].selectTag = !1;
}
this.currentScrollIndex = t.tag;
var e = t.target;
if (e) {
this._currentSelectItem = e;
this._currentSelectItem.selectEvent(!0);
this._itemDataList[this.currentScrollIndex].selectTag = !0;
this.setItemEquipDes(h.EqUtils.getEqDes(this._itemDataList[this.currentScrollIndex]));
this.showSelectBox(this._itemDataList[this.currentScrollIndex]);
} else {
this.selectBoxUI1.active = !1;
this.selectBoxUI2.active = !1;
this.selectBoxUI3.active = !1;
}
}
};
e.prototype.showHangUI = function(t) {
var e = "", o = ";";
if (1 == t.type) {
e = "forgingUI/SkillWorkUI";
o = "FoundryHangUpUI";
} else if (2 == t.type) {
e = "forgingUI/SkillWorkUI";
o = "BuildHangUpUI";
} else if (3 == t.type) {
e = "forgingUI/SkillWorkUI";
o = "MakeMedicineHangUI";
}
"" != e && "" != o && g.default.loadFrom(g.default.prefabs, "" + e, cc.Prefab).then(function(e) {
var i = cc.instantiate(e);
f.PopUpMgr.addPopUp(i, m.LayerMgr.popUpLayer, 0);
i.addComponent(o).setData(t);
});
};
e.prototype.checkStateCallBack = function(t) {
if (2 == t.eRet) {
this.showHangUI(t);
1 == t.type ? this.currentIndex = 0 : 2 == t.type ? this.currentIndex = 1 : 3 == t.type && (this.currentIndex = 2);
} else 1 == t.eRet && (this.currentIndex = 0);
var e = 0;
if (t.hasOwnProperty("itemID")) if (1 == t.type) {
var o = r.getItem(t.itemID, "item");
e = 1 == o.EquipType ? 0 : o.EquipType > 1 && o.EquipType < 6 ? 1 : 2;
} else {
var i = r.getItem(t.itemID, "formula");
i && (e = i.type);
}
2 == this.currentIndex ? e -= 5 : e -= 1;
this.btnBgs[this.currentIndex].getChildByName("Background").active = !1;
this.btnBgs[this.currentIndex].getChildByName("checkmark").active = !0;
this.showItemOrEquipUI(this.currentIndex, e <= 0 ? 0 : e);
};
e.prototype.beginEnterCast = function(t, e) {
if (1 == e.eRet) {
this.showHangUI(e);
1 == e.type ? this.currentIndex = 0 : 2 == e.type ? this.currentIndex = 1 : 3 == e.type && (this.currentIndex = 2);
var o = 0;
if (e.hasOwnProperty("itemID")) if (1 == e.type) {
var i = r.getItem(e.itemID, "item");
o = 1 == i.EquipType ? 0 : i.EquipType > 1 && i.EquipType < 6 ? 1 : 2;
} else {
var s = r.getItem(e.itemID, "formula");
s && (o = s.type);
2 == this.currentIndex ? o -= 5 : o -= 1;
}
this.btnBgs[this.currentIndex].getChildByName("Background").active = !1;
this.btnBgs[this.currentIndex].getChildByName("checkmark").active = !0;
this.showItemOrEquipUI(this.currentIndex, o <= 0 ? 0 : o);
}
};
e.prototype.finishCastEvent = function(t, e) {
if (1 == e.eRet) {
l.MessageCenter.dispatch(u.EvName.REMOVE_HANGUP_UI_EVENT);
this.selectBoxUI1.active = !1;
this.selectBoxUI2.active = !1;
this.selectBoxUI3.active = !1;
this.selectBoxLayer = null;
this.currentIndex = e.type;
this.showItemOrEquipUI(this.currentIndex, -1 == this.itemTypeValue ? 0 : this.itemTypeValue);
this.setItemEquipDes("");
}
};
e.prototype.load_recode = function() {
this.tagIndex = -1;
this.itemIndex = -1;
this._currentSelectItem = null;
this.currentScrollIndex = -1;
this.content.getComponent("UISuperLayout").total(this._itemDataList.length);
};
e.prototype.onRefreshEvent = function(t, e) {
if (this._itemDataList[e]) {
t.active = !0;
var o = t.getComponent("ItemCell2");
if (o) {
o.selectTag = !1;
if (e == this.tagIndex && e == this.itemIndex) {
o.selectTag = !0;
this._currentSelectItem = o;
this.currentScrollIndex = e;
} else o.selectTag = !1;
this._itemDataList[e].selectTag = o.selectTag;
o.setData(this._itemDataList[e], 0 != this.currentIndex, e, e, o.selectTag);
o.start();
} else {
(o = t.addComponent("ItemCell2")).selectTag = !1;
this._itemDataList[e].selectTag = o.selectTag;
o.setData(this._itemDataList[e], 0 != this.currentIndex, e, e, o.selectTag);
}
}
};
e.prototype.update = function() {};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.ItemCell2.destroy();
};
return n([ y ], e);
}(c.UIComponent);
o.ForgingSystemUI = I;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/RecastModel": void 0,
"../../../scripts/utils/EqUtils": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/MadUtilsTS": void 0
} ],