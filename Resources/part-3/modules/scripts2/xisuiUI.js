xisuiUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d6583Kz0ZNM3peAOBGrCXOj", "xisuiUI");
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
o.xisuiUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/vos/RoleBaseInfo"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/models/MarryModel"), h = t("../../../scripts/gui/uicomponents/Alert"), d = t("../../../scripts/gameconfigs/LangMgr"), u = t("../../../scripts/models/WashModel"), g = t("../../../scripts/mgrs/BundleMgr"), f = t("../../../scripts/mgrs/LayerMgr"), m = t("../../../scripts/models/RoleOtherInfo"), v = t("../../../scripts/mgrs/TimeMgr"), y = t("../../../scripts/models/CopyFightModel"), I = cc._decorator.ccclass, b = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.arrArray = [];
e._attributeValue = [];
e.otherAttrAy = [];
e.otherMaxNum = 0;
e.sumText = null;
e.Text_13 = null;
e.Text_1 = null;
e.Text_2 = null;
e.Bg_button = null;
e.Bg_buttona = null;
e.Bg_buttonb = null;
e.btnList = [];
e.type = -1;
e.uniqueAttrAy = [];
e.tagSelected = -1;
e.action = null;
e.prefabName = "shopUI/PulpWashingUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.arrArray = [];
this._attributeValue = [];
this.otherAttrAy = [];
this.otherMaxNum = 0;
this.sumText = this.getPathByNode("Bg/label3").getComponent(cc.Label);
this.Text_13 = this.getPathByNode("Bg/label7").getComponent(cc.Label);
this.Text_1 = this.getPathByNode("Bg/label0").getComponent(cc.Label);
this.Text_2 = this.getPathByNode("Bg/label1").getComponent(cc.Label);
this.Bg_button = this.getPathByNode("Bg/button");
this.Bg_buttona = this.getPathByNode("Bg/buttona");
this.Bg_buttonb = this.getPathByNode("Bg/buttonb");
for (var e = 0; e < 8; e++) {
var o = this.getPathByNode("Bg/button" + e);
this.btnList.push(o);
this.setTag(o, e + 1);
}
this.arrArray.push(this.getPathByNode("Bg/sprite/label2").getComponent(cc.Label));
this.arrArray.push(this.getPathByNode("Bg/sprite1/label2").getComponent(cc.Label));
this.arrArray.push(this.getPathByNode("Bg/sprite2/label2").getComponent(cc.Label));
this.arrArray.push(this.getPathByNode("Bg/sprite3/label2").getComponent(cc.Label));
};
e.prototype.start = function() {
this.resetAttributes();
this.addButtonListen(this.Bg_button, this, this.tipClickBtn);
this.addButtonListen(this.Bg_buttona, this, this.onCancelClickBtn);
this.addButtonListen(this.Bg_buttonb, this, this.onClickButtonEvent);
for (var t = 0; t < this.btnList.length; t++) {
this.btnList[t].on(cc.Node.EventType.TOUCH_START, this.onTouchEvent, this);
this.btnList[t].on(cc.Node.EventType.TOUCH_END, this.onStop, this);
this.btnList[t].on(cc.Node.EventType.TOUCH_CANCEL, this.onStop, this);
}
for (var e = 1; e < 5; e++) this.arrArray[e - 1].string = 0 == this.type ? this._attributeValue[e] : "+" + this.otherAttrAy[e];
switch (this.type) {
case 0:
this.sumText.string = String(this._attributeValue[0]);
break;

case 1:
this.sumText.string = String(this.otherMaxNum);
break;

case 2:
this.sumText.string = String(this.uniqueAttrAy[0]);
}
this.Text_1.string = d.getText([ 324, 6448, 6449 ][this.type]);
this.Text_2.string = d.getText([ 325, 1392, 6246 ][this.type]);
this.Text_13.string = this.getCostGold();
};
e.prototype.onTouchEvent = function(t) {
m.RoleOtherInfo.curGameT = v.TimeMgr.getSTimestamp();
this.tagSelected = this.getTag(t.target);
var e = this;
this.action = cc.tween(this.node).delay(.1).call(function() {
var t = v.TimeMgr.getSTimestamp();
m.RoleOtherInfo.curGameT + 300 < t && (e.tagSelected < 5 ? e.onSubBtn(e.tagSelected) : e.tagSelected >= 5 && e.onAddBtn(e.tagSelected - 4));
}).union().repeatForever().start();
};
e.prototype.onStop = function() {
v.TimeMgr.getSTimestamp() < m.RoleOtherInfo.curGameT + 250 && (this.tagSelected < 5 ? this.onSubBtn(this.tagSelected) : this.tagSelected >= 5 && this.onAddBtn(this.tagSelected - 4));
this.action.stop();
this.tagSelected = -1;
};
e.prototype.onCancelClickBtn = function() {
c.PopUpMgr.removePopUp(this.node);
g.default.prefabs.load("shopUI/BeforeXisuiUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
c.PopUpMgr.addPopUp(o, f.LayerMgr.popUpLayer, 1, !0);
});
};
e.prototype.getCostGold = function() {
var t = 0, e = a.RoleBaseInfo.washTime;
t = e > 3 ? 1e3 : 100 * Math.pow(2, e);
if (99 == y.CopyFightModel.copyType) t = 0; else if (1 == this.type) {
var o = l.getConstByID(91);
t = parseInt(o);
} else if (2 == this.type) {
o = l.getConstByID(257);
t = parseInt(o);
}
return t.toString();
};
e.prototype.resetAttributes = function() {
var t = a.RoleBaseInfo.armStrong + a.RoleBaseInfo.shenFa + a.RoleBaseInfo.bone + a.RoleBaseInfo.understanding - 40;
this._attributeValue.push(t);
this._attributeValue.push(10);
this._attributeValue.push(10);
this._attributeValue.push(10);
this._attributeValue.push(10);
var e = 0, o = 0, i = 0, s = p.MarryModel.cycleData;
if (s.length > 0) {
for (var n = s[4], r = s[8], c = 0; c < r.length; c++) {
e += n[c];
o += r[c];
}
for (var l = 0; l < 4; l++) i += s[7][l];
}
var h = Math.max(0, Math.ceil(o - e));
this.otherMaxNum = h;
this.otherAttrAy = [ h, 0, 0, 0, 0 ];
this.uniqueAttrAy = [ i, 0, 0, 0, 0 ];
};
e.prototype.onSubBtn = function(t) {
if (1 == this.type && this.otherAttrAy[t] > 0) {
this.otherAttrAy[0] += 1;
this.otherAttrAy[t] -= 1;
this.sumText.string = this.otherAttrAy[0];
this.arrArray[t - 1].string = "+" + this.otherAttrAy[t];
} else if (0 == this.type && this._attributeValue[t] > 10) {
this._attributeValue[0] += 1;
this._attributeValue[t] -= 1;
this.sumText.string = this._attributeValue[0];
this.arrArray[t - 1].string = "" + this._attributeValue[t];
} else if (2 == this.type && this.uniqueAttrAy[t] > 0) {
this.uniqueAttrAy[0] += 1;
this.uniqueAttrAy[t] -= 1;
this.sumText.string = String(this.uniqueAttrAy[0]);
this.arrArray[t - 1].string = "+" + this.uniqueAttrAy[t];
}
};
e.prototype.onAddBtn = function(t) {
if (0 == this.type && this._attributeValue[0] > 0) {
this._attributeValue[0] -= 1;
this._attributeValue[t] += 1;
this.sumText.string = this._attributeValue[0];
this.arrArray[t - 1].string = "" + this._attributeValue[t];
} else if (1 == this.type) {
if (this.otherAttrAy[0] > 0) {
this.otherAttrAy[0] -= 1;
this.otherAttrAy[t] += 1;
this.sumText.string = this.otherAttrAy[0];
this.arrArray[t - 1].string = "+" + this.otherAttrAy[t];
}
} else if (2 == this.type && this.uniqueAttrAy[0] > 0) {
this.uniqueAttrAy[0] -= 1;
this.uniqueAttrAy[t] += 1;
this.sumText.string = String(this.uniqueAttrAy[0]);
this.arrArray[t - 1].string = "+" + this.uniqueAttrAy[t];
}
};
e.prototype.sumOtherNum = function() {
for (var t = 0, e = 1; e < this.otherAttrAy.length; e++) t += this.otherAttrAy[e];
return t;
};
e.prototype.tipClickBtn = function() {
h.default.show(d.getText("911"));
};
e.prototype.onClickButtonEvent = function() {
var t = this;
if (0 == this.type && this._attributeValue[0] > 0) h.default.show(d.getText("907"), [ {
flag: 1,
name: d.getText(332)
}, {
flag: 2,
name: d.getText(333)
} ], function(e) {
1 == e && t.setNewAttribute();
}); else if (1 == this.type && this.otherAttrAy[0] > 0) h.default.show(d.getText("6247"), [ {
flag: 1,
name: d.getText(332)
}, {
flag: 2,
name: d.getText(333)
} ], function(e) {
1 == e && t.setNewAttribute();
}); else if (2 == this.type && this.uniqueAttrAy[0] > 0) h.default.show(d.getText("6248"), [ {
flag: 1,
name: d.getText(332)
}, {
flag: 2,
name: d.getText(333)
} ], function(e) {
1 == e && t.setNewAttribute();
}); else {
u.WashModel.requireWash(this._attributeValue, this.otherAttrAy, this.uniqueAttrAy);
c.PopUpMgr.removePopUp(this.node);
}
};
e.prototype.setNewAttribute = function() {
switch (this.type) {
case 0:
this.setNormalAtt();
break;

case 1:
this.setOtherAtt();
break;

case 2:
this.setUniqueAtt();
}
u.WashModel.requireWash(this._attributeValue, this.otherAttrAy, this.uniqueAttrAy);
c.PopUpMgr.removePopUp(this.node);
};
e.prototype.setNormalAtt = function() {
for (var t = Math.floor(this._attributeValue[0] / 4), e = this._attributeValue[0] % 4, o = Math.floor(3 * Math.random()), i = 1; i < 5; i++) this._attributeValue[i] += t;
this._attributeValue[o + 1] += e;
};
e.prototype.setUniqueAtt = function() {
for (var t = Math.floor(this.uniqueAttrAy[0] / 4), e = this.uniqueAttrAy[0] % 4, o = 1; o < 5; o++) this.uniqueAttrAy[o] += t;
for (var i = 0; i < e; i++) {
var s = Math.floor(4 * Math.random());
this.uniqueAttrAy[s + 1] += 1;
}
};
e.prototype.setOtherAtt = function() {
for (var t = Math.floor(this.otherAttrAy[0] / 4), e = this.otherAttrAy[0] % 4, o = 1; o < 5; o++) this.otherAttrAy[o] += t;
for (var i = 0; i < e; i++) {
var s = Math.floor(4 * Math.random());
this.otherAttrAy[s + 1] += 1;
}
};
e.prototype.setTag = function(t, e) {
t.tag1 = e;
};
e.prototype.getTag = function(t) {
if (t.hasOwnProperty("tag1")) return t.tag1;
};
return n([ I ], e);
}(r.UIComponent);
o.xisuiUI = b;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/CopyFightModel": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/WashModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ]
}, {}, [ "Bootstrap2", "AchieveBgUI", "AchieveBtnUI", "AchieveRender", "AchieveUI", "CheckItem", "DailyMissionUI", "DayActiveCell", "EveryDayRender", "FirstChargeUI", "GiftCellRender", "GiftItemRender", "HomeActiveToggle", "HomeActiveUI", "LimitGiftUI", "LotteryUI", "OptionalGiftCell", "OptionalGiftNode", "OptionalGiftNodeCell", "OptionalGiftUI", "RechargeGiftUI", "SchoolArenaDescribeUI", "SevendayActiveUI", "SignItemRender", "PandaRoleUI", "AlertWithIcon", "CookNumUI", "GetIngredients", "HotRank", "InnBackground", "InnCookItem", "InnCookList", "InnFoodBook", "InnKitchen", "InnLog", "InnMainMenu", "InnOrder", "InnOrderSelect", "InnShop", "InnWarehouse", "sevendays", "BaozouTurntable", "BrothelBgUI", "BrothelUI", "CellSystemRender", "ChatBattle1", "ChatCellBase", "ChatConentBtn", "ChatList", "ChatMainUI", "ChatOneSelfRender", "ChatRenderUI", "ChatSenderUI", "ChatSystemRender", "ChatVSFriendResult", "ChatVideo", "ChatVideo1", "ChatVideoOptionsUI", "FightRankRender", "FriendCellNode", "FriendCheckBtn", "PowerSystemRender", "SettlementShowBg", "SettlementShowUI", "TeamChatRender", "ChatTurntable", "ChatVSRewardUI", "ChatVideoBgUI", "OfflineRecRender", "OfflineRecShowUI", "ReadyPkUI", "FlipCard", "chuochuoAlert", "chuochuoLuck", "ChatOrCheckNpc", "ConvstnBoard", "IceBedUse", "NpcTaskListUI", "NpcTaskRender", "SpecialNpcUI", "UseBedUI", "checkBtn", "DogFeedUI", "HomeLogRender", "HomeLogUI", "HomeShopBgUI", "HomeShopRender", "HomeShopUI", "LandUI", "PlantHomeBgUI", "PlantHomeUI", "PlantLandUI", "SearchHomeRender", "SearchHomeUI", "SearchScrollowRender", "SowingRender", "SowingUI", "AIOptionItem", "CustomAIMain", "CustomAIPanel", "MenuNode", "OptionPanel", "SaveAIPanel", "SingleAIItem", "BrothelStoryUI", "DialogActionUI", "StoryDialogueBase", "StoryDialogueShow", "EquipInhert", "EquipInhertBgUI", "EquipRender", "EquipShowRender", "SelectEquipList", "SelectEquipUI", "BlessingWashUI", "DecomposeRender", "EquipDecompose", "EquipDecomposeMain", "EquipWashBgUI", "EquipWashCell", "EquipWashUI", "AnswerPageUI", "AnswerResultUI", "ChoosePaperRender", "ChoosePaperUI", "SpecialExamUI", "StartExamUI", "ExchangeBtnList", "ExchangeBuyUI", "ExchangeMainUI", "ExchangeRender", "ExchangeShowUI", "SaleQiRender", "SaleShopQiBtnList", "SaleShopQiMain", "SaleShopQiUI", "ForgingSystemUI", "ItemCell2", "SelectBoxUI1", "SelectBoxUI2", "SelectBoxUI3", "FriendChooseUI", "FriendRender", "BettingUI", "GambingUI", "GamblingIsland", "HangTaskBg", "HangTaskRender", "HangTaskUI", "HomeMainUI", "MainMenuUI", "PropertyUI", "RoleControlUI", "RoleDressUI", "ShowHurtUI", "SpecialButtonUI", "WifeRoleUI", "BuyBoxUI", "CheckBoxUI", "DgRewardPreview", "InstEntrUI", "BatchUsedUI", "ComicsStoryUI", "ItemCell", "ItemSystemUI", "MultipUseItemUI", "ResetNewName", "SelectItemReward", "SignShowLuckyUI", "StoryItemUI", "UpMedicinalUI", "LetterUI", "QuickItemRender", "QuickItemsUI", "QuickUseItemUI", "QuickUseRender", "UseItemDialog", "SanGongNGUI", "CellarActionUI", "OutSchoolPic", "PrologueScene", "SvrItem", "SvrListView", "SvrSelectView", "BetterIdConfirmUI", "BirthPlaceUI", "ChangeIdUI", "CreateRoleUI", "SelectAppearanceUI", "SelectIdUI", "SelectSexUI", "SelectTalentUI", "ShowTalentUI", "StartActionUI", "StartDialogueUI", "BuildHouseUI", "CheckChildUI", "ChildNameUI", "ChildPlayMenu", "DivorceBookUI", "MarryPlayAction", "MarryStoryComics", "RobberyUI", "SetChildWashUI", "WeddingEndUI", "WelcomePlayer", "MandarinDuckBg", "MandarinDuckCell", "MandarinDuckInfo", "MandarinDuckUI", "MeihuaPileBase", "MeihuaPileUI", "MeihuaRank", "MeihuaRankRender", "dartNode", "foodNode", "MonolopTurntable", "ChannelRender", "CrossPlayerInfo", "FighttingAct", "MultiPlayerTip", "MultiPlayerTipInfo", "NearPlayerInfo", "NearPlayerUI", "NearRoleRender", "SelectChannelUI", "AgreementUI", "LicensesUI", "NoticeItem", "NoticeUI", "SmallNoticeUI", "ChildrenHangUpBgUI", "ChildrenHangUpUI", "ItemCell4", "ItemCell5", "OnhookQueueBgUI", "OnhookQueueUI", "ShowWifeRoleBgUI", "ShowWifeRoleUI", "SkillChooseUI", "SkillChooseUI2", "SkillHealmpUI", "AddBreakRateUI", "BreakBgUI", "BreakEndBgUI", "BreakEndUI", "BreakListShowUI", "BreakUI", "BreakQueueUI", "QueuePage", "QueueRender", "DazuoBgUI", "DazuoUI", "HealingNpcUI", "FishingBeginBgUI", "FishingBeginUI", "FishingEndBgUI", "FishingEndUI", "FishingIngBgUI", "FishingIngUI", "BuildHangUpUI", "FoundryHangUpUI", "MakeMedicineHangUI", "LiangongBgUI", "LiangongUI", "SchoolLiangongUI", "MiningBeginBgUI", "MiningBeginUI", "MiningEndBgUI", "MiningEndUI", "MiningIngBgUI", "MiningIngUI", "MuzhuangBeginBgUI", "MuzhuangBeginUI", "MuzhuangEndBgUI", "MuzhuangEndUI", "MuzhuangIngBgUI", "MuzhuangIngUI", "Recruit", "RecruitItem", "RecruitList", "RecruitNode", "RecruitShare", "RecruitUI", "inviteeItem", "inviteeUI", "CycleStoryUI", "InheritSkillItem", "InheritSkillUI", "NewEndingRender", "NewStoryEndingUI", "ReincarnatMgr", "StoryEndingSelectIDUI", "StoryEndingSelectRender", "RumorListInfoUI", "RumorPanel", "RumorRender", "CommentItem", "DiscipleDeadUI", "FightBtn", "Forum", "MyContributionUI", "MyEquipmentListUI", "MyReputationRenderUI", "MyReputationUI", "PostEditor", "RoleBallAct", "SchoolApprentice", "SchoolArenaMainBgUI", "SchoolArenaMainUI", "SchoolArenaRankUI", "SchoolCompareUI", "SchoolFirstTryBgUI", "SchoolFirstTryUI", "SchoolKungfuUI", "SchoolLeaderBoard", "SchoolSelectFirstKungfuUI", "SchoolSelectKungfuUI", "SchoolShopRenderUI", "SchoolShopUI", "SchoolTaskRenderUI", "SchoolTaskUI", "SquareSeat", "StartSchoolArenaUI", "DriverShopBg", "DriverShopCell", "DriverShopUI", "FashionShopAlertUI", "FashionShopMainUI", "FashionShopNewItemUI", "FashionShopNewUI", "FashionShopOptionUI", "FashionShopUI", "HalloweenChangeShop", "HalloweenExchangeCell", "HouseShopBgUI", "HouseShopRender", "HouseShopUI", "MakeUpBgUI", "MakeUpCellRender", "MakeUpUI", "NormalShopBgUI", "NormalShopUI", "SaleShopBg", "SaleShopDialog", "SaleShopItemListDialog", "SaleShopSelectedCell", "SaleShopUI", "ShopCellRender", "ShowWifeBgUI", "ShowWifeCoatUI", "WifeCoatCellRender", "BuyItemUI10", "BuyItemUI11", "BuyItemUI12", "BuyItemUI13", "BuyItemUI16", "BuyItemUI17", "BuyItemUI18", "BuyItemUI19", "BuyItemUI20", "BuyItemUI26", "BuyItemUI27", "BuyItemUI3", "BuyItemUI4", "BuyItemUI5", "BuyItemUI6", "BuyItemUI7", "MartialAartsUI", "SSVSkillItem", "SkillHealUI", "SkillPracticeUI", "SkillSystemUI", "ConsultRenderUI", "ConsultUI", "LvSwapPanel", "SwapSkIR", "TurntableBase", "PrisonTimeAlert", "StealGear", "StealHand", "StealPanel", "ChargeShopUI", "GiftRender", "GrowthFundUI", "GrowthRender", "InviteCellRender", "NewGFRender", "NewGFUI", "PassCardUI", "RewardCellRender", "StoreDailyGiftUI", "StoreItem", "StoreMenuItem", "StoreMenuSpineItem", "FirstLeavelTwon", "ReBornScene", "SuicideResultUI", "GuanGongUI", "GuanGongUI1", "GuanGongUI2", "GuanGongUI3", "Sworn2CellRender", "SwornBgUI", "SwornCellRender", "DailyCellRender", "DailyListUI", "DialogueCellRender", "TaskAutoActionUI", "TaskCellRender", "TaskComBgUI", "TaskIgnoreCellRender", "TaskIgnoreUI", "TaskListUI", "TaskMenuUI", "TaskSelectBtnUI", "TaskStorylineUI", "TaskCartoonUI", "TaskFrameWork", "ApplyListUI", "ApplyRender", "BoatInfoUI", "BossFightReadyUI", "BossHurtRankUI", "BossRankRender", "CheckOtherDressUI", "CopyChannelRender", "CopyCollectReward", "CopyElitStart", "CreatTeamBg", "AltarUI", "TianJiLockUI", "NearTeamRender", "NearTeamShowUI", "SelectCopyFightChannel", "ShowNearPlayerRender", "ShowNearPlayerUI", "TeamBossChange", "TeamChangeMenu", "TeamChatUI", "TeamDeclarationUI", "TeamFormationUI", "TeamHurtRank", "TeamInviteUI", "TeamLeaderCheckPlayer", "TeamMemberCheckRole", "TeamPeople", "TeamShowPlayer", "TeamShowUI", "BossResultFailUI", "BossRewardRender", "BossSelfResultUI", "TeamCopyResultUI", "TeamRewardRender", "AlertMachine", "CardStripe", "ScrollingCard", "TigerMachine", "BezierN", "MopUpUI", "MysticShopRender", "MysticShopUI", "OtherNode", "RevivePanel", "SweepUI", "TowerRank", "TowerRankRender", "TowerSelectEventUI", "TowerStartUI", "TowerTreasureUI", "BuyHorseUI", "SelectHorseButton", "TransportUI", "TreasureMap", "UpgradeEntrance", "UpgradeEquipItem", "UpgradeEquipLayer", "UpgradeEquipLayerUI", "UpgradeEquipSelect", "UpgradeEquipUI", "UpgradePackageEquipLayer", "UpgradePackageEquipLayerUI", "UpgradePackageEquipSelect", "UpgradePackageEquipUI", "StorageUI", "WarehouseBgUI", "WarehouseBtn", "WarehouseRender", "WarehouseUI", "BeforeXisuiUI", "RandomWashingUI", "SetWashUI", "SurgeryFaceBase", "SurgeryFaceBgUI", "SurgeryFaceUI", "UpgradeActionUI", "UpgradeLayerUI", "xisuiUI", "SpecialWeather", "WeatherForcastPanel", "WeatherPage", "JinMaiUI", "Meridian", "XueWeiNode" ]);