SelectCrystalUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0827eHdaApIkKsXmkngCc2v", "SelectCrystalUI");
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
o.SelectCrystalUI = void 0;
var r = t("../../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../../scripts/core/events/MessageCenter"), p = t("../../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../model3/DemonModel"), h = t("../../../../../scripts/models/InventoryModel"), u = t("../../../../utils3/EvName3"), d = t("../../../../../scripts/gameconfigs/CFMgr"), g = t("../../../../../scripts/gui/uicomponents/UISuperLayout"), m = t("../../../../../scripts/core/resmgr/ResMgr"), f = cc._decorator, y = f.ccclass, v = (f.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/demon/selectCrystal/SelectCrystalUI";
e.btnClose = null;
e.eff = null;
e.equipBg = null;
e.icon = null;
e.nameLabel = null;
e.btnRemove = null;
e.removeLabel = null;
e.crystalItem = null;
e.sContent = null;
e.qualityLayout = null;
e.typeLayout = null;
e.filterItem = null;
e.bg = null;
e.index = 0;
e.equipCrystalId = 0;
e.selectIdx = -1;
e.showCrystalIds = [];
e.exQualities = new Set();
e.includeTypes = [];
e.showTypes = {};
e.typeArr = [];
e._bgProtoH = 0;
e.lockCanSelect = !0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.btnClose = this.getPathByNode("bg/btnClose");
this.eff = this.getPathByNode("bg/effScroll/view/content/eff").getComponent(cc.RichText);
this.equipBg = this.getPathByNode("bg/equipBg");
this.icon = this.getPathByNode("bg/equipBg/icon");
this.nameLabel = this.getPathByNode("bg/equipBg/name").getComponent(cc.Label);
this.btnRemove = this.getPathByNode("bg/equipBg/btnRemove");
this.removeLabel = this.getPathByNode("bg/equipBg/btnRemove/Background/removeLabel").getComponent(cc.Label);
this.crystalItem = this.getPathByNode("box/crystalItem");
this.sContent = this.getPathByNode("bg/scrollview/view/content").getComponent(g.default);
this.qualityLayout = this.getPathByNode("bg/qualityLayout");
this.typeLayout = this.getPathByNode("bg/typeLayout");
this.filterItem = this.getPathByNode("box/filterItem");
this.qualityLayout.active = !1;
this.typeLayout.active = !1;
this.crystalItem.removeFromParent(!1);
this.addButtonListen(this.equipBg, this, this.onClickEquipBg);
this.addButtonListen(this.btnClose, this, this.onClickClose);
this.addButtonListen(this.btnRemove, this, this.onClickRemove);
this.index = this.data[0];
this.equipCrystalId = this.data[1] > 0 ? this.data[1] : 0;
var e = new cc.Component.EventHandler();
e.component = "SelectCrystalUI";
e.target = this.node;
e.handler = "onRefreshEvt";
this.sContent.refreshItemEvents.push(e);
this.sContent.prefab = this.crystalItem;
this.bg = this.getPathByNode("bg");
this._bgProtoH = this.bg.height;
};
e.prototype.start = function() {
this.refreshEquip();
this.loadItems();
};
e.prototype.loadQuality = function() {
this.getPathByNode("bg/quality").active = !0;
this.qualityLayout.active = !0;
for (var t = [ 7210, 6015770, 6015771, 6015772 ], e = 0; e < 4; e++) {
var o = cc.instantiate(this.filterItem);
this.qualityLayout.addChild(o);
this.addButtonListen(o.getChildByName("btn"), this, this.onClickQuality, e);
var i = p.getText(t[e]), s = o.getComponentInChildren(cc.Label);
s.string = i;
s._forceUpdateRenderData();
o.getChildByName("btn").getChildByName("checkmark").active = e <= 0 ? this.exQualities.size <= 0 : !this.exQualities.has(e);
o.getComponent(cc.Layout).updateLayout();
}
this.qualityLayout.getComponent(cc.Layout).updateLayout();
this.qualityLayout.y = this.typeLayout.y + (this.typeLayout.active ? this.typeLayout.height : 0);
this.getPathByNode("bg/quality").y = this.qualityLayout.y + this.qualityLayout.height - this.filterItem.height / 2;
this.updateBgHeight();
};
e.prototype.loadType = function() {
this.getPathByNode("bg/type").active = !0;
this.typeLayout.active = !0;
var t = d.getTable("gemgenerate"), e = [ [ -1, 7210 ] ];
for (var o in t) {
var i = t[o].type[0];
if (!e.includes(i)) {
e.push([ i, t[o].typename ]);
this.typeArr.push(i);
this.showTypes[i] = !0;
}
}
for (var s = 0; s < e.length; s++) {
var n = cc.instantiate(this.filterItem);
this.typeLayout.addChild(n);
i = e[s][0];
var r = this.includeTypes.indexOf(i), a = n.getChildByName("btn"), c = r >= 0 || i < 0;
a.getChildByName("Background").getComponent(cc.Sprite).spriteFrame = m.ResMgr.commonAtlas.getSpriteFrame(c ? "B_round" : "B_round_N2");
a.getChildByName("checkmark").active = c;
n.getChildByName("label").color = c ? cc.color(0, 0, 0) : cc.color(150, 150, 150);
var l = n.getComponentInChildren(cc.Label);
l.string = p.getText(i < 0 ? 7210 : e[s][1]);
l._forceUpdateRenderData();
n.getComponent(cc.Layout).updateLayout();
c && this.addButtonListen(a, this, this.onClickType, i);
}
this.typeLayout.getComponent(cc.Layout).updateLayout();
this.getPathByNode("bg/type").y = this.typeLayout.y + this.typeLayout.height - this.filterItem.height / 2;
this.updateBgHeight();
};
e.prototype.updateBgHeight = function() {
var t = this._bgProtoH, e = (this.typeLayout.active ? this.typeLayout.height : 0) + (this.qualityLayout.active ? this.qualityLayout.height : 0);
e > 150 && (t += e - 150);
this.bg.height = t;
};
e.prototype.onClickType = function(t) {
var e = t.node.getChildByName("checkmark"), o = e.active, i = t.node.tag1, s = this.typeLayout.children;
if (-1 == i) {
o = !o;
for (var n in this.showTypes) this.showTypes[n] = o;
s[0].getChildByName("btn").getChildByName("checkmark").active = o;
for (var r = 0; r < s.length - 1; r++) {
var a = this.includeTypes.indexOf(this.typeArr[r]) >= 0;
s[r + 1].getChildByName("btn").getChildByName("checkmark").active = a && this.showTypes[this.typeArr[r]];
}
} else {
if (o) s[0].getChildByName("btn").getChildByName("checkmark").active = !1; else {
var c = !0;
for (var n in this.showTypes) if (!this.showTypes[n] && i != parseInt(n)) {
c = !1;
break;
}
s[0].getChildByName("btn").getChildByName("checkmark").active = c;
}
e.active = !o;
this.showTypes[i] = !o;
}
this.loadItems();
};
e.prototype.onClickQuality = function(t) {
var e = t.node.getChildByName("checkmark"), o = !e.active;
e.active = o;
var i = t.node.tag1;
if (0 == i) if (o) this.exQualities.clear(); else for (var s = 1; s < 4; s++) this.exQualities.add(s); else o ? this.exQualities.delete(i) : this.exQualities.add(i);
var n = this.qualityLayout.children;
n[0].getChildByName("btn").getChildByName("checkmark").active = this.exQualities.size <= 0;
for (s = 1; s < n.length; s++) n[s].getChildByName("btn").getChildByName("checkmark").active = !this.exQualities.has(s);
this.loadItems();
};
e.prototype.onClickEquipBg = function() {
this.equipCrystalId > 0 && c.MessageCenter.dispatch(u.EvName3.SELECT_CRYSTAL, -1);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.crystalItem.destroy();
};
e.prototype.isEligibleCrystal = function() {
return !0;
};
e.prototype.loadItems = function() {
this.selectIdx = -1;
this.refreshSelectDes();
this.showCrystalIds = [];
var t = h.InventoryModel.crystalDic;
for (var e in t) this.isEligibleCrystal(parseInt(e)) && this.showCrystalIds.push(parseInt(e));
this.sortList();
this.sContent.total(this.showCrystalIds.length);
};
e.prototype.onRefreshEvt = function(t, e) {
var o = t.getComponent("SelectCrystalItem");
o || (o = t.addComponent("SelectCrystalItem"));
o.showItem(this, this.showCrystalIds[e], this.selectIdx == e, e);
o.setBtnTitle(p.getText(this.getBtnTitle()));
o.checkLock(this.lockCanSelect);
};
e.prototype.getBtnTitle = function() {
return 6013335;
};
e.prototype.sortList = function() {};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(u.EvName3.PLACE_CRYSTAL, this.onPlace, this);
c.MessageCenter.on(u.EvName3.SELECT_CRYSTAL, this.onSelect, this);
c.MessageCenter.on(u.EvName3.SELECT_CRYSTAL_ATTR, this.onSelectAttr, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(u.EvName3.PLACE_CRYSTAL, this.onPlace, this);
c.MessageCenter.off(u.EvName3.SELECT_CRYSTAL, this.onSelect, this);
c.MessageCenter.off(u.EvName3.SELECT_CRYSTAL_ATTR, this.onSelectAttr, this);
};
e.prototype.onSelectAttr = function() {
this.loadItems();
};
e.prototype.onSelect = function(t, e) {
if (this.selectIdx != e) {
if (this.selectIdx >= 0) {
var o = this.sContent.childrenByIndex(this.selectIdx);
o && o.getComponent("SelectCrystalItem").doSelect(!1);
}
this.selectIdx = e;
var i = this.sContent.childrenByIndex(e);
i && i.getComponent("SelectCrystalItem").doSelect(!0);
this.refreshSelectDes();
}
};
e.prototype.onPlace = function(t, e) {
this.equipMateriaCh(e);
this.refreshEquip();
};
e.prototype.refreshEquip = function() {
if (0 == this.equipCrystalId) {
this.nameLabel.string = "【" + p.getText("127") + "】";
this.nameLabel.node.color = cc.color(0, 0, 0);
this.btnRemove.active = !1;
this.icon.active = !1;
this.refreshSelectDes();
} else {
this.setItemSprite(this.icon, l.DemonModel.getCrystalItemId(this.equipCrystalId));
this.icon.active = !0;
this.nameLabel.string = h.InventoryModel.getCrystalName(this.equipCrystalId);
this.nameLabel.node.color = l.DemonModel.getCrystalColor(this.equipCrystalId);
this.btnRemove.active = !0;
}
};
e.prototype.refreshSelectDes = function() {
var t = this.selectIdx >= 0 ? this.showCrystalIds[this.selectIdx] : this.equipCrystalId;
this.eff.string = t > 0 ? l.DemonModel.getCrystalDes(t) : "";
};
e.prototype.onClickClose = function() {
c.MessageCenter.dispatch(u.EvName3.CLOSE_SELECT_CRYSTAL, [ this.index, this.equipCrystalId ]);
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.equipMateriaCh = function(t) {
if (this.equipCrystalId > 0) {
var e = this.equipCrystalId;
this.equipCrystalId = 0;
this.showCrystalIds.indexOf(e) < 0 && this.isEligibleCrystal(e) && this.showCrystalIds.push(e);
}
this.equipCrystalId = t;
if (t > 0) {
this.selectIdx = -1;
this.isEligibleCrystal(t) || this.showCrystalIds.splice(this.showCrystalIds.indexOf(t), 1);
}
this.showCrystalIds.sort(function(t, e) {
return t > e ? 1 : t < e ? -1 : 0;
});
this.sortList();
this.sContent.changetotal(this.showCrystalIds.length);
};
e.prototype.getNum = function() {
return 0;
};
e.prototype.onClickRemove = function() {
this.equipMateriaCh(0);
this.refreshEquip();
};
return n([ y ], e);
}(a.UIComponent));
o.SelectCrystalUI = v;
cc._RF.pop();
}, {
"../../../../../scripts/core/events/MessageCenter": void 0,
"../../../../../scripts/core/resmgr/ResMgr": void 0,
"../../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../../../scripts/models/InventoryModel": void 0,
"../../../../model3/DemonModel": "DemonModel",
"../../../../utils3/EvName3": "EvName3"
} ],