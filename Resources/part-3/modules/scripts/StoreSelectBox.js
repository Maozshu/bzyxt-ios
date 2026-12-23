StoreSelectBox: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ef787Ueyo1PfIsv501OKb5W", "StoreSelectBox");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.StoreSelectBox = void 0;
var a = t("../../../utils/MadNumber"), s = t("../../../models/TowerModel"), l = t("../../../models/vos/RoleBaseInfo"), c = t("../../uicomponents/UIComponent"), p = cc._decorator.ccclass, h = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "comUI/tanchuang/StoreSelectBox";
e.titleLabel = null;
e.amountLabel = null;
e.desLabel = null;
e.numLabel = null;
e.totalLabel = null;
e.limitLabel = null;
e.label4 = null;
e.minBtn10 = null;
e.minBtn1 = null;
e.plusBtn1 = null;
e.plusBtn10 = null;
e.buyBtn = null;
e.costItem = null;
e.priceValue = 0;
e.itemNum = 0;
e._itemNum = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.priceValue = 1;
this.itemNum = 1;
this.priceValue = new a("buiprice");
this._itemNum = new a("buinum");
this.titleLabel = this.getPathByNode("BG1/name");
this.amountLabel = this.getPathByNode("BG1/amount");
this.desLabel = this.getPathByNode("BG1/sv/view/desLabel");
this.numLabel = this.getPathByNode("BG1/sprite1/label2");
this.totalLabel = this.getPathByNode("BG1/sprite1/label");
this.limitLabel = this.getPathByNode("BG1/sprite1/limit");
this.minBtn10 = this.getPathByNode("BG1/sprite1/minus10");
this.label4 = this.getPathByNode("BG1/sprite1/label4");
this.addButtonListen(this.minBtn10, this, this.onChangeNumEvent, 0);
this.minBtn1 = this.getPathByNode("BG1/sprite1/minus1");
this.addButtonListen(this.minBtn1, this, this.onChangeNumEvent, 1);
this.plusBtn1 = this.getPathByNode("BG1/sprite1/plus1");
this.addButtonListen(this.plusBtn1, this, this.onChangeNumEvent, 2);
this.plusBtn10 = this.getPathByNode("BG1/sprite1/plus10");
this.addButtonListen(this.plusBtn10, this, this.onChangeNumEvent, 3);
this.costItem = this.getPathByNode("BG1/sprite1/cost");
this.buyBtn = this.getPathByNode("BG1/button_b_1");
this.addButtonListen(this.buyBtn, this, this.onBuyClick);
this.getPathByNode("BG1").on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
};
e.prototype.start = function() {
this.titleLabel.getComponent(cc.Label).string = "";
this.amountLabel.getComponent(cc.Label).string = "";
this.numLabel.getComponent(cc.Label).string = this.itemNum.toString();
this.desLabel.getComponent(cc.Label).string = "";
this.totalLabel.getComponent(cc.Label).string = "0";
};
e.prototype.setPriceValue = function(t) {
this.priceValue.value = t;
};
e.prototype.getPriceValue = function() {
return Math.floor(this.priceValue.value);
};
e.prototype.onChangeNumEvent = function() {};
e.prototype.onBuyClick = function() {};
e.prototype.getAmount = function(t) {
var e = 0, o = l.RoleBaseInfo.getStorableItemObj(), i = s.TowerModel.getTowerUseItems();
for (var n in i) o[n] = i[n];
for (var r in o) if (o[r].numbers > 0 && o[r].itemId == t) return o[r].numbers;
return e;
};
return r([ p ], e);
}(c.UIComponent);
o.StoreSelectBox = h;
cc._RF.pop();
}, {
"../../../models/TowerModel": "TowerModel",
"../../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../../utils/MadNumber": "MadNumber",
"../../uicomponents/UIComponent": "UIComponent"
} ],