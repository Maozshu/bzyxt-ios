SaleShopItemListDialog: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7df9clcTyJJ5I0Z2RKF0DzW", "SaleShopItemListDialog");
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
o.SaleShopItemListDialog = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/net/NetMgr"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../scripts/net/HttpConst"), d = t("../../../scripts/mgrs/TimeMgr"), u = t("../../../scripts/models/RoleOtherInfo"), g = t("../../../scripts/utils/EvName"), f = cc._decorator, m = f.ccclass, v = f.property, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/SaleShopItemListDialog";
e.nameLabel = null;
e.labelSure = null;
e.labelCancel = null;
e.btnSure = null;
e.btnCancel = null;
e.spriteSure = null;
e.itemLabel = null;
e.reqData = {};
e.callFunc = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
};
e.prototype.start = function() {
u.RoleOtherInfo.curGameT = d.TimeMgr.getSTimestamp() + 3e3;
this.btnSure.interactable = !1;
this.spriteSure.node.color = cc.color(130, 120, 120, 255);
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(g.EvName.SHOP_BUY_ITEM, this.onSellSuccess, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(g.EvName.SHOP_BUY_ITEM, this.onSellSuccess, this);
};
e.prototype.onSellSuccess = function() {
p.PopUpMgr.removePopUp(this.node);
};
e.prototype.setData = function(t) {
this.data = t;
this.reqData = t.reqData;
t.hasOwnProperty("newNameStr") ? this.nameLabel.string = t.newNameStr : this.nameLabel.string = c.getText("4559");
this.itemLabel.string = t.strName;
t.hasOwnProperty("callFunc") && (this.callFunc = t.callFunc);
};
e.prototype.clickBtnSureCB = function() {
if (this.data.hasOwnProperty("newNameStr")) {
p.PopUpMgr.removePopUp(this.node, !0);
this.callFunc && this.callFunc();
} else {
l.NetMgr.http.sendRequest(h.HttpConst.SELL_ITEM, this.reqData);
p.PopUpMgr.removePopUp(this.node, !0);
}
};
e.prototype.clickBtnCancelCB = function() {
p.PopUpMgr.removePopUp(this.node, !0);
};
e.prototype.update = function() {
var t = d.TimeMgr.getSTimestamp(), e = u.RoleOtherInfo.curGameT;
if (t < e) {
var o = Math.ceil(.001 * (e - t));
this.labelSure.string = c.getText(332) + "(" + o + ")";
} else if (0 == this.btnSure.interactable) {
this.labelSure.string = c.getText(332);
this.btnSure.interactable = !0;
this.spriteSure.node.color = cc.color(255, 255, 255, 255);
}
};
n([ v(cc.Label) ], e.prototype, "nameLabel", void 0);
n([ v(cc.Label) ], e.prototype, "labelSure", void 0);
n([ v(cc.Label) ], e.prototype, "labelCancel", void 0);
n([ v(cc.Button) ], e.prototype, "btnSure", void 0);
n([ v(cc.Button) ], e.prototype, "btnCancel", void 0);
n([ v(cc.Sprite) ], e.prototype, "spriteSure", void 0);
n([ v(cc.Label) ], e.prototype, "itemLabel", void 0);
return n([ m ], e);
}(r.UIComponent);
o.SaleShopItemListDialog = y;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/net/HttpConst": void 0,
"../../../scripts/net/NetMgr": void 0,
"../../../scripts/utils/EvName": void 0
} ],