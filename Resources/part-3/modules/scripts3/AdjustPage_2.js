AdjustPage_2: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1635a6zI0RKmZufV5E+fPQ/", "AdjustPage_2");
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
o.AdjustPage_2 = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/core/events/MessageCenter"), p = t("../../../scripts/models/InhertEquipModel"), l = t("../../../scripts/models/InventoryModel"), h = t("../../../scripts/models/PackageModel"), u = t("../../../scripts/models/TaskSystemMgr"), d = t("../../../scripts/utils/EqUtils"), g = t("../../../scripts/gui/uicomponents/Alert"), m = t("../../../scripts/utils/EvName"), f = t("../../../scripts/utils/MadUtilsTS"), y = t("../../../scripts2/ui/itemSystem/ItemSystemUI"), v = t("../../../scripts/models/UserModel"), _ = t("../../../scripts/mgrs/BundleMgr"), M = t("../../mgrs3/WuLinAssemblyMgr"), C = cc._decorator.ccclass, I = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.currentIndex = 1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = this.content.getComponent("UISuperLayout"), o = new cc.Component.EventHandler();
o.target = this.node;
o.component = "AdjustPage_2";
o.handler = "onRefreshEvent";
e.refreshItemEvents.push(o);
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(m.EvName.USE_EQUIP_EVENT, this.putOnEquipFunc, this);
c.MessageCenter.on(m.EvName.SELECTED_ITEM_OR_EQUIP_EVENT, this.selectedItemOrEquipEvent, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(m.EvName.USE_EQUIP_EVENT, this.putOnEquipFunc, this);
c.MessageCenter.off(m.EvName.SELECTED_ITEM_OR_EQUIP_EVENT, this.selectedItemOrEquipEvent, this);
};
e.prototype.checkNewItems = function() {};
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
e != this.itemTypeValue && 1 == this.currentIndex && this.showEquipInfoUI(e);
};
e.prototype.showItemOrEquipUI = function(t) {
this.itemPane.active = 1 == t;
this.titleLabel.active = 0 == t;
this.titleNumLabel.active = 0 == t;
this.getCurrentEquip();
this.showEquipInfoUI(0);
};
e.prototype.showEquipInfoUI = function(t) {
var e = M.WuLinAssemblyMgr.curEquips;
this.selectBtnBg.setPosition(cc.v3(this.tableBtns[t].position.x, this.tableBtns[t].position.y));
if (e[t + 1] && l.InventoryModel.getEquipmentInfo(e[t + 1])) {
var o = l.InventoryModel.getEquipmentInfo(e[t + 1]), i = o.id, s = d.EqUtils.equipChangeNormalEq(i, o);
this.equipLabel.getComponent(cc.Label).string = "【" + h.PackageModel.getEquipOrItemName(s) + "】";
this.equipLabel.color = cc.color(h.PackageModel.getItemLabelColor(s));
this.loadBtn.active = !0;
this.itemPane.eqid = i;
} else {
this.loadBtn.active = !1;
this.equipLabel.getComponent(cc.Label).string = "【" + r.getText("127") + "】";
this.equipLabel.color = cc.color(h.PackageModel.getItemLabelColor(0));
this.itemPane.eqid = null;
}
this.itemTypeValue = t;
this.setTableBtnLabel([ 68, 63, 62, 64, 65, 66, 67 ]);
this.divisionEquip(t + 1);
this.showEquipUI();
this.addItem(this.itemTypeValue, !1);
};
e.prototype.divisionEquip = function(t) {
this._itemDataList = [];
for (var e = M.WuLinAssemblyMgr.curEquips, o = 0; o < this._equipDataList.length; o++) {
var i = a.getItem(this._equipDataList[o].itemId, "item");
if (i && i.EquipType == t) {
var s = f.MadUtilsTS.copyDataToNewData(this._equipDataList[o]), n = this._equipDataList[o].numbers;
e[i.EquipType] && e[i.EquipType] == s.uID && (n -= 1);
if (n > 0) {
s.numbers = n;
this._itemDataList.push(s);
}
}
}
this._itemDataList.sort(function(t, e) {
var o = t.newTag ? t.newTag : 0, i = e.newTag ? e.newTag : 0;
return o < i ? 1 : o > i ? -1 : 0;
});
};
e.prototype.unLoadEquipFunc = function() {
var t = M.WuLinAssemblyMgr.putOffEquipment(this.itemTypeValue + 1);
M.WuLinAssemblyMgr.setCurrentEquip(null, this.itemTypeValue + 1);
var e = !1, o = M.WuLinAssemblyMgr.curEquips;
if (t) {
for (var i = 0; i < this._itemDataList.length; ++i) if (this._itemDataList[i].uID == t.id) {
this._itemDataList[i].numbers = this._itemDataList[i].numbers + 1;
e = !0;
break;
}
if (!e) {
var s = l.InventoryModel.equipmentDic;
if (s.hasOwnProperty(t.id) && s[t.id]) {
var n = d.EqUtils.equipChangeNormalEq(t.id, s[t.id]), a = v.UserModel.entity.getEquipment(this.itemTypeValue + 1);
a && a.id == t.id && (n.numbers += 1);
this._itemDataList.push(n);
}
}
}
if (!o[this.itemTypeValue + 1]) {
this.equipLabel.getComponent(cc.Label).string = "【" + r.getText("127") + "】";
this.equipLabel.color = cc.color(h.PackageModel.getItemLabelColor(0));
this.loadBtn.active = !1;
this._currentSelectItem || this.setItemEquipDes(r.getText("462"));
}
this.itemPane.eqid = null;
this.onClickPane(this.itemPane.getComponent(cc.Button));
this.refreshSort();
};
e.prototype.onClickPane = function(t) {
var e = t.node.eqid;
if (e) {
var o = l.InventoryModel.getEquipmentInfo(e), i = d.EqUtils.equipChangeNormalEq(e, o);
this.setItemEquipDes(d.EqUtils.getEqDes(i));
} else this.setItemEquipDes(r.getText("462"));
if (this._currentSelectItem) {
this._currentSelectItem.selectEvent(!1);
this._currentSelectItem = null;
this.currentScrollIndex = -1;
this.tagIndex = -1;
this.itemIndex = -1;
}
};
e.prototype.selectedItemOrEquipEvent = function(t, e) {
this.tagIndex = e.tag;
this.itemIndex = e.index;
this.selectedEquipEvent(e);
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
}
var e = this._itemDataList[this.currentScrollIndex];
this.setItemEquipDes(d.EqUtils.getEqDes(e));
};
e.prototype.checkPageItems = function() {};
e.prototype.newItemsChecked = function() {};
e.prototype.putOnEquipFunc = function(t, e) {
var o = this._itemDataList[e], i = a.getItem(o.itemId, "item"), s = l.InventoryModel.getEquipmentInfo(o.uID), n = M.WuLinAssemblyMgr.curEquips;
if (u.default.judgeUseEquipCondition(s)) {
this._currentSelectItem && this._currentSelectItem.selectEvent(!1);
this._currentSelectItem = null;
this.currentScrollIndex = -1;
this.tagIndex = -1;
this.itemIndex = -1;
var r = 0, c = M.WuLinAssemblyMgr.putOffEquipment(i.EquipType);
if (c) {
if (c.id != o.uID) {
for (var m = 0; m < this._itemDataList.length; m++) {
var f = this._itemDataList[m].uID, y = this._itemDataList[m].numbers;
if (f == o.uID) {
0 == --y ? this._itemDataList.splice(m, 1) : this._itemDataList[m].numbers = y;
break;
}
}
for (var _ = !1, C = 0; C < this._itemDataList.length; ++C) {
var I = this._itemDataList[C].uID;
y = this._itemDataList[C].numbers;
if (I == c.id) {
_ = !0;
y++;
this._itemDataList[C].numbers = y;
break;
}
}
if (!_) {
var b = l.InventoryModel.equipmentDic;
if (b.hasOwnProperty(c.id) && b[c.id].num > 0) {
var N = d.EqUtils.equipChangeNormalEq(c.id, b[c.id]), T = v.UserModel.entity.getEquipment(i.EquipType);
T && T.id == parseInt(c.id) && (N.numbers += 1);
this._itemDataList.push(N);
}
}
}
r = c.itemID;
} else for (var R = 0; R < this._itemDataList.length; R++) if (o.uID == this._itemDataList[R].uID) {
if (1 == this._itemDataList[R].numbers) this._itemDataList.splice(R, 1); else {
var P = this._itemDataList[R].numbers;
n[i.EquipType] && n[i.EquipType] == this._itemDataList[R].uID && (P -= 1);
this._itemDataList[R].numbers = P;
}
break;
}
var S = l.InventoryModel.getEquipmentInfo(o.uID), E = {
id: S.id,
type: S.type,
itemID: S.itemID,
attrs: S.attrs,
numAttr: S.numAttr
};
p.InhertEquipModel.allInhertEquips;
M.WuLinAssemblyMgr.setCurrentEquip(E.id, i.EquipType);
l.InventoryModel.showLoadEquipTip(i.EquipType, E.id, r);
this.equipLabel.getComponent(cc.Label).string = "【" + h.PackageModel.getEquipOrItemName(o) + "】";
this.equipLabel.color = cc.color(h.PackageModel.getItemLabelColor(o));
this.loadBtn.active = !0;
this.itemPane.eqid = o.uID;
this.onClickPane(this.itemPane.getComponent(cc.Button));
this.refreshSort();
} else {
var L = p.InhertEquipModel.getEquipData(s), k = u.default.ApprenticeMasterCheck(L, 1);
g.default.show(k);
}
};
e.prototype.getCurrentEquip = function() {
this._equipDataList = [];
var t = l.InventoryModel.equipmentDic;
for (var e in t) {
var o = d.EqUtils.equipChangeNormalEq(e, t[e]), i = a.getItem(t[e].itemID, "item"), s = v.UserModel.entity.getEquipment(i.EquipType);
s && s.id == parseInt(e) && (o.numbers += 1);
this._equipDataList.push(o);
}
var n = p.InhertEquipModel.allInhertEquips;
this._equipDataList.sort(function(t, e) {
var o = n.hasOwnProperty(t.uID), i = n.hasOwnProperty(e.uID);
return 2 == t.type ? o && !i ? -1 : !o && i ? 1 : t.numAttr > e.numAttr ? -1 : t.numAttr < e.numAttr ? 1 : t.type > e.type ? 1 : t.type < e.type ? -1 : t.itemId > e.itemId ? -1 : t.itemId < e.itemId ? 1 : 0 : t.numAttr < e.numAttr ? 1 : t.numAttr > e.numAttr ? -1 : t.type > e.type ? 1 : t.type < e.type ? -1 : t.itemId > e.itemId ? -1 : t.itemId < e.itemId ? 1 : 0;
});
this.totalLabel.active = !0;
this.totalLabel.getComponent(cc.Label).string = h.PackageModel.getPackageNum() + "/" + h.PackageModel.getMaxPackageNum();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
_.default.wulinBundle.release("arenaMatchUI/AdjustPage_2", cc.Prefab);
};
return n([ C ], e);
}(y.ItemSystemUI);
o.AdjustPage_2 = I;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/InhertEquipModel": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/PackageModel": void 0,
"../../../scripts/models/TaskSystemMgr": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/utils/EqUtils": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/MadUtilsTS": void 0,
"../../../scripts2/ui/itemSystem/ItemSystemUI": void 0,
"../../mgrs3/WuLinAssemblyMgr": "WuLinAssemblyMgr"
} ],