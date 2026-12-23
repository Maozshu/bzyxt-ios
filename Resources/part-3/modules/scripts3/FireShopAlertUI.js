FireShopAlertUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "de002XiVxdNE7m41pFGhvm3", "FireShopAlertUI");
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
o.FireShopAlertUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../../scripts/gui/uicomponents/Alert"), h = t("../../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../model3/FireModel"), d = cc._decorator, g = d.ccclass, m = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.des = null;
e.cost = null;
e.btnBuy = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("Bg/nameLabel").getComponent(cc.Label);
this.des = this.getPathByNode("Bg/des").getComponent(cc.Label);
this.cost = this.getPathByNode("Bg/cost").getComponent(cc.Label);
this.addButtonListen(this.btnBuy, this, this.onClickBuy);
this.myData = u.FireModel.shopData[this.data[0]][this.data[1]];
var e = a.getItem(this.myData[1][0], "item");
if (e) {
this.nameLabel.string = c.getText(e.Name);
var o = this.myData[1][1];
parseInt(o) > 1 && (this.nameLabel.string += "*" + o);
this.des.string = c.getText(e.Description);
var i = a.getItem(this.myData[2][0], "item");
this.cost.string = c.getText(i.Name) + "*" + this.myData[2][1];
}
};
e.prototype.onClickBuy = function() {
h.RoleBaseInfo.getItemNum(this.myData[2][0]) < this.myData[2][1] ? l.default.show(c.getText(7863)) : u.FireModel.exchangeShop(this.myData[0]);
p.PopUpMgr.removePopUp(this.node);
};
n([ m(cc.Node) ], e.prototype, "btnBuy", void 0);
return n([ g ], e);
}(r.UIComponent);
o.FireShopAlertUI = f;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../model3/FireModel": "FireModel"
} ],