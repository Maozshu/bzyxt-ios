HomeShopRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9ed13eaYWdNr5vOGgdyBrXZ", "HomeShopRender");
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
o.HomeShopRender = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/core/resmgr/ResMgr"), p = t("../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../scripts/utils/EvName"), d = t("../../../scripts/gui/uicomponents/UIComponent"), u = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.labels = [];
e.bg = null;
e.icon = null;
e.type = 0;
e.tag1 = 0;
e.index = 0;
e.selectTag = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = 0; e < 3; e++) {
var o = this.getPathByNode("label" + (e + 1));
this.labels.push(o);
}
this.bg = this.getPathByNode("Bg");
this.icon = this.getPathByNode("silver");
this.addButtonListen(this.node, this, this.onClick);
};
e.prototype.start = function() {
this.bg.active = this.selectTag;
this.updateData();
};
e.prototype.setData = function(t, e, o, i, s) {
this.data = t;
this.type = e;
this.tag1 = o;
this.index = i;
this.selectTag = s;
};
e.prototype.updateData = function() {
var t = this.data[0], e = r.getItem(t, "item");
this.labels[0].getComponent(cc.Label).string = a.getText(e.Name);
this.labels[1].getComponent(cc.Label).string = this.data[2];
this.labels[2].getComponent(cc.Label).string = p.RoleBaseInfo.getItemNum(t).toString();
this.setIsGoldSprite(this.type > 1);
};
e.prototype.onClick = function() {
c.MessageCenter.dispatch(h.EvName.HOME_SHOP_SELECT_ITEM_EVENT, {
itemId: this.data[0],
price: this.data[2],
tag: this.tag1,
index: this.index,
target: this
});
};
e.prototype.selectItem = function(t) {
this.bg.active = t;
};
e.prototype.setItemNum = function(t) {
this.labels[2].getComponent(cc.Label).string = t;
};
e.prototype.setIsGoldSprite = function(t) {
this.icon.getComponent(cc.Sprite).spriteFrame = t ? l.ResMgr.commonAtlas.getSpriteFrame("shopgold") : l.ResMgr.commonAtlas.getSpriteFrame("silver");
};
return n([ u ], e);
}(d.UIComponent);
o.HomeShopRender = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/resmgr/ResMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],