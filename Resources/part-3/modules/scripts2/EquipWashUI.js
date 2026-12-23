EquipWashUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b127fvhgm1JppqVVRkHkSwF", "EquipWashUI");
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
o.EquipWashUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/models/EquipWashModel"), c = t("../../../scripts/models/InventoryModel"), l = t("../../../scripts/utils/EvName"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/gameconfigs/CFMgr"), d = t("../../../scripts/gameconfigs/LangMgr"), u = t("../../../scripts/battlesystem/ItemUtils"), g = t("../../../scripts/utils/EqUtils"), f = t("../../../scripts/gui/uicomponents/Alert"), m = t("../../../scripts/models/vos/RoleBaseInfo"), v = t("../../../scripts/mgrs/BundleMgr"), y = t("../../../scripts/core/ui/mgrs/PopUpMgr"), I = t("../../../scripts/mgrs/LayerMgr"), b = t("../../../scripts/models/PackageModel"), C = cc._decorator, _ = C.ccclass, M = C.property, B = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.panel_1 = null;
e.panel_2 = null;
e.panel_3 = null;
e.panel_4 = null;
e.itemProperty = null;
e.itemEquip = null;
e.content = null;
e.propertyList1 = null;
e.propertyList2 = null;
e.loadBar = null;
e.costItem = null;
e.totalType = null;
e.costNode = null;
e.luckNode = null;
e.blessBtn = null;
e.barText = null;
e.otherProperty = null;
e.payNumList = [];
e.sv = null;
e.mask = null;
e.prayersLabel = null;
e.prayersBtn = null;
e.washBtn = null;
e.equipList = [];
e.lockArr = {};
e.selectWashType = 0;
e.curObj = null;
e.allItemNum = 0;
e.allGold = 0;
e.curIndex = -1;
e.counts = -1;
e.lockNum = 0;
e.attList = [];
e.curScript = null;
e.prefabName = "shopUI/EquipWashUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.panel_2.active = !1;
this.panel_3.active = !0;
this.panel_4.active = !1;
this.costNode.active = !1;
this.luckNode.active = !1;
this.panel_1.active = !1;
a.EquipWashModel.reqGetWashEquipData();
this.itemEquip.removeFromParent(!1);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemEquip.destroy();
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(l.EvName.GET_WASH_EQUIP, this.getEquipWashData, this);
r.MessageCenter.on(l.EvName.EQUIP_WASH_EVENT, this.onWashSuccessCallBack, this);
r.MessageCenter.on(l.EvName.EQUIP_UPDATE_WASH_EVENT, this.onRefrashEquipCallBack, this);
r.MessageCenter.on(l.EvName.SPECAIL_ATT_WASH_EVENT, this.onWashSpecialCallBack, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(l.EvName.GET_WASH_EQUIP, this.getEquipWashData, this);
r.MessageCenter.off(l.EvName.EQUIP_WASH_EVENT, this.onWashSuccessCallBack, this);
r.MessageCenter.off(l.EvName.EQUIP_UPDATE_WASH_EVENT, this.onRefrashEquipCallBack, this);
r.MessageCenter.off(l.EvName.SPECAIL_ATT_WASH_EVENT, this.onWashSpecialCallBack, this);
};
e.prototype.start = function() {
this.content.removeAllChildren();
this.loadBar.totalLength = this.loadBar.node.width;
};
e.prototype.getEquipWashData = function(t, e) {
var o = c.InventoryModel.equipmentDic;
for (var i in e) {
var s = {
ID: 0,
att: [],
eqData: {}
};
s.ID = parseInt(i);
s.att = e[i];
if (o.hasOwnProperty(i)) {
var n = h.getItem(o[i].itemID, "item");
s.eqData = g.EqUtils.equipChangeNormalEq(i, o[i]);
1 != n.canwash || c.InventoryModel.checkEquipLocked(s.eqData.uID) || this.equipList.push(s);
}
}
this.equipList.sort(function(t, e) {
return t.eqData.numAttr > e.eqData.numAttr ? -1 : t.eqData.numAttr < e.eqData.numAttr ? 1 : t.eqData.itemId < e.eqData.itemId ? -1 : t.eqData.itemId > e.eqData.itemId ? 1 : null;
});
for (var r = 0; r < this.equipList.length; r++) {
var a = cc.instantiate(this.itemEquip);
this.content.addChild(a);
a.getComponent(cc.Toggle).checkEvents[0].customEventData = String(r);
a.getComponent("EquipWashCell").setData(this.equipList[r], o);
}
this.sv.scrollToTop();
};
e.prototype.onSelected = function(t, e) {
var o = t.target, i = o.getComponent(cc.Toggle);
if (i.isChecked) {
this.curIndex = parseInt(e);
this.curScript = o.getComponent("EquipWashCell");
this.curObj = this.curScript.obj;
this.showCurEquipAtt();
} else i.isChecked = !0;
};
e.prototype.onSelectProperty = function(t, e) {
0 == this.counts && f.default.show(d.getText(1248));
var o = t.target.getComponent(cc.Toggle), i = parseInt(e);
if (!this.lockArr.hasOwnProperty(i) && this.counts >= this.attList.length - 1) {
f.default.show(d.getText(1249));
o.isChecked = !o.isChecked;
} else {
if (1 == o.isChecked) {
this.counts++;
this.lockArr[i] = !0;
} else {
this.counts--;
delete this.lockArr[i];
}
this.setLockPrice();
}
};
e.prototype.showCurEquipAtt = function(t) {
void 0 === t && (t = !0);
var e = this.equipList[this.curIndex], o = c.InventoryModel.equipmentDic, i = o[e.ID].attrs;
this.attList = [];
var s = g.EqUtils.getSType2Bonus(o[e.ID]);
for (var n in s) this.attList.push(n);
this.attList.sort(function(t, e) {
var o = u.getRdAttrType(t), i = u.getRdAttrType(e), s = h.getItem(o, "random_config"), n = h.getItem(i, "random_config");
return s.Quality < n.Quality ? -1 : s.Quality < n.Quality ? 1 : o < i ? -1 : 1;
});
this.propertyList1.removeAllChildren(!1);
for (var r = 0; r < this.attList.length; r++) {
var a = cc.instantiate(this.itemProperty), l = a.getComponent(cc.Toggle);
!t && this.lockArr[r] ? l.isChecked = !0 : l.isChecked = !1;
l.checkEvents[0].customEventData = String(r);
var p = a.getChildByName("Label").getComponent(cc.Label), d = this.attList[r];
p.string = g.EqUtils.getRandEquipAttValue(d, s[d], o[e.ID], i[d]);
this.propertyList1.addChild(a);
}
if (t) {
this.lockArr = {};
this.counts = 0;
}
this.panel_1.active = !0;
this.costNode.active = !0;
this.luckNode.active = !0;
this.setLuckData();
this.setLockPrice();
};
e.prototype.setLuckData = function() {
var t = this.getCurrentEquipObj(), e = (3 == t.numAttr ? h.getItem("b", "luckywash") : 4 == t.numAttr ? h.getItem("a", "luckywash") : h.getItem("s", "luckywash")).luckyall, o = parseInt(this.equipList[this.curIndex].att[1]);
this.loadBar.progress = o / e;
this.barText.string = "[" + o.toString() + "/" + e.toString() + "]";
this.blessBtn.string = d.getText(o >= e ? 1262 : 1256);
if (this.equipList[this.curIndex].att.length > 4) {
if (this.equipList[this.curIndex].att[3] >= h.getConst(572) && this.equipList[this.curIndex].att[4]) {
this.prayersBtn.active = !0;
this.washBtn.x = 150;
} else {
this.prayersBtn.active = !1;
this.washBtn.x = 0;
}
h.getConst(571) - this.equipList[this.curIndex].att[3] <= 0 && h.getConst(572) - this.equipList[this.curIndex].att[3] > 0 ? this.prayersLabel.string = d.getText(6015380).replace(/\[1\]/, h.getConst(572) - this.equipList[this.curIndex].att[3]) : this.prayersLabel.string = "";
}
};
e.prototype.setLockPrice = function() {
if (0 == this.counts) {
this.payNumList[0].string = "0";
this.lockNum = 0;
} else {
var t = h.getItem(this.counts, "lockprice");
this.payNumList[0].string = t.price;
this.lockNum = t.price;
}
this.setWashPrice();
this.setSumCostPay();
};
e.prototype.setWashPrice = function() {
var t = this.getWashPrice();
this.costItem.string = this.getCostTypeStr();
this.payNumList[1].string = t[0].toString();
this.payNumList[2].string = t[1].toString();
};
e.prototype.setSumCostPay = function() {
this.totalType.string = this.getCostTypeStr();
var t, e = this.getCurrentEquipObj(), o = this.getWashPrice();
t = 3 == e.numAttr ? 4252 : 4 == e.numAttr ? 4253 : 4254;
var i = m.RoleBaseInfo.getItemNum(t), s = 0, n = 0;
if (0 == this.selectWashType) {
s = o[0];
n = this.lockNum;
} else {
s = 0;
n = this.lockNum + o[1];
}
this.allItemNum = s;
this.allGold = n;
this.payNumList[3].string = s + "/" + i;
this.payNumList[4].string = n.toString() + "/" + m.RoleBaseInfo.gold;
};
e.prototype.getWashPrice = function() {
var t = this.getCurrentEquipObj(), e = h.getItem(t.itemId, "item"), o = h.getItem(e.equiplevel, "washprice"), i = 0, s = 0;
if (3 == t.numAttr) {
i = o.essence_b;
s = o.gold_b;
} else if (4 == t.numAttr) {
i = o.essence_a;
s = o.gold_a;
} else {
i = o.essence_s;
s = o.gold_s;
}
var n = this.curObj;
return [ a.EquipWashModel.calculationNeedEssence(t.itemId, i, t.numAttr, parseInt(n.att[0] + 1)), a.EquipWashModel.calculationNeedGold(t.itemId, s, t.numAttr, parseInt(n.att[0] + 1)) ];
};
e.prototype.getCostTypeStr = function() {
var t = this.getCurrentEquipObj();
return 3 == t.numAttr ? d.getText("33252") : 4 == t.numAttr ? d.getText("33253") : d.getText("33254");
};
e.prototype.getCurrentEquipObj = function() {
var t = this.curObj, e = c.InventoryModel.equipmentDic;
return g.EqUtils.equipChangeNormalEq(t.ID, e[t.ID]);
};
e.prototype.onSelectType = function(t, e) {
this.selectWashType = parseInt(e);
this.setSumCostPay();
};
e.prototype.onWashBtn = function() {
if (this.curObj) {
var t = this.loadBar.progress, e = this;
t >= 1 ? v.default.prefabs.load("comUI/tanchuang/BlessingWashUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
y.PopUpMgr.addPopUp(i, I.LayerMgr.popUpLayer);
i.getComponent("BlessingWashUI").setData(e.curObj.ID, e.getSelectAtt());
}) : this.openWashUI(0);
} else f.default.show(d.getText(1264));
};
e.prototype.openWashUI = function(t) {
if (this.curObj) {
var e = this.getCurrentEquipObj(), o = "";
o = this.allItemNum > 0 && 0 == this.allGold ? o + this.allItemNum + this.getCostTypeStr() : 0 == this.allItemNum && this.allGold > 0 ? o + this.allGold + d.getText(506) : this.allItemNum + this.getCostTypeStr() + "、" + this.allGold + d.getText(506);
var i = d.getText(1258).replace(/\[1\]/, o);
i = (i = i.replace(/\[2\]/, b.PackageModel.getEquipOrItemName(e))).replace(/\[3\]/, parseInt(this.curObj.att[0]) + 1);
var s = this.getServerNeedAtt(), n = this;
f.default.show(i, [ {
name: d.getText("332"),
flag: 0
}, {
name: d.getText("333"),
flag: 1
} ], function(e) {
if (0 == e) {
var o = n.curObj;
a.EquipWashModel.reqEquipWash(o.ID, t, s, n.selectWashType + 1);
}
});
} else f.default.show(d.getText(1264));
};
e.prototype.getServerNeedAtt = function() {
var t = [];
for (var e in this.lockArr) t.push(parseInt(this.attList[parseInt(e)]));
return t;
};
e.prototype.getSelectAtt = function() {
var t = {};
for (var e in this.lockArr) t[this.attList[parseInt(e)]] = !0;
return t;
};
e.prototype.onWashSuccessCallBack = function(t, e) {
r.MessageCenter.dispatch(l.EvName.SHOP_BUY_ITEM);
this.panel_2.active = !0;
this.panel_3.active = !1;
this.panel_4.active = !0;
var o = this.getCurrentEquipObj(), i = e.newAtt, s = g.EqUtils.getSType2BonusValue(i, o.itemId, o.numAttr), n = c.InventoryModel.equipmentDic, a = [];
for (var p in i) a.push(p);
a.sort(function(t, e) {
var o = u.getRdAttrType(t), i = u.getRdAttrType(e), s = h.getItem(o, "random_config"), n = h.getItem(i, "random_config");
return s.Quality < n.Quality ? -1 : s.Quality < n.Quality ? 1 : o < i ? -1 : 1;
});
this.propertyList2.removeAllChildren(!1);
for (var d = 0; d < a.length; d++) {
var f = cc.instantiate(this.otherProperty), m = f.getComponent(cc.Label), v = a[d];
m.string = g.EqUtils.getRandEquipAttValue(v, s[v], n[o.uID], i[v]);
this.propertyList2.addChild(f);
}
this.updateEquipData(e.addArr);
};
e.prototype.updateEquipData = function(t) {
this.curObj.att = t;
this.curScript.setTimeNum(t[0]);
this.setLuckData();
};
e.prototype.onWashSpecialCallBack = function(t, e) {
this.openWashUI(e);
};
e.prototype.onRefrashEquipCallBack = function() {
this.panel_3.active = !0;
this.panel_4.active = !1;
this.panel_2.active = !1;
this.showCurEquipAtt();
};
e.prototype.onExchangeBtn = function() {
a.EquipWashModel.reqChangeEquip(this.curObj.ID);
};
e.prototype.onCancleBtn = function() {
this.panel_3.active = !0;
this.panel_4.active = !1;
this.panel_2.active = !1;
this.showCurEquipAtt(!1);
};
e.prototype.onTipBtn = function() {
f.default.show(d.getText(1250));
};
e.prototype.onPrayersBtn = function() {
var t = this, e = 0;
for (var o in this.lockArr) 19 == this.attList[parseInt(o)] && (e = 19);
if (0 == e) {
var i = this.getServerNeedAtt();
v.default.prefabs.load("comUI/tanchuang/PrayersWashUI", cc.Prefab, function(e, o) {
var s = cc.instantiate(o);
y.PopUpMgr.addPopUp(s, I.LayerMgr.popUpLayer);
s.addComponent("PrayersWashUI").setData(t.curObj, 0, t.selectWashType, i);
});
} else f.default.show(d.getText(6015385));
};
n([ M(cc.Node) ], e.prototype, "panel_1", void 0);
n([ M(cc.Node) ], e.prototype, "panel_2", void 0);
n([ M(cc.Node) ], e.prototype, "panel_3", void 0);
n([ M(cc.Node) ], e.prototype, "panel_4", void 0);
n([ M(cc.Node) ], e.prototype, "itemProperty", void 0);
n([ M(cc.Node) ], e.prototype, "itemEquip", void 0);
n([ M(cc.Node) ], e.prototype, "content", void 0);
n([ M(cc.Node) ], e.prototype, "propertyList1", void 0);
n([ M(cc.Node) ], e.prototype, "propertyList2", void 0);
n([ M(cc.ProgressBar) ], e.prototype, "loadBar", void 0);
n([ M(cc.Label) ], e.prototype, "costItem", void 0);
n([ M(cc.Label) ], e.prototype, "totalType", void 0);
n([ M(cc.Node) ], e.prototype, "costNode", void 0);
n([ M(cc.Node) ], e.prototype, "luckNode", void 0);
n([ M(cc.Label) ], e.prototype, "blessBtn", void 0);
n([ M(cc.Label) ], e.prototype, "barText", void 0);
n([ M(cc.Node) ], e.prototype, "otherProperty", void 0);
n([ M(cc.Label) ], e.prototype, "payNumList", void 0);
n([ M(cc.ScrollView) ], e.prototype, "sv", void 0);
n([ M(cc.Node) ], e.prototype, "mask", void 0);
n([ M(cc.Label) ], e.prototype, "prayersLabel", void 0);
n([ M(cc.Node) ], e.prototype, "prayersBtn", void 0);
n([ M(cc.Node) ], e.prototype, "washBtn", void 0);
return n([ _ ], e);
}(p.UIComponent);
o.EquipWashUI = B;
cc._RF.pop();
}, {
"../../../scripts/battlesystem/ItemUtils": void 0,
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/EquipWashModel": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/PackageModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EqUtils": void 0,
"../../../scripts/utils/EvName": void 0
} ],