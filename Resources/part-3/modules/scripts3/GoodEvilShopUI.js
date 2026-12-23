GoodEvilShopUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c373ckz2q9Ow5QGeeR8gPx4", "GoodEvilShopUI");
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
o.GoodEvilShopUI = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/mgrs/LoginMgr"), p = t("../../../../scripts/mgrs/TimeMgr"), l = t("../../../../scripts/models/RumorModel"), h = t("../../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../model3/GoodEvilModel"), d = t("../../../../scripts/gameconfigs/LangMgr"), g = t("../../../gamescenes3/maputils3/GoodEvilUtil"), m = t("../../../../scripts/gui/uicomponents/Alert"), f = t("../../../../scripts/core/events/MessageCenter"), y = t("../../../../scripts/utils/EvName"), v = cc._decorator, _ = v.ccclass, M = v.property, C = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "goodEvil/goodEvilShop/GoodEvilShopUI";
e.btnBack = null;
e.costIcon = null;
e.num = null;
e.remainTime = null;
e.person = null;
e.talkSp = null;
e.talkLabel = null;
e.btnLv = null;
e.lv = null;
e.content = null;
e.lineItem = null;
e.isInFear = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.lineItem.removeFromParent(!1);
this.loadCheckMini();
this.addButtonListen(this.btnBack, this, this.onClickBtnBack);
this.addButtonListen(this.person, this, this.onClickPerson);
this.addButtonListen(this.btnLv, this, this.onClickBtnLv);
this.lv = this.getPathByNode("UINode/btnLv/lv").getComponent(cc.Label);
this.setSpriteFrame(this.costIcon, h.RoleBaseInfo.goodEvilCamp == h.RoleBaseInfo.goodCamp ? "ui/ge/g_icon" : "ui/ge/e_icon");
this.num.string = h.RoleBaseInfo.goodEvilContribution.toString();
this.setSpriteFrame(this.person, h.RoleBaseInfo.goodEvilCamp == h.RoleBaseInfo.goodCamp ? "ui/ge/shop_g" : "ui/ge/shop_e");
this.lv.string = g.GoodEvilUtil.getPrestigeLvDes(g.GoodEvilUtil.getMyPrestigeLv());
this.welcomeAction();
this.load_recode();
};
e.prototype.addEventListeners = function() {
f.MessageCenter.on(y.EvName.GOOD_EVIL_REFRESH_SHOP, this.refreshAfterBuy, this);
};
e.prototype.removeEventListeners = function() {
f.MessageCenter.off(y.EvName.GOOD_EVIL_REFRESH_SHOP, this.refreshAfterBuy, this);
};
e.prototype.refreshAfterBuy = function() {
this.num.string = h.RoleBaseInfo.goodEvilContribution.toString();
};
e.prototype.update = function() {
var t = Math.floor(Math.max(u.GoodEvilModel.shopRefreshTime - p.TimeMgr.getSTimestamp(), 0) / 1e3);
this.remainTime.string = d.getText(6000553) + l.RumorModel.showSecondTime(t);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.lineItem.destroy();
this.data.decRef();
};
e.prototype.loadCheckMini = function() {
var t = c.LoginMgr.checkMiniGame() || c.LoginMgr.checkMiniH5(), e = [ this.getPathByNode("UINode2"), this.getPathByNode("UINode/StoreTop/talkSp") ], o = [ this.getPathByNode("UINode2Mini"), this.getPathByNode("UINode/StoreTop/talkSpMini") ], i = [];
e.forEach(function(e) {
e.active = !t;
});
o.forEach(function(e) {
e.active = t;
});
for (var s = 0; s < e.length; s++) i[s] = t ? o[s] : e[s];
this.btnBack = i[0].getChildByName("btnBack");
this.costIcon = i[0].getChildByName("contribution").getChildByName("costIcon");
this.num = i[0].getChildByName("contribution").getChildByName("num").getComponent(cc.Label);
this.remainTime = i[0].getChildByName("remainTime").getComponent(cc.Label);
this.talkSp = i[1];
this.talkLabel = this.talkSp.getChildByName("talkLabel").getComponent(cc.Label);
};
e.prototype.load_recode = function() {
var t = this.content.getComponent("UISuperLayout"), e = Math.ceil(u.GoodEvilModel.shopData.length / 3);
t.total(e);
};
e.prototype.onRefreshEvent = function(t, e) {
t.getComponent("GoodEvilLineItem").setData(e);
t.getComponent("GoodEvilLineItem").refresh();
};
e.prototype.onClickBtnLv = function() {
m.default.show(d.getText(6000622));
};
e.prototype.getWelcomeStr = function() {
var t = h.RoleBaseInfo.goodEvilCamp == h.RoleBaseInfo.goodCamp ? 6000616 : 6000619;
return d.getText(t);
};
e.prototype.welcomeAction = function() {
var t = this;
this.talkLabel.getComponent(cc.Label).string = this.getWelcomeStr();
var e = cc.tween().delay(5), o = cc.tween().call(function() {
t.talkSp.active = !1;
}), i = cc.tween().delay(1.5), s = cc.tween().call(function() {
t.talkLabel.getComponent(cc.Label).string = t.getWelcomeStr();
t.talkSp.active = !0;
});
cc.tween(this.talkSp).sequence(e, o, i, s).repeatForever().start();
};
e.prototype.getFearStr = function() {
var t = h.RoleBaseInfo.goodEvilCamp == h.RoleBaseInfo.goodCamp ? [ 6000617, 6000618 ] : [ 6000620, 6000621 ], e = Math.floor(Math.random() * t.length);
return d.getText(t[e]);
};
e.prototype.onClickPerson = function() {
var t = this;
if (!this.isInFear) {
this.isInFear = !0;
this.talkLabel.getComponent(cc.Label).string = this.getFearStr();
this.talkSp.active = !0;
this.scheduleOnce(function() {
t.isInFear = !1;
}, 1.5);
}
};
e.prototype.onClickBtnBack = function() {
r.PopUpMgr.removePopUp(this.node);
};
n([ M(cc.Node) ], e.prototype, "person", void 0);
n([ M(cc.Node) ], e.prototype, "btnLv", void 0);
n([ M(cc.Node) ], e.prototype, "content", void 0);
n([ M(cc.Node) ], e.prototype, "lineItem", void 0);
return n([ _ ], e);
}(a.UIComponent);
o.GoodEvilShopUI = C;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/LoginMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../gamescenes3/maputils3/GoodEvilUtil": "GoodEvilUtil",
"../../../model3/GoodEvilModel": "GoodEvilModel"
} ],