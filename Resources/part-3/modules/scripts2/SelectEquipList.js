SelectEquipList: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5d93c9UZk5LaLzBUONA3Veu", "SelectEquipList");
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
o.SelectEquipList = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/models/InhertEquipModel"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../scripts/utils/EqUtils"), d = t("../../../scripts/core/events/MessageCenter"), u = t("../../../scripts/utils/EvName"), g = t("../../../scripts/gui/uicomponents/Alert"), f = t("../../../scripts/utils/MadUtilsTS"), m = t("../../../scripts/models/InventoryModel"), v = cc._decorator.ccclass, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.selectItem = null;
e.currentIndex = -1;
e.equipTypeList = [];
e.itemList = [];
e.selectIndex = 1;
e.equipList = [];
e.button1 = null;
e.button2 = null;
e.button3 = null;
e.button4 = null;
e.button5 = null;
e.button6 = null;
e.button7 = null;
e.Bg_button = null;
e.scrollView = null;
e.itemRender = null;
e.list = null;
e.nameRender = null;
e.selectImg = null;
e.curData = {};
e.prefabName = "shopUI/InheritanceSelectionUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.selectItem = null;
this.currentIndex = -1;
this.equipTypeList = [];
this.itemList = [];
this.selectIndex = 1;
this.button1 = this.getPathByNode("Bg/LeftNode/Button1");
this.button2 = this.getPathByNode("Bg/LeftNode/Button2");
this.button3 = this.getPathByNode("Bg/LeftNode/Button3");
this.button4 = this.getPathByNode("Bg/LeftNode/Button4");
this.button5 = this.getPathByNode("Bg/LeftNode/Button5");
this.button6 = this.getPathByNode("Bg/LeftNode/Button6");
this.button7 = this.getPathByNode("Bg/LeftNode/Button7");
this.addButtonListen(this.button1, this, this.onChangeCallBack, 1);
this.addButtonListen(this.button2, this, this.onChangeCallBack, 2);
this.addButtonListen(this.button3, this, this.onChangeCallBack, 3);
this.addButtonListen(this.button4, this, this.onChangeCallBack, 4);
this.addButtonListen(this.button5, this, this.onChangeCallBack, 5);
this.addButtonListen(this.button6, this, this.onChangeCallBack, 6);
this.addButtonListen(this.button7, this, this.onChangeCallBack, 7);
this.Bg_button = this.getPathByNode("Bg/button");
this.addButtonListen(this.Bg_button, this, this.onTapSelectEvent);
this.scrollView = this.getPathByNode("Bg/TopBg/TitleScrollView/view/content");
this.itemRender = this.getPathByNode("Bg/TopBg/TitleScrollView/view/content/item");
this.list = this.getPathByNode("Bg/RightNode/ScrollView/view/content");
this.nameRender = this.getPathByNode("Bg/RightNode/ScrollView/view/content/item");
this.nameRender.removeFromParent(!1);
this.selectImg = this.getPathByNode("Bg/LeftNode/title_bg");
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.nameRender.destroy();
};
e.prototype.setDatas = function(t) {
this.curData = t;
this.getInhertEquips();
this.showEquipListView();
};
e.prototype.setItemEquipDes = function(t) {
this.itemRender.getComponent(cc.RichText).string = "<color=#000000>" + t + "</color>";
};
e.prototype.showEquipListView = function() {
this.list && this.list.removeAllChildren();
this.itemList = [];
for (var t = 0; t < this.equipTypeList.length; t++) {
var e = cc.instantiate(this.nameRender);
e.active = !0;
this.list.addChild(e);
e.addComponent("EquipRender").dataChanged(this.equipTypeList[t], t);
this.itemList.push(e);
}
};
e.prototype.onListItemSelect = function(t, e) {
var o = e;
this.selectItem && this.selectItem.selectItem(!1);
this.currentIndex = o;
this.selectItem = this.itemList[this.currentIndex].getComponent("EquipRender");
this.selectItem && this.selectItem.selectItem(!0);
var i = this.equipTypeList[this.currentIndex];
this.setItemEquipDes(h.EqUtils.getEqDes(i));
};
e.prototype.onChangeCallBack = function(t) {
var e = t.node.tag1;
if (this.selectIndex != e) {
this.selectIndex = e;
this.divisionEquip(e);
this.selectImg.setPosition(cc.v3(this.selectImg.getPosition().x, t.node.getPosition().y));
this.showEquipListView();
}
};
e.prototype.onTapSelectEvent = function() {
if (this.currentIndex >= 0) {
l.InhertEquipModel.setSelectEquipsData(this.equipTypeList[this.currentIndex]);
var t = this.equipTypeList[this.currentIndex];
t.selectType = 1;
d.MessageCenter.dispatch(u.EvName.SELECT_EQUIP_EVENT, t);
p.PopUpMgr.removePopUp(this.node);
} else g.default.show(r.getText(3861));
};
e.prototype.getInhertEquips = function() {
this.equipList = l.InhertEquipModel.getSelectEquipsData();
this.divisionEquip(this.selectIndex);
};
e.prototype.divisionEquip = function(t) {
this.selectItem = null;
this.currentIndex = -1;
this.equipTypeList = [];
this.setItemEquipDes("");
for (var e = 0; e < this.equipList.length; e++) {
var o = a.getItem(this.equipList[e].itemId, "item");
if (o && o.EquipType == t && !m.InventoryModel.checkEquipLocked(this.equipList[e].uID)) {
var i = f.MadUtilsTS.copyDataToNewData(this.equipList[e]), s = h.EqUtils.equipNum(i.uID);
if (s > 0) {
i.numbers = s;
this.equipTypeList.push(i);
}
}
}
};
e.prototype.addEventListeners = function() {
d.MessageCenter.on(u.EvName.INHERTEQUIPSELECT_EVENT, this.onListItemSelect, this);
};
e.prototype.removeEventListeners = function() {
d.MessageCenter.off(u.EvName.INHERTEQUIPSELECT_EVENT, this.onListItemSelect, this);
};
return n([ v ], e);
}(c.UIComponent);
o.SelectEquipList = y;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/InhertEquipModel": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/utils/EqUtils": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/MadUtilsTS": void 0
} ],