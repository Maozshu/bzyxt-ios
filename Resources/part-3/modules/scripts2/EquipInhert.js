EquipInhert: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "af7d0shVYJEoLNmftKqntJr", "EquipInhert");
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
o.EquipInhert = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/InhertEquipModel"), c = t("../../../scripts/utils/EqUtils"), l = t("../../../scripts/models/PackageModel"), p = t("../../../scripts/gui/uicomponents/Alert"), h = t("../../../scripts/gameconfigs/LangMgr"), d = t("../../../scripts/gameconfigs/CFMgr"), u = t("../../../scripts/mgrs/BundleMgr"), g = t("../../../scripts/core/ui/mgrs/PopUpMgr"), f = t("../../../scripts/core/events/MessageCenter"), m = t("../../../scripts/utils/EvName"), v = t("../../../scripts/models/vos/RoleBaseInfo"), y = t("../../../scripts/mgrs/LayerMgr"), I = t("../../../scripts/models/InventoryModel"), b = cc._decorator.ccclass, C = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/EquipmentInheritanceUI";
e.selectEquipData = {};
e.inhertEquipData = [];
e.equipCostTxt = [];
e.curIndex = 0;
e.sprite_sprite2 = null;
e.firstTxt = null;
e.secondTxt = null;
e.equipNameTxt = null;
e.attDestTxt = null;
e.sprite_button = null;
e.sprite_button1 = null;
e.sprite_button2 = null;
e.sprite_sprite2_button3 = null;
e.sprite_sprite2_toggleContainer_toggle1 = null;
e.sprite_sprite2_toggleContainer_toggle2 = null;
e.sprite_sprite2_toggleContainer_toggle1_label6 = null;
e.sprite_sprite2_toggleContainer_toggle2_label7 = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.selectEquipData = {};
this.inhertEquipData = {};
this.equipCostTxt = [];
this.firstTxt = this.getPathByNode("sprite/button1/label2");
this.secondTxt = this.getPathByNode("sprite/button2/label2");
this.equipNameTxt = this.getPathByNode("sprite/label3");
this.attDestTxt = this.getPathByNode("sprite/label4");
this.sprite_button = this.getPathByNode("sprite/button");
this.sprite_button1 = this.getPathByNode("sprite/button1");
this.sprite_button2 = this.getPathByNode("sprite/button2");
this.sprite_sprite2 = this.getPathByNode("sprite/sprite2");
this.sprite_sprite2_button3 = this.getPathByNode("sprite/sprite2/button3");
this.sprite_sprite2_toggleContainer_toggle1 = this.getPathByNode("sprite/sprite2/toggleContainer/toggle1");
this.sprite_sprite2_toggleContainer_toggle2 = this.getPathByNode("sprite/sprite2/toggleContainer/toggle2");
this.sprite_sprite2_toggleContainer_toggle1_label6 = this.getPathByNode("sprite/sprite2/toggleContainer/toggle1/label6");
this.sprite_sprite2_toggleContainer_toggle2_label7 = this.getPathByNode("sprite/sprite2/toggleContainer/toggle2/label7");
this.addButtonListen(this.sprite_button, this, this.onTipEvent);
this.addButtonListen(this.sprite_button1, this, this.onSelectEquip);
this.addButtonListen(this.sprite_button2, this, this.onSelectEquipList);
this.addButtonListen(this.sprite_sprite2_toggleContainer_toggle1, this, this.onSelectCheckOne);
this.addButtonListen(this.sprite_sprite2_toggleContainer_toggle2, this, this.onSelectCheckTwo);
this.equipCostTxt.push(this.sprite_sprite2_toggleContainer_toggle1_label6.getComponent(cc.Label));
this.equipCostTxt.push(this.sprite_sprite2_toggleContainer_toggle2_label7.getComponent(cc.Label));
this.sprite_sprite2.active = !1;
var e = this.getPathByNode("sprite/sprite2/okBtn");
this.addButtonListen(e, this, this.onTapInhertCallBack);
};
e.prototype.start = function() {};
e.prototype.onSelectCheckOne = function() {
0 != this.curIndex && (this.curIndex = 0);
};
e.prototype.onSelectCheckTwo = function() {
1 != this.curIndex && (this.curIndex = 1);
};
e.prototype.onTapCloseCallBack = function() {
this.inhertEquipData.hasOwnProperty("uID") && a.InhertEquipModel.reqInhertEquip(this.curIndex);
};
e.prototype.onTipEvent = function() {
p.default.show(h.getText(3769));
};
e.prototype.showEquipDescripText = function() {
if (this.inhertEquipData.hasOwnProperty("uID")) {
var t = this.selectEquipData.itemId;
a.InhertEquipModel.allInhertEquips.hasOwnProperty(this.selectEquipData.uID) && (t = a.InhertEquipModel.allInhertEquips[this.selectEquipData.uID]);
this.attDestTxt.getComponent(cc.Label).string = c.EqUtils.getEquipMainOrOtherEquip(this.inhertEquipData, t);
this.equipNameTxt.getComponent(cc.Label).string = a.InhertEquipModel.getInhertEquipName(this.inhertEquipData);
this.equipNameTxt.color = cc.color(l.PackageModel.getItemLabelColor(this.inhertEquipData));
} else {
this.equipNameTxt.getComponent(cc.Label).string = l.PackageModel.getEquipOrItemName(this.selectEquipData);
this.equipNameTxt.color = cc.color(l.PackageModel.getItemLabelColor(this.selectEquipData));
this.attDestTxt.getComponent(cc.Label).string = c.EqUtils.getInhertEqItemDesFunc(this.selectEquipData);
}
};
e.prototype.resetEquipShowUI = function() {
this.sprite_sprite2.active = !1;
this.attDestTxt.getComponent(cc.Label).string = "";
this.firstTxt.getComponent(cc.Label).string = "";
this.secondTxt.getComponent(cc.Label).string = "";
this.equipNameTxt.getComponent(cc.Label).string = "";
this.selectEquipData = {};
this.inhertEquipData = {};
};
e.prototype.showEquipPay = function() {
this.sprite_sprite2.active = !0;
var t = d.getItem(this.selectEquipData.itemId, "item"), e = d.getItem(this.inhertEquipData.itemId, "item"), o = Math.max(parseInt(t.equiplevel), parseInt(e.equiplevel)), i = d.getEquipPayData(o), s = i.item, n = d.getItem(s[0], "item"), r = i.item1, c = d.getItem(r[0], "item");
this.equipCostTxt[1].string = h.getText(n.Name) + " " + a.InhertEquipModel.getNeedCostItemNum(s[1]).toString() + "/" + v.RoleBaseInfo.getItemNum(s[0]);
this.equipCostTxt[0].string = h.getText(c.Name) + " " + a.InhertEquipModel.getNeedCostItemNum(r[1]).toString() + "/" + v.RoleBaseInfo.getItemNum(r[0]);
};
e.prototype.onTapInhertCallBack = function() {
if (this.inhertEquipData.hasOwnProperty("uID")) {
var t = [], e = [ 2, this.selectEquipData.uID, this.selectEquipData.numbers ], o = [ 2, this.inhertEquipData.uID, this.inhertEquipData.numbers ];
t.push(e);
t.push(o);
var i = I.InventoryModel.checkSaleIsWeaponSkin(t);
i.length > 0 ? p.default.showSaleShopItemListDialog({
callFunc: this.showTapEquip.bind(this),
strName: i,
reqData: {
saleArr: t
},
newNameStr: h.getText("6016379")
}) : this.showTapEquip();
}
};
e.prototype.showTapEquip = function() {
this.inhertEquipData.hasOwnProperty("uID") && a.InhertEquipModel.reqInhertEquip(this.curIndex);
};
e.prototype.onTipCallBack = function() {
p.default.show(h.getText(3769));
};
e.prototype.onSelectEquip = function() {
var t = this;
u.default.prefabs.load("shopUI/InheritanceSelectionUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
g.PopUpMgr.addPopUp(i, y.LayerMgr.popUpLayer, 1, !0);
i.addComponent("SelectEquipList").setDatas(t.selectEquipData);
});
};
e.prototype.onSelectEquipList = function() {
this.selectEquipData.hasOwnProperty("uID") ? u.default.prefabs.load("shopUI/InhertEquiUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
g.PopUpMgr.addPopUp(o, y.LayerMgr.popUpLayer, 1, !0);
o.addComponent("SelectEquipUI").setData();
}) : p.default.show(h.getText(3861));
};
e.prototype.onSelectSuccessCallBack = function(t, e) {
if (1 == e.selectType) {
this.resetEquipShowUI();
this.selectEquipData = e;
this.firstTxt.getComponent(cc.Label).string = "【" + l.PackageModel.getEquipOrItemName(this.selectEquipData) + "】";
this.firstTxt.color = cc.color(l.PackageModel.getItemLabelColor(this.selectEquipData));
} else if (2 == e.selectType) {
this.inhertEquipData = e;
this.showEquipPay();
this.secondTxt.getComponent(cc.Label).string = "【" + l.PackageModel.getEquipOrItemName(this.inhertEquipData) + "】";
this.secondTxt.color = cc.color(l.PackageModel.getItemLabelColor(this.inhertEquipData));
}
this.showEquipDescripText();
};
e.prototype.onSuccessInhertCallBack = function() {
this.resetEquipShowUI();
};
e.prototype.addEventListeners = function() {
f.MessageCenter.on(m.EvName.SELECT_EQUIP_EVENT, this.onSelectSuccessCallBack, this);
f.MessageCenter.on(m.EvName.SELECT_INHERT_EQUIP_EVENT, this.onSuccessInhertCallBack, this);
};
e.prototype.removeEventListeners = function() {
f.MessageCenter.off(m.EvName.SELECT_EQUIP_EVENT, this.onSelectSuccessCallBack, this);
f.MessageCenter.off(m.EvName.SELECT_INHERT_EQUIP_EVENT, this.onSuccessInhertCallBack, this);
};
return n([ b ], e);
}(r.UIComponent);
o.EquipInhert = C;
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
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EqUtils": void 0,
"../../../scripts/utils/EvName": void 0
} ],