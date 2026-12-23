MonolopSelect: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "effc8+pAtdAvKHecaNuSLd4", "MonolopSelect");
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
o.MonolopSelect = void 0;
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI"), p = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../model3/MonopoModel"), u = t("./MonoplyStateMgr"), d = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.itemObj = {};
e.buyMaxNum = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemObj = {};
this.setBuyItemUI(!0);
this.setIsGoldSprite(!0);
this.numTitleLabel2.getComponent(cc.Label).string = r.getText(113);
};
e.prototype.setData = function(t) {
this.itemObj = t;
l.RoleBaseInfo.gold < this.itemObj.price && (this.itemNum = 0);
this.setPriceValue(this.itemObj.price);
var e = a.getConstByID(213);
this.buyMaxNum = e - parseInt(this.itemObj.buyTime);
0 == this.buyMaxNum && (this.itemNum = 0);
this.itemName.string = r.getText("4801");
this.priceText.string = (this.getPriceValue() * this.itemNum).toString();
this.saleBtn.string = r.getText(118);
this.numText.string = this.itemNum.toString();
this.limitNum.active = !0;
this.limitNum.getComponent(cc.Label).string = r.getText("4802") + this.itemObj.buyTime + "/500";
};
e.prototype.onChangeNumEvent = function(t) {
var e = t.node.tag1;
if (0 == e && this.itemNum >= 10) this.itemNum -= 10; else if (0 == e && this.itemNum < 10) this.itemNum = 0; else if (1 == e && this.itemNum >= 1) this.itemNum--; else if (2 == e) {
var o = this.getPriceValue() * (this.itemNum + 1);
l.RoleBaseInfo.gold >= o ? this.buyMaxNum >= o ? this.itemNum++ : this.itemNum = this.buyMaxNum : u.MonoplyState.openChargeList();
} else if (3 == e) {
o = this.getPriceValue() * (this.itemNum + 10);
if (l.RoleBaseInfo.gold >= o) this.buyMaxNum >= o ? this.itemNum += 10 : this.itemNum = this.buyMaxNum; else {
var i = Math.floor(l.RoleBaseInfo.gold / this.getPriceValue());
this.itemNum == i && u.MonoplyState.openChargeList();
this.itemNum = i;
}
}
this.itemNum = Math.min(this.itemNum, this.buyMaxNum);
this.priceText.string = (this.getPriceValue() * this.itemNum).toString();
this.numText.string = this.itemNum.toString();
};
e.prototype.onBuyClick = function() {
p.PopUpMgr.removePopUp(this.node);
this.itemNum <= 0 || h.MonopoModel.reqExchangeGiftNum(this.itemNum);
};
return n([ d ], e);
}(c.ChooseItemUI);
o.MonolopSelect = g;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../model3/MonopoModel": "MonopoModel",
"./MonoplyStateMgr": "MonoplyStateMgr"
} ],