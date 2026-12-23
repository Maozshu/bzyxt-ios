BuyItemUI4: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a59f6EfS6BMV4fzsqxPwu2w", "BuyItemUI4");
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
o.BuyItemUI4 = void 0;
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI"), c = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../../scripts/models/vos/RoleBaseInfo"), p = t("../../../../scripts/models/GamblingModel"), h = t("../../../../scripts/models/RoleOtherInfo"), d = t("../../../../scripts/gui/uicomponents/Alert"), u = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.itemObj = {};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemObj = {};
this.setBuyItemUI(!0);
this.setChipIcon();
this.numTitleLabel2.getComponent(cc.Label).string = r.getText("113");
};
e.prototype.setData = function(t) {
this.itemObj = t;
(l.RoleBaseInfo.chipNum < this.itemObj.price || h.RoleOtherInfo.chipTimes >= h.RoleOtherInfo.chipMaxTimes) && (this.itemNum = 0);
this.setPriceValue(this.itemObj.price);
this.itemName.string = r.getText("822");
this.priceText.string = (this.getPriceValue() * this.itemNum).toString();
this.saleBtn.string = r.getText(818);
this.numText.string = this.itemNum.toString();
};
e.prototype.onChangeNumEvent = function(t) {
var e = t.node.tag1;
if (0 == e && this.itemNum >= 10) this.itemNum -= 10; else if (0 == e && this.itemNum < 10) this.itemNum = 0; else if (1 == e && this.itemNum >= 1) this.itemNum--; else if (2 == e) {
var o = this.getPriceValue() * (this.itemNum + 1);
this.itemNum < h.RoleOtherInfo.chipMaxTimes - h.RoleOtherInfo.chipTimes ? l.RoleBaseInfo.chipNum >= o ? this.itemNum++ : d.default.show(r.getText(949)) : d.default.show(r.getText(1017));
} else if (3 == e) {
var i = this.getPriceValue() * (this.itemNum + 10), s = Math.ceil(h.RoleOtherInfo.chipMaxTimes - h.RoleOtherInfo.chipTimes);
if (this.itemNum < s) if (l.RoleBaseInfo.chipNum >= i) this.itemNum + 10 >= s ? this.itemNum = s : this.itemNum += 10; else {
var n = Math.floor(Math.ceil(l.RoleBaseInfo.chipNum) / this.getPriceValue());
if (this.itemNum >= n) d.default.show(r.getText(949)); else {
n >= s && (n = s);
this.itemNum = n;
}
} else d.default.show(r.getText(1017));
}
this.priceText.string = (this.getPriceValue() * this.itemNum).toString();
this.numText.string = this.itemNum.toString();
};
e.prototype.onBuyClick = function() {
c.PopUpMgr.removePopUp(this.node);
this.itemNum <= 0 || p.GamblingModel.reqExchangeChip(2, this.itemNum);
};
return n([ u ], e);
}(a.ChooseItemUI);
o.BuyItemUI4 = g;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/models/GamblingModel": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0
} ],