RogueExchangeUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "89512BmM8xEZr55NikbcBG5", "RogueExchangeUI");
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
o.RogueExchangeUI = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/gui/uicomponents/Alert"), p = t("../../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../../scripts/gui/uicomponents/UISuperLayout"), h = t("../../../../scripts/mgrs/BattleMgr"), u = t("../../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../../scripts/utils/EvName"), g = t("../../../model3/RogueModel"), m = t("../../../model3/vos/RogueRoleInfo"), f = t("../../../../scripts/gameconfigs/LangMgr"), y = t("../../../../scripts/gameconfigs/CFMgr"), v = t("../../../mgrs3/RogueMgr"), _ = t("../../../../scripts/models/StoreModel"), M = t("../../../../scripts/mgrs/LoginMgr"), C = cc._decorator, I = C.ccclass, b = C.property, N = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/exchange/RogueExchangeUI";
e.btnBack = null;
e.silverNum = null;
e.btnTip = null;
e.btnSwitchPage = null;
e.switchPageLabel = null;
e.btnChange = null;
e.changeNum = null;
e.buyScroll = null;
e.buyContent = null;
e.sellScroll = null;
e.sellContent = null;
e.btnRob = null;
e.remainTime = null;
e.chargeBtn = null;
e.type = v.RogueMgr.exTypes.buy;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.silverNum = this.getPathByNode("UINode/silverNum").getComponent(cc.Label);
this.chargeBtn = this.getPathByNode("UINode/silverNum/charge");
this.switchPageLabel = this.getPathByNode("btnSwitchPage/switchPageLabel").getComponent(cc.Label);
this.changeNum = this.getPathByNode("btnChange/changeNum").getComponent(cc.Label);
this.remainTime = this.getPathByNode("remainTime").getComponent(cc.Label);
this.addButtonListen(this.btnBack, this, this.onClickBack);
this.addButtonListen(this.btnTip, this, this.onClickTip);
this.addButtonListen(this.btnSwitchPage, this, this.onClickSwitchPage);
this.addButtonListen(this.btnChange, this, this.onClickChange);
this.addButtonListen(this.btnRob, this, this.onClickRob);
this.addButtonListen(this.chargeBtn, this, this.onClickChargeBtn);
if (M.LoginMgr.checkMiniGame() || M.LoginMgr.checkMiniH5()) {
this.btnRob.x -= 190;
this.btnBack.getComponent(cc.Widget).top -= 60;
}
this.setSilverNum();
this.refreshPage();
this.changeNum.string = y.getConstByID(515).toString();
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(d.EvName.ROGUE_EXCHANGE, this.onExchange, this);
r.MessageCenter.on(d.EvName.ROGUE_STORE_REFRESH, this.onRefresh, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(d.EvName.ROGUE_EXCHANGE, this.onExchange, this);
r.MessageCenter.off(d.EvName.ROGUE_STORE_REFRESH, this.onRefresh, this);
};
e.prototype.onClickTip = function() {
c.default.show(f.getText(6003733));
};
e.prototype.getRemainTime = function() {
return g.RogueModel.refreshLimitNum - g.RogueModel.nowTrunkData.sc;
};
e.prototype.setRemainTime = function() {
var t = f.getText(1411).replace(/\[1\]/g, this.getRemainTime().toString());
this.remainTime.string = t;
};
e.prototype.onClickSwitchPage = function() {
this.isBuyType() ? this.type = v.RogueMgr.exTypes.sell : this.type = v.RogueMgr.exTypes.buy;
this.refreshPage();
};
e.prototype.isBuyType = function() {
return v.RogueMgr.isBuyType(this.type);
};
e.prototype.refreshPage = function() {
var t = this.isBuyType();
this.switchPageLabel.string = t ? f.getText(6003427) : f.getText(6003428);
this.btnChange.active = !g.RogueModel.isRobbed && t;
this.remainTime.node.active = this.btnChange.active;
this.remainTime.node.active && this.setRemainTime();
this.buyScroll.active = t;
this.sellScroll.active = !t;
this.btnRob.active = !g.RogueModel.isRobbed && t;
this.showSilverCharge();
this.loadItems();
};
e.prototype.onRefresh = function() {
this.setSilverNum();
this.loadItems();
this.showSilverCharge();
this.setRemainTime();
};
e.prototype.onClickChange = function() {
if (this.getRemainTime() <= 0) c.default.show(f.getText(7335)); else {
var t = y.getConstByID(515);
u.RoleBaseInfo.gold < t ? _.StoreModel.openChargeList() : g.RogueModel.storeRefresh();
}
};
e.prototype.setSilverNum = function() {
this.silverNum.string = m.RogueRoleInfo.coins.toString();
};
e.prototype.loadItems = function() {
if (this.isBuyType()) this.buyContent.getComponent(l.default).total(g.RogueModel.exBuyData.length); else {
v.RogueMgr.setExSellShowArr();
this.sellContent.getComponent(l.default).total(v.RogueMgr.exSellShowArr.length);
}
};
e.prototype.showSilverCharge = function() {
var t = !1, e = g.RogueModel.exSilverData;
e && (t = y.getItem(e.id, "rogue_store").num > e.buyNum);
this.chargeBtn.active = t;
};
e.prototype.onExchange = function() {
this.setSilverNum();
if (!this.isBuyType()) {
v.RogueMgr.setExSellShowArr();
this.sellContent.getComponent(l.default).changetotal(v.RogueMgr.exSellShowArr.length);
}
this.showSilverCharge();
};
e.prototype.onClickRob = function() {
var t = this;
c.default.show(f.getText(6003640), [ {
flag: 0,
name: f.getText("579")
}, {
flag: 1,
name: f.getText("580")
} ], function(e) {
if (0 == e) {
a.PopUpMgr.removePopUp(t.node);
h.BattleMgr.startRoguePVEFight({
npcID: g.RogueModel.nowTrunkData.n
});
}
});
};
e.prototype.refreshItemEvent = function(t, e) {
if (v.RogueMgr.getExData(this.type)[e]) {
t.active = !0;
var o = this.isBuyType() ? "RogueExBuyItem" : "RogueExSellItem";
t.getComponent(o) || t.addComponent(o);
t.getComponent(o).setData(e);
t.getComponent(o).refresh();
}
};
e.prototype.onClickBack = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickChargeBtn = function() {
var t = g.RogueModel.exSilverData;
if (t) {
var e = t.id, o = t.costNum, i = y.getItem(e, "rogue_store").item[1] + "";
c.default.show(f.getText(6003654).replace(/\[1\]/, o.toString()).replace(/\[2\]/, i), [ {
name: f.getText(332),
flag: 0
}, {
name: f.getText(333),
flag: 1
} ], function(t) {
0 == t && (u.RoleBaseInfo.gold >= o ? g.RogueModel.storeBuy(e, 1) : _.StoreModel.openChargeList());
});
}
};
n([ b(cc.Node) ], e.prototype, "btnBack", void 0);
n([ b(cc.Node) ], e.prototype, "btnTip", void 0);
n([ b(cc.Node) ], e.prototype, "btnSwitchPage", void 0);
n([ b(cc.Node) ], e.prototype, "btnChange", void 0);
n([ b(cc.Node) ], e.prototype, "buyScroll", void 0);
n([ b(cc.Node) ], e.prototype, "buyContent", void 0);
n([ b(cc.Node) ], e.prototype, "sellScroll", void 0);
n([ b(cc.Node) ], e.prototype, "sellContent", void 0);
n([ b(cc.Node) ], e.prototype, "btnRob", void 0);
return n([ I ], e);
}(p.UIComponent);
o.RogueExchangeUI = N;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../../scripts/mgrs/BattleMgr": void 0,
"../../../../scripts/mgrs/LoginMgr": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../mgrs3/RogueMgr": "RogueMgr",
"../../../model3/RogueModel": "RogueModel",
"../../../model3/vos/RogueRoleInfo": "RogueRoleInfo"
} ],