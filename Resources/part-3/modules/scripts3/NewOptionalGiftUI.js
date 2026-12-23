NewOptionalGiftUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "094704rFyJNDIQbnAkJKoXK", "NewOptionalGiftUI");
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
o.NewOptionalGiftUI = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../scripts/mgrs/LocalStorageMgr"), l = t("../../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../../scripts/models/RoleOtherInfo"), u = t("../../../../scripts/core/events/MessageCenter"), d = t("../../../../scripts/net/HttpConst"), g = t("../../../../scripts/models/StoreModel"), m = t("../../../../scripts/gui/uicomponents/Alert"), f = t("../../../../scripts/utils/EvName"), y = t("../../../../scripts/mgrs/StoryDialogMgr"), v = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), _ = cc._decorator, M = _.ccclass, C = _.property, I = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.content = null;
e.itemTemplate = null;
e.selectId = -1;
e.listAy = [];
e.backBtn = null;
e.prefabName = "storeUI/NewOptionalGiftUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemTemplate.removeFromParent(!1);
this.backBtn = this.getPathByNode("UINode1/BackBtn");
this.addButtonListen(this.backBtn, this, this.onBackBtn);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemTemplate.destroy();
};
e.prototype.start = function() {
this.addList(this.data);
};
e.prototype.addEventListeners = function() {
u.MessageCenter.on(d.HttpConst.NEW_OPTIONAL_BUY_GIFT, this.onReceiveGift, this);
u.MessageCenter.on(f.EvName.OPTIONAL_GIFTBAG_UPDATE, this.updateGiftBag, this);
u.MessageCenter.on(f.EvName.SELECT_GIFT_BAG_EVENT, this.updateGiftUI, this);
u.MessageCenter.on(f.EvName.UPDATE_GIFT_DATA, this.updateGiftAddList, this);
};
e.prototype.removeEventListeners = function() {
u.MessageCenter.off(d.HttpConst.NEW_OPTIONAL_BUY_GIFT, this.onReceiveGift, this);
u.MessageCenter.off(f.EvName.OPTIONAL_GIFTBAG_UPDATE, this.updateGiftBag, this);
u.MessageCenter.off(f.EvName.SELECT_GIFT_BAG_EVENT, this.updateGiftUI, this);
u.MessageCenter.off(f.EvName.UPDATE_GIFT_DATA, this.updateGiftAddList, this);
};
e.prototype.updateGiftBag = function(t, e) {
this.selectId = parseInt(e);
};
e.prototype.updateGiftUI = function() {
0 != h.RoleOtherInfo.giftendtime && g.StoreModel.openOptionalGiftUI(g.StoreModel.homeUI);
};
e.prototype.updateGiftAddList = function(t, e) {
this.addList(e);
};
e.prototype.addList = function(t) {
this.content.removeAllChildren();
var e = r.getTable("yuanbao_optional_gift");
this.listAy = [];
for (var o in e) {
var i = {}, s = JSON.parse(p.LocalStorageMgr.getItem(l.RoleBaseInfo.roleID + h.RoleOtherInfo.giftendtime + "localGiftData"));
s && (i = s);
if (0 == i.hasOwnProperty(o)) {
i[o] = {};
p.LocalStorageMgr.setItem(l.RoleBaseInfo.roleID + h.RoleOtherInfo.giftendtime + "localGiftData", JSON.stringify(i));
}
if (2 != t.giftObj[o].s) {
var n = cc.instantiate(this.itemTemplate);
n.active = !0;
var a = n.getComponent("NewOptionalGiftCell");
this.listAy.push(a);
a.setData(e[o], t);
this.content.addChild(n);
}
}
0 == this.listAy.length && u.MessageCenter.dispatch(f.EvName.CLOSE_GIFT_PACK);
};
e.prototype.onReceiveGift = function(t, e) {
if (1 == e.eRet) {
if (e.hasOwnProperty("ReceiveState") && e.hasOwnProperty("chooseID")) {
var o = e.chooseID;
this.data.giftObj[o].s = e.ReceiveState;
this.addList(this.data);
}
if (e.hasOwnProperty("rewardArray")) {
y.default.addShowRewardUI1(e.rewardArray, 0, {});
u.MessageCenter.dispatch(f.EvName.BUY_MARKET_ITEM_EVENT, {});
}
this.updateGiftData(this.selectId);
} else 2 == e.eRet ? m.default.show(a.getText(1093)) : 3 == e.eRet ? m.default.show(a.getText(1021)) : 4 == e.eRet ? m.default.show(a.getText(4525)) : 5 == e.eRet ? m.default.show(a.getText(4558)) : 6 == e.eRet ? m.default.show(a.getText(4558)) : cc.log("error");
};
e.prototype.updateGiftData = function(t) {
for (var e = 0; e < this.listAy.length; e++) {
var o = this.listAy[e];
if (o.getBuyItemID() == t) {
o.setBuyBtnState();
this.selectId = 0;
break;
}
}
};
e.prototype.setBackBtn = function() {
this.backBtn.active = !0;
};
e.prototype.onTipBtn = function() {
m.default.show(a.getText(4489));
};
e.prototype.onBackBtn = function() {
v.PopUpMgr.removePopUp(this.node);
g.StoreModel.optionalState = !1;
};
n([ C(cc.Node) ], e.prototype, "content", void 0);
n([ C(cc.Node) ], e.prototype, "itemTemplate", void 0);
return n([ M ], e);
}(c.UIComponent);
o.NewOptionalGiftUI = I;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/LocalStorageMgr": void 0,
"../../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/net/HttpConst": void 0,
"../../../../scripts/utils/EvName": void 0
} ],