BatchSelectRewardItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a2820H4eyVDXqoJdzNZsQ/o", "BatchSelectRewardItem");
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
o.BatchSelectRewardItem = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/models/InventoryModel"), l = t("../../../scripts/core/events/MessageCenter"), h = t("../../../scripts/utils/EvName"), u = cc._decorator, d = u.ccclass, g = u.property, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.selectedNode = null;
e.nameLabel = null;
e.btnMinus10 = null;
e.btnMinus1 = null;
e.numLabel = null;
e.btnPlus1 = null;
e.btnPlus10 = null;
e.btnMax = null;
e.num = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.numLabel = this.getPathByNode("num").getComponent(cc.Label);
var e = c.getItem(this.data, "item");
this.nameLabel.string = a.getText(e.Name);
this.addButtonListen(this.node, this, this.onClick);
this.addButtonListen(this.btnMinus10, this, this.onClickChange, 0);
this.addButtonListen(this.btnMinus1, this, this.onClickChange, 1);
this.addButtonListen(this.btnPlus1, this, this.onClickChange, 2);
this.addButtonListen(this.btnPlus10, this, this.onClickChange, 3);
this.addButtonListen(this.btnMax, this, this.onClickChange, 4);
this.setNumLabel();
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(h.EvName.BATCH_SELECT_CHOOSE_ITEM, this.onChooseItem, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(h.EvName.BATCH_SELECT_CHOOSE_ITEM, this.onChooseItem, this);
};
e.prototype.onChooseItem = function(t, e) {
this.selectedNode.active = this.data == e;
};
e.prototype.onClick = function() {
this.selectedNode.active || l.MessageCenter.dispatch(h.EvName.BATCH_SELECT_CHOOSE_ITEM, this.data);
};
e.prototype.setNumLabel = function() {
this.numLabel.string = this.num.toString();
};
e.prototype.onClickChange = function(t) {
var e = t.node.tag1, o = p.InventoryModel.getCanBatchNum(this.data);
switch (e) {
case 0:
this.num = Math.max(this.num - 10, 0);
break;

case 1:
this.num = Math.max(this.num - 1, 0);
break;

case 2:
this.num = Math.min(this.num + 1, o);
break;

case 3:
this.num = Math.min(this.num + 10, o);
break;

case 4:
this.num = o;
}
this.setNumLabel();
this.num > 0 ? p.InventoryModel.batchNumMap[this.data.toString()] = this.num : delete p.InventoryModel.batchNumMap[this.data.toString()];
l.MessageCenter.dispatch(h.EvName.BATCH_SELECT_CHANGE_NUM);
};
n([ g(cc.Node) ], e.prototype, "selectedNode", void 0);
n([ g(cc.Node) ], e.prototype, "btnMinus10", void 0);
n([ g(cc.Node) ], e.prototype, "btnMinus1", void 0);
n([ g(cc.Node) ], e.prototype, "btnPlus1", void 0);
n([ g(cc.Node) ], e.prototype, "btnPlus10", void 0);
n([ g(cc.Node) ], e.prototype, "btnMax", void 0);
return n([ d ], e);
}(r.UIComponent);
o.BatchSelectRewardItem = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],