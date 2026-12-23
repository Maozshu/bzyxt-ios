UpgradeEquipLayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c5cae1Mc05MCZmbrqe4CGDM", "UpgradeEquipLayer");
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
o.UpgradeEquipLayer = void 0;
var r = t("../../../scripts/gui/uicomponents/Alert"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/models/PackageModel"), h = t("../../../scripts/utils/EvName"), d = t("../../../scripts/core/events/MessageCenter"), u = t("../../../scripts/models/InventoryModel"), g = t("../../../scripts/utils/EqUtils"), f = t("../../../scripts/models/InhertEquipModel"), m = t("../../../scripts/models/vos/RoleBaseInfo"), v = t("../../../scripts/models/UpgradeEquipModel"), y = t("../../../scripts/models/StoreModel"), I = t("../../../scripts/core/ui/mgrs/PopUpMgr"), b = t("../../../scripts/mgrs/BundleMgr"), C = t("../../../scripts/mgrs/LayerMgr"), _ = cc._decorator, M = _.ccclass, B = (_.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/EquipmentUpgrade";
e.upgradeBtn = null;
e.tipsBtn = null;
e.equipBeforeNode = null;
e.equipAfterNode = null;
e.equipBeforeText = null;
e.equipAfterText = null;
e.materialTitle = null;
e.glodTitle = null;
e.equipUpdata = null;
e.itemData = null;
e.isSelectFirst = !0;
e.insufficientMaterial = !1;
e.insufficientMoney = !1;
e.isIhertEquip = !1;
e.beforeInterEquip = !1;
e.eqbeforeName = " ";
e.eqafterName = " ";
e.qualityStr = " ";
e.inhertName = " ";
e.materialText = " ";
e.inhertPropertyName = " ";
e.moneyStr = "";
e.equipName = "";
e.checkBoxs = [];
e.checkTexts = [];
e.equipUpTexts = [];
e.attrTypes = [];
e.attList = [];
e.attrsMap = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.upgradeBtn = this.getPathByNode("sprite/sprite2/okBtn");
this.addButtonListen(this.upgradeBtn, this, this.onUpgradeEquip);
this.tipsBtn = this.getPathByNode("sprite/buttonTip");
this.addButtonListen(this.tipsBtn, this, this.onOpenTipsUi);
this.equipBeforeNode = this.getPathByNode("sprite/label1");
this.equipAfterNode = this.getPathByNode("sprite/label2");
this.addButtonListen(this.equipBeforeNode, this, this.onClickEquipBeforeBtn);
this.addButtonListen(this.equipAfterNode, this, this.onClickEquipAfterBtn);
this.materialTitle = this.getPathByNode("sprite/sprite2/label41");
this.glodTitle = this.getPathByNode("sprite/sprite2/label31");
this.equipBeforeText = this.getPathByNode("sprite/label1/label2");
this.equipBeforeText.getComponent(cc.Label).string = " ";
this.equipAfterText = this.getPathByNode("sprite/label2/label2");
this.equipAfterText.getComponent(cc.Label).string = " ";
for (var e = 1; e < 6; e++) {
var o = this.getPathByNode("sprite/scrollow/view/content/toggle" + e);
o.getComponent(cc.Toggle).isChecked = !1;
this.addButtonListen(o, this, this.onCheckBoxClick, e - 1, 0);
this.checkBoxs.push(o);
var i = this.getPathByNode("sprite/scrollow/view/content/toggle" + e + "/llabel" + (5 + e));
i.getComponent(cc.Label).string = " ";
this.checkTexts.push(i);
var s = this.getPathByNode("sprite/scrollow/view/content/toggle" + e + "/rlabel" + (5 + e));
s.getComponent(cc.Label).string = " ";
this.equipUpTexts.push(s);
}
var n = this.getPathByNode("sprite/scrollow/view/content/toggle6");
n.getComponent(cc.Toggle).isChecked = !1;
n.active = !1;
this.addButtonListen(n, this, this.onCheckBoxClick1, 5, 0);
this.checkBoxs.push(n);
var r = this.getPathByNode("sprite/scrollow/view/content/toggle6/llabel11");
r.getComponent(cc.Label).string = " ";
this.checkTexts.push(r);
var a = this.getPathByNode("sprite/scrollow/view/content/toggle6/rlabel11");
a.getComponent(cc.Label).string = " ";
this.equipUpTexts.push(a);
};
e.prototype.start = function() {
this.itemData = this.data;
this.showEquipBeforName(this.itemData.obj);
this.showEquipBeforeData(this.itemData.obj);
};
e.prototype.addEventListeners = function() {
d.MessageCenter.on(h.EvName.UPGRADE_EQUIP_SUCCESS, this.onUpgradeEquipSuccess, this);
};
e.prototype.removeEventListeners = function() {
d.MessageCenter.off(h.EvName.UPGRADE_EQUIP_SUCCESS, this.onUpgradeEquipSuccess, this);
};
e.prototype.onOpenTipsUi = function() {
r.default.show(c.getText("4689"));
};
e.prototype.onClickEquipBeforeBtn = function() {
var t = this.itemData.obj;
f.InhertEquipModel.allInhertEquips.hasOwnProperty(t.uID) && (this.beforeInterEquip = !0);
r.default.show(g.EqUtils.getUpgradeDes(t, this.beforeInterEquip));
};
e.prototype.onClickEquipAfterBtn = function() {
var t = this.itemData.obj, e = l.getItem(t.itemId, "equip_up"), o = l.getItem(e.item, "item"), i = g.EqUtils.parseUpEq(t.uID, o), s = g.EqUtils.equipChangeNormalEq(t.uID, i);
r.default.show(g.EqUtils.getUpgradeDes(s, this.isIhertEquip));
};
e.prototype.showEquipBeforName = function(t) {
this.eqbeforeName = p.PackageModel.getEquipOrItemName(t);
this.equipBeforeText.getComponent(cc.Label).string = this.eqbeforeName;
};
e.prototype.showEquipAfterName = function() {
var t;
t = this.isIhertEquip ? this.inhertPropertyName + this.qualityStr + this.inhertName : this.eqafterName + this.qualityStr;
this.equipAfterText.getComponent(cc.Label).string = t;
this.equipName = t;
};
e.prototype.showEquipBeforeData = function(t) {
var e = u.InventoryModel.equipmentDic;
this.attList = [];
this.attrsMap = e[t.uID].attrs;
var o = g.EqUtils.getSType2Bonus(e[t.uID]);
for (var i in o) this.attList.push(i);
this.attList.sort(function(t, e) {
var o = g.EqUtils.getRdAttrType(t), i = g.EqUtils.getRdAttrType(e);
return o.Quality < i.Quality ? -1 : o.Quality < i.Quality ? 1 : o < i ? -1 : 1;
});
for (var s = 0; s < 5; s++) if (s < this.attList.length) {
var n = this.attList[s];
this.checkTexts[s].getComponent(cc.Label).string = g.EqUtils.getRandEquipAttValue(n, o[n], e[t.uID], this.attrsMap[n]);
this.equipUpTexts[s].getComponent(cc.Label).string = c.getText(9679);
}
this.equipUpdata = l.getItem(t.itemId, "equip_up");
var r = l.getItem(this.equipUpdata.item, "item");
this.eqafterName = c.getText(r.Name);
this.qualityStr = u.InventoryModel.getEqQuality(t.numAttr);
if (f.InhertEquipModel.allInhertEquips.hasOwnProperty(t.uID)) {
var a = f.InhertEquipModel.allInhertEquips[t.uID], p = l.getItem(a, "item"), h = c.getText(p.Name);
this.checkTexts[5].getComponent(cc.Label).string = h;
this.checkTexts[5].active = !0;
this.checkBoxs[5].active = !0;
this.equipUpTexts[5].getComponent(cc.Label).string = c.getText(363);
this.equipUpTexts[5].active = !0;
this.inhertName = "[" + c.getText(r.name_add) + "]";
}
this.glodTitle.getComponent(cc.Label).string = c.getText(506) + "  0/" + m.RoleBaseInfo.gold;
this.showUpgradMaterial();
this.showEquipAfterName();
};
e.prototype.showUpgradMaterial = function() {
this.materialText = "";
for (var t = "", e = 0, o = 0; o < 6; o++) {
var i;
if ((i = this.equipUpdata["num" + (o + 1)]) > 0) {
var s = l.getItem(this.equipUpdata["material" + (o + 1)], "item");
i > m.RoleBaseInfo.getItemNotEquipNum(s.ID) && (this.insufficientMaterial = !0);
t += ++e > 1 && e % 2 == 0 ? c.getText(s.Name) + "  " + i + "/" + m.RoleBaseInfo.getItemNotEquipNum(s.ID) + "\n" : c.getText(s.Name) + "  " + i + "/" + m.RoleBaseInfo.getItemNotEquipNum(s.ID) + "  ";
this.materialText += i + c.getText(s.Name) + ",";
}
}
this.materialTitle.getComponent(cc.Label).string = t;
};
e.prototype.showMoneyText = function(t) {
var e = 0, o = v.UpgradeEquipModel.getSType2Bonus(t);
if (this.isIhertEquip) {
var i = l.getItem(12, "equip_uppay");
e += parseInt(i.gold);
}
for (var s = 0; s < t.length; s++) {
i = l.getItem(o[s], "equip_uppay");
0 == this.data.equipType ? e += 2 * parseInt(i.gold) : e += parseInt(i.gold);
}
this.glodTitle.getComponent(cc.Label).string = c.getText(506) + "  " + e + "/" + m.RoleBaseInfo.gold;
this.glodTitle.active = !0;
this.moneyStr = e + c.getText(506) + ",";
e - m.RoleBaseInfo.gold > 0 ? this.insufficientMoney = !0 : this.insufficientMoney = !1;
0 == e && (this.moneyStr = "");
};
e.prototype.onCheckBoxClick = function(t) {
var e = parseInt(t.node.tag1);
this.checkSelectFirstOpen();
if (0 == t.isChecked) {
this.equipUpTexts[e].getComponent(cc.Label).string = c.getText(9679);
for (var o = 0; o < this.attrTypes.length; o++) if (this.attrTypes[o] == this.attList[e]) {
this.attrTypes.splice(o, 1);
break;
}
} else {
this.attrTypes.push(this.attList[e]);
var i = {}, s = this.attList[e];
for (o = 0; o < this.attrTypes.length; o++) i[this.attrTypes[o]] = this.attrsMap[this.attrTypes[o]];
var n = {
attrs: i,
itemID: this.equipUpdata.item,
numAttr: this.itemData.obj.numAttr
}, r = g.EqUtils.getSType2Bonus(n);
this.equipUpTexts[e].getComponent(cc.Label).string = g.EqUtils.getRandEquipAttValue(s, r[s], n, this.attrsMap[s]);
}
this.showMoneyText(this.attrTypes);
this.showEquipAfterName();
};
e.prototype.onCheckBoxClick1 = function(t) {
this.checkSelectFirstOpen();
if (1 == t.isChecked) {
this.equipUpTexts[5].getComponent(cc.Label).string = c.getText(363);
this.isIhertEquip = !1;
this.inhertPropertyName = "";
} else {
this.equipUpTexts[5].getComponent(cc.Label).string = this.checkTexts[5].getComponent(cc.Label).string;
this.isIhertEquip = !0;
this.inhertPropertyName = this.checkTexts[5].getComponent(cc.Label).string;
}
this.showMoneyText(this.attrTypes);
this.showEquipAfterName();
};
e.prototype.checkSelectFirstOpen = function() {
if (this.isSelectFirst) {
r.default.show(c.getText("4685"));
this.isSelectFirst = !1;
}
};
e.prototype.onUpgradeEquip = function() {
var t = this, e = c.getText("4686").replace(/\[1\]/, this.moneyStr + this.materialText);
e = (e = e.replace(/\[2\]/, this.eqbeforeName)).replace(/\[3\]/, this.equipName);
if (this.checkIsUpgrade()) if (f.InhertEquipModel.allInhertEquips.hasOwnProperty(this.data.obj.uID)) if (this.isIhertEquip) this.isStartUpgradeEquip(e); else {
var o = this;
b.default.prefabs.load("comUI/PromptUI", cc.Prefab, function(i, s) {
var n = cc.instantiate(s);
I.PopUpMgr.addPopUp(n, C.LayerMgr.popUpLayer);
var r = n.addComponent("PromptUI");
r.setData(c.getText(7883), !0, null, function() {
o.isStartUpgradeEquip(e);
}.bind(t));
r.setClickTime();
});
} else this.isStartUpgradeEquip(e);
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
if (0 == t) {
var o = v.UpgradeEquipModel.getCommonBonus(e.attrTypes), i = [];
for (var s in o) i.push(o[s]);
e.isIhertEquip && i.push(100);
v.UpgradeEquipModel.requestUpgradeEquip(e.itemData.obj.uID, i);
}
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
d.MessageCenter.dispatch(h.EvName.REFRESH_UPGRADE_EQUIP_LIST_UI);
d.MessageCenter.dispatch(h.EvName.COMUI_BG_CLOSE);
r.default.show(c.getText("4687"));
};
return n([ M ], e);
}(a.UIComponent));
o.UpgradeEquipLayer = B;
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
"../../../scripts/models/StoreModel": void 0,
"../../../scripts/models/UpgradeEquipModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EqUtils": void 0,
"../../../scripts/utils/EvName": void 0
} ],