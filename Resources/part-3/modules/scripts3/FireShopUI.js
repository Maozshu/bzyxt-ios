FireShopUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "828f0RPUQNGR52UJd70ps5u", "FireShopUI");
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
o.FireShopUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../model3/FireModel"), c = t("../../../../scripts/core/events/MessageCenter"), p = t("../../../../scripts/utils/EvName"), l = t("../../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../../scripts/gameconfigs/LangMgr"), u = cc._decorator, d = u.ccclass, g = u.property, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.remainNum = null;
e.content = null;
e.lineItem = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.lineItem.removeFromParent(!1);
this.remainNum = this.getPathByNode("remainNum").getComponent(cc.Label);
this.loadItems();
};
e.prototype.refreshNum = function() {
this.remainNum.string = h.getText(6000513).replace(/\[1\]/g, l.RoleBaseInfo.getItemNum(9209).toString());
};
e.prototype.onEnable = function() {
this.refreshNum();
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(p.EvName.EXCHANGE_FIRE_SHOP, this.onExchange, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(p.EvName.EXCHANGE_FIRE_SHOP, this.onExchange, this);
};
e.prototype.refresh = function() {
this.refreshNum();
for (var t = 0; t < this.content.children.length; t++) this.content.children[t].getComponent("FireShopLineItem").refresh();
};
e.prototype.onExchange = function() {
this.refresh();
};
e.prototype.loadItems = function() {
this.content.removeAllChildren();
var t = a.FireModel.shopData;
for (var e in t) {
var o = cc.instantiate(this.lineItem);
o.getComponent("FireShopLineItem").setData(e);
this.content.addChild(o);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.lineItem.destroy();
};
n([ g(cc.Node) ], e.prototype, "content", void 0);
n([ g(cc.Node) ], e.prototype, "lineItem", void 0);
return n([ d ], e);
}(r.UIComponent);
o.FireShopUI = m;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/FireModel": "FireModel"
} ],