EquipDemonUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "81fa5kLSPxDMqM8threyym1", "EquipDemonUI");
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
o.EquipDemonUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/utils/EqUtils"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/core/events/MessageCenter"), h = t("../../../../scripts/utils/EvName"), u = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../../scripts/gui/uicomponents/Alert"), g = t("../../../../scripts/mgrs/BundleMgr"), m = t("../../../../scripts/mgrs/LayerMgr"), f = t("../../../../scripts/models/PackageModel"), y = t("../../../../scripts/models/vos/RoleBaseInfo"), v = t("../../../model3/DemonModel"), _ = cc._decorator, M = _.ccclass, C = _.property, I = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/demon/EquipDemonUI";
e.btnTip = null;
e.btnSelect = null;
e.nameLabel = null;
e.previewName = null;
e.previewDes = null;
e.previewDemonDes = null;
e.cost = null;
e.btnSure = null;
e.selectEquipData = {};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.btnTip = this.getPathByNode("btnTip");
this.nameLabel = this.getPathByNode("btnSelect/frame3/name").getComponent(cc.Label);
this.previewName = this.getPathByNode("previewName").getComponent(cc.Label);
this.previewDes = this.getPathByNode("scrollview/previewLayout/previewDes").getComponent(cc.Label);
this.previewDemonDes = this.getPathByNode("scrollview/previewLayout/previewDemonDes").getComponent(cc.Label);
this.cost = this.getPathByNode("cost").getComponent(cc.Label);
this.addButtonListen(this.btnSelect, this, this.onClickSelect);
this.addButtonListen(this.btnTip, this, this.onClickTip);
this.addButtonListen(this.btnSure, this, this.onClickSure);
this.init();
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(h.EvName.SELECT_EQUIP_EVENT, this.onSelectSuccessCallBack, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(h.EvName.SELECT_EQUIP_EVENT, this.onSelectSuccessCallBack, this);
};
e.prototype.setCost = function() {
for (var t = c.getItem(a.EqUtils.getEquipItemId(this.selectEquipData), "equip_punch").material.split("|"), e = "", o = 0; o < t.length; o++) {
var i = t[o].split(","), s = c.getItem(i[0], "item");
e = e + p.getText(s.Name) + " " + i[1] + "/" + y.RoleBaseInfo.getItemNum(i[0]) + " ";
}
this.cost.string = p.getText(6013324) + e;
};
e.prototype.setPreviewDemonDes = function() {
for (var t = c.getItem(a.EqUtils.getEquipItemId(this.selectEquipData), "equip_punch"), e = p.getText(6013322) + "\n", o = t.data.split("|"), i = {}, s = 0; s < o.length; s++) {
var n = o[s].split(",");
i[n[0]] = (i[n[0]] ? i[n[0]] : 0) + parseInt(n[1]);
}
i = a.EqUtils.chaosAttrSplit(i);
for (var r in i) e += a.EqUtils.getAttrute(parseInt(r), parseInt(i[r]));
e += "\n";
e += p.getText(6013323).replace(/\[1\]/g, t.gem.split("|").length);
this.previewDemonDes.string = e;
};
e.prototype.onSelectSuccessCallBack = function(t, e) {
this.cost.string = "";
this.selectEquipData = e;
this.nameLabel.string = "【" + f.PackageModel.getEquipOrItemName(this.selectEquipData) + "】";
this.nameLabel.node.color = cc.color(f.PackageModel.getItemLabelColor(this.selectEquipData));
var o = c.getItem(a.EqUtils.getEquipItemId(this.selectEquipData), "equip_punch");
this.previewName.string = p.getText(o.des) + "·" + f.PackageModel.getEquipOrItemName(this.selectEquipData);
this.previewDes.string = a.EqUtils.getInhertEqItemDesFunc(this.selectEquipData);
this.setPreviewDemonDes();
this.setCost();
this.btnSure.active = !0;
};
e.prototype.onClickSelect = function() {
g.default.prefabs.load("shopUI/InheritanceSelectionUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
u.PopUpMgr.addPopUp(o, m.LayerMgr.popUpLayer, 1, !0);
o.addComponent("EquipDemonSelectUI").setDatas();
});
};
e.prototype.init = function() {
this.nameLabel.string = "";
this.previewName.string = "";
this.previewDes.string = "";
this.previewDemonDes.string = "";
this.cost.string = "";
this.btnSure.active = !1;
};
e.prototype.onClickTip = function() {
d.default.show(p.getText(6013319));
};
e.prototype.onClickSure = function() {
for (var t = this, e = c.getItem(a.EqUtils.getEquipItemId(this.selectEquipData), "equip_punch").material.split("|"), o = "", i = 0; i < e.length; i++) {
var s = e[i].split(","), n = c.getItem(s[0], "item");
o = o + s[1] + p.getText(n.Name);
i != e.length - 1 && (o += "、");
if (y.RoleBaseInfo.getItemNum(parseInt(s[0])) < parseInt(s[1])) {
d.default.show(p.getText(1455));
return;
}
}
var r = p.getText(6013325).replace(/\[1\]/g, o);
r = r.replace(/\[2\]/g, f.PackageModel.getEquipOrItemName(this.selectEquipData));
d.default.show(r, [ {
flag: 0,
name: p.getText("332")
}, {
flag: 1,
name: p.getText("333")
} ], function(e) {
0 == e && v.DemonModel.equipPunch(parseInt(t.selectEquipData.uID));
});
};
n([ C(cc.Node) ], e.prototype, "btnTip", void 0);
n([ C(cc.Node) ], e.prototype, "btnSelect", void 0);
n([ C(cc.Node) ], e.prototype, "btnSure", void 0);
return n([ M ], e);
}(r.UIComponent);
o.EquipDemonUI = I;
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
"../../../../scripts/models/PackageModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EqUtils": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/DemonModel": "DemonModel"
} ],