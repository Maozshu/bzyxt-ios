UpgradePackageEquipLayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "82e5754CM9B+Jg4G60TRgrf", "UpgradePackageEquipLayer");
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
o.UpgradePackageEquipLayer = void 0;
var r = t("../../../scripts/gui/uicomponents/Alert"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/models/PackageModel"), h = t("../../../scripts/models/InventoryModel"), d = t("../../../scripts/models/InhertEquipModel"), u = t("../../../scripts/utils/EqUtils"), g = t("../../../scripts/models/vos/RoleBaseInfo"), f = t("../../../scripts/models/UpgradeEquipModel"), m = t("../../../scripts/core/events/MessageCenter"), v = t("../../../scripts/utils/EvName"), y = t("../../../scripts/models/StoreModel"), I = cc._decorator, b = I.ccclass, C = (I.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/EquipmentUpgrade2";
e.upgradeBtn = null;
e.tipsBtn = null;
e.equipBeforeText = null;
e.equipAfterText = null;
e.materialTitle = null;
e.equipUpdata = null;
e.itemData = null;
e.curEntry = null;
e.curPackageEquip = null;
e.curEquipProperty = null;
e.gradeEntry = null;
e.gradePackageEquip = null;
e.gradeEquipProperty = null;
e.insufficientMaterial = !1;
e.insufficientMoney = !1;
e.isIhertEquip = !1;
e.eqbeforeName = " ";
e.eqafterName = " ";
e.qualityStr = " ";
e.inhertName = " ";
e.materialText = " ";
e.equipName = "";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.upgradeBtn = this.getPathByNode("sprite/sprite2/okBtn");
this.addButtonListen(this.upgradeBtn, this, this.onUpgradeEquip);
this.tipsBtn = this.getPathByNode("sprite/buttonTip");
this.addButtonListen(this.tipsBtn, this, this.onOpenTipsUi);
this.materialTitle = this.getPathByNode("sprite/sprite2/label31");
this.equipBeforeText = this.getPathByNode("sprite/label1/label2");
this.equipBeforeText.getComponent(cc.Label).string = " ";
this.equipAfterText = this.getPathByNode("sprite/label2/label2");
this.equipAfterText.getComponent(cc.Label).string = " ";
this.curEntry = this.getPathByNode("sprite/scrollow/view/content/entrylabel1");
this.curPackageEquip = this.getPathByNode("sprite/scrollow/view/content/equiplabel1");
this.curEquipProperty = this.getPathByNode("sprite/scrollow/view/content/suitlabel1");
this.curEquipProperty.getComponent(cc.RichText).string = " ";
this.gradeEntry = this.getPathByNode("sprite/scrollow/view/content/entrylabel2");
this.gradePackageEquip = this.getPathByNode("sprite/scrollow/view/content/equiplabel2");
this.gradeEquipProperty = this.getPathByNode("sprite/scrollow/view/content/suitlabel2");
this.gradeEquipProperty.getComponent(cc.RichText).string = " ";
};
e.prototype.start = function() {
this.itemData = this.data;
this.curEntry.getComponent(cc.Label).string = c.getText(7891) + "     " + c.getText(363);
this.gradeEntry.getComponent(cc.Label).string = c.getText(7891) + "     " + c.getText(363);
this.showEquipBeforName(this.itemData.obj);
this.showEquipBeforeData(this.itemData.obj);
};
e.prototype.addEventListeners = function() {
m.MessageCenter.on(v.EvName.UPGRADE_EQUIP_SUCCESS, this.onUpgradeEquipSuccess, this);
};
e.prototype.removeEventListeners = function() {
m.MessageCenter.off(v.EvName.UPGRADE_EQUIP_SUCCESS, this.onUpgradeEquipSuccess, this);
};
e.prototype.onOpenTipsUi = function() {
r.default.show(c.getText("7893"));
};
e.prototype.showEquipBeforName = function(t) {
var e = l.getItem(t.itemId, "item");
this.inhertName = "[" + c.getText(e.name_add) + "]";
this.eqbeforeName = p.PackageModel.getEquipOrItemName(t);
this.equipBeforeText.getComponent(cc.Label).string = this.eqbeforeName;
};
e.prototype.showEquipBeforeData = function(t) {
if (d.InhertEquipModel.allInhertEquips.hasOwnProperty(t.uID)) var e = d.InhertEquipModel.allInhertEquips[t.uID], o = l.getItem(e, "item"); else o = l.getItem(t.itemId, "item");
var i = l.getItem(o.Effect, "suit");
if (o.BuffSet > 0) {
var s = l.getItem(o.BuffSet, "skill");
this.curEntry.getComponent(cc.Label).string = c.getText(7891) + "   " + c.getText(s.Name);
}
var n = " ";
if (i) {
n = u.EqUtils.getSuitEquipEffectDestr(o.ID);
this.curPackageEquip.getComponent(cc.Label).string = c.getText(7892) + "   【" + c.getText(i.name) + "】";
}
this.curEquipProperty.getComponent(cc.RichText).string = n;
if (d.InhertEquipModel.allInhertEquips.hasOwnProperty(t.uID)) {
this.isIhertEquip = !0;
var r = d.InhertEquipModel.allInhertEquips[t.uID];
this.equipUpdata = l.getItem(r, "equip_up");
} else {
this.isIhertEquip = !1;
this.equipUpdata = l.getItem(t.itemId, "equip_up");
}
var a = l.getItem(this.equipUpdata.item, "item");
i = l.getItem(a.Effect, "suit");
if (a.BuffSet > 0) {
s = l.getItem(a.BuffSet, "skill");
this.gradeEntry.getComponent(cc.Label).string = c.getText(7891) + "   " + c.getText(s.Name);
}
n = " ";
if (i) {
n = u.EqUtils.getSuitEquipEffectDestr(a.ID);
this.gradePackageEquip.getComponent(cc.Label).string = c.getText(7892) + "   【" + c.getText(i.name) + "】";
}
this.eqafterName = c.getText(a.Name);
this.qualityStr = h.InventoryModel.getEqQuality(t.numAttr);
this.gradeEquipProperty.getComponent(cc.RichText).string = n;
this.showUpgradMaterial();
this.showEquipAfterName();
};
e.prototype.showEquipAfterName = function() {
var t;
t = this.isIhertEquip ? this.eqafterName + this.qualityStr + this.inhertName : this.eqafterName + this.qualityStr;
this.equipAfterText.getComponent(cc.Label).string = t;
this.equipName = t;
};
e.prototype.showUpgradMaterial = function() {
this.materialText = "";
for (var t = "", e = 0, o = 0; o < 6; o++) {
var i;
if ((i = this.equipUpdata["num" + (o + 1)]) > 0) {
var s = l.getItem(this.equipUpdata["material" + (o + 1)], "item");
i > g.RoleBaseInfo.getItemNum(s.ID) && (this.insufficientMaterial = !0);
t += ++e > 1 && e % 2 == 0 ? c.getText(s.Name) + "  " + i + "/" + g.RoleBaseInfo.getItemNum(s.ID) + "\n" : c.getText(s.Name) + "  " + i + "/" + g.RoleBaseInfo.getItemNum(s.ID) + "  ";
this.materialText += i + c.getText(s.Name) + ",";
}
}
this.materialTitle.getComponent(cc.Label).string = t;
};
e.prototype.showMoneyText = function() {
this.equipUpdata.num1 - g.RoleBaseInfo.gold > 0 ? this.insufficientMoney = !0 : this.insufficientMoney = !1;
};
e.prototype.onUpgradeEquip = function() {
var t = [], e = this.itemData.obj, o = [ 2, e.uID, e.numbers ];
t.push(o);
var i = h.InventoryModel.checkSaleIsWeaponSkin(t);
i.length > 0 ? r.default.showSaleShopItemListDialog({
callFunc: this.equipUpgradeCall.bind(this),
strName: i,
reqData: {
saleArr: t
},
newNameStr: c.getText("6016378")
}) : this.equipUpgradeCall();
};
e.prototype.equipUpgradeCall = function() {
var t = c.getText("4686").replace(/\[1\]/, this.materialText);
t = (t = t.replace(/\[2\]/, this.eqbeforeName)).replace(/\[3\]/, this.equipName);
this.showMoneyText();
this.checkIsUpgrade() && this.isStartUpgradeEquip(t);
};
e.prototype.isStartUpgradeEquip = function(t) {
var e = this;
r.default.show(t, [ {
flag: 0,
name: c.getText("332")
}, {
flag: 1,
name: c.getText("333")
} ], function(t) {
0 == t && f.UpgradeEquipModel.requestEquipSuitsUpgrade(e.itemData.obj.uID);
}.bind(this));
};
e.prototype.checkIsUpgrade = function() {
if (this.insufficientMoney) {
r.default.show(c.getText(535), [ {
flag: 0,
name: c.getText(10839)
}, {
flag: 1,
name: c.getText(10840)
} ], function(t) {
0 == t && y.StoreModel.reqStoreList();
}, "", !1);
return !1;
}
if (this.insufficientMaterial) {
r.default.show(c.getText("4844"));
return !1;
}
return !0;
};
e.prototype.onUpgradeEquipSuccess = function() {
m.MessageCenter.dispatch(v.EvName.REFRESH_UPGRADE_EQUIP_LIST_UI);
m.MessageCenter.dispatch(v.EvName.COMUI_BG_CLOSE);
r.default.show(c.getText("4687"));
};
return n([ b ], e);
}(a.UIComponent));
o.UpgradePackageEquipLayer = C;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/InhertEquipModel": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/PackageModel": void 0,
"../../../scripts/models/StoreModel": void 0,
"../../../scripts/models/UpgradeEquipModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EqUtils": void 0,
"../../../scripts/utils/EvName": void 0
} ],