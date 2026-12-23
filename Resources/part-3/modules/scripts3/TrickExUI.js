TrickExUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "67448a6LhlK95GIuWPNUwAF", "TrickExUI");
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
o.TrickExUI = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/mgrs/TimeMgr"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../model3/TrickExModel"), h = t("../../../../scripts/gameconfigs/LangMgr"), u = t("../../../../scripts/core/events/MessageCenter"), d = t("../../../../scripts/utils/EvName"), g = t("../../../../scripts/gui/uicomponents/Alert"), m = t("../../../../scripts/mgrs/LoginMgr"), f = t("../../../../scripts/gameconfigs/CFMgr"), y = t("../../../utils3/EvName3"), v = cc._decorator, _ = v.ccclass, M = v.property, C = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.wishBg = null;
e.wishLabel = null;
e.btnWish = null;
e.btnBack = null;
e.goldNum = null;
e.ticketNum = null;
e.btnRefresh = null;
e.time = null;
e.content = null;
e.item = null;
e.costNum = null;
e.remainTimes = null;
e.prefabMap = {
bd: "skillGrasp",
prefab: "prefabs/TrickExchange/TrickExUI"
};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent();
this.addButtonListen(this.btnBack, this, this.onClickBack);
this.goldNum = this.getPathByNode("UINode/gold/goldNum").getComponent(cc.Label);
this.goldNum.string = p.RoleBaseInfo.gold.toString();
this.ticketNum = this.getPathByNode("UINode/ticket/ticketNum").getComponent(cc.Label);
this.ticketNum.string = p.RoleBaseInfo.getItemNum(9903).toString();
this.addButtonListen(this.btnRefresh, this, this.onClickRefresh);
this.time = this.getPathByNode("bg/time").getComponent(cc.Label);
this.costNum = this.getPathByNode("bg/costNum").getComponent(cc.Label);
this.remainTimes = this.getPathByNode("bg/remainTimes").getComponent(cc.Label);
this.costNum.string = l.TrickExModel.costPrice.toString();
this.remainTimes.string = h.getText(8980) + l.TrickExModel.remainingNum.toString();
this.loadItems();
this.setMiniPos();
this.wishLabel = this.getPathByNode("bg/btnWish/wishBg/wishLabel").getComponent(cc.Label);
this.setWishLabel();
this.addButtonListen(this.btnWish, this, this.onClickWish);
};
e.prototype.setWishLabel = function() {
if (l.TrickExModel.wishSkillId <= 0) this.wishLabel.string = h.getText(6015207); else {
var t = f.getItem(l.TrickExModel.wishSkillId, "skill");
this.wishLabel.string = h.getText(6015208).replace(/\[1\]/, h.getText(t.Name));
this.wishLabel._forceUpdateRenderData();
}
};
e.prototype.onClickWish = function() {
l.TrickExModel.isWishPool = !0;
l.TrickExModel.showPool();
};
e.prototype.setMiniPos = function() {
if (m.LoginMgr.checkMiniGame() || m.LoginMgr.checkMiniH5()) {
var t = this.getPathByNode("UINode/ticket"), e = this.getPathByNode("UINode/gold");
t.getComponent(cc.Widget).top -= 60;
e.getComponent(cc.Widget).top -= 60;
}
};
e.prototype.refresh = function() {
this.content.children.forEach(function(t) {
t.getComponent("TrickExItem").refresh();
});
this.ticketNum.string = p.RoleBaseInfo.getItemNum(9903).toString();
};
e.prototype.onRefreshList = function() {
this.costNum.string = l.TrickExModel.costPrice.toString();
this.remainTimes.string = h.getText(8980) + l.TrickExModel.remainingNum.toString();
this.content.removeAllChildren();
this.loadItems();
this.goldNum.string = p.RoleBaseInfo.gold.toString();
};
e.prototype.addEventListeners = function() {
u.MessageCenter.on(d.EvName.TRICK_EXCHANGE, this.refresh, this);
u.MessageCenter.on(d.EvName.REFRESH_TRICK_EX_LIST, this.onRefreshList, this);
u.MessageCenter.on(y.EvName3.REFRESH_WISH, this.setWishLabel, this);
};
e.prototype.removeEventListeners = function() {
u.MessageCenter.off(d.EvName.TRICK_EXCHANGE, this.refresh, this);
u.MessageCenter.off(d.EvName.REFRESH_TRICK_EX_LIST, this.onRefreshList, this);
u.MessageCenter.off(y.EvName3.REFRESH_WISH, this.setWishLabel, this);
};
e.prototype.update = function() {
var t = Math.floor((l.TrickExModel.refreshTime - c.TimeMgr.getSTimestamp()) / 1e3);
t = Math.max(t, 0);
var e = Math.floor(t % 86400 / 3600), o = Math.floor(t % 86400 % 3600 / 60), i = Math.floor(t % 86400 % 3600 % 60), s = (e > 9 ? e : "0" + e) + ":" + (o > 9 ? o : "0" + o) + ":" + (i > 9 ? i : "0" + i);
this.time.string = h.getText(5073).replace(/\[1\]/, s);
};
e.prototype.loadItems = function() {
for (var t = l.TrickExModel.exchangeShop, e = 0; e < t.length; e++) {
var o = cc.instantiate(this.item);
o.getComponent("TrickExItem").setData(e);
this.content.addChild(o);
}
};
e.prototype.onClickBack = function() {
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickRefresh = function() {
if (l.TrickExModel.remainingNum <= 0) g.default.show(h.getText(6000400)); else {
var t = h.getText(6000399);
t = (t = t.replace(/\[1\]/, l.TrickExModel.costPrice)).replace(/\[2\]/, l.TrickExModel.remainingNum);
g.default.show(t, [ {
name: h.getText(332),
flag: 0
}, {
name: h.getText(333),
flag: 1
} ], function(t) {
0 == t && (p.RoleBaseInfo.gold < l.TrickExModel.costPrice ? g.default.show(h.getText(9223)) : l.TrickExModel.reqRefreshTrickExchange());
});
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
n([ M(cc.Node) ], e.prototype, "wishBg", void 0);
n([ M(cc.Node) ], e.prototype, "btnWish", void 0);
n([ M(cc.Node) ], e.prototype, "btnBack", void 0);
n([ M(cc.Node) ], e.prototype, "btnRefresh", void 0);
n([ M(cc.Node) ], e.prototype, "content", void 0);
n([ M(cc.Node) ], e.prototype, "item", void 0);
return n([ _ ], e);
}(a.UIComponent);
o.TrickExUI = C;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/LoginMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/TrickExModel": "TrickExModel",
"../../../utils3/EvName3": "EvName3"
} ],