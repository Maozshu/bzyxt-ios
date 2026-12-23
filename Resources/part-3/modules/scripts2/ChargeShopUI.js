ChargeShopUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c2a6aHZk/ZIwZzGj/c69Etx", "ChargeShopUI");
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
o.ChargeShopUI = void 0;
var r = t("../../../scripts/gameconfigs/AppData"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/core/events/MessageCenter"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../scripts/mgrs/BundleMgr"), d = t("../../../scripts/mgrs/SoundMgr"), u = t("../../../scripts/mgrs/TimeMgr"), g = t("../../../scripts/models/GameSaveModel"), f = t("../../../scripts/models/GrowthModel"), m = t("../../../scripts/models/HalloweenModel"), v = t("../../../scripts/models/StoreModel"), y = t("../../../scripts/models/vos/RoleBaseInfo"), I = t("../../../scripts/utils/EvName"), b = t("../../../scripts/gui/uicomponents/Alert"), C = t("../../../scripts/gui/uicomponents/UIComponent"), _ = t("../../../scripts/models/RoleOtherInfo"), M = t("../../../scripts/models/HomeActiveModel"), B = t("../../../scripts/mgrs/GSceneMgr"), N = t("../../../scripts/core/resmgr/ResMgr"), S = t("../../../scripts/mgrs/LoginMgr"), T = t("../../../scripts/models/InventoryDB"), L = t("../../../scripts/models/SkillTable"), P = t("../../../scripts/models/ActiveModel"), U = t("../../../scripts/models/WeiXinQQModel"), k = cc._decorator.ccclass, E = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.prefabName = "storeUI/ChargeShopUI";
t.backBtn = null;
t.trickBtnBack = null;
t.childNode = null;
t.houseBackBtn = null;
t.moneyNum = null;
t.addBtn = null;
t.YuanBaoNum = null;
t.addBtn2 = null;
t.talkLabel = null;
t.extraGoldDes = null;
t.yukaBtn = null;
t.labelTime = null;
t.refreshTimeLabel = null;
t.menuNode = null;
t.playNode = null;
t.spriteTalk = null;
t.storeDown = null;
t.storeDownPV = null;
t.storeDownPVContent = null;
t.storeContent = null;
t.itemContent = null;
t.StoreMenuItem = null;
t.StoreMenuSpineItem = null;
t.StoreItem = null;
t.spUps = [];
t.storeDatas = [];
t.selectType = 0;
t.lockScreen = !1;
t.lockAddGoldScreen = !1;
t.backMainScreen = !0;
t.backType = 0;
t.isStoreContent = !1;
t.activeState = !1;
t.listData = [];
t.start_index = 0;
t.openTween = null;
t.isRefresh = !1;
return t;
}
o.prototype.loadCheckMini = function() {
var t = S.LoginMgr.checkMiniGame() || S.LoginMgr.checkMiniH5(), e = [ this.getPathByNode("UINode1"), this.getPathByNode("UINode2"), this.getPathByNode("UINode/StoreTop/spriteTalk") ], o = [ this.getPathByNode("UINode1Mini"), this.getPathByNode("UINode2Mini"), this.getPathByNode("UINode/StoreTop/spriteTalkMini") ], i = [];
e.forEach(function(e) {
e.active = !t;
});
o.forEach(function(e) {
e.active = t;
});
for (var s = 0; s < e.length; s++) i[s] = t ? o[s] : e[s];
this.backBtn = i[0].getChildByName("BackButton");
this.trickBtnBack = i[0].getChildByName("trickBtnBack");
this.trickBtnBack.active = !1;
var n = i[1].getChildByName("MoneyBack");
this.moneyNum = n.getChildByName("MoneyNum");
this.addBtn = n.getChildByName("spriteAdd");
this.addButtonListen(this.addBtn, this, this.openGoldShopUI);
var r = i[1].getChildByName("YuanBaoBack");
B.GSceneMgr.mode == B.GSceneMgr.modeMap.rogue && (r.active = !1);
this.YuanBaoNum = r.getChildByName("YuanBaoNum");
this.addBtn2 = r.getChildByName("spriteAdd");
this.addButtonListen(this.addBtn2, this, this.openYuanBaoShopUI);
this.refreshTimeLabel = i[1].getChildByName("refreshTimeLabel");
this.spriteTalk = i[2];
U.WeiXinQQModel.isBytedanceGame() && (this.spriteTalk.active = !1);
this.talkLabel = this.spriteTalk.getChildByName("label");
};
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
this.loadCheckMini();
this.addButtonListen(this.backBtn, this, this.backShopUI);
this.addButtonListen(this.trickBtnBack, this, this.backShopUI);
this.childNode = this.getPathByNode("ChildNode");
this.houseBackBtn = this.getPathByNode("houseback");
this.playNode = this.getPathByNode("UINode/StoreTop/playNode");
this.addButtonListen(this.playNode, this, this.onClickPlay);
U.WeiXinQQModel.isBytedanceGame() && (this.playNode.active = !1);
this.extraGoldDes = this.getPathByNode("UINode/extraGoldDes");
this.extraGoldDes.active = !1;
this.yukaBtn = this.getPathByNode("UINode/YuKaButton");
this.addButtonListen(this.yukaBtn, this, this.onClickTip);
this.labelTime = this.getPathByNode("UINode/YuKaButton/LabelTime");
for (var t = 1; t < 3; t++) {
var o = this.getPathByNode("UINode/StoreDown/PageView/SpriteUp" + t);
o.active = !1;
this.spUps.push(o);
}
this.storeDownPV = this.getPathByNode("UINode/StoreDown/PageView");
this.storeDownPVContent = this.getPathByNode("UINode/StoreDown/PageView/view/content");
this.storeDownPV.on("scroll-ended", this.scrollEndedEvent, this);
this.menuNode = this.getPathByNode("UINode/StoreDown/MenuNode");
this.storeDown = this.getPathByNode("UINode/StoreDown");
this.storeDown.active = !0;
this.storeDown.opacity = 0;
this.storeContent = this.getPathByNode("UINode/StoreContent");
this.storeContent.active = !0;
this.storeContent.opacity = 0;
this.itemContent = this.getPathByNode("UINode/StoreContent/ScrollView/view/content");
this.StoreMenuItem = this.getPathByNode("UINode/StoreDown/PageView/StoreMenuItem");
this.StoreMenuSpineItem = this.getPathByNode("UINode/StoreDown/StoreMenuSpineItem");
this.StoreItem = this.getPathByNode("UINode/StoreContent/ScrollView/StoreItem");
g.GameSaveModel.reqGameSaveTime();
this.StoreItem.removeFromParent(!1);
this.StoreMenuItem.removeFromParent(!1);
this.StoreMenuSpineItem.removeFromParent(!1);
d.SoundMgr.playBgMusic("shopBGM");
U.WeiXinQQModel.isBytedanceGame() || this.setSkeletonData(this.playNode, "ui/uiSpine/shouhuoyuan/shouhuoyuan", "01zhanshi", 1);
if ("huaweih5" == r.platfStr) {
var i = this.getPathByNode("UINode2/MoneyBack");
i.addComponent(cc.Button);
this.addButtonListen(i, this, this.openGoldShopUI);
}
this.showMoneyUI();
this.showYuanBaoUI();
this.showMonthUI();
this.talkAction();
this.start_index = 0;
if (null != this.data && this.data.hasOwnProperty("back")) {
var s = this.data.back;
this.backType = s;
if (1 == s) if (this.data.hasOwnProperty("type")) {
var n = this.data.type;
1 == n ? v.StoreModel.reqMarketList({
type: 1,
back: s
}) : 8 == n ? v.StoreModel.reqYuanBaoList({
type: n,
back: s
}) : 7 == n ? v.StoreModel.reqDayGiftList({
type: n,
back: s
}) : 9 == n ? this.showTrickLottery(s) : 11 == n ? v.StoreModel.reqAnnPassGiftShop({
type: n,
back: s
}) : v.StoreModel.reqOnStoreList({
type: 2,
back: s
});
} else v.StoreModel.reqOnStoreList({
type: 2,
back: s
}); else v.StoreModel.reqShopAllActive();
} else v.StoreModel.reqShopAllActive();
};
o.prototype.addEventListeners = function() {
l.MessageCenter.on(I.EvName.STORE_SHOW_UI, this.openBuyGoldEvent, this);
l.MessageCenter.on(I.EvName.BUY_MARKET_ITEM_EVENT, this.onItemCallBack, this);
l.MessageCenter.on(I.EvName.REFRESH_YUANBAO_EVENT, this.showYuanBaoUI, this);
l.MessageCenter.on(I.EvName.GET_DEFAULT_TRICK_LOTTERY_DATA, this.onShowLotteryData, this);
l.MessageCenter.on(I.EvName.GET_GROUP_DATA_EVENT, this.onShowGrowthFundData, this);
l.MessageCenter.on(I.EvName.PASSCARD_DATA_EVENT, this.onShowPassCardData, this);
l.MessageCenter.on(I.EvName.GET_GIFT_DATA, this.onShowOptionalData, this);
l.MessageCenter.on(I.EvName.REFRESH_CHARGE_SHOP_GOLD, this.showMoneyUI, this);
l.MessageCenter.on(I.EvName.STORE_ACTIVE_LIST_UI, this.onShowActiveList, this);
l.MessageCenter.on(I.EvName.SHOP_BUY_ITEM, this.updateMoeny, this);
l.MessageCenter.on(I.EvName.GET_PRODUCT, this.changMoeny, this);
l.MessageCenter.on(I.EvName.SHOW_ALCHEMY_UI, this.onShowAlchemyUI, this);
l.MessageCenter.on(I.EvName.BACK_ALCHEMY_UI_EVENT, this.onBackShopyUI, this);
};
o.prototype.removeEventListeners = function() {
l.MessageCenter.off(I.EvName.STORE_SHOW_UI, this.openBuyGoldEvent, this);
l.MessageCenter.off(I.EvName.BUY_MARKET_ITEM_EVENT, this.onItemCallBack, this);
l.MessageCenter.off(I.EvName.REFRESH_YUANBAO_EVENT, this.showYuanBaoUI, this);
l.MessageCenter.off(I.EvName.GET_DEFAULT_TRICK_LOTTERY_DATA, this.onShowLotteryData, this);
l.MessageCenter.off(I.EvName.GET_GROUP_DATA_EVENT, this.onShowGrowthFundData, this);
l.MessageCenter.off(I.EvName.PASSCARD_DATA_EVENT, this.onShowPassCardData, this);
l.MessageCenter.off(I.EvName.GET_GIFT_DATA, this.onShowOptionalData, this);
l.MessageCenter.off(I.EvName.REFRESH_CHARGE_SHOP_GOLD, this.showMoneyUI, this);
l.MessageCenter.off(I.EvName.STORE_ACTIVE_LIST_UI, this.onShowActiveList, this);
l.MessageCenter.off(I.EvName.SHOP_BUY_ITEM, this.updateMoeny, this);
l.MessageCenter.off(I.EvName.GET_PRODUCT, this.changMoeny, this);
l.MessageCenter.off(I.EvName.SHOW_ALCHEMY_UI, this.onShowAlchemyUI, this);
l.MessageCenter.off(I.EvName.BACK_ALCHEMY_UI_EVENT, this.onBackShopyUI, this);
};
o.prototype.onBackShopyUI = function(t, e) {
e && this.removeStoreDatasList(67);
this.backShopUI();
};
o.prototype.removeStoreDatasList = function(t) {
for (var e = 0; e < this.storeDatas.length; e++) if (this.storeDatas[e].activeId == t) {
this.storeDatas.splice(e, 1);
break;
}
};
o.prototype.showTrickLottery = function(t) {
L.SkillTable.getMyRoleArtLv() >= a.getConst(435) ? this.openBuyGoldEvent("", {
type: 9,
back: t
}) : b.default.show(c.getText(6000465));
};
o.prototype.scrollEndedEvent = function(t) {
var e = t.getComponent(cc.PageView);
if (e.getCurrentPageIndex() + 1 < e.getPages().length) {
this.spUps[0].active = !0;
this.spUps[1].active = !0;
} else {
this.spUps[0].active = !1;
this.spUps[1].active = !1;
}
l.MessageCenter.dispatch(I.EvName.STORE_SHOP_EVENT_SPINE);
};
o.prototype.onClickPlay = function() {
if (!this.activeState) {
this.activeState = !0;
var t = this.playNode.getComponent(sp.Skeleton);
t.setAnimation(0, "02jingxia", !1);
this.talkLabel.getComponent(cc.Label).string = c.getText(4670);
this.spriteTalk.active = !0;
var e = this, o = setTimeout(function() {
clearTimeout(o);
e.activeState = !1;
t.setAnimation(0, "01zhanshi", !0);
}, 1500);
}
};
o.prototype.changePlayerAction = function() {
var t = this.playNode.getComponent(sp.Skeleton);
t.setAnimation(0, "03shuqian", !1);
var e = setTimeout(function() {
clearTimeout(e);
t.setAnimation(0, "01zhanshi", !0);
}, 4500);
};
o.prototype.openBuyGoldEvent = function(e, o) {
var i = this;
if (!this.lockScreen) {
var s = cc.view.getVisibleSize();
if (null != o) {
var n = 0;
o.hasOwnProperty("type") && (n = o.type);
this.listData.length && this.selectType != n && (this.start_index = 0);
this.listData = [];
this.selectType = n;
var r = 0;
o.hasOwnProperty("back") && (r = o.back);
cc.log("======type=======", n);
this.backMainScreen = 1 == r;
this.extraGoldDes.active = 8 == n && 1 == o.openState;
this.backBtn.active = 9 != n && 10 != n;
this.trickBtnBack.active = 9 == n;
if (3 != n) if (5 != n) if (6 != n) if (9 != n) if (10 != n) {
this.lockScreen = !0;
this.changePlayerAction();
this.childNode.destroyAllChildren();
if (2 == n || 8 == n) {
0 == this.addBtn.active && (this.addBtn.active = !0);
0 == this.addBtn2.active && (this.addBtn2.active = !0);
0 == this.yukaBtn.active && (this.yukaBtn.active = !0);
this.lockAddGoldScreen = !0;
this.isStoreContent = !0;
this.listData = o.listData;
this.listData.back = this.backType;
this.listData.openState = o.openState;
this.checkGoldData();
this.load_recode();
} else if (1 == n) {
var a = o.market;
for (var l in a) {
var p = {
ID: (u = a[l])[0],
Type: u[1],
Name: u[2],
Description: u[3],
Data: u[4],
price: u[5],
num: u[6],
limitType: u[7],
buyCount: u[8],
isUsed: !1,
icon: u[10]
};
this.listData.push(p);
}
this.listData.back = this.backType;
this.isStoreContent = !0;
this.load_recode();
} else if (7 == n) {
this.isStoreContent = !0;
var h = o.data;
for (var l in h) {
var d = {
ID: (u = h[l])[0],
Name: u[1],
name2: u[2],
des: u[3],
limitnum: u[4],
award: u[5],
imgname: u[6],
money: u[7],
num: u[8],
Type: 7,
endTime: u[10],
coupon: u.length > 11 ? u[11] : 0
};
this.listData.push(d);
}
this.listData.back = this.backType;
this.load_recode();
} else if (11 == n) {
this.yukaBtn.active = !1;
this.isStoreContent = !0;
h = o.data;
for (var l in h) {
var u, g = {
ID: (u = h[l])[0],
Name: u[1],
name2: u[2],
des: u[3],
limitnum: u[4],
award: u[5],
imgname: u[6],
money: u[7],
num: u[8],
Type: 11,
endTime: u[10]
};
this.listData.push(g);
}
this.listData.back = this.backType;
this.load_recode();
}
if (this.isStoreContent) {
this.storeContent.opacity = 255;
cc.tween(this.storeContent).to(.6, {
position: cc.v3(0, this.storeContent.y, 0)
}).delay(.1).call(function() {
i.selectType > 0 && !U.WeiXinQQModel.isBytedanceGame() && (i.spriteTalk.active = !0);
i.lockScreen = !1;
i.storeContent.opacity = 255;
i.storeContent.x = 0;
}).start();
var y = {
1: 4666,
2: 4667
};
y[this.selectType] && (this.talkLabel.getComponent(cc.Label).string = c.getText(y[this.selectType]));
} else this.addShopAction().then(function() {
255 == i.storeDown.opacity && cc.tween(i.storeDown).to(.5, {
scaleX: 1,
scaleY: 1,
position: cc.v3(0, i.storeDown.position.y, 0)
}).call(function() {
i.lockAddGoldScreen = !1;
i.lockScreen = !1;
i.storeContent.opacity = 0;
}).start();
});
this.isStoreContent ? cc.tween(this.storeDown).to(.5, {
scale: 1,
position: cc.v3(-s.width, this.storeDown.position.y, 0)
}).call(function() {
i.storeDown.opacity = 0;
}).start() : this.addShopAction().then(function() {
255 == i.storeDown.opacity && cc.tween(i.storeDown).to(.5, {
scaleX: 1,
scaleY: 1,
position: cc.v3(0, i.storeDown.position.y, 0)
}).call(function() {
i.lockAddGoldScreen = !1;
i.lockScreen = !1;
i.storeContent.opacity = 0;
}).start();
});
} else {
this.lockScreen = !0;
this.childNode.destroyAllChildren();
Promise.resolve().then(function() {
return t("../../../scripts3/model3/AlchemyModel");
}).then(function(t) {
t.AlchemyModel.reqAlchemyMsg();
});
this.isStoreContent = !1;
if (this.openTween) {
this.openTween.stop();
this.openTween = null;
}
this.openTween = cc.tween(this.storeDown).to(.5, {
scale: 1,
position: cc.v3(-s.width, this.storeDown.position.y, 0)
}).call(function() {
i.storeDown.opacity = 0;
i.lockScreen = !1;
}).start();
} else {
this.lockScreen = !0;
this.childNode.destroyAllChildren();
this.addBtn.active = !1;
this.addBtn2.active = !1;
this.yukaBtn.active = !1;
Promise.resolve().then(function() {
return t("../../../scripts3/model3/TrickLotteryModel");
}).then(function(t) {
t.TrickLotteryModel.reqData();
});
this.isStoreContent = !1;
if (this.openTween) {
this.openTween.stop();
this.openTween = null;
}
this.openTween = cc.tween(this.storeDown).to(.5, {
scale: 1,
position: cc.v3(-s.width, this.storeDown.position.y, 0)
}).call(function() {
i.storeDown.opacity = 0;
i.lockScreen = !1;
}).start();
} else {
this.lockScreen = !0;
this.childNode.destroyAllChildren();
this.addBtn.active = !1;
this.addBtn2.active = !1;
this.yukaBtn.active = !1;
m.HalloweenModel.reqGetInviteData();
this.isStoreContent = !1;
if (this.openTween) {
this.openTween.stop();
this.openTween = null;
}
this.openTween = cc.tween(this.storeDown).to(.5, {
scale: 1,
position: cc.v3(-s.width, this.storeDown.position.y, 0)
}).call(function() {
i.storeDown.opacity = 0;
i.lockScreen = !1;
}).start();
} else {
this.lockScreen = !0;
this.childNode.destroyAllChildren();
this.addBtn.active = !1;
this.addBtn2.active = !1;
this.yukaBtn.active = !1;
v.StoreModel.openOptionalGiftUI(!1);
this.isStoreContent = !1;
if (this.openTween) {
this.openTween.stop();
this.openTween = null;
}
this.openTween = cc.tween(this.storeDown).to(.5, {
scale: 1,
position: cc.v3(-s.width, this.storeDown.position.y, 0)
}).call(function() {
i.storeDown.opacity = 0;
i.lockScreen = !1;
}).start();
} else {
this.lockScreen = !0;
this.childNode.destroyAllChildren();
this.addBtn.active = !1;
this.addBtn2.active = !1;
this.yukaBtn.active = !1;
f.GrowthModel.reqGrowUpData();
this.isStoreContent = !1;
if (this.openTween) {
this.openTween.stop();
this.openTween = null;
}
this.openTween = cc.tween(this.storeDown).to(.5, {
scale: 1,
position: cc.v3(-s.width, this.storeDown.position.y, 0)
}).call(function() {
i.storeDown.opacity = 0;
i.lockScreen = !1;
}).start();
}
}
}
};
o.prototype.onItemCallBack = function() {
this.isRefresh = !0;
this.showMoneyUI();
1 == this.selectType ? v.StoreModel.reqMarketList({
type: this.selectType,
back: this.backType
}) : 8 == this.selectType && v.StoreModel.reqYuanBaoList({
back: this.backType
});
};
o.prototype.onShowAlchemyData = function(t, e) {
var o = this;
h.default.prefabs.load("storeUI/AlchemyFurnace", cc.Prefab, function(t, i) {
var s = cc.instantiate(i);
o.childNode.addChild(s);
s.addComponent("AlchemyFurnace").setData(e);
});
};
o.prototype.onShowLotteryData = function() {
var t = this;
cc.assetManager.getBundle("skillGrasp").load("prefabs/TrickLottery/TrickLotteryUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
t.childNode.addChild(i);
});
};
o.prototype.onShowGrowthFundData = function(t, e) {
var o = this;
h.default.prefabs.load("storeUI/NewGFUIS", cc.Prefab, function(t, i) {
var s = cc.instantiate(i);
o.childNode.addChild(s);
s.addComponent("NewGFUI").setData(e);
});
};
o.prototype.onShowPassCardData = function(t, e) {
var o = this;
cc.director.once(cc.Director.EVENT_AFTER_DRAW, function() {
h.default.prefabs.load("storeUI/PassCardUI", cc.Prefab, function(t, i) {
var s = cc.instantiate(i);
o.childNode.addChild(s);
s.getComponent("PassCardUI").setData(e);
});
});
};
o.prototype.onShowOptionalData = function(t, e) {
var o = this;
cc.director.once(cc.Director.EVENT_AFTER_DRAW, function() {
if (0 == v.StoreModel.optionalState) {
v.StoreModel.optionalState = !0;
var t = "OptionalGiftUI";
e.hasOwnProperty("type") && (t = "NewOptionalGiftUI");
h.default.prefabs.load("storeUI/" + t, cc.Prefab, function(i, s) {
var n = cc.instantiate(s);
o.childNode.addChild(n);
n.getComponent(t).setData(e);
});
} else l.MessageCenter.dispatch(I.EvName.UPDATE_GIFT_DATA, e);
});
};
o.prototype.talkAction = function() {
var t = this;
if (!U.WeiXinQQModel.isBytedanceGame()) {
this.talkLabel.getComponent(cc.Label).string = this.getTalkStr();
var e = cc.tween().delay(5), o = cc.tween().call(function() {
t.spriteTalk.active = !1;
}), i = cc.tween().delay(1.5), s = cc.tween().call(function() {
t.talkLabel.getComponent(cc.Label).string = t.getTalkStr();
t.spriteTalk.active = !0;
});
cc.tween(this.spriteTalk).sequence(e, o, i, s).repeatForever().start();
}
};
o.prototype.getTalkStr = function() {
var t = [ 4727, 4728, 4729 ], e = Math.floor(Math.random() * t.length);
return c.getText(t[e]);
};
o.prototype.showMoneyUI = function() {
this.moneyNum.getComponent(cc.Label).string = y.RoleBaseInfo.gold.toString();
};
o.prototype.showYuanBaoUI = function() {
this.YuanBaoNum.getComponent(cc.Label).string = y.RoleBaseInfo.yuanbao.toString();
};
o.prototype.updateMoeny = function() {
this.moneyNum.getComponent(cc.Label).string = y.RoleBaseInfo.gold.toString();
this.YuanBaoNum.getComponent(cc.Label).string = y.RoleBaseInfo.yuanbao.toString();
};
o.prototype.changMoeny = function() {
0 != v.StoreModel.itemID && this.updateItemByID(v.StoreModel.itemID);
this.moneyNum.getComponent(cc.Label).string = T.InventoryDB.getItemQuantity(1) + "";
};
o.prototype.updateItemByID = function(t) {
for (var e = 0, o = 0; o < this.listData.length; o++) {
var i = this.listData[o];
if (i.ID == t) {
if (i.upTimes > 1) {
i.upTimes -= 1;
e = 1;
} else 1 == i.upTimes && (e = 2);
break;
}
}
switch (e) {
case 1:
this.isRefresh = !0;
this.load_recode();
break;

case 2:
v.StoreModel.reqStoreList({
back: 0
});
}
this.checkGoldData();
};
o.prototype.showMonthUI = function() {
this.refreshTimeLabel.getComponent(cc.Label).string = "";
this.labelTime.getComponent(cc.Label).string = "";
};
o.prototype.onClickTip = function() {
var t = this;
b.default.show(c.getText(4739), [ {
name: c.getText("930"),
flag: 0
} ], function() {
v.StoreModel.reqStoreList({
back: t.backType
});
});
};
o.prototype.backShopUI = function() {
var e = this;
if (!this.lockScreen) {
if (this.openTween) {
this.openTween.stop();
this.openTween = null;
var o = cc.view.getVisibleSize();
this.storeDown.setPosition(-o.width, this.storeDown.position.y);
}
if (this.backMainScreen || this.backType) {
9 == this.selectType && Promise.resolve().then(function() {
return t("../../../scripts3/utils3/EvName3");
}).then(function(t) {
l.MessageCenter.dispatch(t.EvName3.REQ_DAILY_TASKS);
});
p.PopUpMgr.removePopUp(this.node);
} else if (!this.lockScreen) {
this.lockAddGoldScreen = !0;
this.backMainScreen = !0;
o = cc.view.getVisibleSize();
this.lockScreen = !0;
this.storeDown.opacity = 255;
cc.tween(this.storeDown).to(.5, {
position: cc.v3(0, this.storeDown.position.y, 0)
}).start();
if (1 == this.selectType || 2 == this.selectType || 7 == this.selectType || 8 == this.selectType) cc.tween(this.storeContent).sequence(cc.tween().to(.5, {
scale: 1,
position: cc.v3(o.width + o.width / 2, this.storeContent.position.y, 0)
}), cc.tween().call(function() {
e.lockAddGoldScreen = !1;
e.lockScreen = !1;
e.storeContent.opacity = 0;
})).start(); else if (3 == this.selectType || 5 == this.selectType || 6 == this.selectType || 9 == this.selectType || 10 == this.selectType) {
5 == this.selectType && 0 == _.RoleOtherInfo.giftendtime && this.removeStoreDatasList(64);
this.addShopAction().then(function() {
255 == e.storeDown.opacity && cc.tween(e.storeDown).to(.5, {
scaleX: 1,
scaleY: 1,
position: cc.v3(0, e.storeDown.position.y, 0)
}).call(function() {
e.lockAddGoldScreen = !1;
e.lockScreen = !1;
e.storeContent.opacity = 0;
}).start();
});
}
this.selectType = 0;
}
v.StoreModel.optionalState = !1;
this.extraGoldDes.active = !1;
this.backBtn.active = !0;
this.trickBtnBack.active = !1;
}
};
o.prototype.openGoldShopUI = function() {
this.lockAddGoldScreen && 2 == this.selectType || v.StoreModel.reqStoreList({
back: this.backType
});
};
o.prototype.openYuanBaoShopUI = function() {
this.lockAddGoldScreen && 8 == this.selectType || v.StoreModel.reqYuanBaoList({
back: this.backType
});
};
o.prototype.getListAllDatas = function() {
for (var t = [], e = 0; e < this.storeDatas.length; e++) e > 0 && t.push(this.storeDatas[e]);
t.sort(function(t, e) {
return t.shopId < e.shopId ? -1 : t.shopId > e.shopId ? 1 : void 0;
});
return t;
};
o.prototype.shopDatasList = function(t) {
for (var e = {}, o = 0; o < t.length; o++) e[t[o]] = t[o];
var i = [], s = a.getTable("shop_entrance");
for (var n in s) {
var r = s[n];
if (e.hasOwnProperty(parseInt(n)) && 4 != r.shop_type) {
var c = {};
c.name = r.shop_name;
c.shopType = r.shop_type;
c.shopPic = r.shop_pic;
c.saleAd = r.sale_ad;
c.shopId = r.shop_ID;
c.activeId = r.active_id;
c.showTime = r.show_time;
i.push(c);
}
}
return i;
};
o.prototype.onShowActiveList = function(t, e) {
var o = this;
this.storeDatas = this.shopDatasList(e);
this.addShopAction().then(function() {
255 == o.storeDown.opacity && cc.tween(o.storeDown).to(.5, {
scaleX: 1,
scaleY: 1,
position: cc.v3(0, o.storeDown.position.y, 0)
}).call(function() {
o.lockAddGoldScreen = !1;
o.lockScreen = !1;
o.storeContent.opacity = 0;
}).start();
});
};
o.prototype.addShopAction = function() {
var t = this;
return new Promise(function(e) {
t.menuNode.destroyAllChildren();
var o = cc.view.getVisibleSize(), i = o.width / 720;
t.addBtn.active = !0;
t.addBtn2.active = !0;
t.yukaBtn.active = !0;
i > 1 && (i = 1);
var s = o.height / 1280;
s > 1 && (s = 1);
var n = t.getListAllDatas(), r = Math.ceil(n.length / 2), a = t.storeDownPV.getComponent(cc.PageView);
a.removeAllPages();
var c = cc.instantiate(t.StoreMenuSpineItem);
c.active = !0;
c.setPosition(cc.v3(0, 0, 0));
c.setScale(cc.v3(i, s, 1));
t.menuNode.addChild(c);
c.addComponent("StoreMenuSpineItem").setData(t.storeDatas[0], t.onTapEnterShop1.bind(t));
N.ResMgr.framingLoad(r, function(o) {
var r = cc.instantiate(t.StoreMenuItem);
r.active = !0;
r.setScale(cc.v3(i, s, 1));
a.addPage(r);
r.addComponent("StoreMenuItem").setData(n, o, t.onTapEnterShop.bind(t), e);
}, 1);
t.childNode.destroyAllChildren();
t.storeDown.opacity = 255;
if (r > 1) {
t.spUps[0].active = !0;
t.spUps[1].active = !0;
var l = cc.tween().by(.5, {
position: cc.v3(0, 10, 0)
}), p = cc.tween().by(.5, {
position: cc.v3(0, -10, 0)
}), h = cc.tween().by(.5, {
position: cc.v3(0, 10, 0)
}), d = cc.tween().by(.5, {
position: cc.v3(0, -10, 0)
});
cc.tween(t.spUps[0]).sequence(l, p).repeatForever().start();
cc.tween(t.spUps[1]).sequence(h, d).repeatForever().start();
}
});
};
o.prototype.load_recode = function() {
var t = this.itemContent.getComponent("UISuperLayout");
this.isRefresh ? t.changetotal(Math.ceil(this.listData.length / 3)) : t.total(Math.ceil(this.listData.length / 3));
this.isRefresh = !1;
};
o.prototype.onRefreshEvent = function(t, e) {
t.active = !0;
var o = t.getComponent("StoreItem");
if (o) {
o.setData(this.listData, e);
o.start();
} else (o = t.addComponent("StoreItem")).setData(this.listData, e);
};
o.prototype.onTapEnterShop1 = function() {
this.lockScreen || v.StoreModel.reqMarketList({
type: 1
});
};
o.prototype.onTapEnterShop = function(t) {
if (!this.lockScreen) {
var e = t.shopType;
if (2 == e) v.StoreModel.reqStoreList({
back: 0
}); else if (5 == e) {
_.RoleOtherInfo.autoOptionalGift = 1;
_.RoleOtherInfo.activeObj[0] ? M.HomeActiveModel.reqSevenDayActive({
back: 0,
type: e
}) : M.HomeActiveModel.reqEveryDayActive({
back: 0,
type: e
});
} else if (7 == e) v.StoreModel.reqGetGiftPermanent(); else if (6 == e) {
_.RoleOtherInfo.activeId = t.activeId;
_.RoleOtherInfo.activeObj[0] ? M.HomeActiveModel.reqSevenDayActive({
back: 0,
type: e
}) : M.HomeActiveModel.reqEveryDayActive({
back: 0,
type: e
});
} else 8 == e ? v.StoreModel.reqYuanBaoList({
back: 0
}) : 9 == e ? this.showTrickLottery(0) : this.openBuyGoldEvent("", {
type: e
});
}
};
o.prototype.update = function() {
var t = y.RoleBaseInfo.endMonthCardTime, e = u.TimeMgr.getSTimestamp();
if (t > 0 && t > e) {
var o = .001 * Math.floor(t - e) / 60, i = Math.floor(o / 1440), s = Math.floor(o % 1440 / 60), n = Math.floor(o % 1440 % 60), r = s > 9 ? s : "0" + s, a = n > 9 ? n : "0" + n;
this.labelTime.getComponent(cc.Label).string = i > 0 ? i + c.getText(4740) + " " + r + ":" + a : r + ":" + a;
} else this.labelTime.getComponent(cc.Label).string = c.getText(4741);
var l = v.StoreModel.nextRefreshTime;
if ((o = .001 * Math.floor(l - e)) > 0 && 1 == this.selectType) {
Math.floor(o / 86400);
var p = Math.floor(o % 86400 / 3600), h = Math.floor(o % 86400 % 3600 / 60), d = Math.floor(o % 86400 % 3600 % 60), g = p > 9 ? p : "0" + p, f = h > 9 ? h : "0" + h, m = d > 9 ? d : "0" + d;
this.refreshTimeLabel.getComponent(cc.Label).string = c.getText(5073).replace(/\[1\]/g, g + ":" + f + ":" + m);
} else 2 == this.selectType ? this.refreshTimeLabel.getComponent(cc.Label).string = c.getText(5914) : this.refreshTimeLabel.getComponent(cc.Label).string = "";
};
o.prototype.checkGoldData = function() {
if (2 == this.selectType) {
for (var t = 0, e = 0; e < this.listData.length; e++) {
var o = this.listData[e];
o.upTimes && (t += o.upTimes);
}
t <= 0 && (P.ActiveModel.doubleEndTime = 0);
}
};
o.prototype.onDestroy = function() {
e.prototype.onDestroy.call(this);
v.StoreModel.chargeShopUI = null;
cc.tween(this.storeContent).stop();
cc.tween(this.storeDown).stop();
cc.tween(this.spriteTalk).stop();
this.StoreItem.destroy();
this.StoreMenuItem.destroy();
this.StoreMenuSpineItem.destroy();
l.MessageCenter.dispatch(I.EvName.CLOSE_STORE);
null != this.data && this.data.hasOwnProperty("bgmusic") ? d.SoundMgr.playBgMusic("jinglebells", !0, !0, !1) : l.MessageCenter.dispatch(I.EvName.CHANGE_BGM);
};
o.prototype.onShowAlchemyUI = function() {
var t = this;
h.default.prefabs.load("storeUI/AlchemyFurnace", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
t.childNode.addChild(i);
i.addComponent("AlchemyFurnace");
});
};
return n([ k ], o);
}(C.UIComponent);
o.ChargeShopUI = E;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/resmgr/ResMgr": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/LoginMgr": void 0,
"../../../scripts/mgrs/SoundMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/ActiveModel": void 0,
"../../../scripts/models/GameSaveModel": void 0,
"../../../scripts/models/GrowthModel": void 0,
"../../../scripts/models/HalloweenModel": void 0,
"../../../scripts/models/HomeActiveModel": void 0,
"../../../scripts/models/InventoryDB": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../../scripts/models/StoreModel": void 0,
"../../../scripts/models/WeiXinQQModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts3/model3/AlchemyModel": void 0,
"../../../scripts3/model3/TrickLotteryModel": void 0,
"../../../scripts3/utils3/EvName3": void 0
} ],