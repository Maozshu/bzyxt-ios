BatchSelectRewardUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "56435AFZVJDm5wYE4D1iAo1", "BatchSelectRewardUI");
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
o.BatchSelectRewardUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/models/InventoryModel"), h = t("../../../scripts/core/events/MessageCenter"), u = t("../../../scripts/utils/EvName"), d = cc._decorator, g = d.ccclass, m = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "itemsUI/BatchSelectRewardUI";
e.des = null;
e.content = null;
e.item = null;
e.selectNum = null;
e.btnSure = null;
e.btnCancel = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.des = this.getPathByNode("bg/des").getComponent(cc.Label);
this.selectNum = this.getPathByNode("bg/selectNum").getComponent(cc.Label);
this.addButtonListen(this.btnSure, this, this.onClickSure);
this.addButtonListen(this.btnCancel, this, this.onClickCancel);
this.loadItems();
this.setSelectNum();
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(u.EvName.BATCH_SELECT_CHANGE_NUM, this.onChangeNum, this);
h.MessageCenter.on(u.EvName.BATCH_SELECT_CHOOSE_ITEM, this.onChooseItem, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(u.EvName.BATCH_SELECT_CHANGE_NUM, this.onChangeNum, this);
h.MessageCenter.off(u.EvName.BATCH_SELECT_CHOOSE_ITEM, this.onChooseItem, this);
};
e.prototype.onChooseItem = function(t, e) {
var o = c.getItem(e, "item");
this.des.string = a.getText(o.Description) + l.InventoryModel.getCycleNotRemainDes(o);
};
e.prototype.onChangeNum = function() {
this.setSelectNum();
};
e.prototype.setSelectNum = function() {
var t = a.getText(6013072);
t = (t = t.replace(/\[1\]/g, l.InventoryModel.getBatchNum().toString())).replace(/\[2\]/g, l.InventoryModel.batchItemNum.toString());
this.selectNum.string = t;
};
e.prototype.onClickSure = function() {
l.InventoryModel.reqChooseItemAward(this.data[0], l.InventoryModel.batchNumMap);
p.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickCancel = function() {
p.PopUpMgr.removePopUp(this.node);
};
e.prototype.loadItems = function() {
this.content.destroyAllChildren();
for (var t = this.data[2] ? this.data[2] : [], e = 0; e < this.data[1].length; e++) {
var o = this.data[1][e], i = cc.instantiate(this.item);
i.getComponent("BatchSelectRewardItem").setData(o);
var s = i.getChildByName("got");
s.active = t[e] > 0;
s.active && this.setSpriteFrame(s, "owned", null, void 0, cc.assetManager.getBundle("item"));
this.content.addChild(i);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
n([ m(cc.Node) ], e.prototype, "content", void 0);
n([ m(cc.Node) ], e.prototype, "item", void 0);
n([ m(cc.Node) ], e.prototype, "btnSure", void 0);
n([ m(cc.Node) ], e.prototype, "btnCancel", void 0);
return n([ g ], e);
}(r.UIComponent);
o.BatchSelectRewardUI = f;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],