MakeUpBgUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "fb024FUPG1HnrIOzhUO4P9R", "MakeUpBgUI");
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
}, r = this && this.__read || function(t, e) {
var o = "function" == typeof Symbol && t[Symbol.iterator];
if (!o) return t;
var i, s, n = o.call(t), r = [];
try {
for (;(void 0 === e || e-- > 0) && !(i = n.next()).done; ) r.push(i.value);
} catch (t) {
s = {
error: t
};
} finally {
try {
i && !i.done && (o = n.return) && o.call(n);
} finally {
if (s) throw s.error;
}
}
return r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MakeUpBgUI = void 0;
var a = t("../../../scripts/gui/uiComSCript/HDShopBgUI"), c = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../scripts/mgrs/LayerMgr"), h = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.type = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
};
e.prototype.onClickClose = function() {
l.PopUpMgr.removePopUp(this.node, !0);
if (1 == this.type) {
var t = new Promise(function(t) {
c.default.prefabs.load("shopUI/FashionShopUI", cc.Prefab, function(e, o) {
t(o);
});
}), e = new Promise(function(t) {
c.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(e, o) {
t(o);
});
});
Promise.all([ t, e ]).then(function(t) {
var e = r(t, 2), o = (e[0], e[1]), i = cc.instantiate(o);
l.PopUpMgr.addPopUp(i, p.LayerMgr.popUpLayer);
i.addComponent("FashionShopMainUI").showFashionShop();
});
}
};
e.prototype.showMakeupShop = function(t) {
var e = this;
void 0 === t && (t = 0);
this.type = t;
c.default.prefabs.load("shopUI/MakeUpUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
i.addComponent("MakeUpUI");
e.middleNode.addChild(i);
});
};
return n([ h ], e);
}(a.HDShopBgUI);
o.MakeUpBgUI = d;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uiComSCript/HDShopBgUI": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0
} ],