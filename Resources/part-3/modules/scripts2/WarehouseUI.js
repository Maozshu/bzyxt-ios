WarehouseUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "693732S0+lIMLCbVcXl05Vy", "WarehouseUI");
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
o.WarehouseUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/models/InventoryModel"), p = t("../../../scripts/models/PackageModel"), h = t("../../../scripts/models/TowerModel"), d = t("../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../scripts/gui/uicomponents/UIComponent"), g = t("../../../scripts/utils/EqUtils"), f = t("../../../scripts/models/MarryModel"), m = t("../../../scripts/utils/EvName"), v = t("../../../scripts/utils/MadUtilsTS"), y = cc._decorator.ccclass, I = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "warehouse/WarehouseUI";
e.bg = null;
e.desLabel = null;
e.toggles = [];
e.tableBtns = [];
e.content = null;
e.totalLabel = null;
e.sv = null;
e.ItemCell = null;
e.currentIndex = 0;
e.currentScrollIndex = -1;
e._currentSelectItem = null;
e.itemTypeValue = 0;
e._itemDataList = [];
e._equipDataList = [];
e.selectMenuIndex = 0;
e.tagIndex = -1;
e.itemIndex = -1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.bg = this.getPathByNode("Bg");
this.desLabel = this.getPathByNode("Bg/TopBg/TitleScrollView/view/content/item");
for (var e = 1; e < 5; e++) {
var o = this.getPathByNode("BtnNodes/toggleContainer/toggle" + e);
this.addButtonListen(o, this, this.onChangePage, e - 1);
this.toggles.push(o);
}
for (e = 1; e < 8; e++) {
o = this.getPathByNode("Bg/LeftNode/toggleContainer/toggle" + e);
this.addButtonListen(o, this, this.onTableClickBtn, e - 1);
this.tableBtns.push(o);
}
this.totalLabel = this.getPathByNode("BtnNodes/TotalLabel");
this.content = this.getPathByNode("Bg/RightNode/scrollview/view/content");
this.sv = this.getPathByNode("Bg/RightNode/scrollview");
this.ItemCell = this.getPathByNode("ItemCell");
this.ItemCell.removeFromParent(!1);
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(m.EvName.WARE_HOUSE_CHANGE_PAGE, this.onDownBtnEvent, this);
c.MessageCenter.on(m.EvName.CONTROLE_EQUIP_EVENT, this.onUseEquipCallBack, this);
c.MessageCenter.on(m.EvName.SELECTED_ITEM_OR_EQUIP_EVENT, this.selectedEquipEvent, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(m.EvName.WARE_HOUSE_CHANGE_PAGE, this.onDownBtnEvent, this);
c.MessageCenter.off(m.EvName.CONTROLE_EQUIP_EVENT, this.onUseEquipCallBack, this);
c.MessageCenter.off(m.EvName.SELECTED_ITEM_OR_EQUIP_EVENT, this.selectedEquipEvent, this);
};
e.prototype.start = function() {
this.currentIndex = this.data.tag1;
this.selectMenuIndex = this.data.tag;
this.itemTypeValue = 0;
this.toggles[this.currentIndex].getChildByName("checkmark").active = !0;
this.showItemOrEquipUI(this.currentIndex);
this.tableBtns[this.itemTypeValue].getChildByName("checkmark").active = !0;
};
e.prototype.setItemEquipDes = function(t) {
this.desLabel.getComponent(cc.RichText).string = "<color=#000000>" + t + "</color>";
};
e.prototype.onChangePage = function(t) {
var e = t.node.tag1;
this.itemTypeValue = 0;
if (this.currentIndex != e) {
this.setTableBtn();
this.toggles[this.currentIndex].getChildByName("checkmark").active = !1;
this.currentIndex = e;
this.toggles[this.currentIndex].getChildByName("checkmark").active = !0;
this.tableBtns[this.itemTypeValue].getChildByName("checkmark").active = !0;
this.showItemOrEquipUI(this.currentIndex);
}
};
e.prototype.onTableClickBtn = function(t) {
var e = t.node.tag1;
if (e != this.itemTypeValue) {
this.tableBtns[this.itemTypeValue].getChildByName("checkmark").active = !1;
this.tableBtns[e].getChildByName("checkmark").active = !0;
1 == this.currentIndex ? this.showEquipInfoUI(e) : this.itemClassfityShow(e);
}
};
e.prototype.onDownBtnEvent = function(t, e) {
this.selectMenuIndex = e.tag;
this.toggles[this.currentIndex].getChildByName("checkmark").active = !1;
this.currentIndex = e.tag1;
this.tableBtns[this.itemTypeValue].getChildByName("checkmark").active = !1;
this.itemTypeValue = 0;
this.toggles[this.currentIndex].getChildByName("checkmark").active = !0;
this.tableBtns[this.itemTypeValue].getChildByName("checkmark").active = !0;
this.showItemOrEquipUI(this.currentIndex);
};
e.prototype.showItemOrEquipUI = function(t) {
if (1 == t) {
this.setTableBtnLabel([ 68, 63, 62, 64, 65, 66, 67 ]);
this.getCurrentEquip();
this.showEquipInfoUI(0);
} else {
var e = {
0: {},
2: {},
3: {}
};
e[0] = a.getItem(1, "effectcategory");
e[2] = a.getItem(3, "effectcategory");
e[3] = a.getItem(4, "effectcategory");
var o = e[this.currentIndex].name;
this.setTableBtnLabel(o);
this.itemClassfityShow(0);
}
};
e.prototype.showEquipInfoUI = function(t) {
this.itemTypeValue = t;
this.divisionEquip(t + 1);
this.showEquipUI();
};
e.prototype.showEquipUI = function() {
this._currentSelectItem = null;
this.currentScrollIndex = -1;
this.tagIndex = -1;
this.itemIndex = -1;
this.setItemEquipDes(r.getText(1223));
this.refreshSort();
this.load_recode();
};
e.prototype.divisionEquip = function(t) {
this._itemDataList = [];
for (var e = 0; e < this._equipDataList.length; e++) {
var o = a.getItem(this._equipDataList[e].itemId, "item");
if (0 == this.selectMenuIndex) {
var i = v.MadUtilsTS.copyDataToNewData(this._equipDataList[e]);
if (o && o.EquipType == t) {
i.numbers = 1;
this._itemDataList.push(i);
}
} else if (o && o.EquipType == t) {
var s = v.MadUtilsTS.copyDataToNewData(this._equipDataList[e]), n = g.EqUtils.equipNum(s.uID);
if (n > 0) {
s.numbers = n;
this._itemDataList.push(s);
}
}
}
};
e.prototype.itemClassfityShow = function(t) {
this.itemTypeValue = t;
this.divisionItem(this.currentIndex, t);
this.showItemUI();
};
e.prototype.getCurrentEquip = function() {
this._equipDataList = [];
if (1 == this.selectMenuIndex) {
var t = l.InventoryModel.equipmentDic;
for (var e in t) {
var o = g.EqUtils.equipChangeNormalEq(e, t[e]);
o.numAttr && this._equipDataList.push(o);
}
var i = h.TowerModel.getTowerEquipMap();
for (var s in i) {
var n = h.TowerModel.towerCurEquipObj(s, i[s]);
this._equipDataList.push(n);
}
} else {
var r = f.MarryModel.storageEquip;
for (var s in r) {
var a = g.EqUtils.equipChangeNormalEq(s, r[s]);
this._equipDataList.push(a);
}
var c = f.MarryModel.storageItems;
for (var s in c) {
(a = g.EqUtils.equipChangeNormalEq(s, c[s])).numbers = c[s].num;
this._equipDataList.push(a);
}
}
0 == this.currentIndex && 4 == this.itemTypeValue || this._itemDataList.sort(function(t, e) {
return 2 == t.type ? t.numAttr >= e.numAttr ? -1 : 1 : t.quality >= e.quality ? -1 : t.quality > e.quality ? 1 : void 0;
});
this.updateCurrentNum();
};
e.prototype.divisionItem = function(t, e) {
this._itemDataList = [];
var o = {
0: {},
2: {},
3: {}
};
o[0] = a.getItem(1, "effectcategory");
o[2] = a.getItem(3, "effectcategory");
o[3] = a.getItem(4, "effectcategory");
var i = o[t].page.split("|")[e].split(","), s = [], n = [], r = [ "8", "13", "49", "50" ], c = [ "18", "26", "30", "44" ];
if (1 == this.selectMenuIndex) {
var p = d.RoleBaseInfo.getStorableItemObj(), u = h.TowerModel.getTowerUseItems();
for (var m in u) p[m] = u[m];
for (var v in p) p[v].numbers > 0 && (b = a.getItem(p[v].itemId, "item")) && 2 == b.Type && 1 != b.save && o.hasOwnProperty(t) && (0 == t && 4 == e ? r.indexOf(b.Effect.toString()) >= 0 ? s.push(p[v]) : c.indexOf(b.Effect.toString()) >= 0 && n.push(p[v]) : i.indexOf(b.Effect.toString()) >= 0 && this._itemDataList.push(p[v]));
if (i.indexOf("74") >= 0) {
var y = l.InventoryModel.getMateriaShowList();
this._itemDataList = this._itemDataList.concat(y);
}
(s.length > 0 || n.length > 0) && (this._itemDataList = this._itemDataList.concat(s, n));
this._itemDataList.sort(function(e, o) {
if (0 == t || 2 == t) {
var i = d.RoleBaseInfo.itemSort.indexOf(e.itemId), s = d.RoleBaseInfo.itemSort.indexOf(o.itemId);
e.topup = 0;
o.topup = 0;
i >= 0 && (e.topup = 1);
s >= 0 && (o.topup = 1);
return i >= 0 && s >= 0 ? i - s : s - i;
}
});
} else {
var I = f.MarryModel.storageEquip;
for (var v in I) if (I[v].num > 0) {
var b;
if ((b = a.getItem(v, "item")) && 2 == b.Type && o.hasOwnProperty(t)) if (0 == t && 4 == e) {
if (r.indexOf(b.Effect.toString()) >= 0) {
(C = g.EqUtils.equipChangeNormalEq(v, I[v])).itemId = v;
C.numbers = I[v].num;
C.type = b.Type;
s.push(C);
} else if (c.indexOf(b.Effect.toString()) >= 0) {
(C = g.EqUtils.equipChangeNormalEq(v, I[v])).itemId = v;
C.numbers = I[v].num;
C.type = b.Type;
n.push(C);
}
} else if (i.indexOf(b.Effect.toString()) >= 0) {
var C;
(C = g.EqUtils.equipChangeNormalEq(v, I[v])).itemId = v;
C.numbers = I[v].num;
C.type = b.Type;
this._itemDataList.push(C);
}
}
if (s.length > 0 || n.length > 0) {
s.sort(function(t, e) {
return 2 == t.type ? t.numAttr > e.numAttr ? -1 : 1 : t.quality > e.quality ? -1 : t.quality > e.quality ? 1 : void 0;
});
n.sort(function(t, e) {
return 2 == t.type ? t.numAttr > e.numAttr ? -1 : 1 : t.quality > e.quality ? -1 : t.quality > e.quality ? 1 : void 0;
});
this._itemDataList = this._itemDataList.concat(s, n);
}
0 == this.currentIndex && 4 == this.itemTypeValue || this._itemDataList.sort(function(t, e) {
return 2 == t.type ? t.numAttr > e.numAttr ? -1 : 1 : t.quality > e.quality ? -1 : t.quality > e.quality ? 1 : void 0;
});
}
};
e.prototype.getEquipNum = function() {
for (var t = 0, e = 0; e < this._equipDataList.length; e++) {
var o = a.getItem(this._equipDataList[e].itemId, "item");
0 == this.selectMenuIndex && o && o.EquipType > 0 && o.EquipType < 8 && t++;
}
return t;
};
e.prototype.showItemUI = function() {
this._currentSelectItem = null;
this.currentScrollIndex = -1;
this.tagIndex = -1;
this.itemIndex = -1;
this.setItemEquipDes(r.getText(1223));
this.totalLabel.active = !1;
this.refreshSort();
this.load_recode();
};
e.prototype.selectedEquipEvent = function(t, e) {
this.tagIndex = e.tag;
this.itemIndex = e.index;
if (this.currentScrollIndex != e.tag) {
if (this._currentSelectItem) {
this._currentSelectItem.hideButton();
this._currentSelectItem = null;
}
this.currentScrollIndex = e.tag;
this._currentSelectItem = e.target;
this._currentSelectItem.showButton();
}
var o = "";
if (74 == a.getItem(this._itemDataList[this.currentScrollIndex].itemId, "item").Effect) o = g.EqUtils.getMateriaDesByUID(this._itemDataList[this.currentScrollIndex].uID); else {
o = g.EqUtils.getEqDes(this._itemDataList[this.currentScrollIndex]);
1 == this.selectMenuIndex && 1 != this.currentIndex && (0 == a.getItem(this._itemDataList[this.currentScrollIndex].itemId, "item").remain ? o += "\n" + r.getText(5938) : o += "\n" + r.getText(5939));
var i = a.getItem(this._itemDataList[this.currentScrollIndex].itemId, "item");
o += l.InventoryModel.getItemEndTime(i);
}
this.setItemEquipDes(o);
};
e.prototype.onUseEquipCallBack = function(t, e) {
this._itemDataList.length;
if (1 == this.currentIndex) {
this.deleteEquips(e.ItemID);
this.updateCurrentNum();
} else this.deleteItems(e.ItemID, e.ItemNum);
this.setItemEquipDes(r.getText(1223));
this._currentSelectItem = null;
this.currentScrollIndex = -1;
this.tagIndex = -1;
this.itemIndex = -1;
this.content.getComponent("UISuperLayout").changetotal(this._itemDataList.length);
};
e.prototype.updateCurrentNum = function() {
var t = "";
if (0 == this.selectMenuIndex) {
var e = f.MarryModel.storageLevel, o = a.getItem(e, "warehouse");
t = this.getEquipNum() + "/" + o.capacity;
} else t = p.PackageModel.getPackageNum() + "/" + p.PackageModel.getMaxPackageNum();
this.totalLabel.active = !0;
this.totalLabel.getComponent(cc.Label).string = t;
};
e.prototype.deleteEquips = function(t) {
for (var e = this._equipDataList.length, o = 0; o < e; o++) if (this._equipDataList[o].uID == t) {
this._equipDataList.splice(o, 1);
break;
}
this.divisionEquip(this.itemTypeValue + 1);
this.refreshSort();
};
e.prototype.deleteItems = function(t, e) {
for (var o = this._itemDataList.length, i = 0; i < o; i++) if (this._itemDataList[i].itemId == t) {
this._itemDataList[i].numbers == e ? this._itemDataList.splice(i, 1) : this._itemDataList[i].numbers -= e;
break;
}
};
e.prototype.setTableBtnLabel = function(t) {
for (var e = 0; e < 7; e++) {
e < t.length && (this.tableBtns[e].getComponentInChildren(cc.Label).string = r.getText(t[e]));
this.tableBtns[e].active = e < t.length;
}
};
e.prototype.setTableBtn = function() {
for (var t = 0; t < 7; t++) this.tableBtns[t].getChildByName("checkmark").active = !1;
};
e.prototype.refreshSort = function() {
0 == this.currentIndex && 4 == this.itemTypeValue || this._itemDataList.sort(function(t, e) {
return 2 == t.type ? t.numAttr > e.numAttr ? -1 : 1 : t.quality > e.quality ? -1 : t.quality > e.quality ? 1 : void 0;
});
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
var o = t.getComponent("WarehouseRender");
if (o) {
if (e == this.tagIndex && e == this.itemIndex) {
o.selectTag = !0;
this._currentSelectItem = o;
this.currentScrollIndex = e;
} else o.selectTag = !1;
t.active = !0;
o.setData(this._itemDataList[e], this.selectMenuIndex, this.currentIndex, e, e, o.selectTag, this.itemTypeValue);
o.start();
} else {
t.active = !0;
(o = t.addComponent("WarehouseRender")).selectTag = !1;
o.setData(this._itemDataList[e], this.selectMenuIndex, this.currentIndex, e, e, o.selectTag, this.itemTypeValue);
}
}
};
e.prototype.update = function() {};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.ItemCell.destroy();
};
return n([ y ], e);
}(u.UIComponent);
o.WarehouseUI = I;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/PackageModel": void 0,
"../../../scripts/models/TowerModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EqUtils": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/MadUtilsTS": void 0
} ],