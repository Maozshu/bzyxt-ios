DriverShopBg: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a4c7cWuWzJENYILDsXBMlPi", "DriverShopBg");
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
o.DriverShopBg = void 0;
var r = t("../../../scripts/gui/uiComSCript/HDShopBgUI"), a = t("../../../scripts/mgrs/BundleMgr"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/models/DriverModel"), p = t("../../../scripts/core/events/MessageCenter"), h = t("../../../scripts/utils/EvName"), d = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.icon_mont = null;
return e;
}
e.prototype.setData = function(t, e) {
var o = this;
2 == e && this.hideTopMenu();
a.default.prefabs.load("home/stable", cc.Prefab, function(i, s) {
var n = cc.instantiate(s);
n.getComponent("DriverShopUI").setData(t, e);
o.middleNode.addChild(n);
});
};
e.prototype.addEventListeners = function() {
t.prototype.addEventListeners.call(this);
p.MessageCenter.on(h.EvName.CLOSE_DRIVER_SHOP, this.onClose, this);
};
e.prototype.removeEventListeners = function() {
t.prototype.removeEventListeners.call(this);
p.MessageCenter.off(h.EvName.CLOSE_DRIVER_SHOP, this.onClose, this);
};
e.prototype.onClose = function() {
this.close();
};
e.prototype.close = function() {
l.DriverModel.isShopState = !1;
c.PopUpMgr.removePopUp(this.node, !0);
};
e.prototype.onClickClose = function() {
this.close();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
return n([ d ], e);
}(r.HDShopBgUI);
o.DriverShopBg = u;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uiComSCript/HDShopBgUI": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/DriverModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],