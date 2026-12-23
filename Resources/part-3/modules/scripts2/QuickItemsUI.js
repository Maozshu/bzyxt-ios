QuickItemsUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d0e3eki5vlCHp4kNdX5/N7F", "QuickItemsUI");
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
o.QuickItemsUI = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/mgrs/BundleMgr"), l = t("../../../../scripts/models/ItemQuickUseModel"), p = t("../../../../scripts/utils/EvName"), h = t("../../../../scripts/gameconfigs/LangMgr"), d = t("../../../../scripts/gui/uicomponents/UIComponent"), u = t("../../../../scripts/mgrs/LayerMgr"), g = cc._decorator.ccclass, f = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.prefabName = "itemsUI/QuickItemsUI";
t.btn = null;
t.sv = null;
t.content = null;
t.btnAdd = null;
t.label1 = null;
t.label2 = null;
t.label3 = null;
t.itemCell = null;
t.isUpdate = !0;
t._itemDataList = [];
t.curLastIndex = 0;
t.svList = [];
t.view = null;
t.currentScrollIndex = 0;
t._currentSelectItem = null;
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
this.isUpdate = !0;
this._itemDataList = [];
this.curLastIndex = 0;
this.svList = [];
this.btn = this.getPathByNode("button-x");
this.addButtonListen(this.btn, this, this.onCloseCallBack);
this.label1 = this.getPathByNode("label-title");
this.label2 = this.getPathByNode("scrollview/label-item");
this.label3 = this.getPathByNode("scrollview/label-number");
this.sv = this.getPathByNode("scrollview");
this.view = this.getPathByNode("scrollview/view");
this.content = this.getPathByNode("scrollview/view/content");
this.btnAdd = this.getPathByNode("button-+");
this.addButtonListen(this.btnAdd, this, this.onAddCallBack);
this.itemCell = this.getPathByNode("ItemCell");
this.itemCell.removeFromParent(!1);
};
o.prototype.addEventListeners = function() {
r.MessageCenter.on(p.EvName.UPDATE_QUICK_USE_ITEM_EVENT, this.onQuickItemsCallBack, this);
r.MessageCenter.on(p.EvName.SELECTED_ITEM_OR_EQUIP_QUICK_EVENT, this.selectItemEvent, this);
};
o.prototype.removeEventListeners = function() {
r.MessageCenter.off(p.EvName.UPDATE_QUICK_USE_ITEM_EVENT, this.onQuickItemsCallBack, this);
r.MessageCenter.off(p.EvName.SELECTED_ITEM_OR_EQUIP_QUICK_EVENT, this.selectItemEvent, this);
};
o.prototype.start = function() {
this.label1.getComponent(cc.Label).string = h.getText(4290);
this.label2.getComponent(cc.Label).string = h.getText(125);
this.label3.getComponent(cc.Label).string = h.getText(126);
r.MessageCenter.dispatch(p.EvName.UPDATE_QUICK_USE_ITEM_EVENT, {});
};
o.prototype.onCloseCallBack = function() {
a.PopUpMgr.removePopUp(this.node);
};
o.prototype.onAddCallBack = function() {
var t = this;
c.default.prefabs.load("itemsUI/QuickUseItemUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
a.PopUpMgr.addPopUp(i, u.LayerMgr.popUpLayer, 1, !0);
i.addComponent("QuickUseItemUI").setData(t.data);
});
};
o.prototype.onQuickItemsCallBack = function() {
this._itemDataList = [];
this.showItemUI();
this.divisionItem();
};
o.prototype.selectItemEvent = function(t, e) {
if (this.currentScrollIndex != parseInt(e.tag)) {
this._currentSelectItem && this._currentSelectItem.selectEvent();
this.currentScrollIndex = e.tag;
this._currentSelectItem = this.svList[e.tag].getComponent("QuickItemRender");
this._currentSelectItem.selectEvent();
}
};
o.prototype.showItemUI = function() {
this.content.destroyAllChildren();
this._currentSelectItem = null;
this.currentScrollIndex = -1;
this.curLastIndex = 0;
this.isUpdate = !0;
this.svList = [];
};
o.prototype.divisionItem = function() {
var e = this;
Promise.resolve().then(function() {
return t("../../../../scripts3/model3/RogueRoleModel");
}).then(function(t) {
e._itemDataList = 1 == e.data ? t.RogueRoleModel.getSetQuickItems() : l.ItemQuickUseModel.getSetQuickItems();
e.addItem(e._itemDataList);
var o = 60 * e._itemDataList.length;
if (o >= 480) {
e.sv.height = 480;
e.view.height = 480;
} else {
e.sv.height = o;
e.view.height = o;
}
e.btnAdd.setPosition(cc.v3(e.btnAdd.position.x, e.sv.position.y - e.sv.height - 20, 0));
});
};
o.prototype.addItem = function(t) {
for (var e = 0; e < t.length; e++) {
var o = cc.instantiate(this.itemCell);
o.active = !0;
this.content.addChild(o);
r.MessageCenter.dispatch(p.EvName.SELECTED_ITEM_OR_EQUIP_QUICK_USER_ORDER_EVENT, {
id: t[e].id,
order: t[e].rank
});
o.addComponent("QuickItemRender").setData(t[e], e, this.data);
this.svList.push(o);
this.curLastIndex++;
}
};
o.prototype.onDestroy = function() {
e.prototype.onDestroy.call(this);
this.itemCell.destroy();
};
return n([ g ], o);
}(d.UIComponent);
o.QuickItemsUI = f;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/models/ItemQuickUseModel": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../../scripts3/model3/RogueRoleModel": void 0
} ],