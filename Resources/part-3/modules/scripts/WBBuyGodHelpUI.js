WBBuyGodHelpUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "93323QUMiNI1rLCwMM/O8RW", "WBBuyGodHelpUI");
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
o.WBBuyGodHelpUI = void 0;
var a = t("../uicomponents/Alert"), s = t("../../gameconfigs/LangMgr"), l = t("../../models/StoreModel"), c = t("../../core/ui/mgrs/PopUpMgr"), p = cc._decorator, h = p.ccclass, u = p.property, f = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.priceLabel = null;
e.numTxt = null;
e.addBtn = null;
e.subBtn = null;
e.buyBtn = null;
e.numAtkBonus = 0;
e.totalBuyChances = 0;
e._amount = 1;
return e;
}
e.prototype.start = function() {
var t = this.numAtkBonus < this.totalBuyChances;
this.buyBtn.interactable = t;
this.amount = t ? 1 : 0;
};
e.prototype.onAddClick = function() {
this.amount + this.numAtkBonus >= this.totalBuyChances ? a.default.show(s.getText(954).replace(/\[1\]/g, this.totalBuyChances)) : ++this.amount;
};
e.prototype.onMaxClick = function() {
this.amount = this.totalBuyChances - this.numAtkBonus;
};
e.prototype.onSubClick = function() {
--this.amount;
};
e.prototype.onBuyClick = function() {
l.StoreModel.reqQuickBuy(1, this.amount);
c.PopUpMgr.removePopUp(this.node);
};
Object.defineProperty(e.prototype, "amount", {
get: function() {
return this._amount;
},
set: function(t) {
this._amount = t;
this.numTxt.string = t.toString();
this.priceLabel.string = (20 * t).toString();
this.subBtn.interactable = this._amount > 1;
},
enumerable: !1,
configurable: !0
});
r([ u(cc.Label) ], e.prototype, "priceLabel", void 0);
r([ u(cc.Label) ], e.prototype, "numTxt", void 0);
r([ u(cc.Button) ], e.prototype, "addBtn", void 0);
r([ u(cc.Button) ], e.prototype, "subBtn", void 0);
r([ u(cc.Button) ], e.prototype, "buyBtn", void 0);
return r([ h ], e);
}(cc.Component);
o.WBBuyGodHelpUI = f;
cc._RF.pop();
}, {
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../models/StoreModel": "StoreModel",
"../uicomponents/Alert": "Alert"
} ],