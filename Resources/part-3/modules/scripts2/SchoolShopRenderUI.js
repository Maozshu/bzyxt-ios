SchoolShopRenderUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "40795TWVf1PW5o4xQVlLF2W", "SchoolShopRenderUI");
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
o.SchoolShopRenderUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../scripts/utils/EvName"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/models/SchoolModel"), d = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.icon = null;
e.priceLabel = null;
e.numLabel = null;
e.bg = null;
e.tag1 = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.bg = this.getPathByNode("checkmark");
this.nameLabel = this.getPathByNode("Name");
this.icon = this.getPathByNode("silver");
this.priceLabel = this.getPathByNode("Price");
this.numLabel = this.getPathByNode("Num");
this.addButtonListen(this.node, this, this.onClick);
};
e.prototype.start = function() {
this.icon.setScale(cc.v3(.7, .7, 1));
this.setSpriteFrame(this.icon, "ui/menpai/sect_" + h.SchoolModel.othenSchool);
this.nameLabel.getComponent(cc.Label).string = r.getText(this.data.item_name);
this.priceLabel.getComponent(cc.Label).string = this.data.price;
var t = c.RoleBaseInfo.getItemNum(this.data.item);
this.numLabel.getComponent(cc.Label).string = t.toString();
};
e.prototype.setData = function(t, e) {
this.data = t;
this.tag1 = e;
};
e.prototype.onClick = function() {
a.MessageCenter.dispatch(l.EvName.SELECT_SCHOOL_SHOP_ITEM_EVENT, this.tag1);
};
e.prototype.selectEvent = function(t) {
this.bg.active = t;
};
return n([ d ], e);
}(p.UIComponent);
o.SchoolShopRenderUI = u;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/SchoolModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],