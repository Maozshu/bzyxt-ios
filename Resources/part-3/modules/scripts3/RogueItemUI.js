RogueItemUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a7274FmS61I/6SMft4FjGb6", "RogueItemUI");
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
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../scripts/gui/uicomponents/UISuperLayout"), l = t("../../../../scripts/utils/EqUtils"), h = t("../../../../scripts/utils/MadUtilsTS"), u = t("../../../../scripts/models/PackageModel"), d = t("../../../../scripts/core/events/MessageCenter"), g = t("../../../../scripts/utils/EvName"), m = t("../../../model3/vos/RogueRoleInfo"), f = t("../../../utils3/RogueUtils"), y = t("../../../model3/RogueRoleModel"), v = t("../../../../scripts/battlesystem/Equipment"), _ = t("../../../../scripts/mgrs/BundleMgr"), M = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), C = t("../../../../scripts/mgrs/LayerMgr"), I = cc._decorator, b = I.ccclass, N = (I.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/home/RogueItemUI";
e.btns = [];
e.btnBg = null;
e.desLabel = null;
e.desLabel1 = null;
e.contentDes = null;
e.contentDes1 = null;
e.content = null;
e.titleLabel = null;
e.titleNumLabel = null;
e.equipLabel = null;
e.itemPane = null;
e.itemCell = null;
e.quickBtn = null;
e._currentSelectItem = null;
e.currentIndex = 0;
e.currentScrollIndex = -1;
e.curLastIndex = 0;
e.needUpdate = !1;
e.layout = null;
e._itemDataList = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = this.getPathByNode("RightNode/ScrollView/view/content");
this.layout = e.getComponent(p.default);
var o = new cc.Component.EventHandler();
o.target = this.node;
o.component = "RogueItemUI";
o.handler = "onRefreshEvent";
this.layout.refreshItemEvents.push(o);
for (var i = 0; i < 3; i++) {
var s = this.getPathByNode("btnBox/btn_" + i);
this.addButtonListen(s, this, this.onClickBtn, i);
this.btns.push(s);
}
this.btnBg = this.getPathByNode("btnBox/btnBg");
this.desLabel = this.getPathByNode("TopBg/ScrollView/view/content/item");
this.desLabel1 = this.getPathByNode("TopBg/ScrollView/view/content1/item");
this.contentDes = this.getPathByNode("TopBg/ScrollView/view/content");
this.contentDes1 = this.getPathByNode("TopBg/ScrollView/view/content1");
this.content = this.getPathByNode("RightNode/ScrollView/view/content");
this.titleLabel = this.getPathByNode("RightNode/ScrollView/TitleLabel");
this.titleNumLabel = this.getPathByNode("RightNode/ScrollView/NumLabel");
this.equipLabel = this.getPathByNode("RightNode/ScrollView/title_frame/Label");
this.itemPane = this.getPathByNode("RightNode/ScrollView/title_frame");
this.quickBtn = this.getPathByNode("RightNode/Quickbag");
this.itemCell = this.getPathByNode("RightNode/ScrollView/ItemCell");
this.itemCell.removeFromParent(!1);
this.addButtonListen(this.itemPane, this, this.onClickPane);
this.addButtonListen(this.quickBtn, this, this.onQuickClick);
this.initTipIcon();
};
e.prototype.start = function() {
var t = cc.view.getVisibleSize(), e = cc.sys.getSafeAreaRect(), o = (t.height, e.height, 
this.getPathByNode("TopBg/ScrollView").getComponent(cc.Widget));
o.top;
o.updateAlignment();
this.showItemOrEquipUI(this.currentIndex);
};
e.prototype.initTipIcon = function() {
this.btns[1].getChildByName("TipIcon").active = y.RogueRoleModel.checkNewTip("item");
this.btns[2].getChildByName("TipIcon").active = y.RogueRoleModel.checkNewTip("precious");
};
e.prototype.setData = function(t) {
this.data = t;
t.hasOwnProperty("page") && (this.currentIndex = t.page);
};
e.prototype.addEventListeners = function() {
d.MessageCenter.on(g.EvName.USE_EQUIP_EVENT, this.putOnEquipFunc, this);
d.MessageCenter.on(g.EvName.USED_ITEM_EVENT, this.clickItemEvent, this);
d.MessageCenter.on(g.EvName.REWARD_ITEM, this.updateItemFunc, this);
d.MessageCenter.on(g.EvName.USE_NEW_ITEM_EVENT, this.onUseItemCallBack, this);
d.MessageCenter.on(g.EvName.SELECTED_ITEM_OR_EQUIP_EVENT, this.selectedItemOrEquipEvent, this);
d.MessageCenter.on(g.EvName.SHOW_NEW_ITEMS, this.initTipIcon, this);
};
e.prototype.removeEventListeners = function() {
d.MessageCenter.off(g.EvName.USE_EQUIP_EVENT, this.putOnEquipFunc, this);
d.MessageCenter.off(g.EvName.USED_ITEM_EVENT, this.clickItemEvent, this);
d.MessageCenter.off(g.EvName.REWARD_ITEM, this.updateItemFunc, this);
d.MessageCenter.off(g.EvName.USE_NEW_ITEM_EVENT, this.onUseItemCallBack, this);
d.MessageCenter.off(g.EvName.SELECTED_ITEM_OR_EQUIP_EVENT, this.selectedItemOrEquipEvent, this);
d.MessageCenter.off(g.EvName.SHOW_NEW_ITEMS, this.initTipIcon, this);
};
e.prototype.putOnEquipFunc = function(t, e) {
var o = this._itemDataList[e], i = a.getItem(o.itemId, "item");
m.RogueRoleInfo.getEquipmentInfo(o.uID);
this._currentSelectItem && this._currentSelectItem.selectEvent(!1);
this._currentSelectItem = null;
this.currentScrollIndex = -1;
var s = 0, n = m.RogueRoleInfo.entity.putOffEquipment(i.EquipType);
if (n) {
if (n.id != o.uID) {
for (var r = 0; r < this._itemDataList.length; r++) {
var c = this._itemDataList[r].uID, p = this._itemDataList[r].numbers;
if (c == o.uID) {
0 == --p ? this._itemDataList.splice(r, 1) : this._itemDataList[r].numbers = p;
break;
}
}
for (var l = !1, h = 0; h < this._itemDataList.length; ++h) {
var d = this._itemDataList[h].uID;
p = this._itemDataList[h].numbers;
if (d == n.id) {
l = !0;
p++;
this._itemDataList[h].numbers = p;
break;
}
}
if (!l) {
var g = m.RogueRoleInfo.equipmentDic;
if (g.hasOwnProperty(n.id) && g[n.id].num > 0) {
var _ = f.RogueUtils.equipChangeNormalEq(n.id, g[n.id]);
this._itemDataList.push(_);
}
}
}
s = n._data.itemID;
} else for (var M = 0; M < this._itemDataList.length; M++) if (o.uID == this._itemDataList[M].uID) {
if (1 == this._itemDataList[M].numbers) this._itemDataList.splice(M, 1); else {
var C = f.RogueUtils.equipNum(this._itemDataList[M].uID) - 1;
this._itemDataList[M].numbers = C;
}
break;
}
var I = m.RogueRoleInfo.getEquipmentInfo(o.uID), b = {
id: I.id,
type: I.type,
itemID: I.itemID,
attrs: I.attrs,
numAttr: I.numAttr
};
m.RogueRoleInfo.entity.putOnEquipment(new v(b, I.id), i.EquipType);
y.RogueRoleModel.reqPutOnEquipment(i.EquipType, b.id, s);
this.equipLabel.getComponent(cc.Label).string = "【" + u.PackageModel.getEquipOrItemName(o) + "】";
this.equipLabel.color = cc.color(u.PackageModel.getItemLabelColor(o));
this.itemPane.eqid = o.uID;
this.refreshSort();
};
e.prototype.refreshSort = function() {
this.load_recode();
};
e.prototype.clickItemEvent = function(t, e) {
var o = this._itemDataList[e], i = a.getItem(o.itemId, "item");
parseInt(o.numbers) > 0 && 2 == i.Type && y.RogueRoleModel.itemUsePopLayer(o);
};
e.prototype.updateItemFunc = function(t, e) {
var o;
o = e;
for (var i = 0; i < o.length; ++i) {
for (var s = !0, n = 0; n < this._itemDataList.length; ++n) if (this._itemDataList[n].itemId == o[i].itemId) {
s = !1;
var r = this._itemDataList[n].numbers;
r += parseInt(o[i].numbers);
this._itemDataList[n].numbers = r;
break;
}
s && 2 == a.getItem(o[i].itemId, "item").Type && this._itemDataList.push(o[i]);
}
this.needUpdate = !0;
};
e.prototype.onUseItemCallBack = function(t, e) {
if (1 == e.eRet || 15 == e.eRet) {
var o = this._itemDataList[this.currentScrollIndex], i = m.RogueRoleInfo.getItemNum(o.itemId);
if (0 == i) {
this._itemDataList.splice(this.currentScrollIndex, 1);
this._currentSelectItem && this._currentSelectItem.selectEvent(!1);
this._currentSelectItem = null;
this.currentScrollIndex = -1;
this.needUpdate = !0;
} else {
this._itemDataList[this.currentScrollIndex].numbers = i;
if (this._currentSelectItem) {
var s = this._currentSelectItem;
s.setData(this._itemDataList[this.currentScrollIndex], this.currentIndex, this.currentScrollIndex);
s.start();
}
}
}
if (this.needUpdate) {
this.update_Recode();
this.needUpdate = !1;
}
};
e.prototype.selectedItemOrEquipEvent = function(t, e) {
this.selectedItemEvent(e);
};
e.prototype.selectedItemEvent = function(t) {
if (this.currentScrollIndex != t.index) {
if (this._currentSelectItem) {
this._currentSelectItem.selectEvent(!1);
this._itemDataList[this.currentScrollIndex].selectTag = !1;
}
this.currentScrollIndex = t.index;
this._currentSelectItem = t.target;
this._currentSelectItem.selectEvent(!0);
this._itemDataList[this.currentScrollIndex].selectTag = !0;
}
if (2 == this.currentIndex) {
var e = this._itemDataList[this.currentScrollIndex], o = f.RogueUtils.getPreciousDes(e.itemId);
this.setItemEquipDes(o);
} else if (t.type) {
var i = a.getItem(this._itemDataList[this.currentScrollIndex].itemId, "item");
this.setItemEquipDes(l.EqUtils.getEquipDesc(i));
} else {
i = this._itemDataList[this.currentScrollIndex];
this.setItemEquipDes(l.EqUtils.getEqDes(i));
}
};
e.prototype.setItemEquipDes = function(t) {
this.desLabel.getComponent(cc.RichText).string = "<color=#000000>" + t + "</color>";
this.desLabel1.getComponent(cc.RichText).string = "<color=#000000>" + t + "</color>";
for (var e = (this.contentDes.active ? this.desLabel : this.desLabel1).getComponent(cc.RichText), o = e._labelSegments, i = .26 * e.lineHeight, s = 0; s < o.length; s++) i += o[s].height;
if (i > this.contentDes1.height) {
this.getPathByNode("TopBg/ScrollView").getComponent(cc.ScrollView).scrollToTop();
this.contentDes.active = !0;
this.contentDes1.active = !1;
} else {
this.contentDes.active = !1;
this.contentDes1.active = !0;
}
};
e.prototype.showItemOrEquipUI = function(t) {
var e = 1 == t;
this.itemPane.active = e;
this.titleLabel.active = !e;
this.titleNumLabel.active = !e;
this.quickBtn.active = 0 == t;
this.desLabel.getComponent(cc.RichText).string = "";
this.desLabel1.getComponent(cc.RichText).string = "";
switch (t) {
case 1:
this.initEquipData();
break;

case 2:
this.initPreciousData();
break;

default:
this.initItemData();
}
this.load_recode();
};
e.prototype.initEquipData = function() {
if (m.RogueRoleInfo.entity.getEquipment(1)) {
var t = m.RogueRoleInfo.entity.getEquipment(1).id, e = m.RogueRoleInfo.getEquipmentInfo(t), o = f.RogueUtils.equipChangeNormalEq(t, e), i = a.getItem(o.itemId, "item"), s = r.getText(i.Name);
this.equipLabel.getComponent(cc.Label).string = "【" + s + "】";
this.equipLabel.color = cc.color(u.PackageModel.getItemLabelColor(o));
this.itemPane.eqid = t;
} else {
this.equipLabel.getComponent(cc.Label).string = "【" + r.getText("127") + "】";
this.equipLabel.color = cc.color(u.PackageModel.getItemLabelColor(0));
this.itemPane.eqid = null;
}
this._itemDataList = [];
var n = m.RogueRoleInfo.equipmentDic;
for (var c in n) {
t = parseInt(n[c].itemID);
if (1 == a.getItem(t, "item").EquipType) {
var p = f.RogueUtils.equipChangeNormalEq(c, n[c]), l = h.MadUtilsTS.copyDataToNewData(p), d = f.RogueUtils.equipNum(l.uID);
if (d > 0) {
l.numbers = d;
this._itemDataList.push(l);
}
}
}
var g = y.RogueRoleModel.getNewTips("item");
g && this._itemDataList.sort(function(t, e) {
var o = g.indexOf(t.uID) + 1, i = g.indexOf(e.uID) + 1;
return o < i ? 1 : o > i ? -1 : 0;
});
};
e.prototype.initItemData = function() {
this._itemDataList = [];
var t = m.RogueRoleInfo.getStorableItemObj();
for (var e in t) if (t[e].numbers > 0) {
var o = a.getItem(t[e].itemId, "item");
o && 2 == o.Type && this._itemDataList.push(t[e]);
}
};
e.prototype.initPreciousData = function() {
this._itemDataList = [];
var t = m.RogueRoleInfo.precious;
for (var e in t) {
var o = parseInt(e);
a.getItem(e, "rogue_item").invisible || this._itemDataList.push({
itemId: o,
numbers: t[e]
});
}
var i = y.RogueRoleModel.getNewTips("precious");
i && this._itemDataList.sort(function(t, e) {
var o = i.indexOf(t.itemId) + 1, s = i.indexOf(e.itemId) + 1;
return o < s ? 1 : o > s ? -1 : 0;
});
};
e.prototype.update_Recode = function() {
this.layout.changetotal(this._itemDataList.length);
};
e.prototype.load_recode = function() {
this._currentSelectItem = null;
this.currentScrollIndex = -1;
this.layout.total(this._itemDataList.length);
};
e.prototype.onRefreshEvent = function(t, e) {
if (this._itemDataList[e]) {
t.active = !0;
var o = t.getComponent("RogueItemCell"), i = !0;
if (!o) {
i = !1;
o = t.addComponent("RogueItemCell");
}
if (e == this.currentScrollIndex) {
o.selectTag = !0;
this._currentSelectItem = o;
this.currentScrollIndex = e;
} else o.selectTag = !1;
this._itemDataList[e].selectTag = o.selectTag;
o.setData(this._itemDataList[e], this.currentIndex, e);
i && o.start();
}
};
e.prototype.changePage = function(t) {
this.currentIndex = t;
this.btns[t].getChildByName("TipIcon").active = !1;
var e = this.btnBg.getPosition();
e.x = this.btns[t].x;
this.btnBg.setPosition(e);
this.showItemOrEquipUI(this.currentIndex);
};
e.prototype.onQuickClick = function() {
_.default.prefabs.load("itemsUI/QuickItemsUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
M.PopUpMgr.addPopUp(o, C.LayerMgr.popUpLayer, 1, !1);
o.addComponent("QuickItemsUI").setData(1);
});
};
e.prototype.onClickPane = function(t) {
var e = t.node.eqid;
if (e) {
var o = m.RogueRoleInfo.getEquipmentInfo(e), i = f.RogueUtils.equipChangeNormalEq(e, o);
this.setItemEquipDes(l.EqUtils.getEqDes(i));
} else this.setItemEquipDes(r.getText("462"));
if (this._currentSelectItem) {
this._currentSelectItem.selectEvent(!1);
this._currentSelectItem = null;
this.currentScrollIndex = -1;
}
};
e.prototype.onClickBtn = function(t) {
var e = t.node.tag1;
if (e != this.currentIndex) {
this.checkPageItems();
this.changePage(e);
}
};
e.prototype.checkPageItems = function() {
if (!(this._itemDataList.length <= 0) && 0 != this.currentIndex) {
var t = 2 == this.currentIndex ? "precious" : "item", e = y.RogueRoleModel.getNewTips(t);
if (e) {
for (var o = [], i = this.layout.checkedEndIdx, s = 1 == this.currentIndex ? "uID" : "itemId", n = 0; n <= i; n++) {
var r = this._itemDataList[n];
if (r) {
var a = parseInt(r[s]);
e.indexOf(a) >= 0 && o.push(a);
}
}
y.RogueRoleModel.setItemChecked(o, t);
}
}
};
e.prototype.callOnClose = function() {
this.checkPageItems();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemCell.destroy();
};
return n([ b ], e);
}(c.UIComponent));
o.default = N;
cc._RF.pop();
}, {
"../../../../scripts/battlesystem/Equipment": void 0,
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/models/PackageModel": void 0,
"../../../../scripts/utils/EqUtils": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../../scripts/utils/MadUtilsTS": void 0,
"../../../model3/RogueRoleModel": "RogueRoleModel",
"../../../model3/vos/RogueRoleInfo": "RogueRoleInfo",
"../../../utils3/RogueUtils": "RogueUtils"
} ],