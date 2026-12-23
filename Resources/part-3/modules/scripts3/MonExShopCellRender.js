MonExShopCellRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f15dctpQ1dKIJqZs82c2f48", "MonExShopCellRender");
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
o.MonExShopCellRender = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../model3/MonopoModel"), l = t("../../../../scripts/gui/uicomponents/Alert"), h = t("../../../../scripts/mgrs/BundleMgr"), u = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../../scripts/mgrs/LayerMgr"), g = cc._decorator, m = g.ccclass, f = (g.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._data = {};
e.nameTxt = null;
e.desTxt = null;
e.txtW = null;
e.txtM = null;
e.buyBtn = null;
e.termTxt = null;
e.icon = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameTxt = this.getPathByNode("Name").getComponent(cc.Label);
this.desTxt = this.getPathByNode("Material").getComponent(cc.Label);
this.termTxt = this.getPathByNode("Own");
this.txtW = this.getPathByNode("label2").getComponent(cc.Label);
this.txtM = this.getPathByNode("label3").getComponent(cc.Label);
this.buyBtn = this.getPathByNode("buyBtn");
this.addButtonListen(this.buyBtn, this, this.onBuyCallBack);
this.icon = this.getPathByNode("icon");
if (p.MonopoModel.getMonolopActiveState()) {
var e = this.getPathByNode("icon0"), o = this.getPathByNode("icon1");
this.setSpriteFrameName(e, "dafuweng/trade", "bag_small", null, h.default.monolopBundle);
this.setSpriteFrameName(o, "dafuweng/dice_ui", "dice_xxb", null, h.default.monolopBundle);
}
};
e.prototype.start = function() {};
e.prototype.setData = function(t) {
this._data = t;
this.dataChanged();
};
e.prototype.dataChanged = function() {
var t = a.getItem(this._data.id, "dicegoods"), e = a.getItem(t.unlocklevel, "dicebuilding"), o = this._data.lockState <= 0;
this.setSpriteFrameName(this.icon, "dafuweng/trade", t.pic, null, h.default.monolopBundle);
this.nameTxt.string = c.getText(t.goods);
this.desTxt.string = c.getText(t.des);
var i = o ? "？" : t.weight, s = o ? "？？？" : this._data.price;
this._data.former;
this.txtW.string = i;
this.txtM.string = s.toString();
this.buyBtn.active = !o;
this.termTxt.active = o;
var n = c.getText(e.name);
this.termTxt.getComponent(cc.Label).string = c.getText(7586).replace(/\[1\]/, n);
};
e.prototype.onBuyCallBack = function() {
var t = p.MonopoModel.getStartCoinNum();
if (t < this._data.price) l.default.show(c.getText(7594)); else {
var e = {
id: this._data.id,
fund: t,
price: this._data.price,
type: 0
};
h.default.monolopBundle.load("monopoly/MonoBuyItemUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
u.PopUpMgr.addPopUp(i, d.LayerMgr.popUpLayer, 1, !0);
i.getComponent("MonoBuyItemUI").setData(e);
});
}
};
return n([ m ], e);
}(r.UIComponent));
o.MonExShopCellRender = f;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../model3/MonopoModel": "MonopoModel"
} ],