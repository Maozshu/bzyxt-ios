HouseShopBgUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d9d5emwLRtDy7/mHPdYo2uI", "HouseShopBgUI");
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
o.HouseShopBgUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/mgrs/BundleMgr"), c = t("../../../scripts/utils/EvName"), l = t("../../../scripts/gui/uiComSCript/HDShopBgUI"), p = t("../../../scripts/gui/uicomponents/Alert"), h = t("../../../scripts/gameconfigs/LangMgr"), d = t("../../../scripts/core/ui/mgrs/PopUpMgr"), u = cc._decorator, g = u.ccclass, f = (u.property, 
function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
};
e.prototype.addEventListeners = function() {
t.prototype.addEventListeners.call(this);
r.MessageCenter.on(c.EvName.SALE_RANDOM_SHOP, this.onBuySuccess, this);
};
e.prototype.removeEventListeners = function() {
t.prototype.removeEventListeners.call(this);
r.MessageCenter.off(c.EvName.SALE_RANDOM_SHOP, this.onBuySuccess, this);
};
e.prototype.showHouseShopUI = function(t) {
var e = this;
a.default.prefabs.load("shopUI/HouseShopUI", cc.Prefab, function(o, i) {
var s = cc.instantiate(i);
s.getComponent("HouseShopUI").setData(t);
e.middleNode.addChild(s);
});
};
e.prototype.onClickClose = function() {
var t = this;
p.default.show(h.getText(4842), [ {
flag: 0,
name: h.getText(579)
}, {
flag: 1,
name: h.getText(580)
} ], function(e) {
0 == e && d.PopUpMgr.removePopUp(t.node);
}, "", !1);
};
return n([ g ], e);
}(l.HDShopBgUI));
o.HouseShopBgUI = f;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uiComSCript/HDShopBgUI": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/utils/EvName": void 0
} ],