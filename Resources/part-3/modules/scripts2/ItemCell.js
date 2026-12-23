ItemCell: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ca1055FDQFBLJBLN/ujp7qQ", "ItemCell");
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
o.ItemCell = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/models/PackageModel"), p = t("../../../scripts/utils/EvName"), h = t("../../../scripts/gui/uicomponents/UIComponent"), d = t("../../../scripts/gui/uicomponents/Alert"), u = t("../../../scripts/models/InventoryModel"), g = t("../../../scripts/models/CrossServiceModel"), f = t("../../../scripts/mgrs/LoginMgr"), m = t("../../../scripts/mgrs/BundleMgr"), v = t("../../../scripts/core/ui/mgrs/PopUpMgr"), y = cc._decorator.ccclass, I = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.bg = null;
t.btn = null;
t.btn1 = null;
t.btn2 = null;
t.titleLabel = null;
t.numLabel = null;
t.eventNode = null;
t.redMark = null;
t.lockBtn = null;
t.unlockBtn = null;
t.topUpBtn = null;
t.selectTag = !1;
t.numValue = 0;
t.tag = 0;
t.index = 0;
t.isItem = !1;
t.isMateria = !1;
t.selectIndex = 0;
t.itemTypeIndex = 0;
t.lockState = !1;
t.skinSprit = null;
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
this.bg = this.getPathByNode("Bg");
this.bg.active = !1;
this.btn = this.getPathByNode("Button");
this.btn.active = !1;
this.addButtonListen(this.btn, this, this.selectUseEvent, 0, 600);
this.titleLabel = this.getPathByNode("TitleLabel");
this.numLabel = this.getPathByNode("NumLabel");
this.btn1 = this.getPathByNode("Button1");
this.btn1.active = !1;
this.addButtonListen(this.btn1, this, this.selectUseEvent, 0, 600);
this.btn2 = this.getPathByNode("Button2");
this.btn2.active = !1;
this.addButtonListen(this.btn2, this, this.allUseEvent, 600);
this.eventNode = this.getPathByNode("eventNode");
this.addButtonListen(this.eventNode, this, this.selectedItemOrEquipEvent);
this.redMark = this.getPathByNode("redMark");
this.redMark.active = !1;
this.node.width = this.node.parent.width;
this.lockBtn = this.getPathByNode("lock");
this.lockBtn.active = !1;
this.addButtonListen(this.lockBtn, this, this.onClickLock, 0);
this.unlockBtn = this.getPathByNode("unlock");
this.unlockBtn.active = !1;
this.addButtonListen(this.unlockBtn, this, this.onClickLock, 1);
this.topUpBtn = this.getPathByNode("TopUp");
if (this.topUpBtn) {
this.topUpBtn.active = !1;
this.addButtonListen(this.topUpBtn, this, this.onClickTopUp, 0);
}
f.LoginMgr.checkMiniGame() && (this.titleLabel.getComponent(cc.LabelOutline).width = 0);
this.skinSprit = this.getPathByNode("TitleLabel/skinSprit");
};
o.prototype.start = function() {
this.bg.active = !1;
this.btn.active = !1;
this.btn2.active = !1;
this.btn1.active = !1;
this.titleLabel.getComponent(cc.Label).string = "";
this.numLabel.getComponent(cc.Label).string = "";
this.updateEvent(this.selectTag);
this.updateData();
};
o.prototype.setData = function(t, e, o, i, s, n) {
void 0 === i && (i = 0);
void 0 === s && (s = 0);
void 0 === n && (n = !1);
this.data && this.selectIndex == e && this.tag == o && this.data.itemId != t.itemId && this.setCheckState();
this.data = t;
this.selectIndex = e;
this.isItem = 1 != e;
this.isMateria = 3 == e && 5 == i;
this.tag = o;
this.index = s;
this.itemTypeIndex = i;
this.selectTag = t.selectTag;
};
o.prototype.checkOldData = function() {
if (this.node.active && this.data) {
u.InventoryModel.setItemChecked([ this.data.itemId ], this.isItem ? 0 : 1);
return {
tag: this.tag,
index: this.index
};
}
return null;
};
o.prototype.setCheckState = function() {
this.data.newTag > 0 && u.InventoryModel.setItemChecked([ this.isItem ? this.data.itemId : this.data.uID ], this.isItem ? 0 : 1);
};
o.prototype.updateLockState = function() {
this.isItem ? this.isMateria && (this.lockState = u.InventoryModel.checkMateriaLocked(this.data.uID)) : this.lockState = u.InventoryModel.checkEquipLocked(this.data.uID);
this.lockBtn.active = (!this.isItem || this.isMateria) && this.lockState;
this.unlockBtn.active = (!this.isItem || this.isMateria) && this.selectTag && !this.lockState;
};
o.prototype.updateData = function() {
var t, e = this, o = l.PackageModel.getEquipOrItemName(this.data), i = this.titleLabel.getComponent(cc.Label);
i.string = o;
this.titleLabel.color = cc.color(l.PackageModel.getItemLabelColor(this.data));
i._forceUpdateRenderData();
if (this.titleLabel.width > 270) {
i.overflow = cc.Label.Overflow.RESIZE_HEIGHT;
this.titleLabel.width = 270;
}
t = this.titleLabel.x - this.titleLabel.width * this.titleLabel.anchorX - 10;
this.lockBtn.setPosition(t, 0);
this.unlockBtn.setPosition(t, 0);
if (this.topUpBtn && (0 == this.selectIndex || 2 == this.selectIndex)) {
this.topUpBtn.active = !0;
this.topUpBtn.setPosition(t - 5, 0);
var s = "up2";
1 == this.data.topup && (s = "up1");
this.changButtonTag(this.topUpBtn, this.data.topup);
this.setSpriteFrame(this.topUpBtn.getChildByName("bg"), s, !1, function() {
if (1 == e.data.topup) {
e.topUpBtn.active = !0;
e.topUpBtn.getChildByName("bg").active = !0;
} else if (0 == e.data.topup && e.bg.active) {
e.topUpBtn.active = !0;
e.topUpBtn.getChildByName("bg").active = !0;
} else e.topUpBtn.active = !1;
}, cc.assetManager.getBundle("item"));
}
this.numLabel.getComponent(cc.Label).string = this.data.numbers;
this.numValue = this.data.numbers;
this.btn.getComponentInChildren(cc.Label).string = a.getText(this.isItem ? 57 : 61);
this.btn1.getComponentInChildren(cc.Label).string = a.getText(this.isItem ? 57 : 61);
var n = a.getText(3081), c = r.getItem(this.data.itemId, "item");
2 == c.Type && 18 == c.Effect && (n = a.getText(6013070));
this.btn2.getComponentInChildren(cc.Label).string = n;
this.redMark.active = !u.InventoryModel.getItemSettingCheck(this.data.itemId) && this.data.newTag > 0;
this.data.hasOwnProperty("weaponSkinId") && this.data.weaponSkinId > 0 ? this.skinSprit.active = !0 : this.skinSprit.active = !1;
};
o.prototype.selectEvent = function(t) {
this.selectTag = t;
if (3 == this.selectIndex || 0 == this.selectIndex && 3 == this.itemTypeIndex) {
this.btn.active = !1;
this.btn2.active = !1;
this.btn1.active = !1;
} else {
this.btn.active = this.selectTag;
var e = r.getItem(this.data.itemId, "item");
if (2 == e.Type && [ "8", "13", "18", "49", "50", "77" ].indexOf(e.Effect.toString()) >= 0 && !r.judgeAdventureItem(this.data.itemId, 6)) {
this.btn2.active = this.selectTag;
this.btn1.active = this.selectTag;
this.btn.active = !1;
} else {
this.btn2.active = !1;
this.btn1.active = !1;
}
}
if (0 == this.data.topup && this.topUpBtn && (0 == this.selectIndex || 2 == this.selectIndex)) {
this.topUpBtn.active = this.selectTag;
this.topUpBtn.getChildByName("bg").active = this.selectTag;
}
this.bg.active = this.selectTag;
if (this.redMark.active) {
this.redMark.active = !1;
this.setCheckState();
}
this.updateLockState();
};
o.prototype.updateEvent = function(t) {
if (3 == this.selectIndex || 0 == this.selectIndex && 3 == this.itemTypeIndex) {
this.btn.active = !1;
this.btn2.active = !1;
this.btn1.active = !1;
} else {
this.btn.active = t;
var e = r.getItem(this.data.itemId, "item");
if (2 == e.Type && [ "8", "13", "18", "49", "50", "77" ].indexOf(e.Effect.toString()) >= 0) {
this.btn2.active = t;
this.btn1.active = t;
this.btn.active = !1;
} else {
this.btn2.active = !1;
this.btn1.active = !1;
}
}
this.updateLockState();
this.bg.active = t;
};
o.prototype.selectUseEvent = function() {
if (this.isItem) if (71 == r.getItem(this.data.itemId, "item").Effect) m.default.prefabs.load("sectHandbook/SectHandbookUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
v.PopUpMgr.addPopUp(o);
}); else {
u.InventoryModel.batchType = 1;
c.MessageCenter.dispatch(p.EvName.USED_ITEM_EVENT, this.tag);
} else c.MessageCenter.dispatch(p.EvName.USE_EQUIP_EVENT, this.tag);
};
o.prototype.onClickLock = function(e) {
var o = this, i = e.node.tag1;
if (!g.CrossServiceModel.isEnterCrossServer()) {
this.selectedItemOrEquipEvent();
this.isMateria ? Promise.resolve().then(function() {
return t("../../../scripts3/model3/DemonModel");
}).then(function(t) {
t.DemonModel.reqMateriaLock(o.data.uID);
}) : 0 == i ? u.InventoryModel.reqDeleteEquipLock(this.data.uID) : u.InventoryModel.reqAddEquipLock(this.data.uID);
}
};
o.prototype.onClickTopUp = function(t) {
0 == t.node.tag1 ? u.InventoryModel.reqSetPlayerItemSort(this.data.itemId, 1) : u.InventoryModel.reqSetPlayerItemSort(this.data.itemId, 0);
};
o.prototype.selectedItemOrEquipEvent = function() {
c.MessageCenter.dispatch(p.EvName.SELECTED_ITEM_OR_EQUIP_EVENT, {
tag: this.tag,
index: this.index,
type: this.isItem,
target: this
});
};
o.prototype.allUseEvent = function() {
var t = r.getItem(this.data.itemId, "item");
if (2 == t.Type && 18 == t.Effect) {
u.InventoryModel.batchType = 2;
c.MessageCenter.dispatch(p.EvName.USED_ITEM_EVENT, this.tag);
} else d.default.showUseItemSelectNumDialog(this.data);
};
o.prototype.setItemNum = function(t) {
this.numLabel.getComponent(cc.Label).string = t;
this.numValue = t;
};
o.prototype.getItemId = function() {
return this.data.uID;
};
o.prototype.getItemNum = function() {
return this.numValue;
};
o.prototype.getItemInfo = function() {
return this.data;
};
o.prototype.getCurrentId = function() {
return this.data.itemId;
};
return n([ y ], o);
}(h.UIComponent);
o.ItemCell = I;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LoginMgr": void 0,
"../../../scripts/models/CrossServiceModel": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/PackageModel": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts3/model3/DemonModel": void 0
} ],