BuyItemUI31: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2cd1cOR3ftN/IJOrMdjfKcW", "BuyItemUI31");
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
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gui/uiComSCript/tanchuang/StoreSelectBox"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../../scripts/gui/uicomponents/Alert"), u = t("../../../../scripts/models/ActiveModel"), d = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.costItemId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.getPathByNode("BG1/sprite1/label3").active = !1;
this.totalLabel.anchorX = .5;
};
e.prototype.start = function() {
var t = a.getItem(this.data[1][0], "item");
this.costItemId = this.data[2][0];
var e = this.data[2][1];
this.setPriceValue(e);
this.titleLabel.getComponent(cc.Label).string = r.getText(t.Name);
this.desLabel.getComponent(cc.Label).string = r.getText(t.Description);
this.updateNumShow(1);
this.amountLabel.getComponent(cc.Label).string = r.getText(110) + ":" + p.RoleBaseInfo.getItemNum(this.data[1][0]);
};
e.prototype.setData = function(t) {
this.data = t;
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
this.updateNumShow(o);
};
e.prototype.updateNumShow = function(t) {
var e = p.RoleBaseInfo.getItemNum(this.costItemId), o = this.getPriceValue(), i = Math.min(Math.max(1, Math.floor(e / o)), this.data[3] - this.data[4]);
this.itemNum = t <= 0 ? 1 : t > i ? i : t;
var s = a.getItem(this.costItemId, "item");
this.numLabel.getComponent(cc.Label).string = String(this.itemNum);
this.totalLabel.getComponent(cc.Label).string = r.getText(s.Name) + "：" + e + "/" + this.itemNum * o;
};
e.prototype.onBuyClick = function() {
if (this.itemNum * this.getPriceValue() > p.RoleBaseInfo.getItemNum(this.costItemId)) h.default.show(r.getText(1455)); else if (this.itemNum > 0) {
u.ActiveModel.reqBMExchange(this.data[0], this.itemNum);
l.PopUpMgr.removePopUp(this.node);
}
};
return n([ d ], e);
}(c.StoreSelectBox);
o.default = g;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uiComSCript/tanchuang/StoreSelectBox": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/models/ActiveModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0
} ],