BuyItemUI29: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "71d8a7xuZNHkIiRZXcOJZdl", "BuyItemUI29");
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
var r = t("../../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../../scripts/models/StoreModel"), l = t("../../../../scripts/gui/uicomponents/Alert"), h = t("../../../model3/AnniversaryModel"), u = t("../../../../scripts/gameconfigs/CFMgr"), d = t("../../../../scripts/models/vos/RoleBaseInfo"), g = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._max = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.setBuyItemUI(!0);
this.maxBtn.active = !0;
this.saleBtn.string = a.getText(118);
this.itemName.string = a.getText(6007150);
this._max = u.getConstByID(553);
var e = h.AnniversaryModel.lTaskRates, o = u.getTable("anniversary_pass_liveness"), i = 0;
for (var s in o) if (4 == o[s].type) {
i = e[s] ? e[s] : 0;
break;
}
this.numTitleLabel2.getComponent(cc.Label).string = a.getText(4802) + ": " + i;
this._max -= i;
this.setPriceValue(u.getConstByID(552));
var n = Math.floor(d.RoleBaseInfo.gold / this.getPriceValue());
n < this._max && (this._max = n);
this.priceText.string = String(this.itemNum * this.getPriceValue());
};
e.prototype.onChangeNumEvent = function(t) {
var e = t.node.tag1;
this.changeNum(Number(e));
};
e.prototype.changeNum = function(t) {
switch (t) {
case 0:
this.itemNum -= 10;
break;

case 1:
this.itemNum--;
break;

case 2:
this.itemNum++;
break;

case 3:
this.itemNum += 10;
}
if (this.itemNum < 0) this.itemNum = 0; else if (this.itemNum > this._max) this.itemNum = this._max; else if (this.itemNum * this.getPriceValue() > d.RoleBaseInfo.gold) {
c.PopUpMgr.removePopUp(this.node);
p.StoreModel.openChargeList();
}
this.updateNumView();
};
e.prototype.updateNumView = function() {
this.numText.string = String(this.itemNum);
this.priceText.string = String(this.itemNum * this.getPriceValue());
};
e.prototype.onMaxClick = function() {
this.itemNum = this._max;
this.updateNumView();
};
e.prototype.onBuyClick = function() {
var t = this;
if (this.itemNum <= 0) c.PopUpMgr.removePopUp(this.node); else {
var e = this.itemNum * this.getPriceValue();
if (e > d.RoleBaseInfo.gold) {
c.PopUpMgr.removePopUp(this.node);
p.StoreModel.openChargeList();
} else l.default.show(a.getText(1063).replace(/\[1\]/, e.toString()).replace(/\[2\]/, a.getText(6010809) + "X" + this.itemNum), [ {
name: a.getText(332),
flag: 0
}, {
name: a.getText(333),
flag: 1
} ], function(e) {
if (0 == e) {
c.PopUpMgr.removePopUp(t.node);
h.AnniversaryModel.reqBuyAnnPassLiveness(t.itemNum);
}
});
}
};
return n([ g ], e);
}(r.ChooseItemUI);
o.default = m;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../model3/AnniversaryModel": "AnniversaryModel"
} ],