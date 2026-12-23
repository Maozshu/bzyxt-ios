NPCManager: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d6e95Wu1HFOgq3Sg7KYYhfp", "NPCManager");
var i = this && this.__read || function(t, e) {
var o = "function" == typeof Symbol && t[Symbol.iterator];
if (!o) return t;
var i, n, r = o.call(t), a = [];
try {
for (;(void 0 === e || e-- > 0) && !(i = r.next()).done; ) a.push(i.value);
} catch (t) {
n = {
error: t
};
} finally {
try {
i && !i.done && (o = r.return) && o.call(r);
} finally {
if (n) throw n.error;
}
}
return a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.NPCManager = void 0;
var n = t("../../gameconfigs/LangMgr"), r = t("../../gameconfigs/CFMgr"), a = t("../../models/PackageModel"), s = t("../../models/InventoryDB"), l = t("../../mgrs/BundleMgr"), c = t("../../mgrs/GSceneMgr"), p = t("../../models/TowerModel"), h = t("../../models/FishingModel"), u = t("../../models/FindGirlModel"), f = t("../../core/ui/mgrs/PopUpMgr"), d = t("../../gui/uicomponents/Alert"), g = t("../../models/DartModel"), m = t("../../models/TaskSystemMgr"), y = t("../../models/vos/RoleBaseInfo"), v = t("../../models/SchoolModel"), _ = t("../../mgrs/StoryDialogMgr"), S = t("../../mgrs/LocalStorageMgr"), M = t("../../mgrs/BattleMgr"), I = t("../../core/events/MessageCenter"), E = t("../../utils/EvName"), T = t("../../models/CopyFightModel"), b = t("../../models/MarryModel"), C = t("../../models/vos/PlayerInfo"), A = t("../../models/ChangeBirthModel"), k = t("../../mgrs/LayerMgr"), N = t("../../models/InnManageModel"), R = t("../../models/HalloweenShopModel"), D = t("../../models/HolidayActiveMoel"), P = t("../../models/SnowManModel"), O = t("../../models/RoleOtherInfo"), B = t("../../models/HomeActiveModel");
o.NPCManager = {
NpcToFuncType: function(e, o, i, r, a) {
void 0 === i && (i = {});
void 0 === a && (a = null);
switch (e) {
case 5:
this.NpcToFuncType5(i, o, a, r);
break;

case 6:
this.NpcToFuncType6(o, r);
break;

case 7:
this.NpcToFuncType7(o, i);
break;

case 8:
this.NpcToFuncType8(o);
break;

case 9:
this.NpcToFuncType9(i);
break;

case 10:
this.NpcToFuncType10();
break;

case 13:
this.NpcToFuncType13();
break;

case 14:
this.NpcToFuncType14(i);
break;

case 15:
this.NpcToFuncType15(o);
break;

case 16:
this.NpcToFuncType16(o, a);
break;

case 17:
this.NpcToFuncType17();
break;

case 18:
this.NpcToFuncType18();
break;

case 19:
this.NpcToFuncType19(r);
break;

case 21:
this.NpcToFuncType21(r, o);
break;

case 22:
this.NpcToFuncType22(o);
break;

case 23:
this.NpcToFuncType23(o);
break;

case 24:
this.NpcToFuncType24(o);
break;

case 29:
this.NpcToFuncType29();
break;

case 32:
this.NpcToFuncType32(o);
break;

case 37:
break;

case 39:
this.NpcToFuncType39(o);
break;

case 44:
break;

case 45:
this.NpcToFuncType45();
break;

case 47:
this.NpcToFuncType16(o, a);
break;

case 53:
this.NpcToFuncType53(i);
break;

case 56:
this.NpcToFuncType56();
break;

case 58:
this.NpcToFuncType58(o);
break;

case 60:
this.NpcToFuncType60(o, a);
break;

case 63:
this.NpcToFuncType63();
break;

case 64:
this.NpcToFuncType64(o, r);
break;

case 65:
break;

case 69:
this.NpcToFuncType69(o);
break;

case 71:
this.NpcToFuncType71();
break;

case 72:
case 74:
case 75:
break;

case 77:
this.NpcToFuncType77();
break;

case 80:
this.NpcToFuncType80();
break;

case 81:
this.NpcToFuncType81(o);
break;

case 82:
Promise.resolve().then(function() {
return t("../../../scripts3/model3/MonopoModel");
}).then(function(t) {
t.MonopoModel.reqGetAllExchangeData(!1);
});
break;

case 85:
this.NpcToFuncType85();
break;

case 89:
this.NpcToFuncType89();
break;

case 90:
l.default.prefabs.load("menpai/SquareSeat", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
f.PopUpMgr.addPopUp(i, k.LayerMgr.roleControlLayer, f.Modal.Transparent);
var n = i.addComponent("SquareSeat");
n.setData({
npcID: o
});
n.getRoleControlPos(a);
});
break;

case 92:
Promise.resolve().then(function() {
return t("../../models/CopyTeamModel");
}).then(function(t) {
t.CopyTeamModel.reqGetDragon();
});
break;

case 93:
l.default.prefabs.load("duchang/duchang1", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
f.PopUpMgr.addPopUp(o, k.LayerMgr.popUpLayer);
o.addComponent("GamblingIsland");
});
break;

case 97:
this.NpcToFuncType97();
break;

case 98:
this.NpcToFuncType98();
break;

case 99:
this.NpcToFuncType99(o);
break;

case 105:
Promise.resolve().then(function() {
return t("../../../scripts3/model3/PlantTreeModel");
}).then(function(t) {
t.PlantTreeModel.reqGetTreePlanting();
});
break;

case 114:
this.NpcToFuncType114();
break;

case 115:
this.NpcToFuncType115();
break;

case 118:
Promise.resolve().then(function() {
return t("../../../scripts3/model3/RogueModel");
}).then(function(t) {
t.RogueModel.getRogueData();
});
break;

case 119:
Promise.resolve().then(function() {
return t("../../../scripts3/model3/RogueModel");
}).then(function(e) {
var o = e.RogueModel;
o.isHaveOutfitting() ? Promise.resolve().then(function() {
return t("../../../scripts3/mgrs3/RogueMgr");
}).then(function(t) {
var e = t.RogueMgr;
e.addPop(e.showType.outfitting);
e.showAllPop();
}) : o.nextState || l.default.prefabs.load("rogue/RogueSelectInitUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("RogueSelectInitUI");
f.PopUpMgr.addPopUp(o);
});
});
break;

case 125:
Promise.resolve().then(function() {
return t("../../../scripts3/model3/AnniversaryModel");
}).then(function(t) {
t.AnniversaryModel.reqGetAnnPassData();
});
break;

case 127:
D.HolidayActiveModel.reqPileData(o);
break;

case 131:
Promise.resolve().then(function() {
return t("../../../scripts3/model3/StatueModel");
}).then(function(t) {
t.StatueModel.movingMap.size > 0 || (t.StatueModel.isAllActive() ? d.default.show(n.getText(6013583)) : t.StatueModel.show(o));
});
break;

case 133:
Promise.resolve().then(function() {
return t("../../../scripts3/model3/CopyModelEx");
}).then(function(t) {
t.CopyModelEx.reqGetNpcExInfo(o);
});
break;

default:
r();
}
},
NpcToFuncType5: function(t, e, o, i) {
if (1 == m.default.judgeReqTaskState(e).npcState) if (2001 == e || 2002 == e || 2003 == e) m.default.bubbleTaskUI(o, t); else {
var n = m.default.judgeNpcTaskData(e);
if (1 == n.length) {
var r = n[0];
1 == r.npcState ? m.default.reqTaskCheckUI(r) : 2 == r.npcState && m.default.finishTaskCheckUI(r);
} else i();
}
},
NpcToFuncType6: function(t, e) {
m.default.judgeGetTaskState(t).npcState && e();
},
NpcToFuncType7: function(t, e) {
var o = r.getNpcTask(t);
if (o.length && y.RoleBaseInfo.requireTaskObj.hasOwnProperty(o[0]) || 0 == o.length) {
if (a.PackageModel.judgePackageLimit()) return;
var i = m.default.boxTaskNpcFunc(e);
this.talkShowPopUI(i.dialogueStr, i.taskFinishId, e);
}
},
NpcToFuncType8: function(t) {
h.FishingModel.reqCheckHire(t);
},
NpcToFuncType9: function(t) {
l.default.prefabs.load("checkNpc/ChatOrCheckNpc", cc.Prefab, function(e, o) {
var i = cc.instantiate(o), n = m.default.suicideNpcDialog(t);
f.PopUpMgr.addPopUp(i, k.LayerMgr.popUpLayer, 2, !1, 1);
i.addComponent("ChatOrCheckNpc").onSuicide(n[0], n);
});
},
NpcToFuncType10: function() {
y.RoleBaseInfo.finishTaskObj.hasOwnProperty("L1000") ? l.default.loadLockScene(l.default.prefabs, "noticeboard/NoticeBoardUI", function(t, e) {
var o = cc.instantiate(e);
o.addComponent("RumorPanel");
f.PopUpMgr.addPopUp(o, k.LayerMgr.popUpLayer);
}, 1008) : d.default.show(n.getText("955"));
},
NpcToFuncType13: function() {
l.default.prefabs.load("comUI/ComBgUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("SwornBgUI");
f.PopUpMgr.addPopUp(o, k.LayerMgr.popUpLayer, 2, !1, 1);
});
},
NpcToFuncType14: function(t) {
S.LocalStorageMgr.getItem("Legacy" + y.RoleBaseInfo.roleID) ? this.talkShowPopUI(n.getText(t.Dialog[0]), 10, t) : d.default.show(n.getText("26023"));
},
NpcToFuncType15: function(t) {
var e = y.RoleBaseInfo.finishTaskObj, o = r.getItem(t, "npc");
e.hasOwnProperty("L1000") ? s.InventoryDB.judgeTransferOrder() ? l.default.prefabs.load("transport/TransportUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
f.PopUpMgr.addPopUp(i, k.LayerMgr.popUpLayer);
i.getComponent("TransportUI").setTitle(n.getText(o.Dialog[1]));
}) : l.default.prefabs.load("transport/SelectHorseButton", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
f.PopUpMgr.addPopUp(o, k.LayerMgr.popUpLayer, 1, !0);
}) : d.default.show(n.getText("696"));
},
NpcToFuncType16: function(t, e) {
var o = r.getItem(t, "npc"), i = y.RoleBaseInfo.finishTaskObj;
2028 == t && i.hasOwnProperty(100340) && !i.hasOwnProperty(101110) ? c.GSceneMgr.go2Scene(1092) : m.default.bubbleTaskUI(e, o);
},
NpcToFuncType17: function() {
l.default.loadFrom(l.default.prefabs, "comUI/MZONHookBeginUI", cc.Prefab).then(function(t) {
var e = cc.instantiate(t);
f.PopUpMgr.addPopUp(e, k.LayerMgr.popUpLayer);
e.addComponent("MuzhuangBeginUI").setData({
state: 0
});
});
},
NpcToFuncType18: function() {
C.playerInfo.entity.age.finalValue >= 16 ? Promise.resolve().then(function() {
return t("../../models/ColorVerModel");
}).then(function(t) {
t.ColorVerModel.autoChangeColor(function() {
l.default.prefabs.load("duchang/duchang1", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
f.PopUpMgr.addPopUp(o, k.LayerMgr.popUpLayer);
o.addComponent("GambingUI").setDatas(0);
});
});
}) : d.default.show(n.getText("746"));
},
NpcToFuncType19: function(t) {
C.playerInfo.entity.exp < r.getConstByID("43") ? d.default.show(n.getText(883)) : t();
},
NpcToFuncType21: function(e, o) {
var i = !0;
Promise.resolve().then(function() {
return t("../../../scripts3/model3/DelegateModel");
}).then(function(t) {
var r = y.RoleBaseInfo.visitorTaskData, a = !1;
for (var s in r) if (r[s].npcId == o) {
a = !0;
break;
}
a && t.DelegateModel.isWorkingOnKillEvil() && (i = !1);
i ? e() : d.default.show(n.getText("6000335"));
});
},
NpcToFuncType22: function(t) {
_.default.addDialogEvent(1002004, t, function() {
I.MessageCenter.dispatch(E.EvName.DART_CARD_END_FINISH);
});
},
NpcToFuncType23: function(t) {
0 == g.DartModel.getDartCardPathId() ? g.DartModel.startDartCardStory(t) : d.default.show(n.getText("904"));
},
NpcToFuncType24: function(t) {
this.showInstEntrUI(t);
},
NpcToFuncType29: function() {
var t = new Promise(function(t, e) {
l.default.prefabs.load("shopUI/FashionShopUI", cc.Prefab, function(o, i) {
o ? e(o.stack) : t(i);
});
}), e = new Promise(function(t, e) {
l.default.prefabs.load("comUI/ShopBgUI", cc.Prefab, function(o, i) {
o ? e(o.stack) : t(i);
});
});
Promise.all([ t, e ]).then(function(t) {
var e = i(t, 2), o = (e[0], e[1]), n = cc.instantiate(o);
f.PopUpMgr.addPopUp(n, k.LayerMgr.popUpLayer);
n.addComponent("FashionShopMainUI").showFashionShop();
});
},
NpcToFuncType32: function(t) {
u.FindGirlModel.setWhoringLogic(t);
},
NpcToFuncType37: function() {},
NpcToFuncType39: function(t) {
_.default.addDialogEvent(213, t, function() {
var e = r.getItem(t, "npc"), o = {
npcSceneID: 1,
npcID: t,
npcData: e
};
M.BattleMgr.startNpcFight(o).then(function(t) {
var e = t.win;
I.MessageCenter.dispatch(E.EvName.DELETE_ROBBER_EVENT);
e ? I.MessageCenter.dispatch(E.EvName.MOVE_WELCOME_TEAM) : l.default.prefabs.load("marrySystem/RobberyUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
f.PopUpMgr.addPopUp(o, k.LayerMgr.popUpLayer);
o.addComponent("RobberyUI");
});
});
});
},
NpcToFuncType44: function() {},
NpcToFuncType45: function() {
b.MarryModel.npcMarryState > 0 && l.default.prefabs.load("marrySystem/xiushu", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
f.PopUpMgr.addPopUp(o, k.LayerMgr.popUpLayer);
});
},
NpcToFuncType47: function() {},
NpcToFuncType53: function(t) {
D.HolidayActiveModel.reqAllActiveState(t.Task[0]);
},
NpcToFuncType56: function() {
p.TowerModel.reqOpenClimbingTower();
},
NpcToFuncType58: function() {
P.SnowManModel.reqSnowActive(1);
},
NpcToFuncType60: function(t) {
var e = r.getItem(p.TowerModel.randomEventId, "lh_event");
e && 9 == e.type && e.parameter.length > 1 && e.parameter[1] == t && p.TowerModel.openCollectNpcEvent();
},
NpcToFuncType63: function() {
this.enterElitCopy();
},
NpcToFuncType64: function(t, e) {
T.CopyFightModel.killMasterNpc.indexOf(t) < 0 && e();
},
NpcToFuncType65: function() {},
NpcToFuncType69: function(t) {
l.default.prefabs.load("fuben/TigerMachine", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
f.PopUpMgr.addPopUp(i, k.LayerMgr.popUpLayer);
i.addComponent("TigerMachine").setData(t);
});
},
NpcToFuncType70: function() {},
NpcToFuncType71: function() {
Promise.resolve().then(function() {
return t("../../../scripts3/model3/WishTreeModel");
}).then(function(t) {
t.WishTreeModel.reqWishAction();
});
},
NpcToFuncType72: function() {
Promise.resolve().then(function() {
return t("../../../scripts3/model3/WishTreeModel");
}).then(function(t) {
t.WishTreeModel.reqSeekSign();
});
},
NpcToFuncType74: function() {},
NpcToFuncType75: function() {},
NpcToFuncType77: function() {
l.default.prefabs.load("uispineAct/DDchoujiang", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
f.PopUpMgr.addPopUp(o, k.LayerMgr.popUpLayer);
o.addComponent("BaozouTurntable");
});
},
NpcToFuncType78: function() {},
NpcToFuncType80: function() {
y.RoleBaseInfo.finishTaskObj.hasOwnProperty(101070) ? Promise.resolve().then(function() {
return t("../../../scripts3/model3/MonopoModel");
}).then(function(t) {
t.MonopoModel.reqGetMonopoDatas();
}) : d.default.show(n.getText(5022));
},
NpcToFuncType81: function(t) {
R.HalloweenShopModel.reqExchangeItemDatas(t);
},
NpcToFuncType85: function() {
var t = r.getChiefDiscipleData(c.GSceneMgr.curSceneID);
v.SchoolModel.othenSchool = t.id;
v.SchoolModel.reqSchoolTask();
},
NpcToFuncType89: function() {
A.ChangeBirthModel.getCreateRoleAct();
},
NpcToFuncType97: function() {
Promise.resolve().then(function() {
return t("../../../scripts3/model3/DollModel");
}).then(function(t) {
t.DollModel.getUFOCatcherData();
});
},
NpcToFuncType98: function() {
N.InnManageModel.reqInnActive();
},
NpcToFuncType99: function(t) {
R.HalloweenShopModel.reqExchangeItemDatas(t);
},
NpcToFuncType114: function() {
var e = O.RoleOtherInfo.getActivityData(62);
if (0 == e) {
if (!y.RoleBaseInfo.finishTaskObj.hasOwnProperty("L1000")) {
d.default.show(n.getText("696"));
return;
}
l.default.prefabs.load("activeUI/warmUp/SelectSupportUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("SelectSupportUI");
f.PopUpMgr.addPopUp(o);
});
} else e > 0 ? B.HomeActiveModel.reqGetAllActivity(1023) : O.RoleOtherInfo.getActivityData(68) >= 0 && Promise.resolve().then(function() {
return t("../../../scripts3/model3/WarmUpModel");
}).then(function(t) {
t.WarmUpModel.reqGetCurSupportPrepareCamp(!0);
});
},
NpcToFuncType115: function() {
Promise.resolve().then(function() {
return t("../../../scripts3/model3/AdvancedTaskModel");
}).then(function(t) {
10 != y.RoleBaseInfo.goodEvilCamp && 11 != y.RoleBaseInfo.goodEvilCamp || t.AdvancedTaskModel.getData(!0);
});
},
showInstEntrUI: function(t) {
l.default.prefabs.load("fuben/InstEntrUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
f.PopUpMgr.addPopUp(i, k.LayerMgr.popUpLayer);
i.addComponent("InstEntrUI").setData({
npcID: t
});
});
},
enterElitCopy: function() {
var t = "shuoming";
5 == T.CopyFightModel.copyType && (t = "newshuoming");
l.default.prefabs.load("fuben/" + t, cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
f.PopUpMgr.addPopUp(o, k.LayerMgr.popUpLayer);
o.addComponent("CopyElitStart");
});
},
talkShowPopUI: function(t, e, o) {
l.default.prefabs.load("checkNpc/ChatOrCheckNpc", cc.Prefab, function(i, n) {
var r = cc.instantiate(n);
f.PopUpMgr.addPopUp(r, k.LayerMgr.popUpLayer, 2, !0, 1);
r.addComponent("ChatOrCheckNpc").setShowStringFun(t, e, o);
});
}
};
cc._RF.pop();
}, {
"../../../scripts3/mgrs3/RogueMgr": void 0,
"../../../scripts3/model3/AdvancedTaskModel": void 0,
"../../../scripts3/model3/AnniversaryModel": void 0,
"../../../scripts3/model3/CopyModelEx": void 0,
"../../../scripts3/model3/DelegateModel": void 0,
"../../../scripts3/model3/DollModel": void 0,
"../../../scripts3/model3/MonopoModel": void 0,
"../../../scripts3/model3/PlantTreeModel": void 0,
"../../../scripts3/model3/RogueModel": void 0,
"../../../scripts3/model3/StatueModel": void 0,
"../../../scripts3/model3/WarmUpModel": void 0,
"../../../scripts3/model3/WishTreeModel": void 0,
"../../core/events/MessageCenter": "MessageCenter",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/uicomponents/Alert": "Alert",
"../../mgrs/BattleMgr": "BattleMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/GSceneMgr": "GSceneMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"../../mgrs/LocalStorageMgr": "LocalStorageMgr",
"../../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../../models/ChangeBirthModel": "ChangeBirthModel",
"../../models/ColorVerModel": "ColorVerModel",
"../../models/CopyFightModel": "CopyFightModel",
"../../models/CopyTeamModel": "CopyTeamModel",
"../../models/DartModel": "DartModel",
"../../models/FindGirlModel": "FindGirlModel",
"../../models/FishingModel": "FishingModel",
"../../models/HalloweenShopModel": "HalloweenShopModel",
"../../models/HolidayActiveMoel": "HolidayActiveMoel",
"../../models/HomeActiveModel": "HomeActiveModel",
"../../models/InnManageModel": "InnManageModel",
"../../models/InventoryDB": "InventoryDB",
"../../models/MarryModel": "MarryModel",
"../../models/PackageModel": "PackageModel",
"../../models/RoleOtherInfo": "RoleOtherInfo",
"../../models/SchoolModel": "SchoolModel",
"../../models/SnowManModel": "SnowManModel",
"../../models/TaskSystemMgr": "TaskSystemMgr",
"../../models/TowerModel": "TowerModel",
"../../models/vos/PlayerInfo": "PlayerInfo",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../utils/EvName": "EvName"
} ],