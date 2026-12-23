EquipRestoreUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "50bff1M+SFLboFMZH1tNAOg", "EquipRestoreUI");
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
o.EquipRestoreUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/utils/EqUtils"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/core/events/MessageCenter"), h = t("../../../../scripts/utils/EvName"), u = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../../scripts/gui/uicomponents/Alert"), g = t("../../../../scripts/mgrs/BundleMgr"), m = t("../../../../scripts/mgrs/LayerMgr"), f = t("../../../../scripts/models/PackageModel"), y = t("../../../../scripts/models/vos/RoleBaseInfo"), v = t("../../../model3/DemonModel"), _ = t("../../../../scripts/models/InventoryModel"), M = t("../../../../scripts/models/InhertEquipModel"), C = t("../../../utils3/EvName3"), I = cc._decorator.ccclass, b = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.previewName = null;
e.previewDes = null;
e.cost = null;
e.btnSure = null;
e.selectEquipData = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("btnSelect/name").getComponent(cc.Label);
this.previewName = this.getPathByNode("previewName").getComponent(cc.Label);
this.previewDes = this.getPathByNode("scrollview/previewLayout/previewDes").getComponent(cc.Label);
this.cost = this.getPathByNode("cost").getComponent(cc.Label);
this.btnSure = this.getPathByNode("btnSure");
var e = this.getPathByNode("btnTip"), o = this.getPathByNode("btnSelect");
this.addButtonListen(o, this, this.onClickSelect);
this.addButtonListen(e, this, this.onClickTip);
this.addButtonListen(this.btnSure, this, this.onClickSure);
this.init();
};
e.prototype.init = function() {
this.selectEquipData = null;
this.nameLabel.string = "";
this.previewName.string = "";
this.previewDes.string = "";
this.cost.string = "";
this.btnSure.active = !1;
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(h.EvName.SELECT_EQUIP_EVENT, this.onSelectSuccessCallBack, this);
l.MessageCenter.on(C.EvName3.EQUIP_RESTORE_FINISH, this.onEquipRestoreFin, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(h.EvName.SELECT_EQUIP_EVENT, this.onSelectSuccessCallBack, this);
l.MessageCenter.off(C.EvName3.EQUIP_RESTORE_FINISH, this.onEquipRestoreFin, this);
};
e.prototype.onEquipRestoreFin = function() {
this.init();
};
e.prototype.setCost = function() {
var t = "", e = _.InventoryModel.getEquipCrystalsCopy(this.selectEquipData);
if (e) {
for (var o = {}, i = 0; i < e.length; i++) if (e[i] > 0) {
var s = v.DemonModel.getCrystalPriceCf(e[i]);
this.addCost(s.remove, o);
}
cc.js.isEmptyObject(o) || (t += p.getText(6015374) + this.getCostStr(o) + "\n");
}
t += p.getText(6015375);
var n = c.getItem(a.EqUtils.getEquipItemId(this.selectEquipData), "equip_punch").material.split("|");
for (i = 0; i < n.length; i++) {
var r = n[i].split(","), l = c.getItem(r[0], "item");
t = t + p.getText(l.Name) + " " + r[1];
}
this.cost.string = t;
};
e.prototype.getCostStr = function(t) {
var e = "", o = "";
for (var i in t) {
o = "";
var s = c.getItem(i, "item");
o = (o = p.getText(s.Name) + " ") + t[i].toString() + "/" + y.RoleBaseInfo.getItemNum(parseInt(i));
e += o += "  ";
}
return e;
};
e.prototype.addCost = function(t, e) {
for (var o = t.split("|"), i = 0; i < o.length; i++) {
var s = o[i].split(",");
e[s[0]] ? e[s[0]] += parseInt(s[1]) : e[s[0]] = parseInt(s[1]);
}
};
e.prototype.setPreviewDemonDes = function() {
for (var t = c.getItem(a.EqUtils.getEquipItemId(this.selectEquipData), "equip_punch"), e = (p.getText(6013322), 
t.data.split("|")), o = {}, i = 0; i < e.length; i++) {
var s = e[i].split(",");
o[s[0]] = (o[s[0]] ? o[s[0]] : 0) + parseInt(s[1]);
}
o = a.EqUtils.chaosAttrSplit(o);
for (var n in o) a.EqUtils.getAttrute(parseInt(n), parseInt(o[n]));
p.getText(6013323).replace(/\[1\]/g, t.gem.split("|").length);
};
e.prototype.onSelectSuccessCallBack = function(t, e) {
this.cost.string = "";
this.selectEquipData = e;
this.nameLabel.string = "【" + f.PackageModel.getEquipOrItemName(this.selectEquipData) + "】";
this.nameLabel.node.color = cc.color(f.PackageModel.getItemLabelColor(this.selectEquipData));
this.previewName.string = this.getEquipProtoName(this.selectEquipData);
this.previewDes.string = a.EqUtils.getInhertEqItemDesFunc(this.selectEquipData);
this.setPreviewDemonDes();
this.setCost();
this.btnSure.active = !0;
};
e.prototype.getEquipProtoName = function(t) {
var e = c.getItem(t.itemId, "item"), o = "";
if (!e) {
cc.log("ID为" + t.itemId + "的物品丢失数据");
t.hasOwnProperty("itemId") || cc.log("啊？没有ID的嘛？？？");
}
if (2 == e.Type || 21 == e.Type) o += p.getText(e.Name); else if (1 == e.Type) if (M.InhertEquipModel.allInhertEquips.hasOwnProperty(t.uID)) {
var i = M.InhertEquipModel.allInhertEquips[t.uID], s = c.getItem(i, "item");
o += p.getText(s.Name);
o += _.InventoryModel.getEqQuality(t.numAttr);
e.name_add && (o = o + "[" + p.getText(e.name_add) + "]");
} else {
o += p.getText(e.Name);
o += _.InventoryModel.getEqQuality(t.numAttr);
} else 25 == e.Type && (o = _.InventoryModel.getCrystalName(t.uID));
return o;
};
e.prototype.onClickSelect = function() {
g.default.prefabs.load("shopUI/InheritanceSelectionUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
u.PopUpMgr.addPopUp(o, m.LayerMgr.popUpLayer, 1, !0);
o.addComponent("SelectDemonEqList").setDatas();
});
};
e.prototype.onClickTip = function() {
d.default.show(p.getText(6013319));
};
e.prototype.onClickSure = function() {
var t = this, e = _.InventoryModel.getEquipCrystalsCopy(this.selectEquipData);
if (e) {
for (var o = {}, i = 0; i < e.length; i++) if (e[i] > 0) {
var s = v.DemonModel.getCrystalPriceCf(e[i]);
this.addCost(s.remove, o);
}
var n = "";
for (var r in o) if (y.RoleBaseInfo.getItemNum(parseInt(r)) < parseInt(o[r])) {
var l = c.getItem(r, "item");
n.length > 0 && (n += "、");
n += p.getText(l.Name);
}
if (n.length > 0) {
d.default.show(p.getText(6015377).replace(/\[1\]/, n));
return;
}
}
var h = c.getItem(a.EqUtils.getEquipItemId(this.selectEquipData), "equip_punch").material.split("|"), u = "";
for (i = 0; i < h.length; i++) {
var g = h[i].split(","), m = c.getItem(g[0], "item");
u = u + g[1] + p.getText(m.Name);
i != h.length - 1 && (u += "、");
}
var M = p.getText(6015376).replace(/\[1\]/g, f.PackageModel.getEquipOrItemName(this.selectEquipData)).replace(/\[2\]/, u);
M = M.replace(/\[2\]/g, f.PackageModel.getEquipOrItemName(this.selectEquipData));
d.default.show(M, [ {
flag: 0,
name: p.getText("332")
}, {
flag: 1,
name: p.getText("333")
} ], function(e) {
0 == e && v.DemonModel.reqEquipRestore(parseInt(t.selectEquipData.uID));
});
};
return n([ I ], e);
}(r.UIComponent);
o.EquipRestoreUI = b;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/models/InhertEquipModel": void 0,
"../../../../scripts/models/InventoryModel": void 0,
"../../../../scripts/models/PackageModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EqUtils": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/DemonModel": "DemonModel",
"../../../utils3/EvName3": "EvName3"
} ],