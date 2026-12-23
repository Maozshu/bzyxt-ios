FashionShopMainUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "181b0Hv6n1IYoHCVI9JW5Gm", "FashionShopMainUI");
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
o.FashionShopMainUI = void 0;
var r = t("../../../scripts/gui/uiComSCript/HDShopBgUI"), a = t("../../../scripts/mgrs/BundleMgr"), c = t("../../../scripts/models/MakeUpModel"), l = cc._decorator.ccclass, p = function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.showFashionShop = function(t) {
var e = this;
void 0 === t && (t = null);
t || this.hideTopMenu();
a.default.prefabs.load("shopUI/FashionShopUI", cc.Prefab, function(o, i) {
var s = cc.instantiate(i);
s.getComponent("FashionShopUI").setData(t);
e.middleNode.addChild(s);
});
};
e.prototype.showFashionNewShop = function(t) {
var e = this;
a.default.prefabs.load("shopUI/FashionShopNewUI", cc.Prefab, function(o, i) {
var s = cc.instantiate(i);
s.getComponent("FashionShopNewUI").setData(t);
e.middleNode.addChild(s);
});
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
c.MakeUpModel.fashionShopMainUI = null;
};
return n([ l ], e);
}(r.HDShopBgUI);
o.FashionShopMainUI = p;
cc._RF.pop();
}, {
"../../../scripts/gui/uiComSCript/HDShopBgUI": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/MakeUpModel": void 0
} ],