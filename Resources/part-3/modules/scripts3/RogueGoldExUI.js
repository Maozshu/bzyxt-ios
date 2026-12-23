RogueGoldExUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "927c70JQaJFYI/WXdzo9cEA", "RogueGoldExUI");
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
o.RogueGoldExUI = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/gui/uicomponents/Alert"), p = t("../../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../../scripts/gui/uicomponents/UISuperLayout"), h = t("../../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../../scripts/utils/EvName"), d = t("../../../model3/RogueModel"), g = t("../../../../scripts/gameconfigs/LangMgr"), m = t("../../../../scripts/models/StoreModel"), f = t("../../../../scripts/gameconfigs/CFMgr"), y = cc._decorator, v = y.ccclass, _ = y.property, M = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/exchange/RogueGoldExUI";
e.btnBack = null;
e.goldNum = null;
e.btnAdd = null;
e.content = null;
e.item = null;
e.btnChange = null;
e.changeNum = null;
e.time = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.goldNum = this.getPathByNode("UINode/goldBg/goldNum").getComponent(cc.Label);
this.changeNum = this.getPathByNode("UINode/btnChange/changeNum").getComponent(cc.Label);
this.time = this.getPathByNode("UINode/time").getComponent(cc.Label);
this.addButtonListen(this.btnBack, this, this.onClickBack);
this.addButtonListen(this.btnAdd, this, this.onClickAdd);
this.addButtonListen(this.btnChange, this, this.onClickChange);
this.refresh();
this.changeNum.string = f.getConstByID(515).toString();
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(u.EvName.ROGUE_GOLD_EXCHANGE, this.onExchange, this);
r.MessageCenter.on(u.EvName.ROGUE_GOLD_STORE_REFRESH, this.onRefresh, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(u.EvName.ROGUE_GOLD_EXCHANGE, this.onExchange, this);
r.MessageCenter.off(u.EvName.ROGUE_GOLD_STORE_REFRESH, this.onRefresh, this);
};
e.prototype.setGoldNum = function() {
this.goldNum.string = h.RoleBaseInfo.gold.toString();
};
e.prototype.onRefresh = function() {
this.refresh();
};
e.prototype.onExchange = function() {
this.setGoldNum();
};
e.prototype.refresh = function() {
this.setGoldNum();
this.loadItems();
var t = g.getText(6002737);
t = (t = t.replace(/\[1\]/g, d.RogueModel.goldExChangeTime.toString())).replace(/\[2\]/g, f.getConstByID(514).toString());
this.time.string = t;
};
e.prototype.onClickAdd = function() {
m.StoreModel.openGoldShop();
};
e.prototype.refreshItemEvent = function(t, e) {
var o = d.RogueModel.goldExData[e];
if (o) {
t.active = !0;
t.getComponent("RogueGoldExItem").setData(o.id);
t.getComponent("RogueGoldExItem").refresh();
}
};
e.prototype.loadItems = function() {
this.content.getComponent(l.default).total(d.RogueModel.goldExData.length);
};
e.prototype.onClickChange = function() {
h.RoleBaseInfo.gold < f.getConstByID(515) ? c.default.show(g.getText(9223)) : d.RogueModel.goldExChangeTime >= f.getConstByID(514) ? c.default.show(g.getText(7335)) : d.RogueModel.goldStoreRefresh();
};
e.prototype.onClickBack = function() {
a.PopUpMgr.removePopUp(this.node);
};
n([ _(cc.Node) ], e.prototype, "btnBack", void 0);
n([ _(cc.Node) ], e.prototype, "btnAdd", void 0);
n([ _(cc.Node) ], e.prototype, "content", void 0);
n([ _(cc.Node) ], e.prototype, "item", void 0);
n([ _(cc.Node) ], e.prototype, "btnChange", void 0);
return n([ v ], e);
}(p.UIComponent);
o.RogueGoldExUI = M;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/RogueModel": "RogueModel"
} ],