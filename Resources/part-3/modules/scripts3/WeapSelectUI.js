WeapSelectUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "220e8vic8tBF7HTq4elnwWS", "WeapSelectUI");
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
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/models/InventoryModel"), p = t("../../../scripts/utils/EqUtils"), l = t("../../../scripts/gameconfigs/CFMgr"), h = t("../../../scripts/utils/MadUtilsTS"), u = t("../../../scripts/core/events/MessageCenter"), d = t("../../utils3/EvName3"), g = cc._decorator, m = g.ccclass, f = (g.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.layoutNode = null;
e.contentLayout = null;
e.item = null;
e.btns = [];
e.btnBg = null;
e.curIdx = 1;
e._weapDataList = [];
e.curWeaponDataList = [];
e.selectIndex = -1;
e.itemAllNode = [];
e.curNodeItem = null;
e.desLabel = null;
e.eqNameStr = "";
e.topScrollView = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.btnBg = this.getPathByNode("Bg/LeftNode/title_bg");
this.item = this.getPathByNode("Bg/RightNode/ScrollView/SSVSkillItem");
this.contentLayout = this.getPathByNode("Bg/RightNode/ScrollView/view/content");
this.layoutNode = this.contentLayout.getComponent("UISuperLayout");
var e = new cc.Component.EventHandler();
e.target = this.node;
e.component = "WeapSelectUI";
e.handler = "onRefreshEvent";
this.layoutNode.refreshItemEvents.push(e);
this.item.removeFromParent(!1);
this.desLabel = this.getPathByNode("Bg/TopBg/ScrollView/view/content/item");
for (var o = 1; o <= 6; o++) {
var i = this.getPathByNode("Bg/LeftNode/Button" + o.toString());
this.addButtonListen(i, this, this.onClickPageBtn, o);
this.btns.push(i);
}
var s = this.getPathByNode("Bg/ilurstaBtn");
this.addButtonListen(s, this, this.onClickSltBtn);
this.topScrollView = this.getPathByNode("Bg/TopBg/ScrollView").getComponent(cc.ScrollView);
};
e.prototype.start = function() {
this.setCurrentEquip();
this.changePage(this.curIdx);
};
e.prototype.addEventListeners = function() {
u.MessageCenter.on(d.EvName3.EQUIP_WEAPON_SKIN, this.onSelectEquipSkin, this);
};
e.prototype.removeEventListeners = function() {
u.MessageCenter.off(d.EvName3.EQUIP_WEAPON_SKIN, this.onSelectEquipSkin, this);
};
e.prototype.onSelectEquipSkin = function(t, e) {
this.curNodeItem && this.curNodeItem.hideBgSprite();
this.curNodeItem = e.target;
this.selectIndex = e.index;
var o = this.curWeaponDataList[this.selectIndex].uID, i = c.InventoryModel.getEquipmentInfo(o), s = p.EqUtils.equipChangeNormalEq(o, i);
this.setItemEquipDes(p.EqUtils.getEqDes(s));
this.eqNameStr = e.name;
};
e.prototype.onClickSltBtn = function() {
if (this.selectIndex >= 0) {
this.curWeaponDataList[this.selectIndex].name = this.eqNameStr;
u.MessageCenter.dispatch(d.EvName3.SELECT_WEAPON_ICON, this.curWeaponDataList[this.selectIndex]);
r.PopUpMgr.removePopUp(this.node);
}
};
e.prototype.onClickPageBtn = function(t) {
var e = t.node.tag1;
if (e != this.curIdx) {
this.curIdx = e;
this.changePage(e);
}
};
e.prototype.changePage = function(t) {
this.btnBg.y = this.btns[t - 1].y;
this.divisionWeapon(t);
this.load_recode();
};
e.prototype.load_recode = function() {
this.selectIndex = -1;
this.curNodeItem = null;
this.setItemEquipDes("");
this.layoutNode.total(this.curWeaponDataList.length);
};
e.prototype.onRefreshEvent = function(t, e) {
cc.log("onRefreshEvent", e);
var o = t.getComponent("WeaponSelectItem");
o || (o = t.addComponent("WeaponSelectItem"));
o.setData(this.curWeaponDataList[e], e);
};
e.prototype.setCurrentEquip = function() {
this._weapDataList = [];
var t = c.InventoryModel.equipmentDic;
for (var e in t) {
var o = p.EqUtils.equipChangeNormalEq(e, t[e]), i = l.getItem(o.itemId, "item");
if (i && 1 == i.EquipType) {
var s = h.MadUtilsTS.copyDataToNewData(o);
this._weapDataList.push(s);
}
}
};
e.prototype.divisionWeapon = function(t) {
this.curWeaponDataList = [];
for (var e = 0; e < this._weapDataList.length; e++) {
var o = this._weapDataList[e], i = l.getItem(o.itemId, "item");
i && i.WeaponType == t && this.curWeaponDataList.push(o);
}
};
e.prototype.setItemEquipDes = function(t) {
this.topScrollView.scrollToTop();
this.desLabel.getComponent(cc.RichText).string = "<color=#000000>" + t + "</color>";
};
return n([ m ], e);
}(a.UIComponent));
o.default = f;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/utils/EqUtils": void 0,
"../../../scripts/utils/MadUtilsTS": void 0,
"../../utils3/EvName3": "EvName3"
} ],