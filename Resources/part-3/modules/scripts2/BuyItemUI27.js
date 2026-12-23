BuyItemUI27: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "47c45xL1YlNbbWvgIMkStu+", "BuyItemUI27");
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
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/utils/EvName"), c = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../../scripts/models/InventoryModel"), d = t("../../../../scripts/gui/uicomponents/Alert"), u = t("../../../../scripts/models/ActiveModel"), g = t("../../../../scripts/gui/uiComSCript/tanchuang/StoreSelectBox"), f = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), m = t("../../../../scripts/gameconfigs/AppData"), v = t("../../../../scripts/models/StoreModel"), y = cc._decorator.ccclass, I = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.max = 0;
e.itemId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
};
e.prototype.setData = function(t) {
this.data = t;
this.max = t.leftCount;
this.itemId = t.itemId;
var e = t.price;
this.itemNum = p.RoleBaseInfo.gold < e ? 0 : 1;
this.setPriceValue(e);
};
e.prototype.start = function() {
var t = l.getItem(this.itemId, "item");
this.titleLabel.getComponent(cc.Label).string = c.getText(t.Name);
this.amountLabel.getComponent(cc.Label).string = c.getText("5871") + ":" + p.RoleBaseInfo.getItemNum(this.itemId);
this.desLabel.getComponent(cc.Label).string = c.getText(t.Description) + h.InventoryModel.getCycleNotRemainDes(t);
this.limitLabel.getComponent(cc.Label).string = this.max + "";
this.label4.getComponent(cc.Label).string = c.getText(6001799);
this.numLabel.getComponent(cc.Label).string = String(this.itemNum);
this.totalLabel.getComponent(cc.Label).string = "" + this.itemNum * this.getPriceValue();
this.limitLabel.active = this.max > 0;
this.label4.active = this.max > 0;
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(a.EvName.BUY_ITEM_SUCCESS, this.onBuySuccess, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(a.EvName.BUY_ITEM_SUCCESS, this.onBuySuccess, this);
};
e.prototype.onBuySuccess = function() {
f.PopUpMgr.removePopUp(this.node);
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
this.totalLabel.getComponent(cc.Label).string = "" + this.itemNum * this.getPriceValue();
};
e.prototype.onBuyClick = function() {
if (!(this.itemNum <= 0)) {
var t = this, e = this.getPriceValue() * this.itemNum;
e > p.RoleBaseInfo.gold && v.StoreModel.openChargeList();
var o = l.getItem(this.itemId, "item"), i = c.getText(1063).replace(/\[1\]/, e).replace(/\[2\]/, this.itemNum + ("en" == m.lang ? "" : c.getText(131)) + c.getText(o.Name));
d.default.show(i, [ {
flag: 0,
name: c.getText("332")
}, {
flag: 1,
name: c.getText("333")
} ], function(e) {
0 == e && u.ActiveModel.reqBuyTicket(t.itemNum);
});
}
};
return n([ y ], e);
}(g.StoreSelectBox);
o.default = I;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/AppData": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uiComSCript/tanchuang/StoreSelectBox": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/models/ActiveModel": void 0,
"../../../../scripts/models/InventoryModel": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0
} ],