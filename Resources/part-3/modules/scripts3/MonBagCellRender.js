MonBagCellRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "33fc1+h92VEGrqPCCn2zEY4", "MonBagCellRender");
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
o.MonBagCellRender = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../model3/MonopoModel"), l = t("../../../../scripts/mgrs/BundleMgr"), h = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../../../scripts/mgrs/LayerMgr"), d = cc._decorator, g = d.ccclass, m = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._data = {};
e.txtList = Array();
e.icon = null;
e.upOrDown = null;
e.sellBtn = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.addButtonListen(this.sellBtn, this, this.onSellCallBack);
if (p.MonopoModel.getMonolopActiveState()) {
var e = this.getPathByNode("icon0"), o = this.getPathByNode("icon1");
this.setSpriteFrameName(e, "dafuweng/trade", "bag_small", null, l.default.monolopBundle);
this.setSpriteFrameName(o, "dafuweng/dice_ui", "dice_xxb", null, l.default.monolopBundle);
}
};
e.prototype.setData = function(t) {
this._data = t;
this.dataChanged();
};
e.prototype.dataChanged = function() {
var t = a.getItem(this._data.id, "dicegoods");
this.setSpriteFrameName(this.icon, "dafuweng/trade", t.pic, null, l.default.monolopBundle);
var e = this._data.num, o = t.weight, i = this._data.total / e, s = this._data.sell, n = this._data.former;
this.txtList[0].string = c.getText(t.goods);
this.txtList[1].string = e;
this.txtList[2].string = o;
this.txtList[3].string = i.toFixed(0);
this.txtList[4].string = s;
var r = null;
s < n ? r = "goodsprice_down" : s > n && 0 != n && (r = "goodspriceup");
if (r) {
this.upOrDown.active = !0;
this.setSpriteFrameName(this.upOrDown, "dafuweng/trade", r, null, l.default.monolopBundle);
} else this.upOrDown.active = !1;
};
e.prototype.onSellCallBack = function() {
var t = {
id: this._data.id,
fund: p.MonopoModel.getStartCoinNum(),
price: this._data.sell,
type: 1
};
l.default.monolopBundle.load("monopoly/MonoBuyItemUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
h.PopUpMgr.addPopUp(i, u.LayerMgr.popUpLayer, 1, !0);
i.getComponent("MonoBuyItemUI").setData(t);
});
};
n([ m([ cc.Label ]) ], e.prototype, "txtList", void 0);
n([ m(cc.Node) ], e.prototype, "icon", void 0);
n([ m(cc.Node) ], e.prototype, "upOrDown", void 0);
n([ m(cc.Node) ], e.prototype, "sellBtn", void 0);
return n([ g ], e);
}(r.UIComponent);
o.MonBagCellRender = f;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../model3/MonopoModel": "MonopoModel"
} ],