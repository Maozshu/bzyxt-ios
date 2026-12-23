QuickUseItemUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "33a22UyGqhEvZ7LtG7Vt9M9", "QuickUseItemUI");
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
o.QuickUseItemUI = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/utils/EvName"), l = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../scripts/models/ItemQuickUseModel"), h = cc._decorator.ccclass, d = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.prefabName = "itemsUI/QuickUseItemUI";
t.selectBtnBg = null;
t.tableBtns = [];
t.sv = null;
t.content = null;
t.itemCell = null;
t.isUpdate = !0;
t.itemTypeValue = -1;
t._itemDataList = [];
t.curLastIndex = 0;
t.svList = [];
t._currentSelectItem = null;
t.currentScrollIndex = -1;
t.tagIndex = -1;
t.itemIndex = -1;
t.PAGE_NUM = 10;
t.HIGH = 50;
t.start_y = 0;
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
this.selectBtnBg = this.getPathByNode("LeftNode/title_bg");
for (var t = 1; t < 5; t++) {
var o = this.getPathByNode("LeftNode/Button" + t);
this.addButtonListen(o, this, this.onTableClickBtn, t - 1);
this.tableBtns.push(o);
}
this.sv = this.getPathByNode("scrollview");
this.content = this.getPathByNode("scrollview/view/content");
this.itemCell = this.getPathByNode("scrollview/ItemCell3");
this.itemCell.removeFromParent(!1);
this.sv.on("scroll-ended", this.scrollEndedEvent, this);
for (var i = 0; i < 3 * this.PAGE_NUM; i++) {
var s = cc.instantiate(this.itemCell);
s.active = !0;
s.addComponent("QuickUseRender");
s.x = 0;
this.content.addChild(s);
this.svList.push(s);
}
this.start_y = this.content.position.y;
};
o.prototype.addEventListeners = function() {
r.MessageCenter.on(c.EvName.REMOVE_QUICK_USE_ITEM_EVENT, this.onUpdateItemListEvent, this);
r.MessageCenter.on(c.EvName.SELECTED_ITEM_OR_EQUIP_QUICK_USER_EVENT, this.selectItemEvent, this);
};
o.prototype.removeEventListeners = function() {
r.MessageCenter.off(c.EvName.REMOVE_QUICK_USE_ITEM_EVENT, this.onUpdateItemListEvent, this);
r.MessageCenter.off(c.EvName.SELECTED_ITEM_OR_EQUIP_QUICK_USER_EVENT, this.selectItemEvent, this);
};
o.prototype.start = function() {
this.setTableBtnLabel([ 4291, 4292, 4293, 4294 ]);
this.itemClassfityShow(0);
};
o.prototype.setTableBtnLabel = function(t) {
for (var e = 0; e < this.tableBtns.length; e++) {
e < t.length && (this.tableBtns[e].getComponentInChildren(cc.Label).string = a.getText(t[e]));
this.tableBtns[e].active = e < t.length;
}
};
o.prototype.onTableClickBtn = function(t) {
var e = t.node.tag1;
e != this.itemTypeValue && this.itemClassfityShow(e);
};
o.prototype.onUpdateItemListEvent = function() {
var e = this;
Promise.resolve().then(function() {
return t("../../../../scripts3/model3/RogueRoleModel");
}).then(function(t) {
e._itemDataList = 1 == e.data ? t.RogueRoleModel.getQuickUseItem(e.itemTypeValue) : p.ItemQuickUseModel.getQuickUseItem(e.itemTypeValue);
var o = e.svList[e.itemIndex].getComponent("QuickUseRender");
o.setData(e._itemDataList[e.tagIndex], e.tagIndex, e.itemIndex, o.selectTag, e.data);
o.updateData();
});
};
o.prototype.selectItemEvent = function(e, o) {
var i = this;
this.tagIndex = o.tag;
this.itemIndex = o.index;
var s = this._itemDataList[o.tag];
Promise.resolve().then(function() {
return t("../../../../scripts3/model3/RogueRoleModel");
}).then(function(t) {
1 == i.data ? t.RogueRoleModel.addQuickUseItem(s.id) : p.ItemQuickUseModel.addQuickUseItem(s.id);
});
};
o.prototype.itemClassfityShow = function(t) {
this.itemTypeValue = t;
this.selectBtnBg.setPosition(cc.v3(this.tableBtns[t].position.x + 9, this.tableBtns[t].position.y - 8));
this.showItemUI();
this.divisionItem(t);
};
o.prototype.showItemUI = function() {
this.sv.getComponent(cc.ScrollView).scrollToTop();
this._currentSelectItem = null;
this.currentScrollIndex = -1;
this.curLastIndex = 0;
this.isUpdate = !0;
this.tagIndex = -1;
this.itemIndex = -1;
};
o.prototype.divisionItem = function(e) {
var o = this;
Promise.resolve().then(function() {
return t("../../../../scripts3/model3/RogueRoleModel");
}).then(function(t) {
o._itemDataList = 1 == o.data ? t.RogueRoleModel.getQuickUseItem(e) : p.ItemQuickUseModel.getQuickUseItem(e);
o.addItem(o._itemDataList);
});
};
o.prototype.addItem = function() {
this.load_recode(this.curLastIndex);
};
o.prototype.scrollEndedEvent = function() {
this.loadScrollItem();
this.sv.getComponent(cc.ScrollView).elastic = !0;
};
o.prototype.load_recode = function(t) {
this.curLastIndex = t;
this._itemDataList.length;
for (var e = 0; e < 3 * this.PAGE_NUM; e++) {
var o = this.svList[e], i = o.getComponent("QuickUseRender");
t + e == this.tagIndex && e == this.itemIndex ? i.selectTag = !0 : i.selectTag = !1;
if (this._itemDataList[t + e]) {
o.active = !0;
i.setData(this._itemDataList[t + e], t + e, e, i.selectTag);
i.updateData();
} else o.active = !1;
}
};
o.prototype.loadScrollItem = function() {
var t = this.sv.getComponent(cc.ScrollView);
if (this.curLastIndex + 3 * this.PAGE_NUM < this._itemDataList.length && this.content.position.y >= this.start_y + 2 * this.PAGE_NUM * this.HIGH) {
if (t.isAutoScrolling()) {
t.elastic = !1;
return;
}
var e = this.PAGE_NUM;
this.curLastIndex += e;
if (this.curLastIndex + 3 * this.PAGE_NUM > this._itemDataList.length) {
var o = this.curLastIndex + 3 * this.PAGE_NUM - this._itemDataList.length;
e -= o;
this.curLastIndex -= o;
}
this.load_recode(this.curLastIndex);
this.content.setPosition(cc.v3(0, this.content.position.y - e * this.HIGH));
} else if (this.curLastIndex > 0 && this.content.position.y <= this.start_y) {
if (t.isAutoScrolling()) {
t.elastic = !1;
return;
}
var i = this.PAGE_NUM;
this.curLastIndex -= i;
if (this.curLastIndex < 0) {
i += this.curLastIndex;
this.curLastIndex = 0;
}
this.load_recode(this.curLastIndex);
this.content.setPosition(cc.v3(0, this.content.position.y + i * this.HIGH));
}
};
o.prototype.onDestroy = function() {
e.prototype.onDestroy.call(this);
this.itemCell.destroy();
};
o.prototype.update = function() {
this.loadScrollItem();
};
return n([ h ], o);
}(l.UIComponent);
o.QuickUseItemUI = d;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/ItemQuickUseModel": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../../scripts3/model3/RogueRoleModel": void 0
} ],