SaleShopQiMain: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8a5a6gRctpPPqbkiyYtQM/U", "SaleShopQiMain");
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
o.SaleShopQiMain = void 0;
var r = t("../../../scripts/gui/uiComSCript/HDShopBgUI"), a = t("../../../scripts/mgrs/BundleMgr"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/utils/EvName"), p = t("../../../scripts/gui/uicomponents/Alert"), h = t("../../../scripts/gameconfigs/LangMgr"), d = t("../../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../../scripts/models/vos/RoleBaseInfo"), g = cc._decorator.ccclass, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.randomData = {};
e.curLayer = null;
e.Bg = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.randomData = {};
this.Bg = this.getPathByNode("Bg");
};
e.prototype.start = function() {
t.prototype.start.call(this);
};
e.prototype.showSaleShopUI = function(t) {
this.randomData = t;
if (t.curGold) {
u.RoleBaseInfo.gold = t.curGold;
this.goldNum.getComponent(cc.Label).string = " " + u.RoleBaseInfo.gold;
}
var e = this;
a.default.prefabs.load("shopUI/ItemsqiUI", cc.Prefab, function(o, i) {
var s = cc.instantiate(i);
e.middleNode.addChild(s);
s.addComponent("SaleShopQiUI").setShowData(t, 6, e);
e.curLayer = s;
});
a.default.prefabs.load("shopUI/ItemstabqiUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
i.addComponent("SaleShopQiBtnList");
e.Bg.addChild(i);
});
};
e.prototype.addEventListeners = function() {
t.prototype.addEventListeners.call(this);
c.MessageCenter.on(l.EvName.SALE_QI_EVENT, this.onChangeRandomShop, this);
};
e.prototype.removeEventListeners = function() {
t.prototype.removeEventListeners.call(this);
c.MessageCenter.off(l.EvName.SALE_QI_EVENT, this.onChangeRandomShop, this);
};
e.prototype.onChangeRandomShop = function(t, e) {
var o = this;
o.curLayer && o.middleNode.destroyAllChildren();
this.delay(.1).then(function() {
a.default.prefabs.load("shopUI/ItemsqiUI", cc.Prefab, function(t, i) {
var s = cc.instantiate(i);
o.middleNode.addChild(s);
s.addComponent("SaleShopQiUI").setShowData(o.randomData, e, o);
o.curLayer = s;
});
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
}(r.HDShopBgUI);
o.SaleShopQiMain = f;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uiComSCript/HDShopBgUI": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],