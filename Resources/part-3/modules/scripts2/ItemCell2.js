ItemCell2: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d9d11srUvtISLWT0v/9/Cq9", "ItemCell2");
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
o.ItemCell2 = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/models/PackageModel"), p = t("../../../scripts/utils/EvName"), h = t("../../../scripts/mgrs/LoginMgr"), d = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bg = null;
e.titleLabel = null;
e.selectTag = !1;
e.numValue = 0;
e.tag = 0;
e.isItem = !1;
e.index = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.bg = this.getPathByNode("Bg");
this.bg.active = !1;
this.titleLabel = this.getPathByNode("TitleLabel");
h.LoginMgr.checkMiniGame() && (this.titleLabel.getComponent(cc.LabelOutline).width = 0);
this.addButtonListen(this.node, this, this.selectedItemOrEquipEvent);
};
e.prototype.start = function() {
this.bg.active = this.selectTag;
this.titleLabel.getComponent(cc.Label).string = "";
this.updateData();
};
e.prototype.setData = function(t, e, o, i) {
this.data = t;
this.isItem = e;
this.tag = o;
this.index = i;
this.selectTag = t.selectTag;
this.bg.active = this.selectTag;
};
e.prototype.updateData = function() {
var t;
t = this.isItem ? r.getText(this.data.name) : l.PackageModel.getEquipOrItemName(this.data);
this.titleLabel.getComponent(cc.Label).string = t;
this.titleLabel.color = cc.color(l.PackageModel.getItemLabelColor(this.data));
};
e.prototype.selectEvent = function(t) {
this.selectTag = t;
this.bg.active = this.selectTag;
};
e.prototype.selectUseEvent = function() {
this.isItem ? c.MessageCenter.dispatch(p.EvName.USED_ITEM_EVENT, this.tag) : c.MessageCenter.dispatch(p.EvName.USE_EQUIP_EVENT, this.tag);
};
e.prototype.selectedItemOrEquipEvent = function() {
c.MessageCenter.dispatch(p.EvName.SELECTED_ITEM_OR_EQUIP_EVENT, {
tag: this.tag,
type: this.isItem,
index: this.index,
target: this
});
};
e.prototype.setItemNum = function(t) {
this.numValue = t;
};
e.prototype.getItemId = function() {
return this.data.uID;
};
e.prototype.getItemNum = function() {
return this.numValue;
};
e.prototype.getItemInfo = function() {
return this.data;
};
e.prototype.getCurrentId = function() {
return this.data.itemId;
};
return n([ d ], e);
}(a.UIComponent);
o.ItemCell2 = u;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/LoginMgr": void 0,
"../../../scripts/models/PackageModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],