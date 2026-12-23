EquipDecompose: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1588cDLSKxP3KuY5btIv3LX", "EquipDecompose");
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
o.EquipDecompose = void 0;
var r = t("../../../scripts/models/InventoryModel"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/models/PackageModel"), h = t("../../../scripts/mgrs/BundleMgr"), d = t("../../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../../scripts/gui/uicomponents/Alert"), g = t("../../../scripts/core/events/MessageCenter"), f = t("../../../scripts/utils/EvName"), m = t("../../../scripts/utils/EqUtils"), v = t("../../../scripts/mgrs/LayerMgr"), y = t("../../../scripts/models/vos/RoleBaseInfo"), I = t("../../../scripts/models/UserModel"), b = t("../../../scripts/models/InhertEquipModel"), C = cc._decorator.ccclass, _ = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.prefabName = "shopUI/decompose";
t._itemList = [];
t.selectIndex = -1;
t.listAllChildAy = [];
t.titleText = null;
t.list = null;
t.itemRender = null;
t.costLabel = null;
t.optionItem = null;
t.layout1 = null;
t.checkToggles = [];
t.Bg_DownBg_BuyButton = null;
t.quickButton = null;
t.scrollView = null;
t.curJsNode = null;
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
this._itemList = [];
this.selectIndex = -1;
this.listAllChildAy = [];
this.titleText = this.getPathByNode("Bg/TopBg/TitleScrollView/view/DesLabel").getComponent(cc.RichText);
this.list = this.getPathByNode("Bg/SelectNode/ScrollView/view/content");
this.scrollView = this.getPathByNode("Bg/SelectNode/ScrollView");
this.itemRender = this.getPathByNode("Item");
this.itemRender.removeFromParent(!1);
this.costLabel = this.getPathByNode("Bg/DownBg/label2").getComponent(cc.Label);
this.layout1 = this.getPathByNode("Bg/DownBg/layout/layout1");
this.optionItem = this.getPathByNode("Bg/DownBg/layout/layout1/Item");
this.optionItem.removeFromParent();
this.loadOptions();
this.Bg_DownBg_BuyButton = this.getPathByNode("Bg/DownBg/btnsLayout/BuyButton");
this.addButtonListen(this.Bg_DownBg_BuyButton, this, this.onQuickCallBack);
this.quickButton = this.getPathByNode("Bg/DownBg/btnsLayout/QuickButton");
this.addButtonListen(this.quickButton, this, this.onAutoCallBack);
};
o.prototype.loadOptions = function() {
for (var t = [ l.getText(5934), l.getText(9205), l.getText(9206), l.getText(5935) ], e = 0; e < t.length; e++) {
var o = cc.instantiate(this.optionItem);
o.getChildByName("label").getComponent(cc.Label).string = l.getText(t[e]);
this.layout1.addChild(o);
this.checkToggles[e] = o.getChildByName("toggle").getComponent(cc.Toggle);
o.getChildByName("toggle").on("toggle", this.checkOption, this);
}
};
o.prototype.cancel = function(t) {
for (var e = 0; e < this.listAllChildAy.length; e++) {
var o = this.listAllChildAy[e], i = o.getComponent("DecomposeRender").itemInfo, s = c.getItem(i.itemId, "item");
if (o.getComponent("DecomposeRender").checkIcon.active) {
var n = !1;
switch (t) {
case 0:
this.isB(i) && (n = !0);
break;

case 1:
this.isInheritMain(s, i) && (n = !0);
break;

case 2:
this.isUpgraded(i) && (n = !0);
break;

case 3:
this.isA(i) && (n = !0);
}
n && o.getComponent("DecomposeRender").updateCheckIcon(!1);
}
}
};
o.prototype.cancelOption = function(t) {
for (var e = 0; e < this.checkToggles.length; e++) if (t == this.checkToggles[e]) {
this.cancel(e);
break;
}
};
o.prototype.setOption = function() {
for (var t = 0; t < this.listAllChildAy.length; t++) {
var e = this.listAllChildAy[t], o = e.getComponent("DecomposeRender").itemInfo;
e.getComponent("DecomposeRender").checkIcon.active || this.isChecked(o) && e.getComponent("DecomposeRender").updateCheckIcon(!0);
}
};
o.prototype.checkOption = function(t) {
0 == t.isChecked ? this.cancelOption(t) : this.setOption();
};
o.prototype.onDestroy = function() {
e.prototype.onDestroy.call(this);
this.itemRender.destroy();
this.optionItem.destroy();
};
o.prototype.setTitleText = function(t) {
this.getPathByNode("Bg/TopBg/TitleScrollView").getComponent(cc.ScrollView).scrollToTop();
this.titleText.string = "<color=#000000>" + t + "</color>";
};
o.prototype.start = function() {
var t;
this.setTitleText("");
var e = r.InventoryModel.equipmentDic;
for (var o in e) {
var i = m.EqUtils.equipChangeNormalEq(o, e[o]);
if (!m.EqUtils.isDemonedEquip(i)) {
var s = c.getItem(i.itemId, "item");
if (s && (parseInt(s.decomposition) > 0 || parseInt(s.decompose) > 0) && (1 == s.Type && i.numbers > 0 && i.numAttr >= 3 && !r.InventoryModel.checkEquipLocked(i.uID) || 1 == s.Type && parseInt(s.Effect) > 0 && i.numbers > 0 && !r.InventoryModel.checkEquipLocked(i.uID))) {
i.price = s.Price;
this._itemList.push(i);
}
}
}
this._itemList.sort(function(t, e) {
return t.itemId < e.itemId ? -1 : t.itemId > e.itemId ? 1 : t.type > e.type ? -1 : t.type < e.type ? 1 : 2 == t.type ? t.numAttr >= e.numAttr ? -1 : 1 : 0;
});
this.list.removeAllChildren();
null === (t = this.getPathByNode("Bg/SelectNode/ScrollView").getComponent(cc.ScrollView)) || void 0 === t || t.scrollToTop();
for (var n = 0; n < this._itemList.length; n++) {
var a = cc.instantiate(this.itemRender);
a.active = !0;
this.list.addChild(a);
this.listAllChildAy.push(a);
a.addComponent("DecomposeRender").setData(n, this._itemList[n]);
this.addButtonListen(a, this, this.onSelectCallEvent, n);
}
};
o.prototype.onSelectCallEvent = function(t) {
var e = t.node.tag1, o = this.listAllChildAy[e], i = o.getComponent("DecomposeRender").checkIcon.active;
o.getComponent("DecomposeRender").updateCheckIcon(!i);
if (this.selectIndex == e) {
this.selectIndex = -1;
this.setTitleText("");
this.costLabel.string = "";
this.curJsNode = null;
} else {
this.selectIndex = e;
this.setTitleText(m.EqUtils.getEqDes(this._itemList[e]));
this.costLabel.string = p.PackageModel.getEquipOrItemName(this._itemList[e]);
this.costLabel.node.color = cc.color(p.PackageModel.getItemLabelColor(this._itemList[e]));
}
};
o.prototype.onSaleCallBack = function() {
var t = this;
if (this.selectIndex >= 0) {
var e = this._itemList[this.selectIndex];
if (p.PackageModel.judgeEquipIsHightQuality(e)) {
var o = l.getText(3916).replace(/\[1\]/, p.PackageModel.getEquipOrItemName(e));
h.default.prefabs.load("comUI/PromptUI", cc.Prefab, function(i, s) {
var n = cc.instantiate(s);
d.PopUpMgr.addPopUp(n, v.LayerMgr.topLayer);
n.addComponent("PromptUI").setData(o, !0, null, function() {
r.InventoryModel.reqResolveEquip(e.uID);
}.bind(t));
});
} else u.default.show(l.getText("1097").replace(/1/, p.PackageModel.getEquipOrItemName(e)), [ {
flag: 0,
name: l.getText("332")
}, {
flag: 1,
name: l.getText("333")
} ], function(t) {
0 == t && r.InventoryModel.reqResolveEquip(e.uID);
});
} else u.default.show(l.getText("7154"));
};
o.prototype.isUpgraded = function(t) {
var e;
e = b.InhertEquipModel.allInhertEquips.hasOwnProperty(t.uID) ? b.InhertEquipModel.allInhertEquips[t.uID] : t.itemId;
var o = c.getTable("equip_up");
for (var i in o) if (o[i].item == e) return !0;
return !1;
};
o.prototype.isInheritMain = function(t, e) {
return !!b.InhertEquipModel.allInhertEquips.hasOwnProperty(e.uID) || 1 == t.fuse || 3 == t.fuse;
};
o.prototype.isB = function(t) {
return c.getItem(t.itemId, "item").equiplevel < 300 && 3 == t.numAttr;
};
o.prototype.isA = function(t) {
return c.getItem(t.itemId, "item").equiplevel < 300 && 4 == t.numAttr;
};
o.prototype.isChecked = function(t) {
var e = !1, o = c.getItem(t.itemId, "item");
o.equiplevel < 300 && 3 == t.numAttr && this.checkToggles[0].isChecked ? this.isInheritMain(o, t) || this.isUpgraded(t) ? this.isInheritMain(o, t) && !this.isUpgraded(t) ? e = this.checkToggles[1].isChecked : !this.isInheritMain(o, t) && this.isUpgraded(t) ? e = this.checkToggles[2].isChecked : this.isInheritMain(o, t) && this.isUpgraded(t) && (e = this.checkToggles[1].isChecked && this.checkToggles[2].isChecked) : e = !0 : o.equiplevel < 300 && 4 == t.numAttr && this.checkToggles[3].isChecked && (this.isInheritMain(o, t) || this.isUpgraded(t) ? this.isInheritMain(o, t) && !this.isUpgraded(t) ? e = this.checkToggles[1].isChecked : !this.isInheritMain(o, t) && this.isUpgraded(t) ? e = this.checkToggles[2].isChecked : this.isInheritMain(o, t) && this.isUpgraded(t) && (e = this.checkToggles[1].isChecked && this.checkToggles[2].isChecked) : e = !0);
return e;
};
o.prototype.isGoodEquip = function(t) {
var e = c.getItem(t.itemId, "item");
return this.isInheritMain(e, t) || this.isUpgraded(t);
};
o.prototype.showQuickAlertUI = function(t, e) {
h.default.prefabs.load("shopUI/QuickAlertUI", cc.Prefab, function(o, i) {
var s = cc.instantiate(i);
s.getComponent("QuickAlertUI").setData(t, e);
d.PopUpMgr.addPopUp(s, v.LayerMgr.popUpLayer);
});
};
o.prototype.onQuickCallBack = function() {
for (var t = [], e = 0; e < this.listAllChildAy.length; e++) {
var o = this.listAllChildAy[e], i = o.getComponent("DecomposeRender").itemInfo;
if (o.getComponent("DecomposeRender").checkIcon.active) {
var s = [ 2, i.uID, i.numbers ];
t.push(s);
}
}
var n = r.InventoryModel.checkSaleIsWeaponSkin(t);
n.length > 0 ? u.default.showSaleShopItemListDialog({
callFunc: this.showQuickAlert.bind(this),
strName: n,
reqData: {
saleArr: t
},
newNameStr: l.getText("6016376")
}) : this.showQuickAlert();
};
o.prototype.showQuickAlert = function() {
for (var t = this, e = [], o = !1, i = !1, s = "", n = 0; n < this.listAllChildAy.length; n++) {
var r = this.listAllChildAy[n], a = r.getComponent("DecomposeRender").itemInfo;
if (r.getComponent("DecomposeRender").checkIcon.active) {
e.push(a);
this.isGoodEquip(a) && (o = !0);
if (p.PackageModel.judgeEquipIsHightQuality(a)) {
i = !0;
s.length > 0 && (s += "\n");
var c = "<color=#" + p.PackageModel.getItemLabelColor(a) + ">" + p.PackageModel.getEquipOrItemName(a) + "</color> ";
s += c;
}
}
}
if (e.length > 0) if (i) {
var g = l.getText(9209);
h.default.prefabs.load("comUI/PromptUI", cc.Prefab, function(i, n) {
var r = cc.instantiate(n);
d.PopUpMgr.addPopUp(r, v.LayerMgr.topLayer);
r.addComponent("PromptUI").setData(g, !0, null, function() {
t.showQuickAlertUI(e, o);
}, null, s);
});
} else this.showQuickAlertUI(e, o); else u.default.show(l.getText("7154"));
};
o.prototype.onAutoCallBack = function() {
Promise.resolve().then(function() {
return t("../../../scripts3/model3/AutoSaveDecomposeModel");
}).then(function(t) {
t.AutoSaveDecomposeModel.reqGetPlayerAutoConfig();
});
};
o.prototype.onDecomposeCallBack = function(t, e) {
var o = e.index;
if (this.selectIndex == o) {
this.selectIndex = -1;
this.setTitleText("");
this.costLabel.string = "";
this.curJsNode = null;
} else {
this.curJsNode = e.node;
this.selectIndex = o;
this.setTitleText(m.EqUtils.getEqDes(this._itemList[o]));
this.costLabel.string = p.PackageModel.getEquipOrItemName(this._itemList[o]);
this.costLabel.node.color = cc.color(p.PackageModel.getItemLabelColor(this._itemList[o]));
}
};
o.prototype.onDecomposeFinishCallBack = function(t, e) {
var o = 0, i = c.getItem(this._itemList[this.selectIndex].itemId, "item");
1 == i.Type ? r.InventoryModel.getEquipmentInfo(e.itemId) && (o = r.InventoryModel.getEquipmentInfo(e.itemId).num) : o = y.RoleBaseInfo.getItemNum(e.itemId);
var s = 0;
I.UserModel.entity.getEquipment(i.EquipType) && I.UserModel.entity.getEquipment(i.EquipType).id == e.itemId && (s = 1);
if (o > s) this.listAllChildAy[this.selectIndex].getComponent("DecomposeRender").updateNum(o - s); else {
this.listAllChildAy[this.selectIndex].removeFromParent(!1);
this.setTitleText("");
this.costLabel.string = "";
this._itemList.splice(this.selectIndex, 1);
this.listAllChildAy.splice(this.selectIndex, 1);
for (var n = this.selectIndex; n < this.listAllChildAy.length; n++) this.changButtonTag(this.listAllChildAy[n], n);
this.selectIndex = -1;
}
};
o.prototype.onBatchDecomposeCallBack = function(t, e) {
for (var o = 0; o < e.length; o++) for (var i = 0, s = 0; i < this.listAllChildAy.length; s++) {
var n = this.listAllChildAy[i], a = n.getComponent("DecomposeRender"), l = a.itemInfo;
if (l.uID == e[o]) {
var p = 0, h = c.getItem(l.itemId, "item");
1 == h.Type ? r.InventoryModel.getEquipmentInfo(l.uID) && (p = r.InventoryModel.getEquipmentInfo(l.uID).num) : p = y.RoleBaseInfo.getItemNum(l.uID);
var d = 0;
I.UserModel.entity.getEquipment(h.EquipType) && I.UserModel.entity.getEquipment(h.EquipType).id == l.uID && (d = 1);
if (p > d) {
a.updateNum(p - d);
i++;
} else {
n.removeFromParent();
if (s == this.selectIndex) {
this.setTitleText("");
this.selectIndex = -1;
}
this._itemList.splice(i, 1);
this.listAllChildAy.splice(i, 1);
}
} else i++;
}
for (o = 0; o < this.listAllChildAy.length; o++) this.changButtonTag(this.listAllChildAy[o], o);
};
o.prototype.update = function() {};
o.prototype.addEventListeners = function() {
g.MessageCenter.on(f.EvName.DECOMPOSE_EQUIP_EVENT, this.onDecomposeCallBack, this);
g.MessageCenter.on(f.EvName.DECOMPOSE_EQUIP_SUCCESS_EVENT, this.onDecomposeFinishCallBack, this);
g.MessageCenter.on(f.EvName.BATCH_DECOMPOSE_SUCCESS_EVENT, this.onBatchDecomposeCallBack, this);
};
o.prototype.removeEventListeners = function() {
g.MessageCenter.off(f.EvName.DECOMPOSE_EQUIP_EVENT, this.onDecomposeCallBack, this);
g.MessageCenter.off(f.EvName.DECOMPOSE_EQUIP_SUCCESS_EVENT, this.onDecomposeFinishCallBack, this);
g.MessageCenter.off(f.EvName.BATCH_DECOMPOSE_SUCCESS_EVENT, this.onBatchDecomposeCallBack, this);
};
return n([ C ], o);
}(a.UIComponent);
o.EquipDecompose = _;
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
"../../../scripts/models/InhertEquipModel": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/PackageModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EqUtils": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts3/model3/AutoSaveDecomposeModel": void 0
} ],