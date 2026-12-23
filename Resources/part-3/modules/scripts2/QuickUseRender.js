QuickUseRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e2a94bwpIJADbVb9sR3PzMM", "QuickUseRender");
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
o.QuickUseRender = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/models/ItemQuickUseModel"), p = t("../../../../scripts/utils/EvName"), h = t("../../../../scripts/gui/uicomponents/UIComponent"), d = cc._decorator.ccclass, u = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.bg = null;
t.titleLabel = null;
t.numLabel = null;
t.order = null;
t.selectTag = !1;
t.tag = 0;
t.index = 0;
t.type = 0;
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
this.bg = this.getPathByNode("Bg");
this.bg.active = !1;
this.titleLabel = this.getPathByNode("TitleLabel");
this.numLabel = this.getPathByNode("NumLabel");
this.order = this.getPathByNode("order");
this.addButtonListen(this.node, this, this.selectedItemEvent);
};
o.prototype.addEventListeners = function() {
r.MessageCenter.on(p.EvName.SELECTED_ITEM_OR_EQUIP_QUICK_USER_ORDER_EVENT, this.updateOrder, this);
};
o.prototype.removeEventListeners = function() {
r.MessageCenter.off(p.EvName.SELECTED_ITEM_OR_EQUIP_QUICK_USER_ORDER_EVENT, this.updateOrder, this);
};
o.prototype.start = function() {};
o.prototype.setData = function(t, e, o, i, s) {
this.data = t;
this.tag = e;
this.index = o;
this.order.active = !1;
this.node.getComponent(cc.Button).interactable = !0;
this.selectTag = i;
this.type = s;
};
o.prototype.updateData = function() {
var e = this, o = "", i = a.getItem(this.data.id, "item");
o = c.getText(i.Name);
this.titleLabel.getComponent(cc.Label).string = o;
o = this.data.cd > 0 ? "CD[" + this.data.cd + "]" : "x" + this.data.num;
var s = this.data.cd > 0 ? cc.color(150, 150, 150, 255) : cc.color(0, 0, 0, 255);
this.numLabel.color = s;
this.numLabel.getComponent(cc.Label).string = o;
Promise.resolve().then(function() {
return t("../../../../scripts3/model3/RogueRoleModel");
}).then(function(t) {
for (var o = 1 == e.type ? t.RogueRoleModel.getSetQuickItems() : l.ItemQuickUseModel.getSetQuickItems(), i = 0; i < o.length; i++) {
var s = o[i];
if (s.hasOwnProperty("id") && s.id == e.data.id) {
e.order.active = !0;
e.order.getComponent(cc.Label).string = s.rank.toString();
e.node.getComponent(cc.Button).interactable = !1;
}
}
});
};
o.prototype.selectedItemEvent = function() {
r.MessageCenter.dispatch(p.EvName.SELECTED_ITEM_OR_EQUIP_QUICK_USER_EVENT, {
tag: this.tag,
index: this.index
});
};
o.prototype.updateOrder = function(t, e) {
if (e.hasOwnProperty("id") && this.data && this.data.id == e.id) {
this.order.active = !0;
this.order.getComponent(cc.Label).string = e.order;
this.node.getComponent(cc.Button).interactable = !1;
}
};
return n([ d ], o);
}(h.UIComponent);
o.QuickUseRender = u;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/ItemQuickUseModel": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../../scripts3/model3/RogueRoleModel": void 0
} ],