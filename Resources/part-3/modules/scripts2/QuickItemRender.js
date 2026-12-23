QuickItemRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8e1e6zqlcZEeYx6M8TWznNA", "QuickItemRender");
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
o.QuickItemRender = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../../scripts/utils/EvName"), p = t("../../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../../scripts/models/ItemQuickUseModel"), d = cc._decorator.ccclass, u = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.bg = null;
t.btn = null;
t.titleLabel = null;
t.numLabel = null;
t.tagLabel = null;
t.selectTag = !1;
t.tag = 0;
t.type = 0;
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
this.selectTag = !1, this.tag = 0;
this.bg = this.getPathByNode("Bg");
this.bg.active = !1;
this.btn = this.getPathByNode("Button");
this.addButtonListen(this.btn, this, this.selectUseEvent);
this.titleLabel = this.getPathByNode("TitleLabel");
this.numLabel = this.getPathByNode("NumLabel");
this.tagLabel = this.getPathByNode("TagLabel");
this.addButtonListen(this.node, this, this.selectedItemEvent);
};
o.prototype.start = function() {
this.updateData();
};
o.prototype.setData = function(t, e, o) {
this.data = t;
this.tag = e;
this.type = o;
};
o.prototype.updateData = function() {
var e = this;
Promise.resolve().then(function() {
return t("../../../../scripts3/model3/RogueRoleModel");
}).then(function(t) {
e.numLabel.getComponent(cc.Label).string = 1 == e.type ? t.RogueRoleModel.itemsGetAllNum(e.data.id).toString() : h.ItemQuickUseModel.itemsGetAllNum(e.data.id).toString();
});
this.tagLabel.getComponent(cc.Label).string = this.data.rank;
this.tagLabel.active = !0;
var o = c.getItem(this.data.id, "item");
this.titleLabel.getComponent(cc.Label).string = a.getText(o.Name);
this.btn.getComponentInChildren(cc.Label).string = a.getText(3949);
this.data.no ? this.btn.active = !0 : this.btn.active = !1;
};
o.prototype.selectEvent = function() {
this.selectTag = !this.selectTag;
this.bg.active = this.selectTag;
this.btn.active = this.selectTag;
};
o.prototype.selectUseEvent = function() {
var e = this;
1 == this.type ? Promise.resolve().then(function() {
return t("../../../../scripts3/model3/RogueRoleModel");
}).then(function(t) {
return t.RogueRoleModel.removeQuickUseItem(e.tag);
}) : h.ItemQuickUseModel.removeQuickUseItem(this.tag);
};
o.prototype.selectedItemEvent = function() {
r.MessageCenter.dispatch(l.EvName.SELECTED_ITEM_OR_EQUIP_QUICK_EVENT, {
tag: this.tag
});
};
return n([ d ], o);
}(p.UIComponent);
o.QuickItemRender = u;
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