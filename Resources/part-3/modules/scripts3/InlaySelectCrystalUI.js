InlaySelectCrystalUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c7100Zr9ANOcIxmU9zkk4Bj", "InlaySelectCrystalUI");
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
o.InlaySelectCrystalUI = void 0;
var r = t("../../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../../scripts/mgrs/BundleMgr"), c = t("../../../../../scripts/mgrs/LayerMgr"), p = t("../../../../../scripts/core/events/MessageCenter"), l = t("../../../../model3/DemonModel"), h = t("../selectCrystal/SelectCrystalUI"), u = t("../../../../utils3/EvName3"), d = t("../../../../../scripts/models/InventoryModel"), g = cc._decorator, m = g.ccclass, f = (g.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btnFilter = null;
e.showQuality = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.btnFilter = this.getPathByNode("bg/btnFilter");
this.addButtonListen(this.btnFilter, this, this.onClickFilter);
this.loadType();
this.loadQuality();
};
e.prototype.setData = function(t) {
this.data = t;
this.includeTypes.length = 0;
for (var e = t[2].split(","), o = 0; o < e.length; o++) this.includeTypes.push(parseInt(e[o]));
};
e.prototype.onClickFilter = function() {
a.default.prefabs.load("shopUI/demon/selectCrystal/SelectCrystalAttrUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("InlaySelectAttrUI");
r.PopUpMgr.addPopUp(o, c.LayerMgr.popUpLayer, r.Modal.Translucent, !0);
});
};
e.prototype.isEligibleCrystal = function(t) {
if (this.getNum(t) <= 0) return !1;
if (this.exQualities.size > 0 && this.exQualities.has(l.DemonModel.getCrystalQuality(t))) return !1;
if (0 != this.showQuality && this.showQuality != l.DemonModel.getCrystalQuality(t)) return !1;
for (var e = l.DemonModel.getCrystalType(t), o = !1, i = 0; i < e.length; i++) if (this.includeTypes.includes(e[i]) && this.showTypes[e[i]]) {
o = !0;
break;
}
if (!o) return !1;
var s = l.DemonModel.getCrystalAttrMap(t), n = l.DemonModel.showNeedAttrs;
for (i = 0; i < n.length; i++) if (!s || !s[n[i]]) return !1;
return !0;
};
e.prototype.onClickClose = function() {
l.DemonModel.nowCrystalIds[this.index] = this.equipCrystalId;
p.MessageCenter.dispatch(u.EvName3.CLOSE_SELECT_CRYSTAL, this.index);
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.getNum = function(t) {
var e = 0, o = d.InventoryModel.crystalDic[t];
if (o) {
var i = l.DemonModel.equipInfo.uID;
e += o.num;
for (var s = 0; s < o.inlayEquipIds.length; s++) o.inlayEquipIds[s] != i && e--;
var n = l.DemonModel.nowCrystalIds;
for (s = 0; s < n.length; s++) this.index == s ? this.equipCrystalId == t && e-- : n[s] == t && e--;
}
return e;
};
e.prototype.getBtnTitle = function() {
return 6013326;
};
return n([ m ], e);
}(h.SelectCrystalUI));
o.InlaySelectCrystalUI = f;
cc._RF.pop();
}, {
"../../../../../scripts/core/events/MessageCenter": void 0,
"../../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../../scripts/models/InventoryModel": void 0,
"../../../../model3/DemonModel": "DemonModel",
"../../../../utils3/EvName3": "EvName3",
"../selectCrystal/SelectCrystalUI": "SelectCrystalUI"
} ],