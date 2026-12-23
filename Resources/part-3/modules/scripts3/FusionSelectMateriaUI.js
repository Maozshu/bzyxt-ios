FusionSelectMateriaUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3b554P9z5BKwb0Q13tW8Qdb", "FusionSelectMateriaUI");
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
var r = t("../../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../../scripts/mgrs/BundleMgr"), c = t("../../../../../scripts/mgrs/LayerMgr"), p = t("../selectCrystal/SelectCrystalUI"), l = t("../../../../../scripts/gameconfigs/LangMgr"), h = t("../../../../model3/DemonModel"), u = t("../../../../../scripts/mgrs/LocalStorageMgr"), d = t("../../../../../scripts/models/InventoryModel"), g = t("../../../../../scripts/core/events/MessageCenter"), m = t("../../../../utils3/EvName3"), f = t("../../../../../scripts/gameconfigs/CFMgr"), y = cc._decorator.ccclass, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.excludeProperties = [];
e.selectedIds = [];
e.lockCanSelect = !1;
return e;
}
e.prototype.onLoad = function() {
this.updateFilter();
for (var e = 1; e < this.data.length; e++) this.selectedIds.push(this.data[e]);
t.prototype.onLoad.call(this);
this.equipCrystalId = this.data[this.index + 1];
this.getPathByNode("bg/typeLayout").active = !1;
this.getPathByNode("bg/type").active = !1;
var o = this.getPathByNode("bg/btnFilter");
o.active = !0;
o.getComponentInChildren(cc.Label).string = l.getText(6013355);
this.addButtonListen(o, this, this.onClickFilter);
var i = f.getTable("gemgenerate");
for (var s in i) {
var n = i[s].type[0];
this.includeTypes.includes(n) || this.includeTypes.push(n);
}
this.loadType();
this.loadQuality();
this.updateLock();
};
e.prototype.onSelectAttr = function() {
this.updateFilter();
this.loadItems();
this.updateLock();
};
e.prototype.sortList = function() {
var t = d.InventoryModel.crystalDic;
this.showCrystalIds.sort(function(e, o) {
var i = t[e], s = t[o];
return i.locked && !s.locked ? 1 : s.locked && !i.locked ? -1 : 0;
});
};
e.prototype.updateFilter = function() {
var t = u.LocalStorageMgr.getItem("fusionExcludes");
t ? this.excludeProperties = t.concat() : this.excludeProperties.length = 0;
};
e.prototype.updateLock = function() {};
e.prototype.isEligibleCrystal = function(t) {
if (this.getNum(t) <= 0) return !1;
if (this.exQualities.size > 0 && this.exQualities.has(h.DemonModel.getCrystalQuality(t))) return !1;
for (var e = h.DemonModel.getCrystalType(t), o = 0, i = 0; i < e.length; i++) this.includeTypes.includes(e[i]) && this.showTypes[e[i]] && o++;
if (o <= 0) return !1;
var s = d.InventoryModel.crystalDic[t];
if (s.inlayEquipIds.length >= s.num) return !1;
var n = h.DemonModel.getCrystalAttrMap(t);
for (var r in n) if (this.excludeProperties.indexOf(r) >= 0) return !1;
return !0;
};
e.prototype.onClickFilter = function() {
a.default.prefabs.load("shopUI/demon/selectCrystal/SelectCrystalAttrUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("FusionSelectAttrUI");
r.PopUpMgr.addPopUp(o, c.LayerMgr.popUpLayer, 1, !0);
});
};
e.prototype.onPlace = function(t, e) {
g.MessageCenter.dispatch(m.EvName3.CLOSE_SELECT_CRYSTAL, [ this.index, e ]);
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.getNum = function(t) {
var e = 0, o = d.InventoryModel.crystalDic[t];
if (o) {
e += o.num - o.inlayEquipIds.length;
for (var i = 0; i < this.selectedIds.length; i++) this.index == i ? this.equipCrystalId == t && e-- : this.selectedIds[i] == t && e--;
}
return e;
};
return n([ y ], e);
}(p.SelectCrystalUI);
o.default = v;
cc._RF.pop();
}, {
"../../../../../scripts/core/events/MessageCenter": void 0,
"../../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../../scripts/mgrs/LocalStorageMgr": void 0,
"../../../../../scripts/models/InventoryModel": void 0,
"../../../../model3/DemonModel": "DemonModel",
"../../../../utils3/EvName3": "EvName3",
"../selectCrystal/SelectCrystalUI": "SelectCrystalUI"
} ],