HomeActiveToggle: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8a2a5kQqSRHnJmTj4m4YNJu", "HomeActiveToggle");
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
o.HomeActiveToggle = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/net/HttpConst"), l = t("../../../scripts/utils/EvName"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/models/ActiveModel"), d = t("../../../scripts/gui/uicomponents/Alert"), u = t("../../../scripts/models/SchoolModel"), g = t("../../../scripts/models/RecruitModel"), f = t("../../../scripts/models/HomeActiveModel"), m = t("../../../scripts/models/RoleOtherInfo"), v = t("../../../scripts/mgrs/BundleMgr"), y = t("../../../scripts/core/ui/mgrs/PopUpMgr"), I = t("../../../scripts/gameconfigs/CFMgr"), b = t("../../../scripts/models/vos/RoleBaseInfo"), C = cc._decorator.ccclass, _ = function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.prefabName = "activeUI/HomeActiveToggle";
t.content = null;
t.toggleTemplate = null;
t.btns = [];
t.btnRedPacket = null;
t.btnWarmUp = null;
t.btnJigsaw = null;
t.recruittState = !1;
t.nameArray = [];
t.flag = -1;
t.map = {
1001: "SevendayActiveUI",
1002: "DailyMissionUI",
1003: "FirstChargeUI",
1004: "NewGFUI",
1005: "EverydayActiveUI",
1009: "sevendays",
1011: "ActiveTest",
1012: "ArenaOpen",
1013: "ArenaOpen",
1014: "chuochuoLuckUI",
1015: "DailyGiftUI",
1016: "LimitGiftUI",
1017: "Recruit",
1018: "ReturnUI",
1019: "qiuxueRewardl",
1020: "AddCostUI",
1021: "FireCelebrateUI",
1022: "redPacket/RedPacketConsumeUI",
1023: "warmUp/WarmUpUI",
1024: "ScrapeLotteryUI",
1026: "SwordsManUI",
1027: "skinActiveShop/SkinActiveShopUI",
1028: "jigsaw/JigsawUI",
1029: "yearBeastUI/BombBeastUI",
1030: "DigginggridsUI",
1031: "SFPackUI",
1032: "TorchAltarUI",
1033: "BMConsUI",
1034: "BrewingUI",
1035: "mysteriousPray/MysteriousPrayUI"
};
t.lotteryFreeTip = null;
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
this.content = this.getPathByNode("ScrollView/view/content");
this.toggleTemplate = this.getPathByNode("ScrollView/view/content/Toggle");
this.toggleTemplate.removeFromParent(!1);
};
o.prototype.addEventListeners = function() {
var e = this;
a.MessageCenter.on(c.HttpConst.GET_DAILY_PAY_ACTIVITY, this.onGetDailyPayActivity, this);
a.MessageCenter.on(l.EvName.ACTIVE_TOGGLE_STATE, this.onActiveBtnState, this);
a.MessageCenter.on(l.EvName.ACTIVE_TOGGLE_BG_STATE, this.onActiveBtnBgState, this);
a.MessageCenter.on(c.HttpConst.GET_FLIP_CARD, this.chuochuoDataEvent, this);
a.MessageCenter.on(l.EvName.GET_RETURN_SEVEN_DAY_DATA_EVENT, this.returnDataEvent, this);
a.MessageCenter.on(l.EvName.GET_SKIN_ACTIVE_DATA, this.onGetSkinActiveData, this);
a.MessageCenter.on(c.HttpConst.GET_MASTER_REWARD_LIST, this.onGetMasterRewardList, this);
a.MessageCenter.on(c.HttpConst.GET_PUPIL_REWARD_LIST, this.onGetPupilRewardList, this);
a.MessageCenter.on(c.HttpConst.GET_RECUIT_MESSAGE, this.recruitDataEvent, this);
a.MessageCenter.on(l.EvName.CHANGE_RECRUIT_STATE, this.recruitChange, this);
a.MessageCenter.on(c.HttpConst.REQ_GET_RECHARDED, this.onGetAccRecharged, this);
a.MessageCenter.on(l.EvName.GET_RED_PACKET_CONSUME_DATA, this.onGetRedPacketData, this);
a.MessageCenter.on(l.EvName.GET_WARM_UP_DATA, this.onGetWarmUpData, this);
a.MessageCenter.on(l.EvName.WARM_UP_COMPLETE_TASK, this.onRefreshWarmUpRed, this);
a.MessageCenter.on(l.EvName.JIGSAW_REFRESH_RED, this.onRefreshJigsawRed, this);
a.MessageCenter.on(l.EvName.JOIN_PRECAMP_SUCCESS, this.onJoinCamp, this);
a.MessageCenter.on(l.EvName.GET_PRECAMP_SUCCESS, this.onGetCamp, this);
a.MessageCenter.on(l.EvName.CHANGE_ACTIVE_TOGGLE, this.onChActiveToggle, this);
a.MessageCenter.on(l.EvName.GET_JIGSAW_DATA, this.onGetJigsawData, this);
a.MessageCenter.on(l.EvName.REFRESH_ACTIVE_TIP, this.onRefreshActiveTip, this);
a.MessageCenter.on(l.EvName.EXCHANGE_ITEM_SHOP, this.onExchangedItem, this);
Promise.resolve().then(function() {
return t("../../../scripts3/net3/HttpConst3");
}).then(function(t) {
a.MessageCenter.on(t.HttpConst3.GET_DIGGING_GRIDS, e.onGetDigginggrids, e);
});
};
o.prototype.removeEventListeners = function() {
var e = this;
a.MessageCenter.off(c.HttpConst.GET_DAILY_PAY_ACTIVITY, this.onGetDailyPayActivity, this);
a.MessageCenter.off(l.EvName.ACTIVE_TOGGLE_STATE, this.onActiveBtnState, this);
a.MessageCenter.off(l.EvName.ACTIVE_TOGGLE_BG_STATE, this.onActiveBtnBgState, this);
a.MessageCenter.off(c.HttpConst.GET_FLIP_CARD, this.chuochuoDataEvent, this);
a.MessageCenter.off(l.EvName.GET_RETURN_SEVEN_DAY_DATA_EVENT, this.returnDataEvent, this);
a.MessageCenter.off(l.EvName.GET_SKIN_ACTIVE_DATA, this.onGetSkinActiveData, this);
a.MessageCenter.off(c.HttpConst.GET_MASTER_REWARD_LIST, this.onGetMasterRewardList, this);
a.MessageCenter.off(c.HttpConst.GET_PUPIL_REWARD_LIST, this.onGetPupilRewardList, this);
a.MessageCenter.off(c.HttpConst.GET_RECUIT_MESSAGE, this.recruitDataEvent, this);
a.MessageCenter.off(l.EvName.CHANGE_RECRUIT_STATE, this.recruitChange, this);
a.MessageCenter.off(c.HttpConst.REQ_GET_RECHARDED, this.onGetAccRecharged, this);
a.MessageCenter.off(l.EvName.GET_RED_PACKET_CONSUME_DATA, this.onGetRedPacketData, this);
a.MessageCenter.off(l.EvName.GET_WARM_UP_DATA, this.onGetWarmUpData, this);
a.MessageCenter.off(l.EvName.WARM_UP_COMPLETE_TASK, this.onRefreshWarmUpRed, this);
a.MessageCenter.off(l.EvName.JIGSAW_REFRESH_RED, this.onRefreshJigsawRed, this);
a.MessageCenter.off(l.EvName.JOIN_PRECAMP_SUCCESS, this.onJoinCamp, this);
a.MessageCenter.off(l.EvName.GET_PRECAMP_SUCCESS, this.onGetCamp, this);
a.MessageCenter.off(l.EvName.CHANGE_ACTIVE_TOGGLE, this.onChActiveToggle, this);
a.MessageCenter.off(l.EvName.GET_JIGSAW_DATA, this.onGetJigsawData, this);
a.MessageCenter.off(l.EvName.REFRESH_ACTIVE_TIP, this.onRefreshActiveTip, this);
a.MessageCenter.off(l.EvName.EXCHANGE_ITEM_SHOP, this.onExchangedItem, this);
Promise.resolve().then(function() {
return t("../../../scripts3/net3/HttpConst3");
}).then(function(t) {
a.MessageCenter.off(t.HttpConst3.GET_DIGGING_GRIDS, e.onGetDigginggrids, e);
});
};
o.prototype.onChActiveToggle = function(t, e) {
var o = 0;
for (var i in this.map) if (this.map[i] == e.prefabName) {
o = parseInt(i);
break;
}
if (o > 0 && this.nameArray.includes(o)) {
this.flag >= 0 && (this.btns[this.flag].getChildByName("Checkmark").active = !1);
this.flag = this.nameArray.indexOf(o);
this.btns[this.flag].getChildByName("Checkmark").active = !0;
this.onChangePage(o);
}
};
o.prototype.onGetCamp = function() {
0 == m.RoleOtherInfo.getActivityData(68) ? this.openSelectUI() : this.clickBtn(this.btnWarmUp);
};
o.prototype.onJoinCamp = function() {
this.clickBtn(this.btnWarmUp);
};
o.prototype.onRefreshWarmUpRed = function() {
var e = this;
Promise.resolve().then(function() {
return t("../../../scripts3/model3/WarmUpModel");
}).then(function(t) {
e.btnWarmUp && (e.btnWarmUp.getChildByName("TipIcon").active = t.WarmUpModel.hasCanCompleteTask());
});
};
o.prototype.onRefreshJigsawRed = function() {
var e = this;
Promise.resolve().then(function() {
return t("../../../scripts3/model3/JigsawModel");
}).then(function(t) {
e.btnJigsaw && (e.btnJigsaw.getChildByName("TipIcon").active = t.JigsawModel.hasRed());
});
};
o.prototype.setBtns = function(t) {
this.content.removeAllChildren();
this.btns = [];
for (var e = 0; e < t.length; e++) {
this.nameArray.push(t[e].number);
var o = cc.instantiate(this.toggleTemplate);
o.active = !0;
this.addButtonListen(o, this, this.onClickBtn, e);
o.getChildByName("Label1").getComponent(cc.Label).string = r.getText(t[e].name);
if (1022 == t[e].number) {
this.btnRedPacket = o;
this.btnRedPacket.getChildByName("TipIcon").active = this.isShowRedPacketTipIcon();
} else if (1023 == t[e].number || 1025 == t[e].number) {
o.getChildByName("TipIcon").active = 1 == m.RoleOtherInfo.warmUpRed;
this.btnWarmUp = o;
} else if (1024 == t[e].number) {
this.lotteryFreeTip = o.getChildByName("TipPop");
this.lotteryFreeTip.getChildByName("title").getComponent(cc.Label).string = r.getText(944);
this.lotteryFreeTip.active = !!m.RoleOtherInfo.getActivityData(66);
} else if (1028 == t[e].number) {
o.getChildByName("TipIcon").active = 1 == m.RoleOtherInfo.jigsawRed;
this.btnJigsaw = o;
} else if (1029 == t[e].number) o.getChildByName("TipIcon").active = m.RoleOtherInfo.getActivityData(78) > 0; else if (1030 == t[e].number) o.getChildByName("TipIcon").active = b.RoleBaseInfo.getItemNum(10413) > 0 || m.RoleOtherInfo.getActivityData(79) > 0; else if (1009 == t[e].number) {
var i = m.RoleOtherInfo.SevenDaysArr;
o.getChildByName("TipIcon").active = i.length > 0 && 1 == i[i.length - 1];
} else if (1031 == t[e].number) o.getChildByName("TipIcon").active = m.RoleOtherInfo.getActivityData(80) > 0; else if (1032 == t[e].number) {
var s = m.RoleOtherInfo.getActivityData(81);
o.getChildByName("TipIcon").active = s && s.tip;
} else if (1034 == t[e].number) {
s = m.RoleOtherInfo.getActivityData(83);
o.getChildByName("TipIcon").active = null == s ? void 0 : s.checkTip();
} else 1035 == t[e].number && (o.getChildByName("TipIcon").active = !!m.RoleOtherInfo.getActivityData(84));
this.btns.push(o);
this.content.addChild(o);
}
this.flag = 0;
var n = f.HomeActiveModel.showId;
if (n > 0) for (var a = 0; a < t.length; a++) if (t[a].number == n) {
this.flag = a;
break;
}
var c = this.nameArray[this.flag];
this.btns[this.flag].getChildByName("Checkmark").active = !0;
this.onChangePage(c);
};
o.prototype.openSelectUI = function() {
v.default.prefabs.load("activeUI/warmUp/SelectSupportUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("SelectSupportUI").setBackState();
y.PopUpMgr.addPopUp(o);
});
};
o.prototype.clickBtn = function(t) {
var e = parseInt(t.tag1);
if (this.flag != e && !this.checkBeforeClick(e)) {
this.flag = e;
for (var o = this.nameArray[this.flag], i = 0; i < this.btns.length; i++) this.btns[i].getChildByName("Checkmark").active = i == this.flag;
this.onChangePage(o);
}
};
o.prototype.checkBeforeClick = function(e) {
var o = !1;
if ("FireCelebrateUI" == this.map[this.nameArray[e]]) {
Promise.resolve().then(function() {
return t("../../../scripts3/model3/FireModel");
}).then(function(t) {
t.FireModel.getCelebrateData(!0);
});
o = !0;
}
return o;
};
o.prototype.onClickBtn = function(e) {
1025 != this.nameArray[parseInt(e.node.tag1)] ? this.clickBtn(e.node) : Promise.resolve().then(function() {
return t("../../../scripts3/model3/WarmUpModel");
}).then(function(t) {
t.WarmUpModel.reqGetCurSupportPrepareCamp();
});
};
o.prototype.onChangePage = function(e) {
1015 == e ? h.ActiveModel.reqGetDailyPayActivity() : 1003 == e ? h.ActiveModel.reqGetRecharged(0) : 1016 == e ? h.ActiveModel.reqNewRolePay() : 1014 == e ? h.ActiveModel.reqGetFlipCard() : 1017 == e ? g.RecruitModel.requestGetRecuirt(2) : 1018 == e ? Promise.resolve().then(function() {
return t("../../../scripts3/model3/ReturnModel");
}).then(function(t) {
t.ReturnModel.reqGetReturnSevenDayData();
}) : 1019 == e ? 1 == u.SchoolModel.idRwType ? u.SchoolModel.reqGetPupilRewardList() : u.SchoolModel.reqGetMasterRewardList() : 1022 == e ? Promise.resolve().then(function() {
return t("../../../scripts3/model3/RedPacketModel");
}).then(function(t) {
t.RedPacketModel.getConsumeData();
}) : 1023 == e ? Promise.resolve().then(function() {
return t("../../../scripts3/model3/WarmUpModel");
}).then(function(t) {
t.WarmUpModel.getWarmUpData(e);
}) : 1025 == e ? Promise.resolve().then(function() {
return t("../../../scripts3/model3/WarmUpModel");
}).then(function(t) {
t.WarmUpModel.getWarmUpData(e);
}) : 1027 == e ? Promise.resolve().then(function() {
return t("../../../scripts3/model3/SkinModel");
}).then(function(t) {
t.SkinModel.getActiveShopData();
}) : 1028 == e ? Promise.resolve().then(function() {
return t("../../../scripts3/model3/JigsawModel");
}).then(function(t) {
t.JigsawModel.getData();
}) : 1030 == e ? h.ActiveModel.reqGetDiggingGrids() : this.map[e] && a.MessageCenter.dispatch(l.EvName.CHANGE_ACTIVE_PAGE, {
prefabName: this.map[e]
});
};
o.prototype.onGetAccRecharged = function(t, e) {
1 == e.eRet ? 0 == h.ActiveModel.FirstChargeState ? a.MessageCenter.dispatch(l.EvName.CHANGE_ACTIVE_PAGE, {
prefabName: this.map[1003],
data: e
}) : a.MessageCenter.dispatch(l.EvName.UPDATE_RECHARGED_DATA, e) : a.MessageCenter.dispatch(l.EvName.CHANGE_ACTIVE_PAGE, {
prefabName: this.map[1003],
data: {}
});
};
o.prototype.onGetDailyPayActivity = function(t, e) {
if (1 == e.eRet) a.MessageCenter.dispatch(l.EvName.CHANGE_ACTIVE_PAGE, {
prefabName: this.map[1015],
data: e
}); else if (2 == e.eRet) {
h.ActiveModel.outTimeActive(32);
d.default.show(r.getText(1093));
a.MessageCenter.dispatch(l.EvName.CHANGE_ACTIVE_PAGE, {
prefabName: ""
});
a.MessageCenter.dispatch(l.EvName.START_EXAMINATION);
}
};
o.prototype.recruitDataEvent = function(t, e) {
if (1 == e.eRet) if (0 == this.recruittState) {
a.MessageCenter.dispatch(l.EvName.CHANGE_ACTIVE_PAGE, {
prefabName: this.map[1017],
data: e
});
this.recruittState = !0;
} else e.recuit.createCode || 0 == e.recuit.createCode ? a.MessageCenter.dispatch(l.EvName.CHANGE_INIT_RECRUIT, e) : a.MessageCenter.dispatch(l.EvName.CHANGE_INIT_INVITE, e);
};
o.prototype.recruitChange = function() {
this.recruittState = !1;
};
o.prototype.chuochuoDataEvent = function(t, e) {
if (1 == e.eRet) a.MessageCenter.dispatch(l.EvName.CHANGE_ACTIVE_PAGE, {
prefabName: this.map[1014],
data: e
}); else {
h.ActiveModel.outTimeActive(31);
d.default.show(r.getText(1093));
}
};
o.prototype.onGetSkinActiveData = function(t, e) {
if (1 == e.eRet) a.MessageCenter.dispatch(l.EvName.CHANGE_ACTIVE_PAGE, {
prefabName: this.map[1027]
}); else {
h.ActiveModel.outTimeActive(40);
d.default.show(r.getText(1093));
}
};
o.prototype.returnDataEvent = function(t, e) {
if (1 == e.eRet) a.MessageCenter.dispatch(l.EvName.CHANGE_ACTIVE_PAGE, {
prefabName: this.map[1018]
}); else {
h.ActiveModel.outTimeActive(40);
d.default.show(r.getText(1093));
}
};
o.prototype.onGetRedPacketData = function(t, e) {
if (1 == e.eRet) a.MessageCenter.dispatch(l.EvName.CHANGE_ACTIVE_PAGE, {
prefabName: this.map[1022]
}); else {
h.ActiveModel.outTimeActive(40);
d.default.show(r.getText(1093));
}
};
o.prototype.onGetJigsawData = function(t, e) {
if (1 == e.eRet) a.MessageCenter.dispatch(l.EvName.CHANGE_ACTIVE_PAGE, {
prefabName: this.map[1028]
}); else {
h.ActiveModel.outTimeActive(40);
d.default.show(r.getText(1093));
}
};
o.prototype.onGetWarmUpData = function(t, e) {
if (1 == e.eRet) a.MessageCenter.dispatch(l.EvName.CHANGE_ACTIVE_PAGE, {
prefabName: this.map[1023]
}); else if (3 == e.eRet) this.openSelectUI(); else {
h.ActiveModel.outTimeActive(40);
d.default.show(r.getText(1093));
}
};
o.prototype.onRefreshActiveTip = function() {
if (1009 == this.nameArray[this.flag]) {
var t = m.RoleOtherInfo.SevenDaysArr;
this.btns[this.flag].getChildByName("TipIcon").active = t.length > 0 && 1 == t[t.length - 1];
}
1029 == this.nameArray[this.flag] && (this.btns[this.flag].getChildByName("TipIcon").active = m.RoleOtherInfo.getActivityData(78) > 0);
1030 == this.nameArray[this.flag] && (this.btns[this.flag].getChildByName("TipIcon").active = b.RoleBaseInfo.getItemNum(10413) > 0 || m.RoleOtherInfo.getActivityData(79) > 0);
1031 == this.nameArray[this.flag] && (this.btns[this.flag].getChildByName("TipIcon").active = m.RoleOtherInfo.getActivityData(80) > 0);
if (1032 == this.nameArray[this.flag]) {
var e = m.RoleOtherInfo.getActivityData(81);
this.btns[this.flag].getChildByName("TipIcon").active = e && e.tip;
}
if (1034 == this.nameArray[this.flag]) {
e = m.RoleOtherInfo.getActivityData(83);
this.btns[this.flag].getChildByName("TipIcon").active = null == e ? void 0 : e.checkTip();
}
1035 == this.nameArray[this.flag] && (this.btns[this.flag].getChildByName("TipIcon").active = !!m.RoleOtherInfo.getActivityData(84));
};
o.prototype.onExchangedItem = function() {
1030 == this.nameArray[this.flag] && (this.btns[this.flag].getChildByName("TipIcon").active = b.RoleBaseInfo.getItemNum(10413) > 0 || m.RoleOtherInfo.getActivityData(79) > 0);
};
o.prototype.onGetMasterRewardList = function(t, e) {
a.MessageCenter.dispatch(l.EvName.CHANGE_ACTIVE_PAGE, {
prefabName: this.map[1019],
data: e
});
};
o.prototype.onGetPupilRewardList = function(t, e) {
a.MessageCenter.dispatch(l.EvName.CHANGE_ACTIVE_PAGE, {
prefabName: this.map[1019],
data: e
});
};
o.prototype.onGetDigginggrids = function(t, e) {
a.MessageCenter.dispatch(l.EvName.CHANGE_ACTIVE_PAGE, {
prefabName: this.map[1030],
data: e
});
};
o.prototype.onActiveBtnState = function(t, e) {
for (var o = 0; o < this.btns.length; o++) this.btns[o].getComponent(cc.Button).interactable = e;
};
o.prototype.onActiveBtnBgState = function() {
for (var t = 0; t < this.btns.length; t++) this.btns[t].getChildByName("Checkmark").active = !1;
this.flag = -1;
};
o.prototype.isShowRedPacketTipIcon = function() {
var t = I.getConstByID(450);
return b.RoleBaseInfo.getItemNum(t) > 0 || m.RoleOtherInfo.havePacketReward;
};
o.prototype.update = function() {
this.btnRedPacket && (this.btnRedPacket.getChildByName("TipIcon").active = this.isShowRedPacketTipIcon());
this.lotteryFreeTip && (this.lotteryFreeTip.active = !!m.RoleOtherInfo.getActivityData(66));
};
o.prototype.onDestroy = function() {
e.prototype.onDestroy.call(this);
this.toggleTemplate.destroy();
};
return n([ C ], o);
}(p.UIComponent);
o.HomeActiveToggle = _;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/ActiveModel": void 0,
"../../../scripts/models/HomeActiveModel": void 0,
"../../../scripts/models/RecruitModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SchoolModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/net/HttpConst": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts3/model3/FireModel": void 0,
"../../../scripts3/model3/JigsawModel": void 0,
"../../../scripts3/model3/RedPacketModel": void 0,
"../../../scripts3/model3/ReturnModel": void 0,
"../../../scripts3/model3/SkinModel": void 0,
"../../../scripts3/model3/WarmUpModel": void 0,
"../../../scripts3/net3/HttpConst3": void 0
} ],