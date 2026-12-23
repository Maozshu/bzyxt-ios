popLimitGiftUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0b0c7fUT35NEoXEbvQ91n/9", "popLimitGiftUI");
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
o.popLimitGiftUI = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/gameconfigs/AppData"), p = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/utils/EvName"), h = t("../../model3/PopGiftModel"), u = t("../../../scripts/gui/uicomponents/Alert"), d = t("../../../scripts/gameconfigs/CFMgr"), g = t("../../../scripts/gameconfigs/LangMgr"), m = t("../../../scripts/mgrs/TimeMgr"), f = t("../../../scripts/models/InventoryDB"), y = t("../../../scripts/mgrs/BundleMgr"), v = cc._decorator, _ = v.ccclass, M = (v.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.btnNode = null;
e.downNode = null;
e.listAy = null;
e.loadScritName = null;
e.labelSprite = null;
e.priceBtnArr = [];
e.priceLabelArr = [];
e.labelDes = null;
e.selectBtnIndex = 0;
e.selectBtnBg = null;
e.selectBtnLabel = null;
e.confirmBtn = null;
e.confirmBtnTips = null;
e.backBtn = null;
e.scrollView = null;
e.content = null;
e.itemTemplate = null;
e.layout = null;
e.iconList = [];
e.descript = null;
e.timeLimitDes = null;
e.limitGifttime = 0;
e.limitTimeNode = null;
e.pricePos = [];
e.btnStateArr = [];
e.timeArr = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.downNode = this.getPathByNode("UINode/topNode");
this.labelSprite = this.getPathByNode("UINode/bg/labelSprite");
this.confirmBtn = this.getPathByNode("UINode/bg/confireBtn");
this.confirmBtn.getComponent(cc.Button).interactable = !1;
this.addButtonListen(this.confirmBtn, this, this.confirmClickBtn);
this.confirmBtnTips = this.getPathByNode("UINode/bg/confireBtn/newTip");
this.backBtn = this.getPathByNode("UINode/bg/UINode/backBtn");
this.addButtonListen(this.backBtn, this, this.onBackBtn);
this.selectBtnBg = this.getPathByNode("UINode/bg/priceNode/selectBtn");
this.selectBtnLabel = this.getPathByNode("UINode/bg/priceNode/selectBtn/Label");
this.limitTimeNode = this.getPathByNode("UINode/bg/limitTime");
this.labelDes = this.getPathByNode("UINode/bg/labelDes");
for (var e = 0; e < 3; e++) {
var o = this.getPathByNode("UINode/bg/priceNode/priceBtn" + (e + 1)), i = this.getPathByNode("UINode/bg/priceNode/priceBtn" + (e + 1) + "/Label");
this.addButtonListen(o, this, this.priceBtn, e);
o.getComponent(cc.Button).interactable = !1;
this.priceBtnArr.push(o);
this.priceLabelArr.push(i);
}
this.content = this.getPathByNode("UINode/bg/ScrollView/view/content");
this.layout = this.content.getComponent("UISuperLayout");
var s = new cc.Component.EventHandler();
s.target = this.node;
s.component = "popLimitGiftUI";
s.handler = "onRefreshEvent";
this.layout.refreshItemEvents.push(s);
this.itemTemplate = this.getPathByNode("UINode/bg/Toggle");
this.itemTemplate.removeFromParent(!1);
var n = this, r = cc.assetManager.getBundle("popLimitGift");
y.default.loadFrom(r, "prefabs/popGiftToggle", cc.Prefab).then(function(t) {
n.btnNode = cc.instantiate(t);
n.downNode.addChild(n.btnNode);
n.btnNode.addComponent("popLimitGiftToggle").setData(n.data);
});
};
e.prototype.start = function() {};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(l.EvName.CHANGE_GIFT_PAGE, this.setToggleShowUI, this);
p.MessageCenter.on(l.EvName.REMAIN_CUR_TOGGLE, this.remainCurUI, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(l.EvName.CHANGE_GIFT_PAGE, this.setToggleShowUI, this);
p.MessageCenter.off(l.EvName.REMAIN_CUR_TOGGLE, this.remainCurUI, this);
};
e.prototype.setToggleShowUI = function(t, e) {
this.data = e.data;
this.selectBtnIndex = 0;
var o = e.prefabName;
this.btnStateArr = e.btnStateArr;
this.loadScritName = o;
this.timeLimitDes = d.getItem(this.loadScritName, "time_limit_sale");
this.showPriceBtn(this.timeLimitDes);
this.onLocateTabelItem(0);
this.setBtnState(0);
this.limitGifttime = this.data.giftMap[o].et;
"tw" == c.lang ? this.setSpriteFrame(this.labelSprite, "resource/tag_0" + o + "tw", !0, null, cc.assetManager.getBundle("popLimitGift")) : "zh" == c.lang && this.setSpriteFrame(this.labelSprite, "resource/tag_0" + o + "zh", !0, null, cc.assetManager.getBundle("popLimitGift"));
this.labelDes.getComponent(cc.Label).string = g.getText(this.timeLimitDes.describe);
if (0 == this.timeLimitDes.gifttips) this.confirmBtnTips.active = !1; else if (1 == this.timeLimitDes.gifttips) {
this.confirmBtnTips.active = !0;
this.setSpriteFrame(this.confirmBtnTips, "resource/icon_hot", !0, null, cc.assetManager.getBundle("popLimitGift"));
} else if (2 == this.timeLimitDes.gifttips) {
this.confirmBtnTips.active = !0;
this.setSpriteFrame(this.confirmBtnTips, "resource/icon_new", !0, null, cc.assetManager.getBundle("popLimitGift"));
}
for (var i = 0; i < 3; i++) this.priceBtnArr[i].getComponent(cc.Button).interactable = !0;
this.confirmBtn.getComponent(cc.Button).interactable = !0;
};
e.prototype.remainCurUI = function(t, e) {
this.onLocateTabelItem(e.gear);
this.setBtnState(e.gear);
};
e.prototype.showPriceBtn = function(t) {
if (0 == t.price3.length) {
this.priceLabelArr[0].getComponent(cc.Label).string = t.price1[1];
this.priceLabelArr[1].getComponent(cc.Label).string = t.price2[1];
this.pricePos = this.priceBtnArr[1].x;
this.priceBtnArr[1].x = this.priceBtnArr[2].x;
this.priceBtnArr[2].active = !1;
}
if (0 != t.price3.length) {
this.priceLabelArr[0].getComponent(cc.Label).string = t.price1[1];
this.priceLabelArr[1].getComponent(cc.Label).string = t.price2[1];
this.priceBtnArr[2].active = !0;
0 != this.priceBtnArr[1].x && (this.priceBtnArr[1].x = this.pricePos);
this.priceLabelArr[2].getComponent(cc.Label).string = t.price3[1];
}
};
e.prototype.priceBtn = function(t) {
var e = parseInt(t.node.tag1);
if (e != this.selectBtnIndex) {
this.onLocateTabelItem(e);
this.selectBtnIndex = e;
this.setBtnState(e);
}
};
e.prototype.setBtnState = function(t) {
var e = [];
for (var o in this.btnStateArr) e.push(o);
if (0 != this.btnStateArr[e[t]]) {
this.confirmBtn.getComponent(cc.Button).interactable = !1;
this.confirmBtn.getChildByName("mask").active = !0;
} else {
this.confirmBtn.getComponent(cc.Button).interactable = !0;
this.confirmBtn.getChildByName("mask").active = !1;
}
};
e.prototype.onLocateTabelItem = function(t) {
this.selectBtnBg.setPosition(this.priceBtnArr[t].x, this.priceBtnArr[t].y);
this.selectBtnLabel.getComponent(cc.Label).string = this.timeLimitDes["price" + (t + 1)][1];
this.divisionPrice(t);
};
e.prototype.divisionPrice = function(t) {
if (0 == t) {
var e = this.timeLimitDes.treasure1;
this.showPriceUI(e);
this.layout.total(this.iconList.length);
} else if (1 == t) {
e = this.timeLimitDes.treasure2;
this.showPriceUI(e);
this.layout.total(this.iconList.length);
} else if (2 == t) {
e = this.timeLimitDes.treasure3;
this.showPriceUI(e);
}
};
e.prototype.showPriceUI = function(t) {
this.iconList = [];
for (var e = t.split("|"), o = 0; o < e.length; o++) {
var i = e[o].split(",");
this.iconList.push(i);
}
this.layout.total(this.iconList.length);
};
e.prototype.confirmClickBtn = function() {
var t = this.timeLimitDes["price" + (this.selectBtnIndex + 1)][1], e = g.getText("9060").replace(/\[1\]/, t);
e = e.replace(/\[1\]/, g.getText(this.timeLimitDes.giftname));
var o = parseInt(this.loadScritName), i = this.selectBtnIndex + 1;
u.default.show(e, [ {
flag: 0,
name: g.getText(332)
}, {
flag: 1,
name: g.getText(333)
} ], function(t) {
0 == t && h.PopGiftModel.reqBuyGiftActive(o, i);
}, "", !1);
};
e.prototype.onBackBtn = function() {
this.checkState();
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.checkState = function() {
for (var t in this.data.giftMap) {
var e = m.TimeMgr.getSTimestamp();
(this.data.giftMap[t].et - e) / 1e3 > 0 && this.checkPriceState(t);
}
this.timeArr.sort(function(t, e) {
return t - e;
});
p.MessageCenter.dispatch(l.EvName.GET_LIMIT_GIFT_TIME, {
time: this.timeArr
});
p.MessageCenter.dispatch(l.EvName.GET_GIFT_ING_TIME, {
time: this.timeArr
});
h.PopGiftModel.popGiftToggle = 0;
};
e.prototype.checkPriceState = function(t) {
var e = this.data.giftMap[t].gs;
for (var o in e) if (0 == e[o]) {
this.timeArr.push(this.data.giftMap[t].et);
break;
}
};
e.prototype.onRefreshEvent = function(t, e) {
if (this.iconList[e]) {
t.active = !0;
if (!(o = t.getComponent("popLimitGiftNode"))) var o = t.addComponent("popLimitGiftNode");
o.setData(this.iconList[e]);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
cc.assetManager.getBundle("popLimitGift").release("prefabs/popGiftUI", cc.Prefab);
};
e.prototype.update = function() {
var t = m.TimeMgr.getSTimestamp();
if (this.limitGifttime >= t) {
var e = (this.limitGifttime - t) / 1e3;
this.limitTimeNode.getComponent(cc.Label).string = e > 0 ? f.InventoryDB.getDayDurationTime(e) : g.getText("9142");
} else this.limitTimeNode.getComponent(cc.Label).string = g.getText("9142");
};
return n([ _ ], e);
}(a.UIComponent));
o.popLimitGiftUI = M;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/InventoryDB": void 0,
"../../../scripts/utils/EvName": void 0,
"../../model3/PopGiftModel": "PopGiftModel"
} ]
}, {}, [ "Bootstrap3", "LoadingScene", "ExploreBoxTrigger", "GoodEvilUtil", "MapTalkUtils", "AlertPlayerAvatar", "Bagua", "BeastNPC", "BoxNpc", "Butler", "ButlerAvatar", "ExploreBox", "Firecracker", "FirecrackerBox", "FollowButler", "GoodEvilBoardNpc", "GoodEvilNpc", "HiddenBackNpc", "HiddenNpc", "MapBox", "NPC104", "NPC83", "NPC91", "NewYearTreasure", "PartnerAvatar", "PartnerBase", "RogueCollectButler", "RogueFloorNpc", "RogueGather", "RogueNpc", "SnowManNpc", "Statue", "StatueControl", "TransferNpc", "TreasureTipNpc", "WifePartnerAvatar", "WuLinAssemblyHost", "DoubleCostumes", "DoublePlayer", "GoodEvilAvatar", "RogueAvatar", "RogueMainAvatar", "SpRolePlayer", "DelegateScene", "HuntTreasureScene", "NewYearScene", "PartnerScene", "SceneEvent3", "SnowManScene", "WulinAssemblyScene", "BackMgr", "DelegateMgr", "GoodEvilMgr", "RogueMgr", "WuLinAssemblyMgr", "AchievementModel", "AdvancedTaskModel", "AlchemyModel", "AnniversaryModel", "ArenaTeamModel", "AutoFightNpcModel", "AutoSaveDecomposeModel", "AutumnModel", "BaguaModel", "ChatModelEx", "CopyModelEx", "DelegateModel", "DemonModel", "DollModel", "EquipSplitModel", "ExploreBoxModel", "FireModel", "GoodEvilModel", "JigsawModel", "LevelBonusModel", "LotteryRebateModel", "MPushModel", "MapBoxModel", "MessModel", "MonopoModel", "NewRoleDataModel", "NewSSHelper", "NewYearBombModel", "PartnerNewModel", "PlantTreeModel", "PopGiftModel", "RedPacketModel", "ReturnModel", "RogueModel", "RogueRoleModel", "SkillKnackModel", "SkinModel", "SpreadFirePackModel", "StatueModel", "SwordsManModel", "TrickExModel", "TrickLotteryModel", "WarmUpModel", "WeaponSkinModel", "WishTreeModel", "WuLinAssemblyModel", "RogueRoleInfo", "HttpConst3", "MessNet", "BulletCurtainUI", "SpecialAgreementUI", "AccountTransferUI", "HuaweiPhonePanel", "ACGroupUI", "AFrontUI", "AGGroupUI", "AGroupUI", "ALineItem", "APGroupUI", "APackItem", "ARewardUI", "AchieveCheckRate", "AchievementCell", "AchievementCellContainer", "AchievementFrame", "AchievementGalleryItem", "AchievementSuitFrame", "AchievementSuitLine", "AchievementTakarabako", "AchievementTip", "CheckAchievementUI", "AutumnFestivalUI", "BMConsExchItem", "BMConsExchLine", "BMConsExchUI", "BMConsTaskRender", "BMConsTaskUI", "BMConsUI", "BatchConsumeItem", "BatchConsumeUI", "DailyTaskUI", "DigginggridsEndUI", "DigginggridsUI", "FlipGrid", "ReturnChargePage", "ReturnDayItem", "ReturnDayPage", "ReturnTaskItem", "ReturnTaskPage", "ReturnUI", "NewOptionalGiftCell", "NewOptionalGiftNode", "NewOptionalGiftNodeCell", "NewOptionalGiftUI", "AddCostRender", "AddCostUI", "BrewingTaskCell", "BrewingUI", "DollExchangeShop", "DollGrear", "DollHand", "DollTips", "DollUI", "HandCollier", "FireChallengeItem", "FireChallengeUI", "FireFireUI", "FireGiftAlertUI", "FireGiftItem", "FireGiftUI", "FireShopAlertUI", "FireShopItem", "FireShopLineItem", "FireShopUI", "FireUI", "AddRefiningNode", "FurnaceFrame", "FurnaceUI", "RefiningNode", "JigsawCountUI", "JigsawLightUpUI", "JigsawPicItem", "JigsawPreviewItem", "JigsawPreviewUI", "JigsawRewardItem", "JigsawRewardUI", "JigsawSubmitUI", "JigsawTaskItem", "JigsawTaskUI", "JigsawUI", "LevelBonusItem", "LevelBonusUI", "BufferIcon", "BuildUpgradeUI", "CardSingleIcon", "GridIcon", "GridsInfoShowUI", "MachineShowUI", "MonBagCellRender", "MonBagCellRender2", "MonExShopCellRender", "MonoBuyItemUI", "MonoDogAct", "MonoExchangeShop", "MonoCardStripe", "MonoPullBarUI", "MonolopCamera", "MonolopCardShop", "MonolopJumpEffect", "MonolopMachine", "MonolopMount", "MonolopPlayer", "MonolopRankItem", "MonolopRankUI", "MonolopSelect", "MonolopSelectBox", "MonoloyMap", "MonoloySweetUI", "MonoplyStateMgr", "MonopolyBagExUI", "MonopolyBagShowUI", "MonopolyExShopUI", "MonopolyUI", "NewBuildUpUI", "RandomSpecialEvent", "RoleBuffShowUI", "SelectCardBagUI", "SetMoveStep", "ShopCardRender", "SweetIcon", "UseSelectCard", "MysteriousPrayRateUI", "MysteriousPrayTaskCell", "MysteriousPrayTaskUI", "MysteriousPrayUI", "NewYear23", "BombBeastItem", "BombBeastUI", "BombRefreshUI", "NewYearActiveUI", "NewYearBoxAlert", "SubmitGoldUI", "SubmitItemCell", "SubmitItemUI", "SubmitUniqueItemCell", "ChooseTreeUI", "ManureUI", "PlantTreeUI", "PlantedTreeNode", "RedPacketConsumeUI", "RedPacketRewardItem", "RedPacketRankItem", "RedPacketRankUI", "RedPacketGetItem", "RedPacketRecordUI", "RedPacketSendItem", "ScrapeLotteryUI", "SkinActiveAllBuyUI", "SkinActiveLineItem", "SkinActiveShopItem", "SkinActiveShopUI", "SFPackItem", "SFPackUI", "SwordsManUI", "SwordsRender", "TorchAltarTaskCell", "TorchAltarUI", "TransferToMapUI", "TreasureInfoShowUI", "ConfirmSSUI", "SelectSupportUI", "WarmUpBuyTimeUI", "WarmUpGoldUI", "WarmUpItem", "WarmUpRefreshUI", "WarmUpRewardUI", "WarmUpSubmitItem1", "WarmUpSubmitItem2", "WarmUpSubmitUI", "WarmUpTaskRewardUI", "WarmUpUI", "YoungMeihuaUI", "ChuochuoTips", "StackFirecrackerUI", "TaskMapAnim", "AnniversaryBuildingUI", "AnniversaryMainUI", "AnniversaryRogueUI", "AnniversaryTaskUI", "AnniversaryUpgradeUI", "AdjustBgUI", "AdjustGraspUI", "AdjustKnacksUI", "AdjustPage_1", "AdjustPage_2", "AdjustSkillItem", "ArenaBgUI", "ArenaBtnList", "ArenaCelebrateUI", "ArenaPage_1", "ArenaPage_2", "ArenaPage_3", "HostChatBoard", "RankViewUI", "ViewPage", "WatchBarrageUI", "WatchGiftUI", "WulinHelpAlert", "ArenaCreateTeamUI", "ArenaInvitationItem", "ArenaInvitationUI", "ArenaInviteItem", "ArenaInviteUI", "ArenaJoinItem", "ArenaJoinTeamUI", "ArenaReviewItem", "ArenaReviewUI", "ArenaTElimUI", "ArenaTFinalUI", "ArenaTInfoUI", "ArenaTMatchUI", "ArenaTScoreUI", "ArenaTSignUpUI", "ArenaTeamBgUI", "ArenaTeamInfoItem", "ArenaTeamInfoUI", "TeamBtnList", "TeamConfirmTip", "WulinBattlePanel", "BuffUI", "DOtherRender", "DSelfRender", "DoubleBreakItem", "DoubleBreakList", "ChatPacketItem", "RedPacketDetailItem", "RedPacketDetailUI", "RedPacketUI", "ComExchangeBuyUI", "ComExchangeCell", "ComExchangeUI", "MultiPlantUI", "ChooseFollowerUI", "DelegateChooseMapUI", "FilterNode", "FilterUI", "FollowTrigger", "FollowerDialogueUI", "FollowerItem", "butlerNode", "butlerProgressUI", "butlerUI", "delegateAddAssignNode", "delegateAlert", "delegateAssignNode", "delegateButlerUI", "delegateChooseItem", "delegateCompleteUI", "delegateDialogPlotUI", "delegateDialogueUI", "delegateNode", "delegateUI", "hearsayUI", "AutoSaveAlertUI", "EquipSplitBgUI", "EquipSplitSelectBgUI", "EquipSplitSelectUI", "EquipSplitUI", "SplitItem", "SplitSelectItem", "PrayersWashUI", "QuickAlertUI", "EquipDemonBgUI", "EquipDemonSelectUI", "EquipDemonUI", "EquipRestoreBgUI", "EquipRestoreUI", "SelectDemonEqList", "CrystalInlayBgUI", "CrystalInlayItem", "CrystalInlaySelectUI", "CrystalInlayUI", "InlayAlertUI", "InlaySelectAttrUI", "InlaySelectCrystalUI", "FusionSelectAttrUI", "FusionSelectMateriaUI", "MateriaFusionUI", "RewardMateriaUI", "SelectCrystalItem", "SelectCrystalUI", "AdvancedTaskItem", "AdvancedTaskRewardItem", "AdvancedTaskUI", "GoodEvilBoardItem", "GoodEvilBoardUI", "GoodEvilCommentItem", "GoodEvilForum", "GoodEvilPostEditor", "GoodEvilCareerUI", "GoodEvilRecordItem", "GoodEvilRecordUI", "GoodEvilHelpUI", "GoodEvilInfoUI", "GoodEvilRankItem", "GoodEvilRankUI", "GoodEvilRewardItem", "GoodEvilRewardUI", "GoodEvilBuyUI", "GoodEvilLineItem", "GoodEvilShopItem", "GoodEvilShopUI", "GoodEvilAlertUI", "GoodEvilDetailNode", "GoodEvilHateItem", "GoodEvilMainNode", "GoodEvilTargetItem", "GoodEvilTaskUI", "DegreeUI", "EnterReward", "BatchSelectRewardItem", "BatchSelectRewardUI", "LanghuanMultipUseItemUI", "TipSettingUI", "newSingleBubble", "newSinglePlot", "HomePartnerCover", "IrregularShape", "PartnerDetailUI", "PartnerItemCell", "PartnerRoleCell", "PartnerSkillChooseUI", "PartnerUpgrade", "PartnerUtils", "popIngUI", "popLimitGiftNode", "popLimitGiftToggle", "popLimitGiftUI", "ChooseStoryUI", "StoryDetailsUI", "RogueAlertUI", "RogueCollectUI", "RogueConvstn", "RogueDressUI", "RogueEvaluationUI", "RogueGetBookUI", "RogueGetTreasureUI", "RogueGetUpdateTreasureUI", "RogueMapUI", "RogueTalentUI", "RogueTreasureDesUI", "Route", "TalentNode", "RogueCastEquipItem", "RogueCastTreasureItem", "RogueCastUI", "RogueInvestSilverUI", "RogueInvestTreasureUI", "RogueSelectCastUI", "RogueCheckNpc", "RogueCrossEndUI", "RogueCrossStartUI", "RogueEliminateUI", "RogueOutwitUI", "RogueBuyTimeUI", "RogueDifficultyUI", "RogueEntranceUI", "RogueHistoryEntranceUI", "RogueExBuyItem", "RogueExSellItem", "RogueExchangeUI", "RogueGoldExItem", "RogueGoldExUI", "RogueFloorBuffUI", "RogueSelectBuffUI", "RGItem", "RGListItem", "RGTopRewardUI", "RogueGloryList", "RogueGloryRewardUI", "RogueGloryUI", "RogueGloryUp", "RSkillItem", "RogueButlerPop", "RogueDegreeUI", "RogueItemCell", "RogueItemUI", "RogueMenuBg", "RoguePropertyUI", "RogueSkillUI", "RogueBatchUI", "RogueBookReward", "RogueRewardUI", "RogueSuitUI", "RogueTreasureReward", "RogueInitIdentity", "RogueInitItem", "RogueSelectInitUI", "RogueSellItem", "RogueSellUI", "RogueBuyUI", "RogueLineItem", "RogueShopItem", "RogueShopUI", "RogueSelectUI", "RogueUpgradeUI", "GrowthRewardMasterUI", "GrowthRewardPupilUI", "ShowRoleInfoUI", "SkillTreeLineItem", "SkillTreeSkillItem", "SkillTreeTypeItem", "SkillTreeUI", "SectHandbookUI", "SectIntroductionItem", "SectIntroductionUI", "SectTeacherItem", "SectTeacherUI", "AboutGameUI", "CopyAlertUI", "OfficialAccountUI", "PushItem", "PushUI", "CosmeticAlertUI", "BuyItemUI24", "BuyItemUI28", "BuyItemUI29", "BuyItemUI30", "BuyItemUI31", "BuyItemUI32", "SkinShopItem", "SkinShopLineItem", "SkinShopUI", "GraspUpgradeUI", "KnackSelectUI", "ShowSkillUI1", "SkillGraspUI", "TrickExAlertUI", "TrickExItem", "TrickExUI", "OptionalChooseWarn", "OptionalTrickItem", "OptionalTrickPoolUI", "TrickAchievementUI", "TrickLotteryUI", "TrickPoolRecordUI", "TrickPoolShowUI", "TrickPoolUI", "TrickRecordItem", "TrickShowSkillItem", "TrickShowSkillUI", "TrickShowTrickUI", "TrickRateUI", "TrickRewardAlertUI", "TrickRewardUI", "TrickRoleDressUI", "LotteryRebateItem", "LotteryRebateUI", "SkinAnimationUI", "SkinItem", "SkinViewUI", "ExhibitionUtils", "AlchemyFurnace", "AlchemyReward", "TaskVideoPlayer", "ControlStatueUI", "ShibeiExchangeUI", "BaguaChooseUI", "BaguaUI", "EasyAlert", "MasterAlertUI", "RichAlert", "RoleInfoUISetting", "ShowRewardUI", "RareSkinTipUI", "WeapAppearanUI", "WeapSelectUI", "WeapSkinInfoUI", "WeapSkinRever", "WeapSkinShow", "WeaponSelectItem", "WeaponSkinItem", "EvName3", "RogueUtil", "RogueUtils" ]);