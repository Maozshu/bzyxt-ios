DriverShopCell: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "51f38JKoQNCsb8+1gfXz4B8", "DriverShopCell");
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
o.DriverShopCell = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/core/events/MessageCenter"), p = t("../../../scripts/utils/EvName"), h = t("../../../scripts/models/RoleOtherInfo"), d = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.title = null;
e.spDriverHead = null;
e.dPrice = null;
e.price = null;
e.dIcon = null;
e.icon = null;
e.dLine = null;
e.toggle = null;
e.type = 0;
e.selectDriverId = "";
e.bg = null;
e.chk = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.bg = this.getPathByNode("Background");
this.chk = this.getPathByNode("checkmark");
this.title = this.getPathByNode("label");
this.price = this.getPathByNode("label2");
this.dPrice = this.getPathByNode("label3");
this.spDriverHead = this.getPathByNode("head").getComponent(cc.Sprite);
this.icon = this.getPathByNode("sprite");
this.dIcon = this.getPathByNode("sprite2");
this.dLine = this.getPathByNode("sprite3");
this.addButtonListen(this.node, this, this.onClick);
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(p.EvName.SUCCESS_SAVE_MOUNT_EVENT, this.updateStatus, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(p.EvName.SUCCESS_SAVE_MOUNT_EVENT, this.updateStatus, this);
};
e.prototype.start = function() {
var t = this.title.getComponent(cc.Label), e = this.price.getComponent(cc.Label), o = this.dPrice.getComponent(cc.Label);
this.title.active = !0;
this.price.active = !0;
this.icon.active = !0;
this.dPrice.active = !0;
this.dIcon.active = !0;
this.dLine.active = !0;
var i = r.getItem(this.data, "mount");
t.string = a.getText(i.call);
var s = "mo" + this.data, n = cc.assetManager.getBundle("fashion").get("coatIcon/icon_mont", cc.SpriteAtlas);
this.spDriverHead.spriteFrame = n ? n.getSpriteFrame(s) : null;
var c = h.RoleOtherInfo.mountObj;
if (0 == this.type) if (c.hasOwnProperty(this.data)) this.setPriceState(); else if (0 != i.replace && c.hasOwnProperty(i.replace)) {
o.string = i.price;
e.string = i.upgrade;
} else {
e.string = i.price;
this.setDisState();
} else {
this.price.active = !1;
this.icon.active = !1;
this.dPrice.active = !1;
this.dIcon.active = !1;
this.dLine.active = !1;
}
var l = this.selectDriverId == this.data;
this.chk.active = l;
this.bg.active = !l;
};
e.prototype.setData = function(t, e, o) {
this.data = t;
this.type = e;
this.selectDriverId = o;
};
e.prototype.setPriceState = function() {
this.price.active = !1;
this.icon.active = !1;
this.setDisState();
};
e.prototype.setDisState = function() {
this.dPrice.active = !1;
this.dIcon.active = !1;
this.dLine.active = !1;
};
e.prototype.selectEvent = function(t) {
this.chk.active = t;
this.bg.active = !t;
};
e.prototype.onClick = function() {
l.MessageCenter.dispatch(p.EvName.SELECT_ITEM_EVENT, {
tag1: this.data,
target: this
});
};
e.prototype.updateStatus = function() {
if (0 == this.type) {
var t = r.getItem(this.data, "mount"), e = h.RoleOtherInfo.mountObj;
if (e.hasOwnProperty(this.data)) this.setPriceState(); else if (e.hasOwnProperty(t.replace)) {
this.dPrice.getComponent(cc.Label).string = t.price;
this.dPrice.active = !0;
this.dIcon.active = !0;
this.dLine.active = !0;
this.price.getComponent(cc.Label).string = t.upgrade;
}
}
};
return n([ d ], e);
}(c.UIComponent);
o.DriverShopCell = u;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],