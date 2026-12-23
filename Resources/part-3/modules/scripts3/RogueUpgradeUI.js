RogueUpgradeUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4069eojeTVFW4aXuHuiUFnf", "RogueUpgradeUI");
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
o.RogueUpgradeUI = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/gui/uicomponents/Alert"), p = t("../../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../../scripts/utils/EvName"), h = t("../../../../scripts/gameconfigs/LangMgr"), u = t("../../../model3/RogueModel"), d = t("../../../utils3/RogueUtil"), g = t("../../../../scripts/gameconfigs/CFMgr"), m = t("../../../../scripts/utils/EqUtils"), f = t("../../../model3/vos/RogueRoleInfo"), y = cc._decorator, v = y.ccclass, _ = y.property, M = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/upgrade/RogueUpgradeUI";
e.btnBack = null;
e.preview = null;
e.attrLayout = null;
e.attrNode = null;
e.btnChoose = null;
e.choose = null;
e.num = null;
e.btnUpgrade = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.attrNode.removeFromParent(!1);
this.preview = this.getPathByNode("UINode/bgPreview/preview").getComponent(cc.Label);
this.choose = this.getPathByNode("UINode/btnChoose/choose").getComponent(cc.Label);
this.num = this.getPathByNode("UINode/num").getComponent(cc.Label);
this.addButtonListen(this.btnBack, this, this.onClickBack);
this.addButtonListen(this.btnChoose, this, this.onClickChoose);
this.addButtonListen(this.btnUpgrade, this, this.onClickUpgrade);
this.equipId = this.data;
this.refresh();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.attrNode.destroy();
u.RogueModel.upgradeUI = null;
};
e.prototype.onClickChoose = function() {
d.RogueUtil.showSelect();
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(l.EvName.ROGUE_CHOOSE_EQUIP, this.onChooseEquip, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(l.EvName.ROGUE_CHOOSE_EQUIP, this.onChooseEquip, this);
};
e.prototype.isHaveEquipDiscount = function() {
var t = f.RogueRoleInfo.trGainBuff[8], e = f.RogueRoleInfo.equipmentDic, o = !1;
for (var i in e) if (t[1].includes(e[i].itemID)) {
o = !0;
break;
}
if (!o) return !1;
var s = g.getItem(this.equipId, "equip_up");
return !(!t[1].includes(s.item) || !g.getItem(s.item, "equip_up") && 1 != t[2]);
};
e.prototype.getCost = function() {
var t = g.getItem(this.equipId, "equip_up").num1;
f.RogueRoleInfo.trGainBuff[2] && (t = t * (100 + f.RogueRoleInfo.trGainBuff[2]) / 100);
f.RogueRoleInfo.trGainBuff[8] && this.isHaveEquipDiscount() && (t = t * f.RogueRoleInfo.trGainBuff[8][0] / 100);
return Math.floor(t);
};
e.prototype.refresh = function() {
var t = g.getItem(this.equipId, "equip_up"), e = this.getPreviewCf(t.item);
this.preview.string = h.getText(e.Name);
this.loadItems();
var o = g.getItem(this.equipId, "item");
this.choose.string = h.getText(o.Name);
this.num.string = h.getText(35) + "：" + f.RogueRoleInfo.coins.toString() + "/" + this.getCost().toString();
};
e.prototype.onChooseEquip = function(t, e) {
this.equipId = e;
this.refresh();
};
e.prototype.onClickUpgrade = function() {
g.getItem(this.equipId, "equip_up");
if (f.RogueRoleInfo.coins < this.getCost()) c.default.show(h.getText(3589)); else {
u.RogueModel.equipUpgrade(this.equipId);
a.PopUpMgr.removePopUp(this.node);
}
};
e.prototype.getPreviewCf = function(t) {
var e = t;
if (f.RogueRoleInfo.trGainBuff[7]) {
var o = f.RogueRoleInfo.trGainBuff[7];
o[t.toString()] && (e = o[t.toString()]);
}
return g.getItem(e, "item");
};
e.prototype.loadItems = function() {
this.attrLayout.removeAllChildren();
for (var t = g.getItem(this.equipId, "item"), e = g.getItem(this.equipId, "equip_up"), o = this.getPreviewCf(e.item), i = 1; i <= 5; i++) if (t["Property" + i.toString()] > 0 && o["Property" + i.toString()] > 0) {
var s = cc.instantiate(this.attrNode);
s.getChildByName("attr1").getComponent(cc.Label).string = m.EqUtils.getAttrute(t["Property" + i.toString()], t["Data" + i.toString()]);
s.getChildByName("attr2").getComponent(cc.Label).string = m.EqUtils.getAttrute(o["Property" + i.toString()], o["Data" + i.toString()]);
this.attrLayout.addChild(s);
}
};
e.prototype.onClickBack = function() {
a.PopUpMgr.removePopUp(this.node);
};
n([ _(cc.Node) ], e.prototype, "btnBack", void 0);
n([ _(cc.Node) ], e.prototype, "attrLayout", void 0);
n([ _(cc.Node) ], e.prototype, "attrNode", void 0);
n([ _(cc.Node) ], e.prototype, "btnChoose", void 0);
n([ _(cc.Node) ], e.prototype, "btnUpgrade", void 0);
return n([ v ], e);
}(p.UIComponent);
o.RogueUpgradeUI = M;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/utils/EqUtils": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/RogueModel": "RogueModel",
"../../../model3/vos/RogueRoleInfo": "RogueRoleInfo",
"../../../utils3/RogueUtil": "RogueUtil"
} ],