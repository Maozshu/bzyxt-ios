SkinActiveAllBuyUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "85dcbQfb6RJQ7fH0xxQuMPL", "SkinActiveAllBuyUI");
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
o.SkinActiveAllBuyUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../model3/SkinModel"), p = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../../scripts/gui/uicomponents/Alert"), h = t("../../../../scripts/gameconfigs/LangMgr"), u = t("../../../../scripts/models/vos/RoleBaseInfo"), d = cc._decorator, g = d.ccclass, m = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/skinActiveShop/SkinActiveAllBuyUI";
e.costNum = null;
e.btnBuy = null;
e.btnNotBuy = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.costNum = this.getPathByNode("costNum").getComponent(cc.Label);
this.addButtonListen(this.btnBuy, this, this.onClickBuy);
this.addButtonListen(this.btnNotBuy, this, this.onClickNotBuy);
this.costNum.string = this.getAllCost().toString();
};
e.prototype.onClickNotBuy = function() {
p.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickBuy = function() {
if (!c.SkinModel.isActiveCanBuy()) {
l.default.show(h.getText(6003633));
return !1;
}
if (this.getAllCost() > u.RoleBaseInfo.gold) l.default.show(h.getText(9223)); else {
c.SkinModel.buyAllActiveShop();
p.PopUpMgr.removePopUp(this.node);
}
};
e.prototype.getAllCost = function() {
var t = 0;
c.SkinModel.activeShopIdArr.forEach(function(e) {
var o = a.getItem(e, "skillskin_shop");
t += o.price;
});
return t = Math.floor(.9 * t);
};
n([ m(cc.Node) ], e.prototype, "btnBuy", void 0);
n([ m(cc.Node) ], e.prototype, "btnNotBuy", void 0);
return n([ g ], e);
}(r.UIComponent);
o.SkinActiveAllBuyUI = f;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../model3/SkinModel": "SkinModel"
} ],