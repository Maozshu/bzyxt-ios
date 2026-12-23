FashionShopAlertUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a344cnFaplCYbMbWFwyD6IO", "FashionShopAlertUI");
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
o.FashionShopAlertUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/models/MakeUpModel"), l = t("../../../scripts/models/UserModel"), p = t("../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../scripts/gui/uicomponents/UIComponent"), d = t("../../../scripts/models/InventoryModel"), u = t("../../../scripts/mgrs/TimeMgr"), g = cc._decorator.ccclass, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/FashionShopAlertUI";
e.icons = [];
e.labels1 = [];
e.labels2 = [];
e.goldNum = null;
e.ticketNum = null;
e.buyMode = {
8: 1,
9: 1
};
e.haved = {};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = u.TimeMgr.getSTimestamp(), o = d.InventoryModel.equipmentDic;
for (var i in o) {
var s = o[i].itemID, n = r.getItem(s, "item");
!n || 8 != n.EquipType && 9 != n.EquipType || (this.haved[s] = !0);
}
for (var a = 0, h = 0; h < 2; h++) for (var g = 0; g < 2; g++) {
var f = this.getPathByNode("Bg/frame/ToggleGroup" + (h + 1) + "/Toggle" + (g + 1));
this.addButtonListen(f, this, this.onToggleClick, a);
a++;
var m = f.getChildByName("Label");
if (1 == g) {
var v = f.getChildByName("Sprite");
this.icons.push(v);
}
if (0 == h) {
this.labels1.push(m);
if ((b = c.MakeUpModel.getFashionData()[8]) > 0) {
var y = this.haved[b], I = l.UserModel.entity.getEquipment(8);
y ? m.getComponent(cc.Label).string = "0" : b == I ? m.getComponent(cc.Label).string = "0" : (C = r.getItem(b, "fashionall")) && (C.offtime > e ? 2 == (_ = C.limit.split("|")).length && _[g].split(",")[1] && (m.getComponent(cc.Label).string = _[g].split(",")[1]) : m.getComponent(cc.Label).string = "0");
} else m.getComponent(cc.Label).string = "0";
} else {
this.labels2.push(m);
var b;
if ((b = c.MakeUpModel.getFashionData()[9]) > 0) {
y = this.haved[b], I = l.UserModel.entity.getEquipment(9);
if (y) m.getComponent(cc.Label).string = "0"; else if (b == I) m.getComponent(cc.Label).string = "0"; else {
var C;
if (C = r.getItem(b, "fashionall")) if (C.offtime > e) {
var _;
2 == (_ = C.limit.split("|")).length && _[g].split(",")[1] && (m.getComponent(cc.Label).string = _[g].split(",")[1]);
} else m.getComponent(cc.Label).string = "0";
}
} else m.getComponent(cc.Label).string = "0";
}
}
this.icons.push(this.getPathByNode("Bg/ticketSprite"));
this.goldNum = this.getPathByNode("Bg/goldLabel");
this.goldNum.getComponent(cc.Label).string = p.RoleBaseInfo.gold.toString();
this.ticketNum = this.getPathByNode("Bg/ticketLabel");
this.ticketNum.getComponent(cc.Label).string = String(p.RoleBaseInfo.getItemNum(7298));
var M = this.getPathByNode("Bg/buyButton");
this.addButtonListen(M, this, this.onClick, 0);
var B = this.getPathByNode("Bg/cancelButton");
this.addButtonListen(B, this, this.onClick, 1);
this.getPathByNode("Bg").on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
};
e.prototype.onToggleClick = function(t) {
var e = t.node.tag1;
0 == e ? this.buyMode[8] = 1 : 1 == e ? this.buyMode[8] = 2 : 2 == e ? this.buyMode[9] = 1 : 3 == e && (this.buyMode[9] = 2);
};
e.prototype.onClick = function(t) {
0 == t.node.tag1 && c.MakeUpModel.reqBuyFashion(1, this.buyMode);
a.PopUpMgr.removePopUp(this.node);
};
return n([ g ], e);
}(h.UIComponent);
o.FashionShopAlertUI = f;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/MakeUpModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],