NpcFactory: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "81e56RuUeNOjrI3CI4vH6/6", "NpcFactory");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.NpcFactory = void 0;
var i = t("../../gameconfigs/CFMgr"), n = t("../../gameconfigs/AppData"), r = t("../../mgrs/BundleMgr"), a = t("../../mgrs/GSceneMgr"), s = t("../../mgrs/LoginMgr"), l = t("../../mgrs/TimeMgr"), c = t("../../models/ActiveModel"), p = t("../../models/CopyFightModel"), h = t("../../models/MarryHouseModel"), u = t("../../models/MarryModel"), f = t("../../models/MultiPlayerModel"), d = t("../../models/RoleOtherInfo"), g = t("../../models/vos/RoleBaseInfo"), m = t("../../utils/LayerMask"), y = t("../../utils/MadUtilsTS");
o.NpcFactory = {
endScale: 1,
createSceneObj: function(t) {
var e = new cc.Node();
e.groupIndex = m.LayerMask.map;
var o = null, r = i.getItem(t.id, "npc");
if ([ 5, 6, 7, 8, 9, 10, 13, 14, 16, 18, 19, 21, 22, 23, 24, 29, 32, 37, 39, 45, 47, 53, 56, 60, 63, 66, 68, 69, 71, 72, 73, 74, 75, 77, 78, 81, 85, 88, 89, 90, 92, 93, 97, 98, 99, 115, 118, 133 ].indexOf(parseInt(r.Type)) >= 0) o = e.addComponent("NormalNpc"); else if (15 == parseInt(r.Type)) {
var y = a.GSceneMgr.getCurSceneID(), v = u.MarryModel.houseMap;
h.MarryHouseModel.judgeHouseBuildMap(y) ? v.hasOwnProperty(y) && 1 == v[y] && (o = e.addComponent("NormalNpc")) : o = e.addComponent("NormalNpc");
} else if (17 == parseInt(r.Type)) {
var _ = a.GSceneMgr.getCurSceneID(), S = u.MarryModel.houseMap;
h.MarryHouseModel.judgeHouseBuildMap(_) ? S.hasOwnProperty(_) && 1 == S[_] && (o = e.addComponent("NormalNpc")) : o = e.addComponent("NormalNpc");
} else if (65 == parseInt(r.Type)) {
var M = i.getItem(t.id, "gear");
M && 1 == M.type1 && p.CopyFightModel.levelMap.indexOf(parseInt(t.id)) >= 0 ? cc.log("-----特殊写自动隐藏机关------") : o = e.addComponent("NPC65");
} else if (64 == parseInt(r.Type)) o = p.CopyFightModel.killMasterNpc.indexOf(parseInt(t.id)) < 0 && (13011 == parseInt(t.id) || 13814 == parseInt(t.id) || 13815 == parseInt(t.id)) ? e.addComponent("AreaMaster64") : e.addComponent("NPC64"); else if (91 == parseInt(r.Type)) o = e.addComponent("NPC91"); else if (94 == parseInt(r.Type)) o = e.addComponent("NPC94"); else if (95 == parseInt(r.Type)) o = e.addComponent("NPC95"); else if (96 == parseInt(r.Type)) o = e.addComponent("NPC96"); else if (101 == parseInt(r.Type) || 103 == parseInt(r.Type)) s.LoginMgr.isMiniIos(3) || (o = e.addComponent("WuLinAssemblyHost")); else if (104 == parseInt(r.Type)) o = e.addComponent("NPC104"); else if (105 == parseInt(r.Type)) {
if (!d.RoleOtherInfo.activityList || !d.RoleOtherInfo.activityList.includes(46)) return null;
o = e.addComponent("NormalNpc");
} else if (112 == parseInt(r.Type)) f.MultiPlayerModel.wulinMgr && 2 == f.MultiPlayerModel.wulinMgr.matchType && (o = e.addComponent("NormalNpc")); else if (80 == parseInt(r.Type)) d.RoleOtherInfo.activityList.indexOf(25) >= 0 && (o = e.addComponent("NormalNpc")).setNpcScale(1e3 / 667); else if (82 == parseInt(r.Type)) d.RoleOtherInfo.activityList.indexOf(1025) >= 0 && (o = e.addComponent("NormalNpc")); else if (83 == parseInt(r.Type)) o = e.addComponent("NPC83"); else if (114 == parseInt(r.Type)) (d.RoleOtherInfo.activityList.includes(62) || d.RoleOtherInfo.activityList.includes(68)) && (o = e.addComponent("NormalNpc")); else if (12508 == parseInt(t.id) || 12569 == parseInt(t.id)) d.RoleOtherInfo.activityList.includes(69) && (o = e.addComponent("HumanNpc")); else if (119 == parseInt(r.Type)) (o = e.addComponent("RogueNpc")).tag = 99; else if (125 == parseInt(r.Type)) c.ActiveModel.checkActive(73) && (o = e.addComponent("NormalNpc")); else if (126 == parseInt(r.Type)) l.TimeMgr.getSTimestamp() < 1e3 * d.RoleOtherInfo.mEndTime && (o = e.addComponent("Npc")); else if (127 == parseInt(r.Type)) {
if (("meple1402" == n.platfStr || "meple1401" == n.platfStr) && c.ActiveModel.checkActive(76) && g.RoleBaseInfo.exp < 15e4) {
var I = g.RoleBaseInfo.finishTaskObj;
I.hasOwnProperty(100950) || I.hasOwnProperty(102790) || (o = e.addComponent("NormalNpc"));
}
} else o = 131 == parseInt(r.Type) ? e.addComponent("StatueControl") : e.addComponent("HumanNpc");
if (o) {
o.setNpcID(t.id);
return e;
}
return null;
},
createGoodEvilNpc: function(t) {
var e = new cc.Node();
e.groupIndex = m.LayerMask.map;
var o = e.addComponent("GoodEvilNpc");
o.setNpcID(t);
var i = y.MadUtilsTS.createRandomNpcData(t);
o.updateNpcData(i);
return e;
},
createBedNpcObj: function() {
var t = new cc.Node();
t.groupIndex = m.LayerMask.map;
t.addComponent("IceBedNpc");
return t;
},
createWareHouseNpcObj: function(t) {
var e = new cc.Node();
e.groupIndex = m.LayerMask.map;
e.addComponent("WareHouseNpc").setNpcID(t);
return e;
},
createHouseNpcObj: function() {
var t = a.GSceneMgr.getCurSceneID();
if (u.MarryModel.houseMap.hasOwnProperty(t)) {
var e = new cc.Node();
e.groupIndex = m.LayerMask.map;
e.addComponent("BuildHouseNpc").setNpcID(u.MarryModel.houseMap[t]);
return e;
}
return null;
},
createGardenNpcObj: function() {
var t = a.GSceneMgr.getCurSceneID(), e = d.RoleOtherInfo.homeFarmId;
if (0 == e || e > 0 && e == u.MarryModel.getMarryHouseId(t)) {
var o = new cc.Node();
o.groupIndex = m.LayerMask.map;
o.addComponent("GradenNpc").setNpcID();
return o;
}
return null;
},
createTowerMstNpcObj: function(t) {
var e = new cc.Node();
e.groupIndex = m.LayerMask.map;
e.addComponent("NormalNpc").setNpcID(t);
return e;
},
createTowerEventNpcObj: function() {
var t = new cc.Node();
t.groupIndex = m.LayerMask.map;
t.addComponent("EventNpc");
return t;
},
createTowerFloorNpcObj: function(t) {
var e = new cc.Node();
e.groupIndex = m.LayerMask.map;
e.addComponent("FloorNpc").setNpcID(t);
return e;
},
createTowerColorMstNpcObj: function(t) {
var e = new cc.Node();
e.groupIndex = m.LayerMask.map;
e.addComponent("ColorMstNpc").setNpcID(t);
return e;
},
createDartRobberNpcObj: function(t) {
var e = new cc.Node();
e.groupIndex = m.LayerMask.map;
e.addComponent("DartRobberNpc").setNpcID(t);
return e;
},
createSchoolLeaderBoardObj: function(t) {
var e = new cc.Node();
e.groupIndex = m.LayerMask.map;
e.addComponent("LeaderBoardObj").setData(t.properties);
return e;
},
createGoodEvilBoardNpc: function(t) {
var e = new cc.Node();
e.groupIndex = m.LayerMask.map;
e.addComponent("GoodEvilBoardNpc").setData(t.properties);
return e;
},
createChildrenNpc: function(t) {
var e = new cc.Node();
e.groupIndex = m.LayerMask.map;
e.addComponent("ChildrenNpc").setNpcID(t);
return e;
},
createHouseWifeNpc: function(t, e) {
var o = new cc.Node();
o.groupIndex = m.LayerMask.map;
var i = o.addComponent("HouseWifeNpc");
i.setNpcID(t);
e && i.setOtherInfo(e);
return o;
},
createTreasureBoxNpc: function() {
var t = new cc.Node();
t.groupIndex = m.LayerMask.map;
t.addComponent("TreasureSO");
return t;
},
createEmceeNpc: function(t) {
var e = new cc.Node();
e.groupIndex = m.LayerMask.map;
e.addComponent("EmceeNpc").setNpcID(t);
return e;
},
createDeadNpc: function(t, e) {
var o = new cc.Node();
o.groupIndex = m.LayerMask.map;
o.addComponent("DeadNpc").setSex(t, e);
return o;
},
createSeatNpc: function(t, e) {
var o = new cc.Node();
o.groupIndex = m.LayerMask.map;
var i = o.addComponent("GuestNpc");
i.setNpcID(t);
i.setNpcData(e);
i.changeRprsntn(e.picid);
return o;
},
createWifeNpc: function(t, e) {
var o = new cc.Node();
o.groupIndex = m.LayerMask.map;
var i = o.addComponent("WifeNpc");
i.setNpcID(t);
i.setNpcData(e);
i.changeRprsntn(e.picid);
return o;
},
createCollectNpc: function(t, e) {
void 0 === e && (e = -1);
var o = new cc.Node();
o.groupIndex = m.LayerMask.map;
o.addComponent("CollectNpc").setData(t, e);
return o;
},
createElitExitNpc: function(t) {
var e = new cc.Node();
e.groupIndex = m.LayerMask.map;
e.addComponent("ElitExitNpc").setNpcData(t);
return e;
},
createAdventNpc: function(t) {
var e = new cc.Node();
e.groupIndex = m.LayerMask.map;
e.addComponent("AdventNpc").updateNpcData(t);
return e;
},
createCopyGearNpc: function(t) {
var e = new cc.Node();
e.groupIndex = m.LayerMask.map;
e.addComponent("CopyGearNpc").setPicData(t);
return e;
},
createMistNpc: function(t, e) {
var o = new cc.Node();
o.groupIndex = m.LayerMask.map;
o.addComponent("MistNpc").setTaskId(t, e);
return o;
},
createJumpPoint: function(t, e, o, i, n, r) {
var a = new cc.Node();
a.groupIndex = m.LayerMask.map;
var s = a.addComponent("JumpPoint");
s.seRect(t, e, o, i);
s.jumpId = n;
s.sceneJumpId = r;
return a;
},
createInnOrderGuest: function(t) {
var e = new cc.Node();
e.groupIndex = m.LayerMask.map;
e.addComponent("InnGuestNPC").setOrderID(t);
return e;
},
createMiniNPC: function(t) {
var e = new cc.Node();
e.setScale(.5 / this.endScale, .5 / this.endScale);
switch (i.getItem(t.id, "npc").Type) {
case 15:
var o = a.GSceneMgr.miniMapID, n = u.MarryModel.houseMap;
h.MarryHouseModel.judgeHouseBuildMap(o) ? n.hasOwnProperty(o) && 1 == n[o] ? e.addComponent("MiniNpc").setNpcID(t.id) : e = null : e.addComponent("MiniNpc").setNpcID(t.id);
break;

case 17:
var r = a.GSceneMgr.miniMapID, s = u.MarryModel.houseMap;
h.MarryHouseModel.judgeHouseBuildMap(r) ? s.hasOwnProperty(r) && 1 == s[r] ? e.addComponent("MiniNpc").setNpcID(t.id) : e = null : e.addComponent("MiniNpc").setNpcID(t.id);
break;

default:
e.addComponent("MiniNpc").setNpcID(t.id);
}
e && (e.groupIndex = m.LayerMask.default);
return e;
},
createSpecialMiniNPC: function(t) {
var e = new cc.Node();
e.addComponent("MiniNPCSpecial").setNpcID(t.id);
return e;
},
createFirecrackerNPC: function(t) {
var e = new cc.Node();
e.addComponent("Firecracker").setNpcID(t);
return e;
},
createFirecrackerBoxNpc: function(t) {
var e = new cc.Node();
e.addComponent("FirecrackerBox").setNpcID(t);
return e;
},
createTransferNpc: function(t) {
var e = new cc.Node();
e.groupIndex = m.LayerMask.map;
e.addComponent("TransferNpc").setNpcData(t);
return e;
},
createBoxNpc: function(t) {
var e = new cc.Node();
e.groupIndex = m.LayerMask.map;
e.addComponent("BoxNpc").setNpcData(t);
return e;
},
createTreasureTipNpc: function() {
var t = new cc.Node();
t.groupIndex = m.LayerMask.map;
t.addComponent("TreasureTipNpc");
return t;
},
createSnowManNpc: function(t) {
var e = new cc.Node();
e.addComponent("SnowManNpc").setNpcID(t);
return e;
},
createAlertPlayer: function(t, e) {
var o = r.default.prefabs.get("Player", cc.Prefab), i = cc.instantiate(o), n = i.addComponent("AlertPlayerAvatar");
n.registerSpotId(t);
n.setTalkData(e);
i.addComponent("PlayerBubble");
return i;
},
createFloorNpc: function(t) {
void 0 === t && (t = 0);
var e = new cc.Node();
e.addComponent("RogueFloorNpc").setNpcID(t);
e.groupIndex = m.LayerMask.map;
return e;
},
createRogueNpc: function(t) {
var e = new cc.Node();
e.addComponent("RogueNpc").initNpcData(t);
e.groupIndex = m.LayerMask.map;
return e;
}
};
cc._RF.pop();
}, {
"../../gameconfigs/AppData": "AppData",
"../../gameconfigs/CFMgr": "CFMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/GSceneMgr": "GSceneMgr",
"../../mgrs/LoginMgr": "LoginMgr",
"../../mgrs/TimeMgr": "TimeMgr",
"../../models/ActiveModel": "ActiveModel",
"../../models/CopyFightModel": "CopyFightModel",
"../../models/MarryHouseModel": "MarryHouseModel",
"../../models/MarryModel": "MarryModel",
"../../models/MultiPlayerModel": "MultiPlayerModel",
"../../models/RoleOtherInfo": "RoleOtherInfo",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../utils/LayerMask": "LayerMask",
"../../utils/MadUtilsTS": "MadUtilsTS"
} ],