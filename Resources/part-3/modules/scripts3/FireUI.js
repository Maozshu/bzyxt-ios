FireUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "54a911FSyhAy7twB3+ymGvp", "FireUI");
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
o.FireUI = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/gui/uicomponents/Alert"), p = t("../../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../../scripts/utils/EvName"), h = t("../../../model3/FireModel"), u = t("../../../../scripts/gameconfigs/LangMgr"), d = cc._decorator, g = d.ccclass, m = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/FireCelebrateUI";
e.btnBack = null;
e.nodes = Array();
e.giftTog = null;
e.btnGift = null;
e.mask = null;
e.index = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.addButtonListen(this.btnBack, this, this.onClickBack);
this.addButtonListen(this.btnGift, this, this.onClickGift);
var e = this.getPathByNode("UINode/TipBtn");
e && this.addButtonListen(e, this, this.onClickTip);
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(l.EvName.SHOW_FIRE_GIFT, this.showGift, this);
r.MessageCenter.on(l.EvName.GET_FIRE_CHALLENGE_DATA, this.onGetChallengeData, this);
r.MessageCenter.on(l.EvName.GET_FIRE_SHOP_DATA, this.onGetShopData, this);
r.MessageCenter.on(l.EvName.GET_FIRE_GIFT_DATA, this.onGetGiftData, this);
r.MessageCenter.on(l.EvName.LIGHT_FIRE_ANI_START, this.onlightAniStart, this);
r.MessageCenter.on(l.EvName.LIGHT_FIRE_ANI_END, this.onlightAniEnd, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(l.EvName.SHOW_FIRE_GIFT, this.showGift, this);
r.MessageCenter.off(l.EvName.GET_FIRE_CHALLENGE_DATA, this.onGetChallengeData, this);
r.MessageCenter.off(l.EvName.GET_FIRE_SHOP_DATA, this.onGetShopData, this);
r.MessageCenter.off(l.EvName.GET_FIRE_GIFT_DATA, this.onGetGiftData, this);
r.MessageCenter.off(l.EvName.LIGHT_FIRE_ANI_START, this.onlightAniStart, this);
r.MessageCenter.off(l.EvName.LIGHT_FIRE_ANI_END, this.onlightAniEnd, this);
};
e.prototype.onlightAniStart = function() {
this.mask.active = !0;
};
e.prototype.onlightAniEnd = function() {
this.mask.active = !1;
};
e.prototype.onGetGiftData = function() {
this.giftTog.isChecked = !0;
this.index = 3;
this.refresh();
};
e.prototype.onGetShopData = function() {
this.index = 2;
this.refresh();
};
e.prototype.onGetChallengeData = function() {
this.index = 1;
this.refresh();
};
e.prototype.showGift = function() {
h.FireModel.giftDatas ? this.giftTog.isChecked = !0 : h.FireModel.getGiftData();
};
e.prototype.onClickBack = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.refresh = function() {
var t = this;
this.nodes.forEach(function(e, o) {
e.active = t.index == o;
});
};
e.prototype.onCheckToggle = function(t) {
var e = parseInt(t.checkEvents[0].customEventData);
if (1 != e || h.FireModel.challengeData && !h.FireModel.needNewChallengeData) if (2 != e || h.FireModel.shopData) {
this.index = e;
this.refresh();
} else h.FireModel.getExchangeShop(); else h.FireModel.getChallengeData();
};
e.prototype.onClickGift = function() {
1 != this.giftTog.isChecked && this.showGift();
};
e.prototype.onClickTip = function() {
this.data && this.data.tips && c.default.show(u.getText(this.data.tips));
};
n([ m(cc.Node) ], e.prototype, "btnBack", void 0);
n([ m([ cc.Node ]) ], e.prototype, "nodes", void 0);
n([ m(cc.Toggle) ], e.prototype, "giftTog", void 0);
n([ m(cc.Node) ], e.prototype, "btnGift", void 0);
n([ m(cc.Node) ], e.prototype, "mask", void 0);
return n([ g ], e);
}(p.UIComponent);
o.FireUI = f;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/FireModel": "FireModel"
} ],