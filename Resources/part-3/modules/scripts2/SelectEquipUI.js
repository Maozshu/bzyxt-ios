SelectEquipUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2c23djjGapDoZRRRUMNA75J", "SelectEquipUI");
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
o.SelectEquipUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/InhertEquipModel"), c = t("../../../scripts/utils/EqUtils"), l = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/core/events/MessageCenter"), h = t("../../../scripts/utils/EvName"), d = t("../../../scripts/core/ui/mgrs/PopUpMgr"), u = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.currentIndex = -1;
e.equipTypeList = [];
e.itemList = [];
e.selectItem = null;
e.scrollView = null;
e.itemRender = null;
e.list = null;
e.nameRender = null;
e.frame1_button = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.currentIndex = -1;
this.equipTypeList = [];
this.itemList = [];
this.selectItem = null;
this.itemRender = this.getPathByNode("frame1/frame2/titleScroll/view/content/item");
this.list = this.getPathByNode("frame1/scrollview/view/content");
this.nameRender = this.getPathByNode("frame1/scrollview/view/content/item");
this.nameRender.removeFromParent(!1);
this.frame1_button = this.getPathByNode("frame1/button");
this.addButtonListen(this.frame1_button, this, this.onTapSelectCallBack);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.nameRender.destroy();
};
e.prototype.setData = function() {
this.equipTypeList = a.InhertEquipModel.getInhertEquipData();
this.showEquipListView();
};
e.prototype.showEquipListView = function() {
this.list && this.list.removeAllChildren();
this.itemList = [];
for (var t = 0; t < this.equipTypeList.length; t++) {
var e = cc.instantiate(this.nameRender);
this.list.addChild(e);
e.addComponent("EquipShowRender").dataChanged(this.equipTypeList[t], t);
this.itemList.push(e);
}
};
e.prototype.onListItemSelect = function(t, e) {
this.selectItem && this.selectItem.selectItem(!1);
this.currentIndex = e;
this.selectItem = this.itemList[this.currentIndex].getComponent("EquipShowRender");
this.selectItem && this.selectItem.selectItem(!0);
var o = this.equipTypeList[this.currentIndex];
this.setItemEquipDes(c.EqUtils.getEqDes(o));
};
e.prototype.onTapSelectCallBack = function() {
if (this.currentIndex >= 0) {
var t = a.InhertEquipModel.selectEquipData, e = l.getItem(t.itemId, "item"), o = parseInt(e.equiplevel), i = this.equipTypeList[this.currentIndex], s = l.getItem(i.itemId, "item");
parseInt(s.equiplevel) < o || (i.numAttr, t.numAttr);
this.setInhertEquip();
}
};
e.prototype.setItemEquipDes = function(t) {
this.itemRender.getComponent(cc.RichText).string = "<color=#000000>" + t + "</color>";
};
e.prototype.setInhertEquip = function() {
var t = this.equipTypeList[this.currentIndex];
a.InhertEquipModel.setInhertEquipData(t);
var e = t;
e.selectType = 2;
p.MessageCenter.dispatch(h.EvName.SELECT_EQUIP_EVENT, e);
d.PopUpMgr.removePopUp(this.node);
};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(h.EvName.INHERTEQUIPSELECT_EVENT, this.onListItemSelect, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(h.EvName.INHERTEQUIPSELECT_EVENT, this.onListItemSelect, this);
};
return n([ u ], e);
}(r.UIComponent);
o.SelectEquipUI = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/InhertEquipModel": void 0,
"../../../scripts/utils/EqUtils": void 0,
"../../../scripts/utils/EvName": void 0
} ],