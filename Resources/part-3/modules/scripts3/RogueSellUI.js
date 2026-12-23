RogueSellUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8bbc2ubHz9JJL9BiE6w4Dij", "RogueSellUI");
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
o.RogueSellUI = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../scripts/gui/uicomponents/UISuperLayout"), l = t("../../../../scripts/utils/EvName"), h = t("../../../model3/vos/RogueRoleInfo"), u = t("../../../mgrs3/RogueMgr"), d = cc._decorator, g = d.ccclass, m = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/RogueSellUI";
e.btnBack = null;
e.silverNum = null;
e.scroll = null;
e.content = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.silverNum = this.getPathByNode("UINode/silverNum").getComponent(cc.Label);
this.addButtonListen(this.btnBack, this, this.onClickBack);
this.setSilverNum();
this.scroll.active = !0;
u.RogueMgr.setSellShowArr();
this.content.getComponent(p.default).total(u.RogueMgr.sellShowArr.length);
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(l.EvName.ROGUE_EXCHANGE, this.onExchange, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(l.EvName.ROGUE_EXCHANGE, this.onExchange, this);
};
e.prototype.setSilverNum = function() {
this.silverNum.string = h.RogueRoleInfo.coins.toString();
};
e.prototype.onExchange = function() {
this.setSilverNum();
u.RogueMgr.setSellShowArr();
this.content.getComponent(p.default).changetotal(u.RogueMgr.sellShowArr.length);
};
e.prototype.refreshItemEvent = function(t, e) {
if (u.RogueMgr.sellShowArr[e]) {
t.active = !0;
t.getComponent("RogueSellItem").setData(e);
t.getComponent("RogueSellItem").refresh();
}
};
e.prototype.onClickBack = function() {
a.PopUpMgr.removePopUp(this.node);
};
n([ m(cc.Node) ], e.prototype, "btnBack", void 0);
n([ m(cc.Node) ], e.prototype, "scroll", void 0);
n([ m(cc.Node) ], e.prototype, "content", void 0);
return n([ g ], e);
}(c.UIComponent);
o.RogueSellUI = f;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../mgrs3/RogueMgr": "RogueMgr",
"../../../model3/vos/RogueRoleInfo": "RogueRoleInfo"
} ],