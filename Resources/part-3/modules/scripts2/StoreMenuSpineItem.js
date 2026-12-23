StoreMenuSpineItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8ed46PaGAtA440a1T79wwI/", "StoreMenuSpineItem");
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
o.StoreMenuSpineItem = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/utils/EvName"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = cc._decorator.ccclass, p = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.spine = null;
e.back = 0;
e.callBack = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.spine = this.getPathByNode("spine");
this.addButtonListen(this.node, this, this.onClick, 0, 350);
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(a.EvName.STORE_SHOP_EVENT_SPINE, this.onStoreShopEventPage, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(a.EvName.STORE_SHOP_EVENT_SPINE, this.onStoreShopEventPage, this);
};
e.prototype.start = function() {};
e.prototype.setData = function(t, e) {
this.data = t;
t.hasOwnProperty("back") && (this.back = t.back);
this.callBack = e;
};
e.prototype.onClick = function() {
this.callBack && this.callBack();
};
e.prototype.onStoreShopEventPage = function() {
this.spine.getComponent(sp.Skeleton).setAnimation(0, "atk02", !1);
};
return n([ l ], e);
}(c.UIComponent);
o.StoreMenuSpineItem = p;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/utils/EvName": void 0
} ],