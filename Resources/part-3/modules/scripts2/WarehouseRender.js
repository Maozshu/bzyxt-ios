WarehouseRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7cbb7bSIrJIg5Z1hLghajnu", "WarehouseRender");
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
o.WarehouseRender = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/mgrs/LayerMgr"), p = t("../../../scripts/models/IceBedModel"), h = t("../../../scripts/models/InhertEquipModel"), d = t("../../../scripts/models/MarryModel"), u = t("../../../scripts/models/PackageModel"), g = t("../../../scripts/utils/EvName"), f = t("../../../scripts/gui/uicomponents/UIComponent"), m = t("../../../scripts/mgrs/BundleMgr"), v = t("../../../scripts/mgrs/LoginMgr"), y = t("../../../scripts/models/InventoryModel"), I = t("../../../scripts/gui/uicomponents/Alert"), b = cc._decorator.ccclass, C = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bg = null;
e.btn = null;
e.titleLabel = null;
e.numLabel = null;
e.numValue = 0;
e.wareType = 0;
e.eqType = 0;
e.tag = 0;
e.index = 0;
e.selectTag = !1;
e.itemTypeIdx = 0;
e.lockBtn = null;
e.lockState = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.bg = this.getPathByNode("Bg");
this.bg.active = !1;
this.btn = this.getPathByNode("Button");
this.btn.active = !1;
this.addButtonListen(this.btn, this, this.selectUseEvent);
this.titleLabel = this.getPathByNode("TitleLabel");
this.numLabel = this.getPathByNode("NumLabel");
this.addButtonListen(this.node, this, this.selectedItemOrEquipEvent);
this.lockBtn = this.getPathByNode("lock");
this.lockBtn.active = !1;
v.LoginMgr.checkMiniGame() && (this.titleLabel.getComponent(cc.LabelOutline).width = 0);
};
e.prototype.start = function() {
this.bg.active = this.selectTag;
this.btn.active = this.selectTag;
this.updateData();
};
e.prototype.setData = function(t, e, o, i, s, n, r) {
this.data = t;
this.wareType = e;
this.eqType = o;
this.tag = i;
this.index = s;
this.selectTag = n;
this.itemTypeIdx = r;
};
e.prototype.updateData = function() {
var t = u.PackageModel.getEquipOrItemName(this.data);
this.titleLabel.getComponent(cc.Label).string = t;
this.titleLabel.color = cc.color(u.PackageModel.getItemLabelColor(this.data));
this.numLabel.getComponent(cc.Label).string = this.data.numbers;
this.numValue = this.data.numbers;
this.btn.getComponentInChildren(cc.Label).string = r.getText(this.wareType ? 1217 : 1218);
this.updateLockState();
};
e.prototype.updateLockState = function() {
var t = !1;
1 == this.eqType ? t = y.InventoryModel.checkEquipLocked(this.data.uID) : 3 == this.eqType && 5 == this.itemTypeIdx && (t = y.InventoryModel.checkMateriaLocked(this.data.uID));
this.lockBtn.active = t;
};
e.prototype.showButton = function() {
this.bg.active = !0;
this.btn.active = !(3 == this.eqType && 5 == this.itemTypeIdx);
};
e.prototype.hideButton = function() {
this.bg.active = !1;
this.btn.active = !1;
};
e.prototype.selectUseEvent = function() {
var t = this;
if (1 == this.eqType && y.InventoryModel.checkEquipLocked(this.data.uID)) I.default.show(r.getText(8156)); else {
for (var e in h.InhertEquipModel.allInhertEquips) d.MarryModel.tempInhertEquips[e] = h.InhertEquipModel.allInhertEquips[e];
this.numValue > 1 ? m.default.prefabs.load("comUI/tanchuang/ChooseItemUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
c.PopUpMgr.addPopUp(i, l.LayerMgr.popUpLayer);
i.addComponent("StorageUI").setData({
itemID: 1 == t.eqType ? t.data.uID : t.data.itemId,
numbers: t.numValue,
wareType: t.wareType
});
}) : 0 == this.wareType ? p.IceBedModel.reqPopEquip(1 == this.eqType ? this.data.uID : this.data.itemId, 1) : 1 == this.wareType && p.IceBedModel.reqPushEquip(1 == this.eqType ? this.data.uID : this.data.itemId, 1);
}
};
e.prototype.selectedItemOrEquipEvent = function() {
a.MessageCenter.dispatch(g.EvName.SELECTED_ITEM_OR_EQUIP_EVENT, {
tag: this.tag,
index: this.index,
type: this.wareType,
target: this
});
};
e.prototype.setItemNum = function(t) {
this.numLabel.getComponent(cc.Label).string = t;
this.numValue = t;
};
return n([ b ], e);
}(f.UIComponent);
o.WarehouseRender = C;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/LoginMgr": void 0,
"../../../scripts/models/IceBedModel": void 0,
"../../../scripts/models/InhertEquipModel": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/PackageModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],