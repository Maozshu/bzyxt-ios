CrystalInlayUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "425d6/jkC5IPrmplPJUE8dr", "CrystalInlayUI");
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
o.CrystalInlayUI = void 0;
var r = t("../../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../../scripts/gui/uicomponents/Alert"), c = t("../../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../../scripts/mgrs/BundleMgr"), l = t("../../../../../scripts/mgrs/LayerMgr"), h = t("../../../../../scripts/core/events/MessageCenter"), u = t("../../../../../scripts/utils/EvName"), d = t("../../../../../scripts/models/PackageModel"), g = t("../../../../../scripts/gameconfigs/CFMgr"), m = t("../../../../../scripts/gameconfigs/LangMgr"), f = t("../../../../model3/DemonModel"), y = t("../../../../../scripts/models/vos/RoleBaseInfo"), v = t("../../../../../scripts/utils/EqUtils"), _ = t("../../../../utils3/EvName3"), M = cc._decorator, C = M.ccclass, I = M.property, b = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/demon/crystalInlay/CrystalInlayUI";
e.btnTip = null;
e.btnSelect = null;
e.nameLabel = null;
e.effdes = null;
e.content = null;
e.item = null;
e.costDes = null;
e.cost = null;
e.btnSure = null;
e.equipInfo = {};
e.equipCrystalIds = [ 0, 0, 0 ];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.nameLabel = this.getPathByNode("btnSelect/name").getComponent(cc.Label);
this.effdes = this.getPathByNode("effdes").getComponent(cc.Label);
this.costDes = this.getPathByNode("costDes").getComponent(cc.Label);
this.cost = this.getPathByNode("cost").getComponent(cc.Label);
this.addButtonListen(this.btnTip, this, this.onClickTip);
this.addButtonListen(this.btnSelect, this, this.onClickSelect);
this.addButtonListen(this.btnSure, this, this.onClickSure);
this.resetCos();
if (this.data) {
f.DemonModel.setUIData(this.data);
this.onSelect();
} else {
this.nameLabel.string = "";
this.effdes.node.active = !1;
}
};
e.prototype.resetCos = function() {
this.cost.string = "";
this.btnSure.active = !1;
this.costDes.node.active = !1;
};
e.prototype.onSelect = function() {
this.nameLabel.string = d.PackageModel.getEquipOrItemName(f.DemonModel.equipInfo);
this.effdes.node.active = !0;
this.loadItems();
this.resetCos();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(u.EvName.SELECT_EQUIP_EVENT, this.onSelectSuccessCallBack, this);
h.MessageCenter.on(_.EvName3.CLOSE_SELECT_CRYSTAL, this.onCloseSelectCrystal, this);
h.MessageCenter.on(_.EvName3.GEM_INLAY_FINISH, this.onInlayFinish, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(u.EvName.SELECT_EQUIP_EVENT, this.onSelectSuccessCallBack, this);
h.MessageCenter.off(_.EvName3.CLOSE_SELECT_CRYSTAL, this.onCloseSelectCrystal, this);
h.MessageCenter.off(_.EvName3.GEM_INLAY_FINISH, this.onInlayFinish, this);
};
e.prototype.onInlayFinish = function() {
this.onSelect();
};
e.prototype.addCost = function(t, e) {
for (var o = t.split("|"), i = 0; i < o.length; i++) if (o[i] && "0" != o[i]) {
var s = o[i].split(",");
e[s[0]] ? e[s[0]] += parseInt(s[1]) : e[s[0]] = parseInt(s[1]);
}
};
e.prototype.getCost = function() {
for (var t = {}, e = f.DemonModel.previousCrystalIds, o = f.DemonModel.nowCrystalIds, i = 0; i < e.length; i++) if (e[i] != o[i]) if (0 == e[i] && 0 != o[i]) {
var s = f.DemonModel.getCrystalPriceCf(o[i]);
this.addCost(s.inlay, t);
} else if (0 != e[i] && 0 == o[i]) {
var n = f.DemonModel.getCrystalPriceCf(e[i]);
this.addCost(n.remove, t);
} else if (0 != e[i] && 0 != o[i]) {
n = f.DemonModel.getCrystalPriceCf(e[i]), s = f.DemonModel.getCrystalPriceCf(o[i]);
this.addCost(n ? n.remove : "0", t);
this.addCost(s.inlay, t);
}
return t;
};
e.prototype.checkDifference = function() {
for (var t = f.DemonModel.previousCrystalIds, e = f.DemonModel.nowCrystalIds, o = !1, i = 0; i < t.length; i++) t[i] != e[i] && (o = !0);
return o;
};
e.prototype.getCostStr = function(t) {
var e = "", o = "";
if (cc.js.isEmptyObject(t)) e = m.getText(363); else for (var i in t) {
o = "";
var s = g.getItem(i, "item");
o = (o = m.getText(s.Name) + " ") + t[i].toString() + "/" + y.RoleBaseInfo.getItemNum(parseInt(i));
e += o += "\n";
}
return e;
};
e.prototype.refreshCostAndBtnSure = function() {
var t = this.getCost(), e = "";
if (this.checkDifference()) {
this.costDes.node.active = !0;
e = this.getCostStr(t);
this.btnSure.active = !0;
} else {
this.costDes.node.active = !1;
this.btnSure.active = !1;
}
this.cost.string = e;
};
e.prototype.onCloseSelectCrystal = function() {
this.refreshCostAndBtnSure();
};
e.prototype.loadItems = function() {
this.content.destroyAllChildren();
for (var t = g.getItem(v.EqUtils.getEquipItemId(f.DemonModel.equipInfo), "equip_punch").gem.split("|"), e = 0; e < t.length; e++) {
var o = cc.instantiate(this.item);
o.getComponent("CrystalInlayItem").setData([ e, t[e] ]);
this.content.addChild(o);
}
};
e.prototype.onSelectSuccessCallBack = function(t, e) {
f.DemonModel.setUIData(e);
this.onSelect();
};
e.prototype.onClickSelect = function() {
p.default.prefabs.load("shopUI/InheritanceSelectionUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
r.PopUpMgr.addPopUp(o, l.LayerMgr.popUpLayer, 1, !0);
o.addComponent("CrystalInlaySelectUI").setDatas();
});
};
e.prototype.onClickTip = function() {
a.default.show(m.getText(6013320));
};
e.prototype.onClickSure = function() {
var t = this.getCost();
for (var e in t) if (y.RoleBaseInfo.getItemNum(parseInt(e)) < t[e]) {
a.default.show(m.getText(1455));
return;
}
p.default.prefabs.load("shopUI/demon/crystalInlay/InlayAlertUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.getComponent("InlayAlertUI").setData(t);
r.PopUpMgr.addPopUp(i, l.LayerMgr.popUpLayer);
});
};
n([ I(cc.Node) ], e.prototype, "btnTip", void 0);
n([ I(cc.Node) ], e.prototype, "btnSelect", void 0);
n([ I(cc.Node) ], e.prototype, "content", void 0);
n([ I(cc.Node) ], e.prototype, "item", void 0);
n([ I(cc.Node) ], e.prototype, "btnSure", void 0);
return n([ C ], e);
}(c.UIComponent);
o.CrystalInlayUI = b;
cc._RF.pop();
}, {
"../../../../../scripts/core/events/MessageCenter": void 0,
"../../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../../scripts/models/PackageModel": void 0,
"../../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../../scripts/utils/EqUtils": void 0,
"../../../../../scripts/utils/EvName": void 0,
"../../../../model3/DemonModel": "DemonModel",
"../../../../utils3/EvName3": "EvName3"
} ],