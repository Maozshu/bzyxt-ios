BuyItemUI30: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "56fe1sI53tC179hFgg94loK", "BuyItemUI30");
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
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gui/uiComSCript/tanchuang/StoreSelectBox"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../../scripts/net/NetMgr"), h = t("../../../net3/HttpConst3"), u = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../../scripts/gui/uicomponents/Alert"), g = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.altarId = 0;
e.costItemId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.getPathByNode("BG1/sprite1/label3").active = !1;
this.buyBtn.getChildByName("Label").getComponent(cc.Label).string = r.getText(6016171);
this.totalLabel.anchorX = .5;
this.amountLabel.active = !1;
};
e.prototype.start = function() {
var t = a.getItem(this.altarId, "torch_altar");
this.costItemId = t.cost[0];
var e = t.cost[1];
this.setPriceValue(e);
this.titleLabel.getComponent(cc.Label).string = r.getText(t.name);
this.desLabel.getComponent(cc.Label).string = r.getText(t.text);
this.updateNumShow(1);
};
e.prototype.setData = function(t) {
this.altarId = t;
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
var e = p.RoleBaseInfo.getItemNum(this.costItemId), o = this.getPriceValue(), i = Math.max(Math.floor(e / o), 1);
this.itemNum = t > i ? i : t <= 0 ? 1 : t;
var s = a.getItem(this.costItemId, "item");
this.numLabel.getComponent(cc.Label).string = String(this.itemNum);
this.totalLabel.getComponent(cc.Label).string = r.getText(s.Name) + "：" + e + "/" + this.itemNum * o;
};
e.prototype.onBuyClick = function() {
var t = this, e = this.itemNum * this.getPriceValue();
if (e > p.RoleBaseInfo.getItemNum(this.costItemId)) d.default.show(r.getText(1455)); else if (this.itemNum > 0) {
var o = a.getItem(this.altarId, "torch_altar");
d.default.show(r.getText(6016184).replace(/\[1\]/, String(e)).replace(/\[2\]/, r.getText(o.name)), [ {
name: r.getText(332),
flag: 0
}, {
name: r.getText(333),
flag: 1
} ], function(e) {
if (0 === e) {
l.NetMgr.http.sendRequest(h.HttpConst3.TORCH_ALTAR, {
id: t.altarId,
num: t.itemNum
});
u.PopUpMgr.removePopUp(t.node);
}
});
}
};
return n([ g ], e);
}(c.StoreSelectBox);
o.default = m;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uiComSCript/tanchuang/StoreSelectBox": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/net/NetMgr": void 0,
"../../../net3/HttpConst3": "HttpConst3"
} ],