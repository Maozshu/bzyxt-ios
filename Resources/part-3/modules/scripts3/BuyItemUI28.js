BuyItemUI28: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6855eIU5nFL0LhdjU/D60m9", "BuyItemUI28");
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
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/models/vos/RoleBaseInfo"), c = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../../scripts/gui/uiComSCript/tanchuang/StoreSelectBox"), l = t("../../../model3/AlchemyModel"), h = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.max = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.titleLabel.active = !1;
this.amountLabel.active = !1;
this.minBtn10.active = !1;
this.plusBtn10.active = !1;
};
e.prototype.setData = function(t) {
this.data = t;
this.max = l.AlchemyModel.alchemyDataList[t.type].mendNum;
var e = l.AlchemyModel.alchemyPrice;
this.itemNum = a.RoleBaseInfo.gold < e ? 0 : 1;
this.setPriceValue(e);
};
e.prototype.start = function() {
this.numLabel.getComponent(cc.Label).string = String(this.itemNum);
this.totalLabel.getComponent(cc.Label).string = this.itemNum * this.getPriceValue() + " " + r.getText(506);
};
e.prototype.onChangeNumEvent = function(t) {
var e = t.node.tag1, o = this.itemNum;
switch (e) {
case 0:
o -= 10;
break;

case 1:
o -= 1;
break;

case 2:
o += 1;
break;

case 3:
o += 10;
}
o > this.max ? this.itemNum = this.max : this.itemNum = o <= 0 ? 1 : o;
this.numLabel.getComponent(cc.Label).string = String(this.itemNum);
this.totalLabel.getComponent(cc.Label).string = this.itemNum * this.getPriceValue() + " " + r.getText(506);
};
e.prototype.onBuyClick = function() {
this.itemNum <= 0 || c.PopUpMgr.removePopUp(this.node);
};
return n([ h ], e);
}(p.StoreSelectBox);
o.default = u;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uiComSCript/tanchuang/StoreSelectBox": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../model3/AlchemyModel": "AlchemyModel"
} ],