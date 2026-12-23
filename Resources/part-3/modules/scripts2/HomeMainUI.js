HomeMainUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "56242ZaSgBKYo0XTB3je/y/", "HomeMainUI");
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
}, r = this && this.__awaiter || function(t, e, o, i) {
return new (o || (o = Promise))(function(s, n) {
function r(t) {
try {
c(i.next(t));
} catch (t) {
n(t);
}
}
function a(t) {
try {
c(i.throw(t));
} catch (t) {
n(t);
}
}
function c(t) {
t.done ? s(t.value) : (e = t.value, e instanceof o ? e : new o(function(t) {
t(e);
})).then(r, a);
var e;
}
c((i = i.apply(t, e || [])).next());
});
}, a = this && this.__generator || function(t, e) {
var o, i, s, n, r = {
label: 0,
sent: function() {
if (1 & s[0]) throw s[1];
return s[1];
},
trys: [],
ops: []
};
return n = {
next: a(0),
throw: a(1),
return: a(2)
}, "function" == typeof Symbol && (n[Symbol.iterator] = function() {
return this;
}), n;
function a(t) {
return function(e) {
return c([ t, e ]);
};
}
function c(n) {
if (o) throw new TypeError("Generator is already executing.");
for (;r; ) try {
if (o = 1, i && (s = 2 & n[0] ? i.return : n[0] ? i.throw || ((s = i.return) && s.call(i), 
0) : i.next) && !(s = s.call(i, n[1])).done) return s;
(i = 0, s) && (n = [ 2 & n[0], s.value ]);
switch (n[0]) {
case 0:
case 1:
s = n;
break;

case 4:
r.label++;
return {
value: n[1],
done: !1
};

case 5:
r.label++;
i = n[1];
n = [ 0 ];
continue;

case 7:
n = r.ops.pop();
r.trys.pop();
continue;

default:
if (!(s = r.trys, s = s.length > 0 && s[s.length - 1]) && (6 === n[0] || 2 === n[0])) {
r = 0;
continue;
}
if (3 === n[0] && (!s || n[1] > s[0] && n[1] < s[3])) {
r.label = n[1];
break;
}
if (6 === n[0] && r.label < s[1]) {
r.label = s[1];
s = n;
break;
}
if (s && r.label < s[2]) {
r.label = s[2];
r.ops.push(n);
break;
}
s[2] && r.ops.pop();
r.trys.pop();
continue;
}
n = e.call(t, r);
} catch (t) {
n = [ 6, t ];
i = 0;
} finally {
o = s = 0;
}
if (5 & n[0]) throw n[1];
return {
value: n[0] ? n[1] : void 0,
done: !0
};
}
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.HomeMainUI = void 0;
var c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/battlesystem/SkillTypes"), h = t("../../../scripts/core/events/MessageCenter"), d = t("../../../scripts/models/RoleOtherInfo"), u = t("../../../scripts/models/ActiveModel"), g = t("../../../scripts/mgrs/BundleMgr"), f = t("../../../scripts/core/ui/mgrs/PopUpMgr"), m = t("../../../scripts/utils/EvName"), v = t("../../../scripts/models/TowerModel"), y = t("../../../scripts/models/HomeActiveModel"), I = t("../../../scripts/mgrs/GSceneMgr"), b = t("../../../scripts/models/InstDungeonModel"), C = t("../../../scripts/models/MultiPlayerModel"), _ = t("../../../scripts/gui/uicomponents/Alert"), M = t("../../../scripts/models/DriverModel"), B = t("../../../scripts/models/UserModel"), N = t("../../../scripts/models/vos/RoleBaseInfo"), S = t("../../../scripts/gui/uicomponents/UIComponent"), T = t("../../../scripts/models/StoreModel"), L = t("../../../scripts/mgrs/GameSettings"), P = t("../../../scripts/models/NoticeModel"), U = t("../../../scripts/models/WorldChatModel"), k = t("../../../scripts/models/CrossServiceModel"), E = t("../../../scripts/mgrs/TimeMgr"), R = t("../../../scripts/models/InventoryDB"), O = t("../../../scripts/mgrs/LayerMgr"), w = t("../../../scripts/models/SchoolSquareModel"), x = t("../../../scripts/models/InventoryModel"), D = t("../../../scripts/models/InnManageModel"), A = t("../../../scripts/gui/guidUI/GuideMgr"), j = t("../../../scripts/models/TaskModel"), F = t("../../../scripts/models/HalloweenModel"), q = t("../../../scripts/mgrs/LoginMgr"), H = t("../../../scripts/gameconfigs/AppData"), G = t("../../../scripts/models/GameSaveModel"), V = t("../../../scripts/models/BytedanceModel"), W = t("../../../scripts/net/Net"), K = t("../../../scripts/mgrs/LocalStorageMgr"), Q = t("../../../scripts/models/ColorVerModel"), z = t("../../../scripts/models/RumorModel"), Y = t("../../../scripts/models/PartnerModel"), J = cc._decorator.ccclass, X = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.upperContainer = null;
t.downContainer = null;
t.leftAll = null;
t.leftNormal = null;
t.leftTower = null;
t.leftFuben = null;
t.leftHalloween = null;
t.roleBtn = null;
t.chatBtn = null;
t.redPacket = null;
t.netBtn = null;
t.taskBtn = null;
t.noticeBtn = null;
t.actBtn = null;
t.backBtn = null;
t.label3 = null;
t.label4 = null;
t.backBtnfb = null;
t.labelHallo = null;
t.treasureBtn = null;
t.backBtnHallo = null;
t.hasteMBtn = null;
t.goodEvilBtn = null;
t.runingBtn = null;
t.jmBtn = null;
t.tipLabel = null;
t.timerIcon = null;
t.timerLabel = null;
t.shopButton = null;
t.shopButton1 = null;
t.shopButton2 = null;
t.shopButton3 = null;
t.mapBtn = null;
t.maskPrg = null;
t.inAction = !1;
t.sceneName = "";
t._mapID = "";
t.nearPayerBtn = null;
t.beggar = null;
t.rechargeGift = null;
t.squareBack = null;
t.practiceBtn = null;
t.rceiveBtn = null;
t.squareTips = null;
t.squareClose = null;
t.squareBall = null;
t.squareBallLabel = null;
t.partnerTeamBtn = null;
t.innBtn = null;
t.GiftPackBtn = null;
t.clickState = !1;
t.limitEndtime = 0;
t.limitGiftTime = 0;
t.limitGiftTimeArr = [];
t.giftIndex = 0;
t.readyToCross12 = !0;
t.trackBtn = null;
t.popGiftBtn = null;
t.popGiftBg = null;
t.popGiftTanhao = null;
t.popGiftLabel = null;
t.btnLvBonus = null;
t.lvBonusTanhao = null;
t.chargeBtn = null;
t.chargeBtnTanhao = null;
t.dispatchBtn = null;
t.dispatchIcon = null;
t.dispatchNoticeBtn = null;
t.butlerBox = null;
t.butlerNode = null;
t.butlerPop = null;
t.messModel = null;
t.doubleGoldBtn = null;
t.goldFurnaceBtn = null;
t.furnaceLabel = null;
t.byEnterRewardBtn = null;
t.sworsBtnNode = null;
t.sworsTip = null;
t.achieveBtn = null;
t.anniBtn = null;
t.commonBack = null;
t.transGiftBtn = null;
t.rightNormal = null;
t.rightRogue = null;
t.leftRogue = null;
t.backBtnRogue = null;
t.rogueFloorBuffBg = null;
t.rogueFloorBuff = null;
t.rogueSilver = null;
t.rogueSilverNum = null;
t.btnRogueBag = null;
t.chatRed = null;
t.timestamp = 0;
return t;
}
o.prototype.onLoad = function() {
var o = this;
e.prototype.onLoad.call(this);
A.GuideMgr.addGuidePage(this);
this.inAction = !1;
this.upperContainer = this.getPathByNode("UINode/upperContainer");
this.downContainer = this.getPathByNode("UINode/downContainer");
this.tipLabel = this.getPathByNode("UINode/label");
this.tipLabel.getComponent(cc.Label).string = c.getText(564);
this.roleBtn = this.getPathByNode("UINode/downContainer/RoleButton");
this.addButtonListen(this.roleBtn, this, this.onOpenMenu, null, null, "open_map");
this.chatBtn = this.getPathByNode("UINode/downContainer/ChatButton");
this.addButtonListen(this.chatBtn, this, this.onOpenChat, null, null, "open_map");
this.redPacket = this.getPathByNode("UINode/downContainer/ChatButton/Background/redPacket");
Promise.resolve().then(function() {
return t("../../../scripts3/model3/RedPacketModel");
}).then(function(t) {
t.RedPacketModel.setRedPacket(o.redPacket);
});
this.netBtn = this.getPathByNode("UINode/downContainer/NetworkButton");
this.addButtonListen(this.netBtn, this, this.onOpenNetWork, null, null, "open_map");
this.taskBtn = this.getPathByNode("UINode/downContainer/TaskButton");
this.addButtonListen(this.taskBtn, this, this.onOpenTaskLog, null, null, "open_map");
this.leftAll = this.getPathByNode("UINode/upperContainer/leftAll");
this.leftNormal = this.getPathByNode("UINode/upperContainer/leftAll/leftNormal");
this.actBtn = this.getPathByNode("UINode/upperContainer/leftAll/leftNormal/ActiveButton");
this.addButtonListen(this.actBtn, this, this.onActiveCallBack);
this.noticeBtn = this.getPathByNode("UINode/upperContainer/leftAll/leftNormal/NoticeButton");
this.addButtonListen(this.noticeBtn, this, this.onOpenNotice);
this.shopButton = this.getPathByNode("UINode/upperContainer/leftAll/leftNormal/ShopButton");
this.addButtonListen(this.shopButton, this, this.onOpenShop, 0, 500);
this.timerIcon = this.getPathByNode("UINode/upperContainer/TimeIcon");
this.timerLabel = this.getPathByNode("UINode/upperContainer/TimeIcon/TimeLabel");
this.leftTower = this.getPathByNode("UINode/upperContainer/leftTower");
this.backBtn = this.getPathByNode("UINode/upperContainer/leftTower/button");
this.addButtonListen(this.backBtn, this, this.onCallBack);
this.label3 = this.getPathByNode("UINode/upperContainer/leftTower/inf/label13");
this.label4 = this.getPathByNode("UINode/upperContainer/leftTower/inf/label14");
this.shopButton1 = this.getPathByNode("UINode/upperContainer/leftTower/ShopButton");
this.addButtonListen(this.shopButton1, this, this.onOpenShop, 0, 500);
this.leftFuben = this.getPathByNode("UINode/upperContainer/leftFuben");
this.backBtnfb = this.getPathByNode("UINode/upperContainer/leftFuben/button");
this.addButtonListen(this.backBtnfb, this, this.onCallBack);
this.treasureBtn = this.getPathByNode("UINode/upperContainer/leftFuben/sprite");
this.addButtonListen(this.treasureBtn, this, this.onTreasureClick);
this.shopButton2 = this.getPathByNode("UINode/upperContainer/leftFuben/ShopButton");
this.addButtonListen(this.shopButton2, this, this.onOpenShop, 0, 500);
this.leftHalloween = this.getPathByNode("UINode/upperContainer/leftHalloween");
this.backBtnHallo = this.getPathByNode("UINode/upperContainer/leftHalloween/button");
this.addButtonListen(this.backBtnHallo, this, this.onCallBack);
this.labelHallo = this.getPathByNode("UINode/upperContainer/leftHalloween/label");
this.shopButton3 = this.getPathByNode("UINode/upperContainer/leftHalloween/ShopButton");
this.addButtonListen(this.shopButton3, this, this.onOpenShop, 0, 500);
this.hasteMBtn = this.getPathByNode("UINode/downContainer/lLayout/HasteButton");
this.hasteMBtn.active = !1;
this.addButtonListen(this.hasteMBtn, this, this.onHasteCallBack);
this.goodEvilBtn = this.getPathByNode("UINode/downContainer/lLayout/GoodEvilButton");
this.addButtonListen(this.goodEvilBtn, this, this.onGoodEvilCallBack);
var i = this.goodEvilBtn.getChildByName("mask").getChildByName("playerPic"), s = this.goodEvilBtn.getChildByName("npcPic");
Promise.resolve().then(function() {
return t("../../../scripts3/mgrs3/GoodEvilMgr");
}).then(function(t) {
t.GoodEvilMgr.setMainUINode(o, o.goodEvilBtn, i, s);
});
this.runingBtn = this.getPathByNode("UINode/downContainer/RuningButton");
this.addButtonListen(this.runingBtn, this, this.onRuningCallBack);
this.mapBtn = this.getPathByNode("UINode/upperContainer/HomeButton");
this.addButtonListen(this.mapBtn, this, this.onOpenMap);
this.beggar = this.mapBtn.getChildByName("Beggar");
this.addButtonListen(this.beggar, this, this.onclickBeggar);
this.mapBtn.getComponentInChildren(cc.Label).string = this.sceneName;
this.rechargeGift = this.getPathByNode("UINode/upperContainer/rightNormal/RechargeGift");
this.rechargeGift.active = !1;
this.addButtonListen(this.rechargeGift, this, this.onTapBuyLimitReward);
this.jmBtn = this.getPathByNode("UINode/downContainer/JmButton");
this.addButtonListen(this.jmBtn, this, this.onTapOpenHurt);
this.nearPayerBtn = this.getPathByNode("UINode/downContainer/lLayout/checkPlayer");
this.addButtonListen(this.nearPayerBtn, this, this.onFindNearPlayer);
this.maskPrg = this.getPathByNode("UINode/downContainer/RuningButton/Mask/gray");
this.partnerTeamBtn = this.getPathByNode("UINode/downContainer/lLayout/FriendButton");
this.addButtonListen(this.partnerTeamBtn, this, this.onPartnerTeam);
this.updatePartnerBtn();
this.squareBack = this.getPathByNode("UINode/upperContainer/leftAll/SquareBack");
this.addButtonListen(this.squareBack, this, this.onCallBack);
this.squareTips = this.getPathByNode("UINode/upperContainer/SquareTips");
this.addButtonListen(this.squareTips, this, this.onClickTips);
this.practiceBtn = this.getPathByNode("UINode/downContainer/PracticeButton");
this.addButtonListen(this.practiceBtn, this, this.onSquareCallBack);
this.rceiveBtn = this.getPathByNode("UINode/downContainer/RceiveButton");
this.addButtonListen(this.rceiveBtn, this, this.onSquareCallBack);
u.ActiveModel.checkActive(38), D.InnManageModel.checkInnOpened();
var n = k.CrossServiceModel.isEnterCrossServer(!1);
this.innBtn = this.getPathByNode("UINode/upperContainer/rightNormal/SimButton");
this.addButtonListen(this.innBtn, this, this.onShowInn);
this.innBtn.active = D.InnManageModel.checkInnOpen();
this.squareClose = this.getPathByNode("UINode/upperContainer/squareClose");
this.squareClose.active = !1;
this.addButtonListen(this.squareClose, this, this.onSquareCloseCallBack, 0, 350);
this.squareBall = this.getPathByNode("UINode/upperContainer/leftAll/SquareBall");
this.squareBall.active = !1;
this.addButtonListen(this.squareBall, this, this.onSquareBallCallBack);
this.squareBallLabel = this.squareBall.getComponentInChildren(cc.Label);
this.trackBtn = this.getPathByNode("trackBtn");
this.trackBtn.active = 0 == I.GSceneMgr.mode && j.TaskModel.trackTaskId > 0;
this.addButtonListen(this.trackBtn, this, this.trackCallBack);
this.trackBtn.getChildByName("Background").active = !j.TaskModel.pauseTrack;
this.GiftPackBtn = this.getPathByNode("UINode/upperContainer/rightNormal/GiftPack");
this.GiftPackBtn.active = 0 == I.GSceneMgr.mode;
0 == d.RoleOtherInfo.giftendtime && (this.GiftPackBtn.active = !1);
this.addButtonListen(this.GiftPackBtn, this, this.onGiftPackUI);
this.popGiftBtn = this.getPathByNode("UINode/upperContainer/rightNormal/popGiftBtn");
this.popGiftBg = this.getPathByNode("UINode/upperContainer/rightNormal/popGiftBtn/Background");
this.popGiftAnimation();
this.popGiftTanhao = this.getPathByNode("UINode/upperContainer/rightNormal/popGiftBtn/Background/tanhao");
this.popGiftLabel = this.getPathByNode("UINode/upperContainer/rightNormal/popGiftBtn/label");
Promise.resolve().then(function() {
return t("../../../scripts3/model3/PopGiftModel");
}).then(function(t) {
o.popGiftBtn.active = t.PopGiftModel.openPopGift && (0 == I.GSceneMgr.mode || 7 == I.GSceneMgr.mode);
o.popGiftTanhao.active = t.PopGiftModel.popGiftTanhao;
o.limitGiftTimeArr = t.PopGiftModel.popGiftTimeArr;
});
this.addButtonListen(this.popGiftBtn, this, this.onPopGiftBtnUI);
this.btnLvBonus = this.getPathByNode("UINode/upperContainer/rightNormal/btnLvBonus");
this.addButtonListen(this.btnLvBonus, this, this.onClickLvBonus);
this.lvBonusTanhao = this.getPathByNode("UINode/upperContainer/rightNormal/btnLvBonus/tanhao");
Promise.resolve().then(function() {
return t("../../../scripts3/model3/LevelBonusModel");
}).then(function(t) {
o.btnLvBonus.active = t.LevelBonusModel.isShowMenuLvBonus();
o.lvBonusTanhao.active = t.LevelBonusModel.isShowLvBonusTanhao();
});
this.chargeBtn = this.getPathByNode("UINode/upperContainer/leftAll/chargeBtn");
this.chargeBtn.active = u.ActiveModel.openChargeUI && 0 == I.GSceneMgr.mode;
this.addButtonListen(this.chargeBtn, this, this.onChargeUIBtn);
this.chargeBtnTanhao = this.getPathByNode("UINode/upperContainer/leftAll/chargeBtn/Background/tanhao");
this.chargeBtnTanhao.active = u.ActiveModel.openRedDot;
this.dispatchBtn = this.getPathByNode("UINode/downContainer/layout/dispatchButton");
this.dispatchNoticeBtn = this.getPathByNode("UINode/downContainer/layout/dispatchNoticeButton");
this.dispatchIcon = this.getPathByNode("UINode/downContainer/layout/dispatchButton/Background/icon");
this.butlerBox = this.getPathByNode("UINode/downContainer/layout/RogueButler");
this.addButtonListen(this.butlerBox, this, this.onClickRogueButler);
Promise.resolve().then(function() {
return t("../../../scripts3/model3/DelegateModel");
}).then(function(t) {
var e = t.DelegateModel.helperId;
if (e) {
var i = cc.assetManager.getBundle("delegateBundle");
o.setSpriteFrame(o.dispatchIcon, "resource/helperIcon_" + e, !0, null, i);
o.refreshDelegateBtn();
}
});
this.addButtonListen(this.dispatchBtn, this, this.onDispatchBtn);
this.addButtonListen(this.dispatchNoticeBtn, this, this.onDispatchNoticeBtn);
this.doubleGoldBtn = this.getPathByNode("UINode/upperContainer/rightNormal/doubleGold");
this.addButtonListen(this.doubleGoldBtn, this, this.onDoubleGoldBtn);
var r = !n && u.ActiveModel.getDoubleGoldState();
this.doubleGoldBtn.active = r;
if (r) {
var a = this.doubleGoldBtn.getChildByName("spr"), l = cc.tween().by(.05, {
angle: 10
}).by(.1, {
angle: -20
}).by(.1, {
angle: 20
}).by(.1, {
angle: -20
}).by(.05, {
angle: 10
}).delay(1);
cc.tween(a).repeat(3, l).start();
}
this.goldFurnaceBtn = this.getPathByNode("UINode/upperContainer/rightNormal/GoldFurnace");
this.addButtonListen(this.goldFurnaceBtn, this, this.onGoldFurnaceBtn);
this.goldFurnaceBtn.active = !n && d.RoleOtherInfo.activityList.indexOf(67) >= 0;
this.furnaceLabel = this.getPathByNode("UINode/upperContainer/rightNormal/GoldFurnace/label");
this.byEnterRewardBtn = this.getPathByNode("UINode/upperContainer/rightNormal/BYEnterReward");
this.addButtonListen(this.byEnterRewardBtn, this, this.onClickByRewardBtn);
n || 0 == d.RoleOtherInfo.byRewardState ? this.byEnterRewardBtn.active = !1 : V.ByteDanceModel.checkSidebar(function(t) {
o.byEnterRewardBtn.active = t;
});
this.sworsBtnNode = this.getPathByNode("UINode/upperContainer/rightNormal/sworsBtn");
this.sworsTip = this.getPathByNode("UINode/upperContainer/rightNormal/sworsBtn/tanhao");
this.addButtonListen(this.sworsBtnNode, this, this.onTapSworsCallBack);
this.sworsBtnNode.active = d.RoleOtherInfo.sworsState;
this.sworsTip.active = d.RoleOtherInfo.sworsTipState;
this.achieveBtn = this.getPathByNode("UINode/downContainer/lLayout/achieveBtn");
this.achieveBtn.active = !n;
"en" == H.lang && this.setSpriteFrameName(this.achieveBtn, "ui/achievements/achievements_en", "button");
var p = this.achieveBtn.getChildByName("TipIcon");
p && (p.active = d.RoleOtherInfo.achieveState > 0);
this.addButtonListen(this.achieveBtn, this, this.onClickAchieve);
var h = K.LocalStorageMgr.getItem("anni" + N.RoleBaseInfo.roleID);
this.anniBtn = this.getPathByNode("UINode/upperContainer/leftAll/leftNormal/AnniButton");
this.addButtonListen(this.anniBtn, this, this.onClickAnniBtn);
this.anniBtn.active = h > 0 && u.ActiveModel.checkActive(73) && !n;
var g = this.anniBtn.getChildByName("TipIcon");
g && (g.active = d.RoleOtherInfo.anniTip);
this.transGiftBtn = this.getPathByNode("UINode/upperContainer/leftAll/leftNormal/transGiftButton");
this.transGiftBtn.active = d.RoleOtherInfo.getActivityData(80) > 0;
this.addButtonListen(this.transGiftBtn, this, this.onClickTransGiftBtn);
q.LoginMgr.isMiniIos(2) && (this.noticeBtn.active = !1);
if (q.LoginMgr.isMiniIos(1)) {
this.shopButton.active = !1;
this.shopButton.active = !1;
this.GiftPackBtn.active = !1;
this.shopButton1.active = !1;
this.shopButton2.active = !1;
this.shopButton3.active = !1;
this.actBtn.active = !1;
this.popGiftBtn.active = !1;
this.limitGiftTimeArr = [];
this.chargeBtn.active = !1;
this.doubleGoldBtn.active = !1;
}
var f = "ui/home/menu_shop", m = "resource/icon_button";
if (H.lang == H.L_EN) {
f = "ui/home/menu_shop_en";
m = "resource/icon_button_en";
}
this.setSpriteFrame(this.shopButton.getChildByName("Background"), f, this.shopButton.active);
this.setSpriteFrame(this.shopButton1.getChildByName("Background"), f, this.shopButton1.active);
this.setSpriteFrame(this.shopButton2.getChildByName("Background"), f, this.shopButton2.active);
this.setSpriteFrame(this.shopButton3.getChildByName("Background"), f, this.shopButton3.active);
this.setSpriteFrame(this.popGiftBg, m, this.popGiftBg.active, null, cc.assetManager.getBundle("popLimitGift"));
Promise.resolve().then(function() {
return t("../../../scripts3/model3/MessModel");
}).then(function(t) {
o.messModel = t.MessModel;
});
this.rightNormal = this.getPathByNode("UINode/upperContainer/rightNormal");
this.leftRogue = this.getPathByNode("UINode/upperContainer/leftRogue");
this.backBtnRogue = this.getPathByNode("UINode/upperContainer/leftRogue/button");
this.addButtonListen(this.backBtnRogue, this, this.onCallBack);
this.rogueFloorBuffBg = this.getPathByNode("UINode/upperContainer/leftRogue/floorBuffBg");
this.rogueFloorBuff = this.getPathByNode("UINode/upperContainer/leftRogue/floorBuffBg/floorBuff");
this.addButtonListen(this.rogueFloorBuff, this, this.onClickRogueFloorBuff);
this.rightRogue = this.getPathByNode("UINode/upperContainer/rightRogue");
this.rogueSilver = this.getPathByNode("UINode/upperContainer/rightRogue/RogueSilver");
this.rogueSilverNum = this.getPathByNode("UINode/upperContainer/rightRogue/RogueSilver/Label").getComponent(cc.Label);
this.btnRogueBag = this.getPathByNode("UINode/downContainer/btnRogueBag");
this.addButtonListen(this.btnRogueBag, this, this.onClickRogueBag);
Promise.resolve().then(function() {
return t("../../../scripts3/model3/RogueRoleModel");
}).then(function(t) {
o.btnRogueBag.getChildByName("TipIcon").active = t.RogueRoleModel.checkNewTipBtn("bag");
});
this.chatRed = this.getPathByNode("UINode/downContainer/ChatButton/Background/taskCareful");
this.chatRed.active = d.RoleOtherInfo.isFriendChatRed;
this.commonBack = this.getPathByNode("UINode/upperContainer/leftAll/leftNormal/back");
this.addButtonListen(this.commonBack, this, this.onCallBack);
};
o.prototype.onClickRogueButler = function() {
var t, e = null === (t = this.butlerNode) || void 0 === t ? void 0 : t.getComponent("RogueCollectButler");
e && e.changeState("act");
};
o.prototype.onClickRogueFloorBuff = function() {
Promise.resolve().then(function() {
return t("../../../scripts3/utils3/RogueUtil");
}).then(function(t) {
t.RogueUtil.showFloorBuff();
});
};
o.prototype.onClickRogueBag = function() {
Promise.resolve().then(function() {
return t("../../../scripts3/model3/RogueRoleModel");
}).then(function(t) {
return t.RogueRoleModel.setBtnChecked("bag");
});
h.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
g.default.prefabs.load("rogue/home/RogueMenuBg", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("RogueMenuBg");
f.PopUpMgr.addPopUp(o);
});
};
o.prototype.onClickLvBonus = function() {
Promise.resolve().then(function() {
return t("../../../scripts3/model3/LevelBonusModel");
}).then(function(t) {
t.LevelBonusModel.reqGetLevelBonusData();
});
};
o.prototype.addEventListeners = function() {
var e = this;
2 == I.GSceneMgr.mode && h.MessageCenter.on(m.EvName.UPDATE_TOWER_ITEM_EVENT, this.showTower, this);
3 == I.GSceneMgr.mode && h.MessageCenter.on(m.EvName.OPEN_TREASURE_EVENT, this.showHalloween, this);
h.MessageCenter.on(m.EvName.OPEN_NORMAL_CHAT_EVENT, this.openNormalChat, this);
h.MessageCenter.on(m.EvName.REFRESH_EMAIL_STATE_EVENT, this.showEmailTip, this);
h.MessageCenter.on(m.EvName.REBIRTH_STOP_MAP, this.onRebirthTime, this);
h.MessageCenter.on(m.EvName.UPDATA_MAIN_TITLE, this.onUpdataMainTitle, this);
h.MessageCenter.on(m.EvName.CONTROL_BEGGAR_BUTTON, this.onBeggarButtonState, this);
h.MessageCenter.on(m.EvName.ON_USINGQG_CHANGE, this.onFlySateCallBack, this);
h.MessageCenter.on(m.EvName.OPEN_HURT_EVENT, this.openHurtEvent, this);
h.MessageCenter.on(m.EvName.OPEN_SQUARE_CLOSE_BTN_EVENT, this.openSquareEvent, this);
h.MessageCenter.on(m.EvName.SHOW_NEW_ITEMS, this.onShowNewItems, this);
h.MessageCenter.on(m.EvName.SHOW_NEW_TASKS, this.onShowNewTasks, this);
h.MessageCenter.on(m.EvName.CLOSE_GIFT_PACK, this.onCloseGiftPack, this);
h.MessageCenter.on(m.EvName.CLOSE_LIMIT_GIFT_TANHAO, this.onCloseLimitGiftTanhao, this);
h.MessageCenter.on(m.EvName.GET_LIMIT_GIFT_TIME, this.onGetLimitGiftTime, this);
h.MessageCenter.on(m.EvName.TIP_SETTING_UPDATE, this.onTipSettingUpdate, this);
h.MessageCenter.on(m.EvName.UPGRADE_SKILL, this.refreshLvBonusTanhao, this);
h.MessageCenter.on(m.EvName.REFRESH_LV_BONUS_TANHAO, this.refreshLvBonusTanhao, this);
h.MessageCenter.on(m.EvName.REFRESH_LV_BONUS_ICON, this.refreshLvBonusIcon, this);
h.MessageCenter.on(m.EvName.REFRESH_DISPATCH_BUTTON, this.RefreshDispatchButton, this);
h.MessageCenter.on(m.EvName.REFRESH_DISPATCH_NOTICE_BUTTON, this.RefreshDispatchNoticeButton, this);
h.MessageCenter.on(m.EvName.CHANGE_DELEGATE_BUTTON_ICON, this.changeDelegateButtonIcon, this);
h.MessageCenter.on(m.EvName.SET_RED_PACKET, this.onSetRedPacket, this);
h.MessageCenter.on(m.EvName.GOOD_EVIL_CLEAR_TASK, this.onGoodEvilClearTask, this);
h.MessageCenter.on(m.EvName.ROGUE_REFRESH_COINS, this.onRogueRefreshCoins, this);
h.MessageCenter.on(m.EvName.OPEN_SWORS_EVENT, this.onOpenSworsEvent, this);
h.MessageCenter.on(m.EvName.ALCHEMY_HIDE_BTN_EVENT, this.onCloseAlchemyEvent, this);
h.MessageCenter.on(m.EvName.ROGUE_SELECT_BUFF, this.onRogueSelectBuff, this);
h.MessageCenter.on(m.EvName.ACHV_SHOW_RED, this.onAchievementTip, this);
h.MessageCenter.on(m.EvName.ANN_OPEN, this.onAnniversaryOpen, this);
h.MessageCenter.on(m.EvName.MAIN_MENU_CHECK, this.onCheckEvt, this);
h.MessageCenter.on(m.EvName.CLOSE_ROGUE_AUTO_COLLECT, this.onCloseRogueAutoCollect, this);
h.MessageCenter.on(m.EvName.SET_FRIEND_CHAT_RED, this.onSetFriendChatRed, this);
h.MessageCenter.on(m.EvName.UPDATE_ANNI_RED, this.onAnniTipCh, this);
h.MessageCenter.on(m.EvName.REFRESH_ACTIVE_TIP, this.onRefreshActiveTip, this);
h.MessageCenter.on("partnerDataUpdate", this.onRefreshPartner, this);
Promise.resolve().then(function() {
return t("../../../scripts3/utils3/EvName3");
}).then(function(t) {
h.MessageCenter.on(t.EvName3.RECEIVE_TARGET_INFO, e.onReceiveTargetInfo, e);
h.MessageCenter.on(t.EvName3.UPDATE_PARTNER_FOLLOW, e.onRefreshPartner, e);
h.MessageCenter.on(t.EvName3.FIRST_SHOW_PARTNER, e.onFirstPartner, e);
});
};
o.prototype.removeEventListeners = function() {
var e = this;
h.MessageCenter.off(m.EvName.UPDATE_TOWER_ITEM_EVENT, this.showTower, this);
h.MessageCenter.off(m.EvName.OPEN_TREASURE_EVENT, this.showHalloween, this);
h.MessageCenter.off(m.EvName.OPEN_NORMAL_CHAT_EVENT, this.openNormalChat, this);
h.MessageCenter.off(m.EvName.REFRESH_EMAIL_STATE_EVENT, this.showEmailTip, this);
h.MessageCenter.off(m.EvName.REBIRTH_STOP_MAP, this.onRebirthTime, this);
h.MessageCenter.off(m.EvName.UPDATA_MAIN_TITLE, this.onUpdataMainTitle, this);
h.MessageCenter.off(m.EvName.CONTROL_BEGGAR_BUTTON, this.onBeggarButtonState, this);
h.MessageCenter.off(m.EvName.ON_USINGQG_CHANGE, this.onFlySateCallBack, this);
h.MessageCenter.off(m.EvName.OPEN_HURT_EVENT, this.openHurtEvent, this);
h.MessageCenter.off(m.EvName.OPEN_SQUARE_CLOSE_BTN_EVENT, this.openSquareEvent, this);
h.MessageCenter.off(m.EvName.SHOW_NEW_ITEMS, this.onShowNewItems, this);
h.MessageCenter.off(m.EvName.SHOW_NEW_TASKS, this.onShowNewTasks, this);
h.MessageCenter.off(m.EvName.CLOSE_GIFT_PACK, this.onCloseGiftPack, this);
h.MessageCenter.off(m.EvName.CLOSE_LIMIT_GIFT_TANHAO, this.onCloseLimitGiftTanhao, this);
h.MessageCenter.off(m.EvName.GET_LIMIT_GIFT_TIME, this.onGetLimitGiftTime, this);
h.MessageCenter.off(m.EvName.TIP_SETTING_UPDATE, this.onTipSettingUpdate, this);
h.MessageCenter.off(m.EvName.UPGRADE_SKILL, this.refreshLvBonusTanhao, this);
h.MessageCenter.off(m.EvName.REFRESH_LV_BONUS_TANHAO, this.refreshLvBonusTanhao, this);
h.MessageCenter.off(m.EvName.REFRESH_LV_BONUS_ICON, this.refreshLvBonusIcon, this);
h.MessageCenter.off(m.EvName.REFRESH_DISPATCH_BUTTON, this.RefreshDispatchButton, this);
h.MessageCenter.off(m.EvName.REFRESH_DISPATCH_NOTICE_BUTTON, this.RefreshDispatchNoticeButton, this);
h.MessageCenter.off(m.EvName.CHANGE_DELEGATE_BUTTON_ICON, this.changeDelegateButtonIcon, this);
h.MessageCenter.off(m.EvName.SET_RED_PACKET, this.onSetRedPacket, this);
h.MessageCenter.off(m.EvName.GOOD_EVIL_CLEAR_TASK, this.onGoodEvilClearTask, this);
h.MessageCenter.off(m.EvName.ROGUE_REFRESH_COINS, this.onRogueRefreshCoins, this);
h.MessageCenter.off(m.EvName.OPEN_SWORS_EVENT, this.onOpenSworsEvent, this);
h.MessageCenter.off(m.EvName.ALCHEMY_HIDE_BTN_EVENT, this.onCloseAlchemyEvent, this);
h.MessageCenter.off(m.EvName.ROGUE_SELECT_BUFF, this.onRogueSelectBuff, this);
h.MessageCenter.off(m.EvName.ACHV_SHOW_RED, this.onAchievementTip, this);
h.MessageCenter.off(m.EvName.ANN_OPEN, this.onAnniversaryOpen, this);
h.MessageCenter.off(m.EvName.MAIN_MENU_CHECK, this.onCheckEvt, this);
h.MessageCenter.off(m.EvName.CLOSE_ROGUE_AUTO_COLLECT, this.onCloseRogueAutoCollect, this);
h.MessageCenter.off(m.EvName.SET_FRIEND_CHAT_RED, this.onSetFriendChatRed, this);
h.MessageCenter.off(m.EvName.UPDATE_ANNI_RED, this.onAnniTipCh, this);
h.MessageCenter.off(m.EvName.REFRESH_ACTIVE_TIP, this.onRefreshActiveTip, this);
h.MessageCenter.off("partnerDataUpdate", this.onRefreshPartner, this);
Promise.resolve().then(function() {
return t("../../../scripts3/utils3/EvName3");
}).then(function(t) {
h.MessageCenter.off(t.EvName3.RECEIVE_TARGET_INFO, e.onReceiveTargetInfo, e);
h.MessageCenter.off(t.EvName3.UPDATE_PARTNER_FOLLOW, e.onRefreshPartner, e);
h.MessageCenter.off(t.EvName3.FIRST_SHOW_PARTNER, e.onFirstPartner, e);
});
};
o.prototype.onReceiveTargetInfo = function() {
var e = this;
if (this.goodEvilBtn) {
var o = this.goodEvilBtn.getChildByName("mask").getChildByName("playerPic"), i = this.goodEvilBtn.getChildByName("npcPic");
Promise.resolve().then(function() {
return t("../../../scripts3/mgrs3/GoodEvilMgr");
}).then(function(t) {
t.GoodEvilMgr.setMainUINode(e, e.goodEvilBtn, o, i);
});
}
};
o.prototype.onRefreshPartner = function() {
this.updatePartnerBtn();
};
o.prototype.onFirstPartner = function() {
this.partnerTeamBtn.active = !0;
this.partnerTeamBtn.parent.getComponent(cc.Layout).updateLayout();
var t = this.partnerTeamBtn.convertToWorldSpaceAR(cc.v2());
this.partnerTeamBtn.active = !1;
var e = this;
g.default.prefabs.load("partnerUI/HomePartnerCover", cc.Prefab, function(o, i) {
if (o) cc.error(o); else {
var s = cc.instantiate(i), n = s.addComponent("HomePartnerCover");
f.PopUpMgr.addPopUp(s, void 0, 2);
n.showCover(Y.PartnerModel.getHomePartnerId());
n.showAnim(t, e.updatePartnerBtn.bind(e));
}
});
};
o.prototype.updatePartnerBtn = function() {
var t = Y.PartnerModel.getHomePartnerId();
this.partnerTeamBtn.active = t > 0;
if (t > 0) {
var e = this.partnerTeamBtn.getChildByName("cover").getChildByName("playNode"), o = l.getItem(t, "Friend");
if (!o) return;
var i = g.default.common, s = "";
if (1 == o.type) {
i = g.default.constCBd;
s = "npcs/" + l.getItem(o.content, "propose").married_model;
} else s = "ui/FriendNpc/" + o.content;
this.setSpriteFrame(e, s, !0, void 0, i);
}
};
o.prototype.onRefreshActiveTip = function() {
this.transGiftBtn.active = !k.CrossServiceModel.isEnterCrossServer(!1) && d.RoleOtherInfo.getActivityData(80) > 0;
};
o.prototype.onAnniTipCh = function(t, e) {
this.anniBtn.getChildByName("TipIcon").active = e > 0;
};
o.prototype.onSetFriendChatRed = function() {
this.chatRed.active = d.RoleOtherInfo.isFriendChatRed;
};
o.prototype.onCloseRogueAutoCollect = function() {
this.butlerNode && this.butlerNode.getComponent("RogueCollectButler").changeState("stand");
};
o.prototype.onCheckEvt = function() {
var t = k.CrossServiceModel.isEnterCrossServer(!1), e = !t && u.ActiveModel.getDoubleGoldState();
this.doubleGoldBtn.active = e;
var o = K.LocalStorageMgr.getItem("anni" + N.RoleBaseInfo.roleID);
this.anniBtn.active = o > 0 && u.ActiveModel.checkActive(73) && !t;
this.achieveBtn.active = !t;
this.beggar.active = u.ActiveModel.oldManState && 0 == I.GSceneMgr.mode;
};
o.prototype.onAnniversaryOpen = function(t, e) {
this.anniBtn.active = e;
};
o.prototype.onAchievementTip = function() {
var t = this.achieveBtn.getChildByName("TipIcon");
t && (t.active = d.RoleOtherInfo.achieveState > 0);
};
o.prototype.onRogueSelectBuff = function() {
this.showRogueFloorBuff();
};
o.prototype.onCloseAlchemyEvent = function() {
var t = d.RoleOtherInfo.activityList.indexOf(67);
d.RoleOtherInfo.activityList.splice(t, 1);
this.goldFurnaceBtn.active = !1;
};
o.prototype.onOpenSworsEvent = function() {
this.sworsBtnNode.active = d.RoleOtherInfo.sworsState;
};
o.prototype.onRogueRefreshCoins = function() {
var e = this;
Promise.resolve().then(function() {
return t("../../../scripts3/model3/vos/RogueRoleInfo");
}).then(function(t) {
e.rogueSilverNum && (e.rogueSilverNum.string = t.RogueRoleInfo.coins.toString());
});
};
o.prototype.onGoodEvilClearTask = function() {
var e = this;
Promise.resolve().then(function() {
return t("../../../scripts3/model3/GoodEvilModel");
}).then(function() {
e.goodEvilBtn && (e.goodEvilBtn.active = !1);
});
};
o.prototype.onSetRedPacket = function() {
var e = this;
Promise.resolve().then(function() {
return t("../../../scripts3/model3/RedPacketModel");
}).then(function(t) {
t.RedPacketModel.setRedPacket(e.redPacket);
});
};
o.prototype.refreshDelegateBtn = function() {
var e = this;
Promise.resolve().then(function() {
return t("../../../scripts3/model3/DelegateModel");
}).then(function(o) {
var i = E.TimeMgr.getSTimestamp(), s = o.DelegateModel.dispatchTime, n = o.DelegateModel.dispatchEndTime;
e.dispatchBtn && (e.dispatchBtn.active = !!(n && i >= s) && 0 == I.GSceneMgr.mode);
if (e.dispatchNoticeBtn) {
(!n || i < s) && o.DelegateModel.checkNotice() ? e.dispatchNoticeBtn.active = 0 == I.GSceneMgr.mode : e.dispatchNoticeBtn.active = !1;
var r = o.DelegateModel.noticeRtm;
e.dispatchNoticeBtn.active = !!r;
r && (o.DelegateModel.noticeArr.length > 0 && i > r ? e.dispatchNoticeBtn.active = 0 == I.GSceneMgr.mode : e.dispatchNoticeBtn.active = !1);
}
o.DelegateModel.isAdventure && (e.dispatchNoticeBtn.active = !1);
Promise.resolve().then(function() {
return t("../../../scripts3/model3/RogueModel");
}).then(function(t) {
var o = !1, i = t.RogueModel, s = i.butlerId;
if (I.GSceneMgr.mode == I.GSceneMgr.modeMap.rogue && s > 0) {
var n = cc.instantiate(g.default.prefabs.get("MontPlayer", cc.Prefab)), r = n.addComponent("RogueCollectButler");
e.butlerNode = n;
e.butlerBox.addChild(n);
o = !0;
var a = i.gtArr;
if (a && a.length) {
e.showMenu(!0);
r.changeState("finish");
g.default.prefabs.load("rogue/home/RogueButlerPop", cc.Prefab, function(t, o) {
if (t) cc.log(t); else if ((a = i.gtArr).length <= 0) cc.assetManager.releaseAsset(o); else {
var s = cc.instantiate(o), n = s.addComponent("RogueButlerPop");
e.butlerBox.addChild(s);
n.showStr(c.getText(6011456));
s.setPosition(-200, 80);
}
});
} else r.changeState("stand", !0);
}
e.butlerBox.active = o;
});
});
};
o.prototype.changeDelegateButtonIcon = function() {
var e = this;
Promise.resolve().then(function() {
return t("../../../scripts3/model3/DelegateModel");
}).then(function(t) {
var o = t.DelegateModel.helperId, i = cc.assetManager.getBundle("delegateBundle");
e.setSpriteFrame(e.dispatchIcon, "resource/helperIcon_" + o, !0, null, i);
});
};
o.prototype.refreshLvBonusIcon = function() {
var e = this;
Promise.resolve().then(function() {
return t("../../../scripts3/model3/LevelBonusModel");
}).then(function(t) {
e.btnLvBonus.active = t.LevelBonusModel.isShowMenuLvBonus();
});
};
o.prototype.refreshLvBonusTanhao = function() {
var e = this;
Promise.resolve().then(function() {
return t("../../../scripts3/model3/LevelBonusModel");
}).then(function(t) {
e.lvBonusTanhao.active = t.LevelBonusModel.isShowLvBonusTanhao();
});
};
o.prototype.onTipSettingUpdate = function() {
this.roleBtn.getChildByName("TipIcon").active = x.InventoryModel.checkNewItems(0);
};
o.prototype.onShowNewItems = function() {
var e = this;
this.roleBtn.getChildByName("TipIcon").active = x.InventoryModel.checkNewItems(0);
Promise.resolve().then(function() {
return t("../../../scripts3/model3/RogueRoleModel");
}).then(function(t) {
e.btnRogueBag.getChildByName("TipIcon").active = t.RogueRoleModel.checkNewTipBtn("bag");
});
};
o.prototype.onShowNewTasks = function() {
this.taskBtn.getChildByName("TipIcon").active = j.TaskModel.checkNewTask();
};
o.prototype.onShowInn = function() {
D.InnManageModel.openInn();
};
o.prototype.onFlySateCallBack = function(t, e) {
B.UserModel.moveMode = e ? 1 : 0;
};
o.prototype.onBeggarButtonState = function(t, e) {
u.ActiveModel.oldManState = e;
0 != k.CrossServiceModel.crossServerState && (e = !1);
this.beggarButtonState(e);
};
o.prototype.start = function() {
if (!L.default.isMenuOn) {
this.upperContainer.active = !1;
this.downContainer.active = !1;
this.upperContainer.getComponent(cc.Widget).isAlignTop = !1;
this.upperContainer.getComponent(cc.Widget).isAlignBottom = !1;
this.downContainer.getComponent(cc.Widget).isAlignBottom = !1;
this.downContainer.getComponent(cc.Widget).isAlignTop = !1;
this.upperContainer.setPosition(cc.v3(0, cc.winSize.height / 2, 0));
this.downContainer.setPosition(cc.v3(0, -cc.winSize.height / 2, 0));
this.tipLabel.getComponent(cc.Label).string = c.getText(563);
}
this.limitEndtime = d.RoleOtherInfo.rechargeLimitArr[2];
this.runingBtn.getComponent(cc.Toggle).isChecked = 1 == B.UserModel.moveMode;
this.updataTitle();
var t = E.TimeMgr.getSTimestamp();
this.limitEndtime < t && u.ActiveModel.reqLimitPayData(1);
this.schedule(this.updateTime, 1);
T.StoreModel.optionalState = !1;
d.RoleOtherInfo.judgeShowEscLogOff();
};
o.prototype.updataTitle = function() {
return r(this, void 0, void 0, function() {
var e, o, i, s, n, r = this;
return a(this, function(a) {
switch (a.label) {
case 0:
if (0 == I.GSceneMgr.mode) this.showNormal(); else if (2 == I.GSceneMgr.mode) this.showTower(); else if (1 == I.GSceneMgr.mode) this.showFuBen(); else if (3 == I.GSceneMgr.mode) this.showHalloween(); else if (4 == I.GSceneMgr.mode) this.showLocationMultiplayer(); else if (5 == I.GSceneMgr.mode) this.showMultiplyer(); else if (7 == I.GSceneMgr.mode) {
this.actBtn.active = !1;
this.noticeBtn.active = !1;
this.squareTips.active = !0;
this.showBarrageUI();
} else 9 == I.GSceneMgr.mode ? this.showWulinAssembly() : I.GSceneMgr.mode == I.GSceneMgr.modeMap.rogue ? this.showRogue() : 11 == I.GSceneMgr.mode && this.showCustomPage();
this.mapBtn.getComponent(cc.Button).interactable = 0 == I.GSceneMgr.mode;
e = l.getItem(I.GSceneMgr.curSceneID, "map");
o = C.MultiPlayerModel.selectChannelId;
i = c.getText(e.Name);
40001 == I.GSceneMgr.curSceneID && (i = c.getText("1476").replace(/\[1\]/, o));
if (2 != I.GSceneMgr.mode) return [ 3, 1 ];
i = c.getText(3049).replace(/\[1\]/, v.TowerModel.curFloorNum);
return [ 3, 4 ];

case 1:
if (3 != I.GSceneMgr.mode) return [ 3, 2 ];
i = c.getText(3049).replace(/\[1\]/, F.HalloweenModel.curFloorNum);
return [ 3, 4 ];

case 2:
return I.GSceneMgr.mode != I.GSceneMgr.modeMap.rogue ? [ 3, 4 ] : [ 4, Promise.resolve().then(function() {
return t("../../../scripts3/mgrs3/RogueMgr");
}) ];

case 3:
s = a.sent().RogueMgr;
if (I.GSceneMgr.curSceneID != s.prepareMap) {
n = l.getItem(d.RoleOtherInfo.roguePoint, "rogue_point");
i = (i = c.getText("6001905").replace(/\[1\]/, n.floor.toString())).replace(/\[2\]/, n.num.toString());
}
a.label = 4;

case 4:
this.mapBtn.getComponentInChildren(cc.Label).string = i;
this.beggar.active = u.ActiveModel.oldManState && 0 == I.GSceneMgr.mode;
this.setColorSpriteFrame(this.beggar, "npcs/10163", this.beggar.active);
this.runingBtn.getComponent(cc.Toggle).isChecked = 1 == B.UserModel.moveMode;
this.rechargeGift.active = !1;
3 != d.RoleOtherInfo.rechargeLimitArr[1] && 0 != k.CrossServiceModel.crossServerState && (this.rechargeGift.active = !1);
this.netBtn.getChildByName("TipIcon").active = d.RoleOtherInfo.emailState > 0;
this.noticeBtn.getChildByName("TipIcon").active = d.RoleOtherInfo.isOpenNoticeTips;
this.shopButton.getChildByName("TipIcon").active = d.RoleOtherInfo.shopActive;
this.shopButton1.getChildByName("TipIcon").active = d.RoleOtherInfo.shopActive;
this.shopButton2.getChildByName("TipIcon").active = d.RoleOtherInfo.shopActive;
this.roleBtn.getChildByName("TipIcon").active = x.InventoryModel.checkNewItems(0);
this.taskBtn.getChildByName("TipIcon").active = j.TaskModel.checkNewTask();
Promise.resolve().then(function() {
return t("../../../scripts3/model3/LevelBonusModel");
}).then(function(t) {
r.btnLvBonus && (r.btnLvBonus.active = t.LevelBonusModel.isShowMenuLvBonus());
});
return [ 2 ];
}
});
});
};
o.prototype.onShowGuide = function() {};
o.prototype.openNormalChat = function(t, e) {
W.Net.isInit ? 0 == e ? g.default.loadFrom(g.default.prefabs, "comUI/ComBgUI", cc.Prefab).then(function(t) {
var e = cc.instantiate(t);
e.flag = 1;
f.PopUpMgr.addPopUp(e, I.GSceneMgr.chatState > 0 ? O.LayerMgr.topLayer : O.LayerMgr.popUpLayer);
e.addComponent("ChatMainUI");
I.GSceneMgr.chatState = 0;
}) : e >= 1 && g.default.loadFrom(g.default.prefabs, "fuben/chat", cc.Prefab).then(function(t) {
var o = cc.instantiate(t);
o.flag = 1;
f.PopUpMgr.addPopUp(o, O.LayerMgr.popUpLayer);
o.getComponent("TeamChatUI").setData(e);
}) : _.default.show("网络有异常，请上报客服人员！");
};
o.prototype.onRebirthTime = function() {
this.mapBtn.getComponent(cc.Button).enabled = !1;
};
o.prototype.onUpdataMainTitle = function() {
this.updataTitle();
};
o.prototype.showMultiplyer = function() {
this.leftNormal.active = !1;
this.leftTower.active = !1;
this.leftFuben.active = !0;
this.hasteMBtn.active = !1;
this.treasureBtn.active = !1;
this.nearPayerBtn.active = !0;
this.shopButton2.active = !1;
this.showBarrageUI();
40038 == I.GSceneMgr.curSceneID && (this.jmBtn.active = !1);
this.nearPayerBtn.active = C.MultiPlayerModel.checkMapState();
};
o.prototype.showWulinAssembly = function() {
this.leftNormal.active = !1;
this.leftTower.active = !1;
this.leftFuben.active = !0;
this.hasteMBtn.active = !1;
this.treasureBtn.active = !1;
this.nearPayerBtn.active = !1;
this.shopButton2.active = !1;
};
o.prototype.showLocationMultiplayer = function() {
this.leftNormal.active = !1;
this.leftTower.active = !1;
this.leftFuben.active = !0;
this.hasteMBtn.active = !1;
this.treasureBtn.active = !1;
this.nearPayerBtn.active = !0;
this.actBtn.active = !1;
this.noticeBtn.active = !1;
this.showBarrageUI();
40038 == I.GSceneMgr.curSceneID && (this.jmBtn.active = !1);
};
o.prototype.showBarrageUI = function() {
var t = O.LayerMgr.bulletTitleLayer.getChildByName("danmu");
t && O.LayerMgr.bulletTitleLayer.removeChild(t, !0);
g.default.loadFrom(g.default.prefabs, "comUI/BulletUI", cc.Prefab).then(function(t) {
var e = cc.instantiate(t);
e.addComponent("BarrageModuleUI");
O.LayerMgr.bulletTitleLayer.addChild(e, 1, "danmu");
});
};
o.prototype.onOpenMenu = function() {
h.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
x.InventoryModel.setButtonChecked(0);
g.default.loadFrom(g.default.prefabs, "home/MainMenuUI", cc.Prefab).then(function(t) {
var e = cc.instantiate(t);
e.addComponent("MainMenuUI").setData({
tag: 0,
tag1: 0
});
f.PopUpMgr.addPopUp(e, O.LayerMgr.popUpLayer);
});
};
o.prototype.onOpenChat = function() {
h.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
Promise.resolve().then(function() {
return t("../../../scripts/models/SServerFightModel");
}).then(function(t) {
0 == I.GSceneMgr.mode && t.SServerFightModel.teamServerData && t.SServerFightModel.teamServerData.length ? _.default.show("当前在跨服中，请联系客服帮忙处理！") : U.WorldChatModel.openChatUI();
});
};
o.prototype.onOpenNetWork = function() {
if (!k.CrossServiceModel.isEnterCrossServer()) {
h.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
g.default.loadFrom(g.default.prefabs, "comUI/ComBgUI", cc.Prefab).then(function(t) {
var e = cc.instantiate(t);
f.PopUpMgr.addPopUp(e, O.LayerMgr.popUpLayer);
var o = e.addComponent("NetworkUI");
I.GSceneMgr.mode == I.GSceneMgr.modeMap.rogue && o.showRogue();
});
}
};
o.prototype.onOpenTaskLog = function() {
j.TaskModel.setButtonChecked();
h.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
g.default.loadFrom(g.default.prefabs, "comUI/ComBgUI", cc.Prefab).then(function(t) {
var e = cc.instantiate(t);
f.PopUpMgr.addPopUp(e, O.LayerMgr.popUpLayer);
e.addComponent("TaskComBgUI");
});
};
o.prototype.onActiveCallBack = function() {
if (!k.CrossServiceModel.isEnterCrossServer()) {
h.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
if (40036 == I.GSceneMgr.curSceneID) y.HomeActiveModel.reqGetAllActivity(1029); else {
y.HomeActiveModel.reqGetAllActivity();
d.RoleOtherInfo.flagCard = !1;
if (1 == this.chargeBtn.active) {
this.chargeBtn.active = !1;
u.ActiveModel.openChargeUI = !1;
}
}
}
};
o.prototype.onOpenNotice = function() {
if (!k.CrossServiceModel.isEnterCrossServer()) {
h.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
P.NoticeModel.showNoticeUi();
d.RoleOtherInfo.isOpenNoticeTips = !1;
this.noticeBtn.getChildByName("TipIcon").active = !1;
}
};
o.prototype.onOpenShop = function() {
if (w.SchoolSquareModel.isLGIng) _.default.show(c.getText(7649)); else if (!k.CrossServiceModel.isEnterCrossServer()) {
h.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
40036 == I.GSceneMgr.curSceneID ? T.StoreModel.openDayGiftShop() : T.StoreModel.reqStoreList({
back: 0
});
this.shopButton.getChildByName("TipIcon").active = !1;
this.shopButton1.getChildByName("TipIcon").active = !1;
this.shopButton2.getChildByName("TipIcon").active = !1;
d.RoleOtherInfo.shopActive = !1;
}
};
o.prototype.onOpenMap = function() {
var t = this, e = l.getItem(this._mapID, "map");
h.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
if (!(C.MultiPlayerModel.selectChannelId > 0) && 0 != e.Type) {
this.mapBtn.getComponent(cc.Button).interactable = !1;
h.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
h.MessageCenter.dispatch(m.EvName.HIDE_DART_CAR, !0);
I.GSceneMgr.showingMiniMap = !0;
g.default.loadFrom(g.default.prefabs, "map/minimapUI", cc.Prefab).then(function(e) {
var o = cc.instantiate(e);
f.PopUpMgr.addPopUp(o, O.LayerMgr.popUpLayer);
o.getComponent("MapSystem").mapId = t._mapID;
t.mapBtn.getComponent(cc.Button).interactable = !0;
});
}
};
o.prototype.onCallBack = function() {
switch (I.GSceneMgr.mode) {
case 1:
h.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
_.default.show(c.getText(943), [ {
flag: 0,
name: c.getText("579")
}, {
flag: 1,
name: c.getText("580")
} ], function(t) {
0 == t && b.InstDungeonModel.reqLeaveDungeon(b.InstDungeonModel.dungeonID);
});
break;

case 2:
v.TowerModel.leaveTowerShowUI();
break;

case 3:
F.HalloweenModel.leaveScene();
break;

case 4:
case 5:
case 9:
C.MultiPlayerModel.reqLeaveMultipleScene();
break;

case 7:
w.SchoolSquareModel.reqQuitSchoolSquare();
break;

case I.GSceneMgr.modeMap.rogue:
h.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
Promise.resolve().then(function() {
return t("../../../scripts3/mgrs3/RogueMgr");
}).then(function(t) {
t.RogueMgr.onClickBack();
});
break;

case 11:
if (40036 == I.GSceneMgr.curSceneID) {
I.GSceneMgr.mode = 0;
Q.ColorVerModel.changeColorBeforeOut(function() {
I.GSceneMgr.go2Scene(2e4, cc.v3(865, 2400));
});
}
}
};
o.prototype.onClickTips = function() {
_.default.show(c.getText(7458));
};
o.prototype.onTreasureClick = function() {
g.default.loadFrom(g.default.prefabs, "fuben/DgRewardPreview", cc.Prefab).then(function(t) {
var e = cc.instantiate(t);
f.PopUpMgr.addPopUp(e, O.LayerMgr.popUpLayer, 1, !0);
e.addComponent("DgRewardPreview");
});
};
o.prototype.showRogueFloorBuff = function() {
var e = this;
Promise.resolve().then(function() {
return t("../../../scripts3/utils3/RogueUtil");
}).then(function(t) {
e.rogueFloorBuffBg.active = t.RogueUtil.isShowFloorBuff();
if (e.rogueFloorBuffBg.active && e.rogueFloorBuff) {
var o = l.getItem(t.RogueUtil.getFloorBuffId(), "rogue_floorbuff");
e.setSpriteFrameName(e.rogueFloorBuff, "ui/rogue/floorbuff", o.icon);
}
});
};
o.prototype.showRogue = function() {
var e = this;
this.timerIcon.active = !1;
this.leftAll.active = !1;
this.leftTower.active = !1;
this.leftFuben.active = !1;
this.leftRogue.active = !0;
this.showRogueFloorBuff();
this.rightNormal.active = !1;
this.rightRogue.active = !0;
Promise.resolve().then(function() {
return t("../../../scripts3/model3/vos/RogueRoleInfo");
}).then(function(t) {
if (e.rogueSilver && e.rogueSilverNum) {
e.rogueSilver.active = !0;
e.rogueSilverNum.string = t.RogueRoleInfo.coins.toString();
}
});
this.btnRogueBag.active = !0;
this.taskBtn.active = !1;
this.roleBtn.active = !1;
this.jmBtn.active = !1;
this.netBtn.active = !1;
Promise.resolve().then(function() {
return t("../../../scripts3/model3/RogueModel");
}).then(function(t) {
e.netBtn && cc.isValid(e.netBtn, !0) && (e.netBtn.active = t.RogueModel.season >= 6);
});
};
o.prototype.showCustomPage = function() {
this.leftAll.active = !0;
this.leftNormal.active = !0;
this.commonBack.active = !0;
this.noticeBtn.active = !1;
this.timerIcon.active = !1;
this.leftTower.active = !1;
this.leftFuben.active = !1;
this.nearPayerBtn.active = !1;
this.actBtn.active = 40036 == I.GSceneMgr.curSceneID;
};
o.prototype.showNormal = function() {
this.leftAll.active = !0;
this.leftNormal.active = !0;
this.leftTower.active = !1;
this.leftFuben.active = !1;
this.nearPayerBtn.active = !1;
};
o.prototype.showTower = function(t, e) {
void 0 === t && (t = null);
void 0 === e && (e = null);
this.leftNormal.active = !1;
this.leftTower.active = !0;
this.leftFuben.active = !1;
this.backBtn.active = !v.TowerModel.sweepState;
this.label3.getComponent(cc.Label).string = "x " + v.TowerModel.getStrengthNum();
this.label4.getComponent(cc.Label).string = v.TowerModel.getNewGlodNum();
};
o.prototype.showFuBen = function() {
this.leftNormal.active = !1;
this.leftTower.active = !1;
this.leftFuben.active = !0;
this.hasteMBtn.active = !1;
1121 != I.GSceneMgr.curSceneID && 1138 != I.GSceneMgr.curSceneID || (this.jmBtn.active = !1);
};
o.prototype.showHalloween = function() {
this.leftNormal.active = !1;
this.leftTower.active = !1;
this.leftFuben.active = !1;
this.leftHalloween.active = !0;
this.hasteMBtn.active = !1;
var t = F.HalloweenModel.boxNum, e = F.HalloweenModel.showTipFlag;
if (t > 0) {
this.labelHallo.getComponent(cc.Label).string = c.getText(5066).replace(/\[1\]/, t);
this.labelHallo.active = !e;
}
};
o.prototype.onFindNearPlayer = function() {
C.MultiPlayerModel.reqFindNearPlayer();
};
o.prototype.onTapBuyLimitReward = function() {
if (!k.CrossServiceModel.isEnterCrossServer()) {
h.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
1 == d.RoleOtherInfo.rechargeLimitArr[1] ? u.ActiveModel.reqLimitPayData() : d.RoleOtherInfo.rechargeLimitArr.length > 0 && u.ActiveModel.reqGetSignPayReward();
d.RoleOtherInfo.giftendtime;
}
};
o.prototype.onEnterOptionalGift = function() {
d.RoleOtherInfo.autoOptionalGift = 1;
this.onActiveCallBack(null);
};
o.prototype.onPartnerTeam = function() {
h.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
Promise.resolve().then(function() {
return t("../../../scripts3/model3/PartnerNewModel");
}).then(function(t) {
t.PartnerNewModel.reqGetFriendPartner();
});
};
o.prototype.openHurtEvent = function() {
h.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
if (I.GSceneMgr.mode != I.GSceneMgr.modeMap.rogue && !d.RoleOtherInfo.isRoleTouch) {
d.RoleOtherInfo.isRoleTouch = !0;
M.DriverModel.isDriverOrHealState() && g.default.loadFrom(g.default.prefabs, "home/RoleControlUI", cc.Prefab).then(function(t) {
var e = cc.instantiate(t);
f.PopUpMgr.addPopUp(e, O.LayerMgr.roleControlLayer, f.Modal.Transparent);
e.addComponent("RoleControlUI");
});
}
};
o.prototype.onTapOpenHurt = function() {
h.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
M.DriverModel.isDriverOrHealState() ? g.default.loadFrom(g.default.prefabs, "home/RoleControlUI", cc.Prefab).then(function(t) {
var e = cc.instantiate(t);
f.PopUpMgr.addPopUp(e, O.LayerMgr.roleControlLayer, f.Modal.Transparent);
e.addComponent("RoleControlUI");
}) : _.default.show(c.getText("4425"));
};
o.prototype.onHasteCallBack = function() {};
o.prototype.onGoodEvilCallBack = function() {
h.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
cc.assetManager.getBundle("prefabs").load("goodEvil/goodEvilTask/GoodEvilAlertUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
f.PopUpMgr.addPopUp(o, O.LayerMgr.popUpLayer, f.Modal.Transparent, !0);
});
};
o.prototype.onRuningCallBack = function() {
return r(this, void 0, void 0, function() {
var e;
return a(this, function(o) {
switch (o.label) {
case 0:
if (M.DriverModel.isMapShowMount() && parseInt(d.RoleOtherInfo.mountObj.e) > 0 && !cc.sys.localStorage.getItem(N.RoleBaseInfo.roleID + "mountID")) {
_.default.show(c.getText(1546));
return [ 2 ];
}
if (0 != B.UserModel.moveMode) return [ 3, 3 ];
e = B.UserModel;
return I.GSceneMgr.mode != I.GSceneMgr.modeMap.rogue ? [ 3, 2 ] : [ 4, Promise.resolve().then(function() {
return t("../../../scripts3/model3/vos/RogueRoleInfo");
}) ];

case 1:
e = o.sent().RogueRoleInfo;
o.label = 2;

case 2:
if (7 == e.entity.getEquippedSkill(p.QINGONG)) {
_.default.show(c.getText(912));
return [ 2 ];
}
o.label = 3;

case 3:
B.UserModel.moveMode = B.UserModel.moveMode ? 0 : 1;
h.MessageCenter.dispatch(m.EvName.CHANGE_PLAYER_ACTION, B.UserModel.moveMode);
this.runingBtn.getComponent(cc.Toggle).isChecked = 1 == B.UserModel.moveMode;
return [ 2 ];
}
});
});
};
o.prototype.onSquareCallBack = function() {
h.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
w.SchoolSquareModel.reqIntoCollectiveCultivation();
};
o.prototype.onSquareCloseCallBack = function() {
this.squareClose.active = !1;
h.MessageCenter.dispatch(m.EvName.SHOW_SCHOOL_XIULIAN_UI_EVENT, !0);
};
o.prototype.onSquareBallCallBack = function() {
_.default.show(c.getText(8099));
};
o.prototype.openSquareEvent = function(t, e) {
this.squareClose.active = e;
};
o.prototype.addNewButton = function(t) {
this.upperContainer.addChild(t);
};
o.prototype.addNewDownButton = function(t) {
this.downContainer.addChild(t);
};
o.prototype.trackCallBack = function() {
j.TaskModel.pauseTrack = !j.TaskModel.pauseTrack;
this.trackBtn.getChildByName("Background").active = !j.TaskModel.pauseTrack;
h.MessageCenter.dispatch(m.EvName.TASK_TRACK, !j.TaskModel.pauseTrack);
};
o.prototype.hideMenu = function() {
var t = this;
if (!this.inAction && L.default.isMenuOn) {
this.inAction = !0;
cc.tween(this.downContainer).to(.25, {
position: cc.v3(0, -cc.winSize.height / 2, 0)
}).start();
var e = cc.tween().to(.25, {
position: cc.v3(0, cc.winSize.height / 2, 0)
}), o = cc.tween().delay(.1), i = cc.tween().call(function() {
t.upperContainer.getComponent(cc.Widget).isAlignBottom = !1;
t.upperContainer.getComponent(cc.Widget).isAlignTop = !1;
t.downContainer.getComponent(cc.Widget).isAlignBottom = !1;
t.downContainer.getComponent(cc.Widget).isAlignTop = !1;
}), s = cc.tween().call(function() {
t.inAction = !1;
L.default.isMenuOn = !1;
t.upperContainer.active = !1;
t.downContainer.active = !1;
});
cc.tween(this.upperContainer).sequence(e, o, i, o, s).start();
this.tipLabel.getComponent(cc.Label).string = c.getText(563);
h.MessageCenter.dispatch(m.EvName.CONTAINER_CONTROL, 0);
}
};
o.prototype.showMenu = function(t) {
var e, o = this;
void 0 === t && (t = !1);
if (!this.inAction) {
if (!L.default.isMenuOn) {
this.inAction = !0;
this.downContainer.active = this.upperContainer.active = !0;
var i = this.getPathByNode("UINode"), s = i.width, n = i.height;
this.upperContainer.width = s;
this.upperContainer.height = n;
this.downContainer.width = s;
this.downContainer.height = n;
if (t) {
L.default.isMenuOn = !0;
this.inAction = !1;
this.downContainer.setPosition(cc.v3(0, 0, 0));
this.upperContainer.setPosition(cc.v3(0, 0, 0));
this.upperContainer.getComponent(cc.Widget).isAlignTop = !0;
this.upperContainer.getComponent(cc.Widget).isAlignBottom = !0;
this.downContainer.getComponent(cc.Widget).isAlignBottom = !0;
this.downContainer.getComponent(cc.Widget).isAlignTop = !0;
this.downContainer.getComponent(cc.Widget).updateAlignment();
this.upperContainer.getComponent(cc.Widget).updateAlignment();
this.upperContainer.width = s;
this.upperContainer.height = n;
this.downContainer.width = s;
this.downContainer.height = n;
} else {
cc.tween(this.downContainer).to(.25, {
position: cc.v3(0, 0, 0)
}).start();
var r = cc.tween().to(.25, {
position: cc.v3(0, 0, 0)
}), a = cc.tween().call(function() {
o.upperContainer.getComponent(cc.Widget).isAlignTop = !0;
o.upperContainer.getComponent(cc.Widget).isAlignBottom = !0;
o.downContainer.getComponent(cc.Widget).isAlignBottom = !0;
o.downContainer.getComponent(cc.Widget).isAlignTop = !0;
o.downContainer.getComponent(cc.Widget).updateAlignment();
o.upperContainer.getComponent(cc.Widget).updateAlignment();
o.inAction = !1;
L.default.isMenuOn = !0;
o.upperContainer.width = s;
o.upperContainer.height = n;
o.downContainer.width = s;
o.downContainer.height = n;
});
cc.tween(this.upperContainer).sequence(r, a).start();
}
this.tipLabel.getComponent(cc.Label).string = c.getText(564);
h.MessageCenter.dispatch(m.EvName.CONTAINER_CONTROL, 1);
}
var l = null === (e = this.butlerNode) || void 0 === e ? void 0 : e.getComponent("RogueCollectButler");
l && l.changeState("stand");
}
};
o.prototype.setMapID = function(t) {
this._mapID = t;
var e = l.getItem(this._mapID, "map"), o = c.getText(e.Name), i = C.MultiPlayerModel.selectChannelId;
40001 == t && (o = c.getText("1476").replace(/\[1\]/, i));
this.sceneName = o;
};
o.prototype.setHour = function(t) {
if (I.GSceneMgr.mode != I.GSceneMgr.modeMap.rogue) {
var e = "ui/home/icon_day";
t >= 7 && (e = "ui/home/icon_night");
this.setSpriteFrame(this.timerIcon, e);
this.setSpriteFrameName(this.timerLabel, "ui/other/time", "shichen_" + t);
}
};
o.prototype.showEmailTip = function() {
this.netBtn.getChildByName("TipIcon").active = d.RoleOtherInfo.emailState > 0;
};
o.prototype.beggarButtonState = function(t) {
cc.isValid(this.beggar) && (this.beggar.active = t);
};
o.prototype.onclickBeggar = function() {
if (!this.clickState) {
var t = this;
this.scheduleOnce(function() {
t.clickState = !1;
}, 1);
h.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
this.clickState = !0;
var e = u.ActiveModel.getRandomBeggarInfo();
if (e && e.hasOwnProperty("map")) {
var o = u.ActiveModel.getRandomBeggarInfo().map;
g.default.prefabs.load("map/minimapUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
f.PopUpMgr.addPopUp(i, O.LayerMgr.popUpLayer);
i.getComponent("MapSystem").mapId = o;
});
} else {
u.ActiveModel.oldManState = !1;
this.beggarButtonState(!1);
_.default.show(c.getText(1e3));
}
}
};
o.prototype.onGiftPackUI = function() {
h.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
G.GameSaveModel.reqGameSaveTime();
T.StoreModel.openOptionalGiftUI(!0);
};
o.prototype.onCloseGiftPack = function() {
this.GiftPackBtn.active = !1;
d.RoleOtherInfo.setGiftTime();
};
o.prototype.onPopGiftBtnUI = function() {
h.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
Promise.resolve().then(function() {
return t("../../../scripts3/model3/PopGiftModel");
}).then(function(t) {
t.PopGiftModel.reqPopGiftActive();
t.PopGiftModel.popGiftToggle = 0;
});
};
o.prototype.onCloseLimitGiftTanhao = function() {
var e = this;
Promise.resolve().then(function() {
return t("../../../scripts3/model3/PopGiftModel");
}).then(function(t) {
e.popGiftTanhao.active = t.PopGiftModel.popGiftTanhao;
});
};
o.prototype.onGetLimitGiftTime = function(e, o) {
var i = this;
this.giftIndex = 0;
Promise.resolve().then(function() {
return t("../../../scripts3/model3/PopGiftModel");
}).then(function(t) {
t.PopGiftModel.popGiftTimeArr = o.time;
i.popGiftTanhao.active = t.PopGiftModel.popGiftTanhao;
});
this.limitGiftTimeArr = o.time;
};
o.prototype.popGiftAnimation = function() {
cc.tween(this.popGiftBg).to(.35, {
angle: 20
}, {
easing: "fade"
}).to(.35, {
angle: -20
}, {
easing: "fade"
}).to(.35, {
angle: 0
}, {
easing: "fade"
}).union().repeat(1).start();
};
o.prototype.onChargeUIBtn = function() {
if (!k.CrossServiceModel.isEnterCrossServer()) {
h.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
y.HomeActiveModel.reqGetAllActivity(1003);
this.chargeBtn.active = !1;
u.ActiveModel.openChargeUI = !1;
}
};
o.prototype.RefreshDispatchButton = function(t, e) {
this.dispatchBtn.active = e;
e && (this.dispatchBtn.active = 0 == I.GSceneMgr.mode);
};
o.prototype.RefreshDispatchNoticeButton = function(t, e) {
this.dispatchNoticeBtn.active = e;
e && (this.dispatchBtn.active = 0 == I.GSceneMgr.mode);
};
o.prototype.onDispatchBtn = function() {
var e = cc.assetManager.getBundle("delegateBundle");
Promise.resolve().then(function() {
return t("../../../scripts3/model3/DelegateModel");
}).then(function(t) {
var o = t.DelegateModel.dispatchEndTime;
E.TimeMgr.getSTimestamp() > o ? e.load("prefabs/delegateCompleteUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
f.PopUpMgr.addPopUp(o, O.LayerMgr.popUpLayer, 2, !0);
o.addComponent("delegateCompleteUI") || o.getComponent("delegateCompleteUI");
}) : e.load("prefabs/butlerProgressUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
f.PopUpMgr.addPopUp(o, O.LayerMgr.popUpLayer, 2, !0);
o.addComponent("butlerProgressUI") || o.getComponent("butlerProgressUI");
});
});
};
o.prototype.onDispatchNoticeBtn = function() {
h.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
Promise.resolve().then(function() {
return t("../../../scripts3/model3/DelegateModel");
}).then(function(t) {
var e = t.DelegateModel.noticeIndex;
t.DelegateModel.reqReceiveNotice(e);
});
};
o.prototype.onDoubleGoldBtn = function() {
h.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
T.StoreModel.reqStoreList({
type: 2,
back: 1
});
};
o.prototype.onGoldFurnaceBtn = function() {
Promise.resolve().then(function() {
return t("../../../scripts3/model3/AlchemyModel");
}).then(function(t) {
t.AlchemyModel.reqAlchemyMsg(!0);
var e = d.RoleOtherInfo.activityList.indexOf(67);
d.RoleOtherInfo.activityList.splice(e, 1);
});
this.goldFurnaceBtn.active = !1;
};
o.prototype.onTapSworsCallBack = function() {
h.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
d.RoleOtherInfo.sworsTipState = !1;
this.sworsTip.active = d.RoleOtherInfo.sworsTipState;
y.HomeActiveModel.reqGetAllActivity(1026);
};
o.prototype.onClickByRewardBtn = function() {
h.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
V.ByteDanceModel.checkSidebar(function(t) {
t && g.default.prefabs.load("home/EnterReward", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("EnterReward");
f.PopUpMgr.addPopUp(o);
});
});
};
o.prototype.onClickAchieve = function() {
h.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
Promise.resolve().then(function() {
return t("../../../scripts3/model3/AchievementModel");
}).then(function(t) {
t.AchievementModel.reqGetAchieveData();
});
};
o.prototype.onClickAnniBtn = function() {
h.MessageCenter.dispatch(m.EvName.STOP_PLAYER);
Promise.resolve().then(function() {
return t("../../../scripts3/model3/AnniversaryModel");
}).then(function(t) {
t.AnniversaryModel.reqGetAnnPassData();
});
};
o.prototype.onClickTransGiftBtn = function() {
k.CrossServiceModel.isEnterCrossServer() || y.HomeActiveModel.reqGetAllActivity(1031);
};
o.prototype.onDestroy = function() {
A.GuideMgr.deleteGuidePage(this.node.name);
this.unschedule(this.updateTime);
e.prototype.onDestroy.call(this);
};
o.prototype.updateTime = function() {
if (w.SchoolSquareModel.LeftTime > 0) {
w.SchoolSquareModel.LeftTime--;
this.squareBall.active = !0;
var t = Math.floor(w.SchoolSquareModel.LeftTime / 60), e = w.SchoolSquareModel.LeftTime % 60;
this.squareBallLabel.string = (t > 9 ? t + "" : "0" + t) + " : " + (e > 9 ? e : "0" + e);
} else this.squareBall.active = !1;
};
o.prototype.checkShowMessNote = function() {
this.messModel && f.PopUpMgr.getPopUps().length <= 0 && this.messModel.callShowMessage();
};
o.prototype.update = function() {
var e, o = this;
if (cc.isValid(this.node, !0)) {
0 == I.GSceneMgr.mode && (j.TaskModel.trackTaskId > 0 && !this.trackBtn.active ? this.trackBtn.active = !0 : 0 == j.TaskModel.trackTaskId && this.trackBtn.active && (this.trackBtn.active = !1));
u.ActiveModel.countdown();
this.runingBtn.getComponent(cc.Toggle).isChecked = 1 == B.UserModel.moveMode;
var i = E.TimeMgr.getSTimestamp(), s = this.rechargeGift.getComponentInChildren(cc.Label);
this.limitEndtime >= i ? (n = (this.limitEndtime - i) / 1e3) > 0 && s && (s.string = R.InventoryDB.getDayDurationTime(n)) : this.limitEndtime = d.RoleOtherInfo.rechargeLimitArr[2];
this.limitEndtime >= i ? this.rechargeGift.active = !0 : this.rechargeGift.active = !1;
this.limitGiftTimeArr[this.giftIndex] ? this.limitGiftTime = this.limitGiftTimeArr[this.giftIndex] : this.limitGiftTime = i;
if (this.limitGiftTime > i) {
var n;
if ((n = (this.limitGiftTime - i) / 1e3) > 0) {
this.popGiftBtn.active = 0 == I.GSceneMgr.mode || 7 == I.GSceneMgr.mode;
this.popGiftLabel && (this.popGiftLabel.getComponent(cc.Label).string = R.InventoryDB.getDayDurationTime(n));
}
} else this.giftIndex >= this.limitGiftTimeArr.length ? this.popGiftBtn.active = !1 : this.giftIndex++;
this.maskPrg && (I.GSceneMgr.mode == I.GSceneMgr.modeMap.rogue ? Promise.resolve().then(function() {
return t("../../../scripts3/model3/vos/RogueRoleInfo");
}).then(function(t) {
o.maskPrg && (o.maskPrg.getComponent(cc.Sprite).fillRange = 1 - t.RogueRoleInfo.entity.mp.remaining / t.RogueRoleInfo.entity.mp.limit);
}) : B.UserModel.entity && (this.maskPrg.getComponent(cc.Sprite).fillRange = 1 - B.UserModel.entity.mp.remaining / B.UserModel.entity.mp.limit));
if (7 == I.GSceneMgr.mode) if (w.SchoolSquareModel.isCollective) {
this.squareBack.active = !1;
this.showMenu();
this.downContainer.active = !1;
this.tipLabel.active = !1;
} else {
this.squareBack.active = !0;
this.squareClose.active = !1;
this.tipLabel.active = !0;
}
this.checkShowMessNote();
var r = l.getConstByID(450), a = d.RoleOtherInfo.havePacketReward || d.RoleOtherInfo.getActivityData(66) && N.RoleBaseInfo.getItemNum(9501) > 0 || u.ActiveModel.checkActive(61) && N.RoleBaseInfo.getItemNum(r) > 0 || d.RoleOtherInfo.SevenDaysArr.length > 0 && 1 == d.RoleOtherInfo.SevenDaysArr[d.RoleOtherInfo.SevenDaysArr.length - 1] || d.RoleOtherInfo.getActivityData(80) > 0 || d.RoleOtherInfo.getActivityData(81) && d.RoleOtherInfo.getActivityData(81).tip || (null === (e = d.RoleOtherInfo.getActivityData(83)) || void 0 === e ? void 0 : e.checkTip()) || d.RoleOtherInfo.getActivityData(84);
this.actBtn.getChildByName("TipIcon").active = a;
this.doubleGoldBtn.active && !u.ActiveModel.getDoubleGoldState() && (this.doubleGoldBtn.active = !1);
var c = d.RoleOtherInfo.activeResData;
if (c.hasOwnProperty(67) && c[67].length > 1) if (c[67][1] > i) {
var p = (c[67][1] - i) / 1e3;
this.furnaceLabel.active = !0;
this.furnaceLabel.getComponent(cc.Label).string = R.InventoryDB.getDayDurationTime(p);
} else {
this.furnaceLabel.active = !1;
this.goldFurnaceBtn.active = !1;
} else this.furnaceLabel.active = !1;
var h = d.RoleOtherInfo.getActivityData(80);
h && this.transGiftBtn.active && h - i > 0 ? this.transGiftBtn.getChildByName("label").getComponent(cc.Label).string = z.RumorModel.showSecond2DayTime((h - i) / 1e3) : this.transGiftBtn.active = !1;
}
};
return n([ J ], o);
}(S.UIComponent);
o.HomeMainUI = X;
cc._RF.pop();
}, {
"../../../scripts/battlesystem/SkillTypes": void 0,
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/guidUI/GuideMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/GameSettings": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/LocalStorageMgr": void 0,
"../../../scripts/mgrs/LoginMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/ActiveModel": void 0,
"../../../scripts/models/BytedanceModel": void 0,
"../../../scripts/models/ColorVerModel": void 0,
"../../../scripts/models/CrossServiceModel": void 0,
"../../../scripts/models/DriverModel": void 0,
"../../../scripts/models/GameSaveModel": void 0,
"../../../scripts/models/HalloweenModel": void 0,
"../../../scripts/models/HomeActiveModel": void 0,
"../../../scripts/models/InnManageModel": void 0,
"../../../scripts/models/InstDungeonModel": void 0,
"../../../scripts/models/InventoryDB": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/MultiPlayerModel": void 0,
"../../../scripts/models/NoticeModel": void 0,
"../../../scripts/models/PartnerModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/RumorModel": void 0,
"../../../scripts/models/SServerFightModel": void 0,
"../../../scripts/models/SchoolSquareModel": void 0,
"../../../scripts/models/StoreModel": void 0,
"../../../scripts/models/TaskModel": void 0,
"../../../scripts/models/TowerModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/WorldChatModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/net/Net": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts3/mgrs3/GoodEvilMgr": void 0,
"../../../scripts3/mgrs3/RogueMgr": void 0,
"../../../scripts3/model3/AchievementModel": void 0,
"../../../scripts3/model3/AlchemyModel": void 0,
"../../../scripts3/model3/AnniversaryModel": void 0,
"../../../scripts3/model3/DelegateModel": void 0,
"../../../scripts3/model3/GoodEvilModel": void 0,
"../../../scripts3/model3/LevelBonusModel": void 0,
"../../../scripts3/model3/MessModel": void 0,
"../../../scripts3/model3/PartnerNewModel": void 0,
"../../../scripts3/model3/PopGiftModel": void 0,
"../../../scripts3/model3/RedPacketModel": void 0,
"../../../scripts3/model3/RogueModel": void 0,
"../../../scripts3/model3/RogueRoleModel": void 0,
"../../../scripts3/model3/vos/RogueRoleInfo": void 0,
"../../../scripts3/utils3/EvName3": void 0,
"../../../scripts3/utils3/RogueUtil": void 0
} ],