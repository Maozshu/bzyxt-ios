EquipSplitUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "78ae0VDqz1G0Y6bobz/XMQY", "EquipSplitUI");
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
o.EquipSplitUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/utils/EqUtils"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/core/events/MessageCenter"), h = t("../../../../scripts/utils/EvName"), u = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../../scripts/models/InventoryModel"), g = t("../../../../scripts/gui/uicomponents/Alert"), m = t("../../../../scripts/mgrs/BundleMgr"), f = t("../../../../scripts/mgrs/LayerMgr"), y = t("../../../../scripts/models/InhertEquipModel"), v = t("../../../../scripts/models/PackageModel"), _ = t("../../../../scripts/models/vos/RoleBaseInfo"), M = t("../../../model3/EquipSplitModel"), C = t("../../../../scripts/mgrs/TimeMgr"), I = t("../../../../scripts/models/StoreModel"), b = t("../../../../scripts/models/UpgradeEquipModel"), N = cc._decorator, T = N.ccclass, R = N.property, P = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/EquipSplitUI";
e.btnTip = null;
e.equip = null;
e.equip1 = null;
e.equip2 = null;
e.equipRetain = null;
e.content = null;
e.item = null;
e.cost = null;
e.btnSplit = null;
e.countdown = null;
e.equipInfo = null;
e.costMoney = 0;
e.items = [];
e.needCountDown = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.addButtonListen(this.btnTip, this, function() {
g.default.show(p.getText(9674));
});
this.equip = this.getPathByNode("equip").getComponent(cc.Label);
this.equip1 = this.getPathByNode("equip1").getComponent(cc.Label);
this.equip2 = this.getPathByNode("equip2").getComponent(cc.Label);
this.equipRetain = this.getPathByNode("equipRetain").getComponent(cc.Label);
this.cost = this.getPathByNode("cost").getComponent(cc.Label);
this.addButtonListen(this.btnSplit, this, this.onClickSplit);
this.countdown = this.getPathByNode("countdown").getComponent(cc.Label);
this.equipInfo = this.data;
this.init();
this.refreshCost();
this.checkSplitCD();
var e = M.EquipSplitModel.sqlitTime, o = (new Date(e), C.TimeMgr.getSTimestamp());
new Date(o);
};
e.prototype.equipSplitFinish = function() {
u.PopUpMgr.removePopUp(this.node);
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(h.EvName.EQUIP_SPLIT_FINISH, this.equipSplitFinish, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(h.EvName.EQUIP_SPLIT_FINISH, this.equipSplitFinish, this);
};
e.prototype.checkSplitCD = function() {
var t = M.EquipSplitModel.isInCD();
this.btnSplit.getComponent(cc.Button).interactable = !t;
this.btnSplit.getComponentInChildren(cc.Label).node.color = t ? cc.color(128, 128, 128) : cc.color(0, 0, 0);
this.countdown.node.active = t;
this.needCountDown = t;
};
e.prototype.refreshCountDown = function() {
var t = M.EquipSplitModel.getRemainTime();
t <= 0 ? this.checkSplitCD() : this.countdown.string = M.EquipSplitModel.getCountdownText(t);
};
e.prototype.update = function() {
this.needCountDown && this.refreshCountDown();
};
e.prototype.isHaveChecked = function() {
for (var t = 0; t < this.items.length; t++) if (this.items[t].getComponentInChildren(cc.Toggle).isChecked) return !0;
return !1;
};
e.prototype.getCheckedAttrs = function() {
for (var t = [], e = 0; e < this.items.length; e++) this.items[e].getComponentInChildren(cc.Toggle).isChecked && t.push(this.items[e].getComponent("SplitItem").attr);
return t;
};
e.prototype.onClickSplit = function() {
var t = this;
this.costMoney > _.RoleBaseInfo.gold ? g.default.show(p.getText(535), [ {
flag: 0,
name: p.getText(10839)
}, {
flag: 1,
name: p.getText(10840)
} ], function(t) {
0 == t && I.StoreModel.reqStoreList();
}, "", !1) : this.isHaveChecked() ? this.startSplit() : m.default.prefabs.load("comUI/PromptUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
u.PopUpMgr.addPopUp(i, f.LayerMgr.popUpLayer);
var s = i.addComponent("PromptUI");
s.setData(p.getText(9681), !0, null, function() {
t.startSplit();
});
s.setClickTime();
});
};
e.prototype.getCostTip = function() {
for (var t = p.getText(9682), e = [ /\[1\]/, /\[2\]/, /\[3\]/, /\[4\]/ ], o = [ this.costMoney + p.getText(506), v.PackageModel.getEquipOrItemName(this.equipInfo), this.equip1.string, this.equip2.string ], i = 0; i < e.length; i++) t = t.replace(e[i], o[i]);
return t;
};
e.prototype.startSplit = function() {
var t = this;
g.default.show(this.getCostTip(), [ {
flag: 0,
name: p.getText("332")
}, {
flag: 1,
name: p.getText("333")
} ], function(e) {
0 == e && M.EquipSplitModel.reqEquipInheritSplit(t.equipInfo.uID, t.getCheckedAttrs());
});
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
e.prototype.refreshCost = function() {
for (var t = c.getConstByID(409), e = b.UpgradeEquipModel.getSType2Bonus(this.getCheckedAttrs()), o = 0; o < this.getCheckedAttrs().length; o++) {
var i = c.getItem(e[o], "equip_uppay");
1 == c.getItem(this.equipInfo.itemId, "item").EquipType ? t += 2 * parseInt(i.gold) : t += parseInt(i.gold);
}
this.costMoney = t;
this.cost.string = p.getText(9673) + p.getText(506) + "  " + t + "/" + _.RoleBaseInfo.gold;
};
e.prototype.onToggleCheck = function() {
this.refreshCost();
};
e.prototype.init = function() {
this.equip.string = "【" + v.PackageModel.getEquipOrItemName(this.equipInfo) + "】";
this.equip.node.color = cc.color(v.PackageModel.getItemLabelColor(this.equipInfo));
var t = c.getItem(this.equipInfo.itemId, "item");
this.equip1.string = p.getText(t.Name) + d.InventoryModel.getEqQuality(this.equipInfo.numAttr);
var e = c.getItem(this.equipInfo.numAttr > 0 ? this.equipInfo.numAttr - 1 : 0, "quality_color");
e && (this.equip1.node.color = cc.color(e.color));
var o = c.getItem(y.InhertEquipModel.allInhertEquips[this.equipInfo.uID], "item");
this.equip2.string = p.getText(o.Name);
this.equipRetain.string = this.equip1.string;
this.equipRetain.node.color = this.equip1.node.color;
var i = d.InventoryModel.equipmentDic, s = a.EqUtils.getSType2Bonus(i[this.equipInfo.uID]), n = i[this.equipInfo.uID].attrs;
for (var r in s) {
var l = cc.instantiate(this.item), h = a.EqUtils.getRandEquipAttValue(r, s[r], i[this.equipInfo.uID], n[r]);
l.getComponent("SplitItem").setData([ r, h ]);
this.content.addChild(l);
this.items.push(l);
}
};
n([ R(cc.Node) ], e.prototype, "btnTip", void 0);
n([ R(cc.Node) ], e.prototype, "content", void 0);
n([ R(cc.Node) ], e.prototype, "item", void 0);
n([ R(cc.Node) ], e.prototype, "btnSplit", void 0);
return n([ T ], e);
}(r.UIComponent);
o.EquipSplitUI = P;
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
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/InhertEquipModel": void 0,
"../../../../scripts/models/InventoryModel": void 0,
"../../../../scripts/models/PackageModel": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/UpgradeEquipModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EqUtils": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/EquipSplitModel": "EquipSplitModel"
} ],