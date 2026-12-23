ObjParseHelper: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "58e28RnYThImJFiTRIB2+BW", "ObjParseHelper");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ObjParseHelper = void 0;
var i = t("../../gameconfigs/CFMgr"), n = t("../../mgrs/LocalStorageMgr"), r = t("../../models/vos/RoleBaseInfo"), a = t("../maputils/MapUtils"), s = t("./NpcFactory"), l = t("../eventtriggers/EventTriggerFactory"), c = t("../../models/WorldBossModel"), p = t("../../models/DartModel"), h = t("../../models/InstDungeonModel"), u = t("../../models/TowerModel"), f = t("../../models/MarryModel"), d = t("../../mgrs/BundleMgr"), g = t("../../models/WedHouseModel"), m = t("../../models/HouseAdventModel"), y = t("../../models/TeamModel"), v = t("../../models/TaskModel"), _ = t("../../core/events/MessageCenter"), S = t("../../utils/EvName"), M = t("../../models/GuestModel"), I = t("../../models/CopyCollectModel"), E = t("../../utils/MadUtilsTS"), T = t("../../core/resmgr/ResMgr"), b = t("../../models/CopyFightModel"), C = t("../../utils/LayerMask"), A = t("../../models/ExploreEventModel"), k = t("../../models/BrushNpcModel"), N = t("../../models/SchoolSquareModel"), R = t("../../models/InnManageModel"), D = t("../../models/TianJiWuXingModel"), P = t("../../models/SnowManModel"), O = t("../../models/HalloweenModel"), B = t("../../models/RoleOtherInfo"), w = t("../../models/UserModel"), L = t("../../models/ActiveModel"), U = t("../../utils/SpineUtils"), x = t("../../models/PartnerModel"), F = function() {
function e() {}
e.prototype.parseObj = function(e, o) {
var n, l;
switch (o.type) {
case "boss":
c.WorldBossModel.bossPos = a.MapUtils.mapGameCoorConvert(o.x, o.y);
break;

case "snowman":
e.snowMan = s.NpcFactory.createSnowManNpc(o.name);
var y = a.MapUtils.mapGameCoorConvert(o.x, o.y);
e.snowMan.setPosition(y.x, y.y);
e.add2Scene(e.snowMan);
break;

case "stand":
N.SchoolSquareModel.standPos[o.name] = a.MapUtils.mapGameCoorConvert(o.x, o.y);
break;

case "dartCar":
if (p.DartModel.dartState) {
var v = s.NpcFactory.createSceneObj({
id: o.name
});
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
v.setPosition(cc.v3(n.x, n.y));
e.add2Scene(v);
var _ = a.MapUtils.gameCoor2Grid(n.x, n.y);
(l = e._grid.getNode(_.x, _.y)) && (l.walkable = !1);
e._currentSceneNpc[o.name] = v;
p.DartModel.setDartCardPox(o);
p.DartModel.addDartCartNpc(v);
} else p.DartModel.setDartCardPox(o);
break;

case "gearNPC":
var S = this.setRandNpcData(o, e);
if (S) {
a.MapUtils.saveSpecialNpcData(o, S, e._moveNpcInfo);
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
S.setPosition(cc.v3(n.x, n.y));
var T = a.MapUtils.gameCoor2Grid(S.position.x, S.position.y);
(l = e._grid.getNode(T.x, T.y)) && (l.walkable = !1);
e.add2Scene(S);
e.elitSceneNpc[o.name] = S;
e._currentSceneNpc[o.name] = S;
S.active = !1;
b.CopyFightModel.related13GearId(parseInt(o.name)) > 0 && (S.active = b.CopyFightModel.showNpcArr.indexOf(parseInt(o.name)) >= 0);
}
break;

case "npc":
var F = this.setRandNpcData(o, e);
if (F) {
a.MapUtils.saveSpecialNpcData(o, F, e._moveNpcInfo);
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
var H = i.getItem(o.name, "npc");
H && 95 == H.Type ? n = F.getComponent("NPC95").changePos(n) : F.setPosition(cc.v3(n.x, n.y));
var j = a.MapUtils.gameCoor2Grid(F.position.x, F.position.y);
(l = e._grid.getNode(j.x, j.y)) && (l.walkable = !1);
if (o.hasOwnProperty("properties") && o.properties.hasOwnProperty("pengzhuang")) {
for (var G = o.properties.pengzhuang.split("|"), q = 0; q < G.length; ++q) {
var V = G[q].split(",");
(l = e._grid.getNode(Number(V[0]), Number(V[1]))) && (l.walkable = !1);
}
e._moveNpcInfo[o.name].pzArr = G;
}
if (o.hasOwnProperty("properties") && o.properties.hasOwnProperty("pengzhuangid")) {
var W = o.properties.pengzhuangid, K = e._eventTriggers[W];
K && (K.enabled = !1);
for (var Y = K.getBoundingBox(), Q = a.MapUtils.gameCoor2Grid(Y.x, Y.y), J = a.MapUtils.gameCoor2Grid(Y.xMax, Y.yMax), z = Q.x; z <= J.x; ++z) for (var X = Q.y; X <= J.y; ++X) {
var Z = e._grid.getNode(z, X);
Z && (Z.walkable = !1);
}
}
if (H && 96 == H.Type) {
e.objectdownlayer.addChild(F);
e.wuXingGearNpc.push(F);
} else e.add2Scene(F);
if (!H || 95 != H.Type && 16 != H.Type) if (H && 47 == H.Type) {
var $ = o.properties.map;
h.InstDungeonModel.completeMap[$] && F.getComponent("Npc").changeRprsntn(o.properties.change);
} else if (H && 64 == H.Type) {
var tt = i.getItem(o.name, "elite_npc"), et = b.CopyFightModel.killMasterNpc;
if (tt.hasOwnProperty("copyconstantID") && 40037 == tt.copyconstantID) {
et.indexOf(parseInt(o.name)) >= 0 ? F.active = !0 : 1 == tt.appearstype && D.TianJiWuXingModel.checkEventType(tt.appears) ? F.active = !0 : 2 == tt.appearstype && D.TianJiWuXingModel.FiveLinesDiagramFinishedBossID > 0 ? F.active = !0 : F.active = !(tt.hasOwnProperty("invisible") && 1 == tt.invisible);
l.walkable = !F.active;
} else parseInt(tt.front) > 0 && et.indexOf(parseInt(tt.front)) < 0 ? F.active = !1 : F.active = !0;
Promise.resolve().then(function() {
return t("../../../scripts3/model3/BaguaModel");
}).then(function(t) {
var e = F.active && b.CopyFightModel.checkAppearCondition(o.name);
e && 3 == tt.appearstype && (e = t.BaguaModel.isActive());
F.active = e;
});
} else if (H && 90 == H.Type) {
l.walkable = !1;
var ot = i.getSectSeatData(o.name);
N.SchoolSquareModel.schoolNpcsPos[o.name] = cc.v3(n.x, n.y + ot.locate_up, 0);
} else H && 60 == H.Type && (e._collectNpc = F); else l.walkable = !F.active;
H && 1e3 == Math.ceil(H.ModelID) && (l.walkable = !0);
2024 == o.name && (e._transterNpc = F);
var it = F.getComponent("Npc");
it ? e._currentSceneNpc[it.getNpcID()] = F : e._currentSceneNpc[o.name] = F;
H && 64 == H.Type && (e.elitSceneNpc[o.name] = F);
H && 131 == H.Type && Promise.resolve().then(function() {
return t("../../../scripts3/model3/StatueModel");
}).then(function(t) {
F.active = t.StatueModel.isShow();
});
}
break;

case "trigger":
this.addTrigger(o, e);
break;

case "leaderboard":
var nt = s.NpcFactory.createSchoolLeaderBoardObj(o);
if (nt) {
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
nt.setPosition(n);
e.add2Scene(nt);
var rt = a.MapUtils.gameCoor2Grid(n.x, n.y);
(l = e._grid.getNode(rt.x, rt.y)) && (l.walkable = !1);
}
break;

case "leaderboard2":
var at = s.NpcFactory.createGoodEvilBoardNpc(o);
if (at) {
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
at.setPosition(n);
e.add2Scene(at);
var st = a.MapUtils.gameCoor2Grid(n.x, n.y);
(l = e._grid.getNode(st.x, st.y)) && (l.walkable = !1);
}
break;

case "seat":
var lt = M.GuestModel.getGuestMapNpc(o.name);
if (lt.hasOwnProperty("guestsid")) {
var ct = s.NpcFactory.createSeatNpc(o.name, lt);
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
ct.setPosition(n);
e.add2Scene(ct);
var pt = a.MapUtils.gameCoor2Grid(n.x, n.y);
(l = e._grid.getNode(pt.x, pt.y)) && (l.walkable = !1);
}
break;

case "wife":
var ht = f.MarryModel.getMarryNpcId();
if (ht > 0) {
var ut = s.NpcFactory.createWifeNpc(ht, {
picid: 1 == r.RoleBaseInfo.sexId ? 2205 : 2204
});
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
ut.setPosition(n);
e.add2Scene(ut);
var ft = a.MapUtils.gameCoor2Grid(n.x, n.y);
(l = e._grid.getNode(ft.x, ft.y)) && (l.walkable = !1);
}
break;

case "emcee":
var dt = s.NpcFactory.createEmceeNpc(o.name);
if (dt) {
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
dt.setPosition(cc.v3(n.x, n.y));
e.add2Scene(dt);
var gt = a.MapUtils.gameCoor2Grid(n.x, n.y);
(l = e._grid.getNode(gt.x, gt.y)) && (l.walkable = !1);
}
break;

case "spouse":
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
x.PartnerModel.recordSpousePos(e.id, n);
if (f.MarryModel.getMarryNpcId() > 0 && 0 == x.PartnerModel.checkMarryPartner() && (ut = s.NpcFactory.createHouseWifeNpc(o.name, o.properties))) {
ut.setPosition(n);
e.add2Scene(ut);
var mt = a.MapUtils.gameCoor2Grid(n.x, n.y);
(l = e._grid.getNode(mt.x, mt.y)) && (l.walkable = !1);
g.WedHouseModel.setWifeNpc(ut);
if (1 == m.HouseAdventModel.getEventTypeId()) {
ut.active = !1;
l.walkable = !0;
} else {
ut.active = !0;
l.walkable = !1;
}
}
break;

case "house":
var yt = s.NpcFactory.createHouseNpcObj();
if (yt) {
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
yt.setPosition(n);
e.add2Scene(yt);
var vt = a.MapUtils.gameCoor2Grid(n.x, n.y);
(l = e._grid.getNode(vt.x, vt.y)) && (l.walkable = !1);
}
break;

case "cangku":
var _t = s.NpcFactory.createWareHouseNpcObj(o.name);
if (_t) {
e._storageNpc = _t;
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
_t.setPosition(n);
e.add2Scene(_t);
var St = a.MapUtils.gameCoor2Grid(n.x, n.y);
(l = e._grid.getNode(St.x, St.y)) && (l.walkable = !1);
}
break;

case "chuang":
var Mt = s.NpcFactory.createBedNpcObj();
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
Mt.setPosition(n);
e.add2Scene(Mt);
e._bedNpc = Mt;
var It = a.MapUtils.gameCoor2Grid(n.x, n.y);
(l = e._grid.getNode(It.x, It.y)) && (l.walkable = !1);
break;

case "monster":
var Et = u.TowerModel.getCurMonsterObj();
if (Et && 0 == Et.s) {
var Tt = Et.id, bt = [ u.TowerModel.attriType, Et.l ];
if (parseInt(Tt) > 0 && (Dt = s.NpcFactory.createTowerMstNpcObj(Tt, bt))) {
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
Dt.setPosition(n);
e.add2Scene(Dt);
var Ct = Dt.getComponent("NormalNpc"), At = Ct._npcData;
At.AttributeType = bt[0];
At.hasOwnProperty("jineng") && At.jineng.length && (At.jineng[1] = bt[1]);
At.hasOwnProperty("qinggong") && At.qinggong.length && (At.qinggong[1] = bt[1]);
At.hasOwnProperty("neigong") && At.neigong.length && (At.neigong[1] = bt[1]);
Ct.setNpcData(At);
e.monsterNpc && e.removeFromScene(e.monsterNpc);
e.monsterNpc = Dt;
var kt = a.MapUtils.gameCoor2Grid(n.x, n.y);
(l = e._grid.getNode(kt.x, kt.y)) && (l.walkable = !1);
}
}
break;

case "elitemonster":
var Nt = u.TowerModel.elitMasterData;
if (Nt.length > 0) {
var Rt = Nt[0];
if (parseInt(Rt) > 0) {
var Dt = s.NpcFactory.createTowerColorMstNpcObj(Rt);
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
Dt.setPosition(n);
e.add2Scene(Dt);
e.monsterBossNpc && e.removeFromScene(e.monsterBossNpc);
e.monsterBossNpc = Dt;
var Pt = a.MapUtils.gameCoor2Grid(n.x, n.y);
(l = e._grid.getNode(Pt.x, Pt.y)) && (l.walkable = !1);
}
}
break;

case "eventnpc":
if (u.TowerModel.randomEventId > 0) {
var Ot = i.getItem(u.TowerModel.randomEventId, "lh_event");
if (11 == parseInt(o.name) && 11 == parseInt(Ot.type)) {
var Bt = s.NpcFactory.createTowerEventNpcObj();
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
Bt.setPosition(n);
e.add2Scene(Bt);
var wt = a.MapUtils.gameCoor2Grid(n.x, n.y);
(l = e._grid.getNode(wt.x, wt.y)) && (l.walkable = !1);
e.eventNpc = Bt;
} else if (11 != parseInt(o.name) && 11 != parseInt(Ot.type)) {
Bt = s.NpcFactory.createTowerEventNpcObj();
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
Bt.setPosition(n);
e.add2Scene(Bt);
var Lt = a.MapUtils.gameCoor2Grid(n.x, n.y);
(l = e._grid.getNode(Lt.x, Lt.y)) && (l.walkable = !1);
e.eventNpc = Bt;
}
} else if (4 == parseInt(o.name) && 0 == u.TowerModel.randomEventId && u.TowerModel.canActivateStatus) {
Bt = s.NpcFactory.createTowerEventNpcObj();
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
Bt.setPosition(n);
e.add2Scene(Bt);
var Ut = a.MapUtils.gameCoor2Grid(n.x, n.y);
(l = e._grid.getNode(Ut.x, Ut.y)) && (l.walkable = !1);
e.eventNpc = Bt;
}
break;

case "nextfloor":
var xt = u.TowerModel.getCurMonsterObj(), Ft = s.NpcFactory.createTowerFloorNpcObj(0), Ht = a.MapUtils.mapGameCoorConvert(o.x, o.y);
Ft.setPosition(Ht);
xt && 0 == xt.s ? Ft.active = !1 : Ft.active = !0;
e.add2Scene(Ft);
var jt = a.MapUtils.gameCoor2Grid(Ht.x, Ht.y);
(l = e._grid.getNode(jt.x, jt.y)) && (l.walkable = !0);
e.floorNpc = Ft;
break;

case "nextfloor2":
var Gt = s.NpcFactory.createTowerFloorNpcObj(1), qt = a.MapUtils.mapGameCoorConvert(o.x, o.y);
Gt.setPosition(qt);
e.add2Scene(Gt);
var Vt = a.MapUtils.gameCoor2Grid(qt.x, qt.y), Wt = e._grid.getNode(Vt.x, Vt.y);
Wt && (Wt.walkable = !1);
break;

case "garden":
var Kt = s.NpcFactory.createGardenNpcObj();
if (Kt) {
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
Kt.setPosition(n);
e.add2Scene(Kt);
var Yt = a.MapUtils.gameCoor2Grid(n.x, n.y);
(l = e._grid.getNode(Yt.x, Yt.y)) && (l.walkable = !1);
}
break;

case "admonster":
p.DartModel.addRobberNpc(e, o);
break;

case "summon":
var Qt = m.HouseAdventModel.getEventTypeId();
if (Qt > 0) {
var Jt = "summon" + Qt.toString();
if (o.name == Jt) {
var zt = E.MadUtilsTS.createRandomNpcData(10551), Xt = s.NpcFactory.createAdventNpc(zt);
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
Xt.setPosition(n);
e.add2Scene(Xt);
var Zt = a.MapUtils.gameCoor2Grid(n.x, n.y);
(l = e._grid.getNode(Zt.x, Zt.y)) && (l.walkable = !1);
g.WedHouseModel.setOtherNpc(Xt);
}
}
g.WedHouseModel.setAdventObj(o);
break;

case "child":
if (f.MarryModel.childData.hasOwnProperty("bornTime")) {
var $t = s.NpcFactory.createChildrenNpc(o.name);
if ($t) {
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
$t.setPosition(n);
e.add2Scene($t);
var te = a.MapUtils.gameCoor2Grid(n.x, n.y);
(l = e._grid.getNode(te.x, te.y)) && (l.walkable = !1);
g.WedHouseModel.setChildNpc($t);
}
}
g.WedHouseModel.setChildObjData(o);
break;

case "spring":
if (P.SnowManModel.activetimeList.includes(L.ActiveIDEnum.ExerciseBook)) {
e.firecracker = s.NpcFactory.createFirecrackerNPC(o.name);
y = a.MapUtils.mapGameCoorConvert(o.x, o.y);
e.firecracker.setPosition(y.x, y.y);
e.add2Scene(e.firecracker);
}
break;

case "checkpoint":
e.checkObject[o.name] = o;
if (b.CopyFightModel.getIsOrEnterCopyMap(Math.floor(o.name))) {
var ee = i.getItem(Math.floor(o.name), "checkpoint");
if (ee.activation.length > 1) {
var oe = s.NpcFactory.createCopyGearNpc(ee.activation);
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
oe.setPosition(cc.v3(n.x, n.y));
e.objectdownlayer.addChild(oe);
}
}
break;

case "machine":
P.SnowManModel.showActionNpc(e, o);
break;

case "taskpoint":
break;

case "boxnpc":
if (O.HalloweenModel.boxMap.hasOwnProperty(o.name) && 0 == O.HalloweenModel.boxMap[o.name].st) {
var ie = s.NpcFactory.createBoxNpc(o), ne = a.MapUtils.mapGameCoorConvert(o.x, o.y);
ie.setPosition(ne);
e.add2Scene(ie);
var re = a.MapUtils.gameCoor2Grid(ie.x, ie.y), ae = e._grid.getNode(re.x, re.y);
ae && (ae.walkable = !1);
e.treasureBox[o.name] = ie;
}
break;

case "showreward":
var se = s.NpcFactory.createTreasureTipNpc(o), le = a.MapUtils.mapGameCoorConvert(o.x, o.y);
se.setPosition(le);
e.add2Scene(se);
var ce = a.MapUtils.gameCoor2Grid(se.x, se.y), pe = e._grid.getNode(ce.x, ce.y);
pe && (pe.walkable = !1);
break;

case "eliteexit":
b.CopyFightModel.exitNpcObj = o;
var he = o.properties.gear, ue = o.properties.npcid;
if (0 == parseInt(he) && b.CopyFightModel.getOpenOverGearState(he, ue)) {
var fe = s.NpcFactory.createElitExitNpc(o);
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
fe.setPosition(cc.v3(n.x, n.y));
e.add2Scene(fe);
var de = a.MapUtils.gameCoor2Grid(n.x, n.y);
(l = e._grid.getNode(de.x, de.y)) && (l.walkable = !1);
}
break;

case "collect":
I.CopyCollectModel.addCopyCollectNpc(e, o);
break;

case "shijian":
var ge = parseInt(o.name);
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
var me = a.MapUtils.gameCoor2Grid(n.x, n.y);
if (l = e._grid.getNode(me.x, me.y)) if (A.ExploreEventModel.isMapHasExploredIds(e.id, ge)) e.setSceneExploreId(0, l.x, l.y); else {
e.setSceneExploreId(ge, l.x, l.y);
A.ExploreEventModel.addMapExploreId(e.id, ge);
}
break;

case "BrushNpc":
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
k.BrushNpcModel.addMapBrushNpcPos(e.id, o.name, cc.v2(n.x, n.y));
break;

case "jump":
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
var ye = (G = o.name.split("_"))[0], ve = G[1], _e = s.NpcFactory.createJumpPoint(n.x - o.width / 2, n.y - o.height / 2, o.width, o.height, ye, ve);
_e.setPosition(cc.v3(n.x, n.y));
e.add2Scene(_e);
e.jumpSceneData[ve] || (e.jumpSceneData[ve] = []);
_e.getComponent("JumpPoint").sceneIndexId = e.jumpSceneData[ve].length;
e.jumpSceneData[ve].push(_e);
break;

case "taskmist":
case "movemist":
G = o.name.split("_");
if (0 != parseInt(G[0]) && r.RoleBaseInfo.finishTaskObj && r.RoleBaseInfo.finishTaskObj.hasOwnProperty(parseInt(G[0]))) return;
var Se = s.NpcFactory.createMistNpc(G[0], G[1]);
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
Se.setPosition(cc.v3(n.x, n.y));
Se.getComponent("MistNpc").seRect(n.x - o.width / 2, n.y - o.height / 2, o.width, o.height);
Se.getComponent("MistNpc").sceneID = ++e._sceneIDIncr;
e.ceilinglayer.addChild(Se);
e.mistNpcs.push(Se);
if (0 != parseInt(G[0])) {
var Me = 0 == parseInt(G[1]) ? 2 : 4;
n = a.MapUtils.mapGameCoorConvert(o.x - o.width / 2, o.y - o.height / 2);
for (q = 0; q < Me; ++q) for (var Ie = 0; Ie < Me; ++Ie) {
var Ee = a.MapUtils.gameCoor2Grid(n.x + q, n.y + Ie);
if ((l = e._grid.getNode(Ee.x + q, Ee.y + Ie)) && l.walkable) {
l.walkable = !1;
Se.getComponent("MistNpc").gridNodes.push(l);
}
}
}
break;

case "randombox":
Promise.resolve().then(function() {
return t("../../../scripts3/model3/MapBoxModel");
}).then(function(t) {
var i = parseInt(o.name);
d.default.prefabs.load("MapBox", cc.Prefab, function(r, s) {
var c = cc.instantiate(s);
c.getComponent("MapBox").setMyData(i);
c.groupIndex = C.LayerMask.map;
if (c) {
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
c.setPosition(n);
c.active = t.MapBoxModel.showBoxs.includes(i);
e.add2Scene(c);
e.mapBoxs.push(c);
var p = a.MapUtils.gameCoor2Grid(n.x, n.y);
(l = e._grid.getNode(p.x, p.y)) && (l.walkable = !1);
}
});
});
break;

case "guest":
case "table":
case "eat":
var Te = cc.v2();
a.MapUtils.mapGameCoorConvert(o.x, o.y, Te);
R.InnManageModel.saveInnPoints(Te, o.type, o.name);
break;

case "helper":
this.checkButlerNpc(e, o);
break;

case "alertplayer":
if (B.RoleOtherInfo.onDuty) {
var be = s.NpcFactory.createAlertPlayer(parseInt(o.name), o.properties.mapNpcTalk.split(","));
E.MadUtilsTS.changeLayerFor(be, C.LayerMask.map);
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
be.setPosition(n);
e.add2Scene(be);
}
break;

case "rogueEx":
var Ce = s.NpcFactory.createFloorNpc(), Ae = a.MapUtils.mapGameCoorConvert(o.x, o.y);
Ce.setPosition(Ae);
e.add2Scene(Ce);
var ke = a.MapUtils.gameCoor2Grid(Ae.x, Ae.y);
(Ne = l = e._grid.getNode(ke.x, ke.y)) && (Ne.walkable = !1);
break;

case "rogueNPC":
Promise.resolve().then(function() {
return t("../../../scripts3/model3/RogueModel");
}).then(function(t) {
var i, n = t.RogueModel, r = parseInt(o.name);
if (1 == r) n.isPvP ? i = n.nextState ? s.NpcFactory.createRogueNpc(r) : n.getRoguePlayer(o.name) : n.nowTrunkData.n > 0 && (i = s.NpcFactory.createRogueNpc(r)); else {
var c = n.nowTrunkData.adv;
c && r - 2 < c.length && (i = s.NpcFactory.createRogueNpc(r));
n.setAdvPoint(r, cc.v2(o.x, o.y));
}
if (i) {
var p = i.getComponent("Npc");
p && (e._currentSceneNpc[p.getNpcID()] = i);
var h = a.MapUtils.mapGameCoorConvert(o.x, o.y);
i.setPosition(h);
e.add2Scene(i);
var u = a.MapUtils.gameCoor2Grid(h.x, h.y), f = l = e._grid.getNode(u.x, u.y);
f && (f.walkable = !1);
}
});
break;

case "roguegather":
(l = new cc.Node()).groupIndex = C.LayerMask.map;
l.addComponent("RogueGather").setMyData(e.rogueGathers.length);
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
l.setPosition(n);
l.active = !1;
e.add2Scene(l);
e.rogueGathers.push(l);
break;

case "rank":
var Ne, Re = w.UserModel.getRogueAvatar(), De = a.MapUtils.mapGameCoorConvert(o.x, o.y);
Re.getComponent("RogueAvatar").rank = o.name;
Re.setPosition(De);
e.add2Scene(Re);
e.addNpc2Group(Re, o.type, o.name);
ke = a.MapUtils.gameCoor2Grid(De.x, De.y);
(Ne = l = e._grid.getNode(ke.x, ke.y)) && (Ne.walkable = !1);
break;

case "hidden":
Promise.resolve().then(function() {
return t("../../../scripts3/model3/RogueModel");
}).then(function(t) {
(l = new cc.Node()).groupIndex = C.LayerMask.map;
l.active = t.RogueModel.hId > 0;
t.RogueModel.hiddenNpc = l.addComponent("HiddenNpc");
if (l.active) {
var r = i.getItem(t.RogueModel.hId, "rogue_hidden");
l.getComponent("HiddenNpc").setNpcID(r.npcid[0]);
}
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
l.setPosition(n);
e.add2Scene(l);
var s = a.MapUtils.gameCoor2Grid(n.x, n.y);
(l = e._grid.getNode(s.x, s.y)) && (l.walkable = !1);
});
break;

case "hiddenback":
Promise.resolve().then(function() {
return t("../../../scripts3/model3/RogueModel");
}).then(function(t) {
if (t.RogueModel.isHide && t.RogueModel.hId > 0) {
(l = new cc.Node()).groupIndex = C.LayerMask.map;
var r = i.getItem(t.RogueModel.hId, "rogue_hidden");
l.addComponent("HiddenBackNpc").setNpcID(r.npcid[1]);
l.active = 1 == r.back;
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
l.setPosition(n);
e.add2Scene(l);
var s = a.MapUtils.gameCoor2Grid(n.x, n.y);
(l = e._grid.getNode(s.x, s.y)) && (l.walkable = !1);
}
});
break;

case "tfboys":
case "role":
case "monster":
break;

case "insbox":
this.addExploreBox(e, o);
break;

case "diagrams":
if (o.properties.hasOwnProperty("statue")) Promise.resolve().then(function() {
return t("../../../scripts3/model3/StatueModel");
}).then(function(t) {
(l = new cc.Node()).groupIndex = C.LayerMask.map;
var i = l.addComponent("Statue"), r = o.properties.statue;
i.npcId = t.StatueModel.getNpcId(r);
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
l.setPosition(n);
e.add2Scene(l);
e.statues[i.npcId] = l;
i.setSprite();
l.active = t.StatueModel.isShow();
t.StatueModel.signPos(r, n.x, n.y);
}); else if (o.properties.hasOwnProperty("gear")) {
(l = new cc.Node()).groupIndex = C.LayerMask.map;
var Pe = l.addComponent("Bagua");
Pe.index = o.properties.gear - 1;
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
l.setPosition(n);
e.add2Scene(l);
Pe.setSprite();
}
break;

case "mapani":
var Oe = "ui/uiSpine/mapanimation/" + o.properties.name;
if (d.default.common.getInfoWithPath(Oe)) {
var Be = U.SpineUtils.addSpineNode(Oe, function(t) {
e.scheduleOnce(function() {
Be.active = !0;
t.setAnimation(0, o.properties.act, !1);
}, o.properties.reply);
t.setCompleteListener(function() {
e.scheduleOnce(function() {
t.setAnimation(0, o.properties.act, !1);
}, o.properties.reply);
});
});
Be.active = !1;
n = a.MapUtils.mapGameCoorConvert(o.x, o.y);
Be.setPosition(n);
Be.groupIndex = C.LayerMask.map;
e.ceilinglayer.addChild(Be);
}
}
};
e.prototype.addExploreBox = function(e, o) {
Promise.resolve().then(function() {
return t("../../../scripts3/model3/ExploreBoxModel");
}).then(function(t) {
d.default.prefabs.load("ExploreBox", cc.Prefab, function(i, n) {
var r = cc.instantiate(n);
if (r) {
var s = parseInt(o.name);
r.getComponent("ExploreBox").id = s;
r.groupIndex = C.LayerMask.map;
var c = a.MapUtils.mapGameCoorConvert(o.x, o.y);
r.setPosition(c);
e.add2Scene(r);
e.exploreBoxs.push(r);
t.ExploreBoxModel.showBox(r, s);
var p = a.MapUtils.gameCoor2Grid(c.x, c.y), h = e._grid.getNode(p.x, p.y);
h && (h.walkable = !1);
var u = l.EventTriggerFactory.getCustomETObj("insbox");
u.id = s;
u.width = 240;
u.height = 240;
u.name = "";
var f = r.x - u.width / 2, d = r.y - u.height / 2;
e.addCostumEventTrigger(f, d, u);
}
});
});
};
e.prototype.setRandNpcData = function(t, e) {
var o = null;
if (0 == t.name) {
var a = r.RoleBaseInfo.visitorTaskData;
if (a.hasOwnProperty(e.id)) {
var l = {
id: a[e.id].npcId,
mapID: e.id
};
(o = s.NpcFactory.createSceneObj(l)).getComponent("NormalNpc").updateNpcData(a[e.id].npcInfo);
e._randomNpc = o;
}
} else if (t.hasOwnProperty("properties")) switch (parseInt(t.properties.subtype)) {
case 2:
var c = t.name;
n.LocalStorageMgr.getItem("Legacy" + r.RoleBaseInfo.roleID) && (c = t.properties.image);
o = s.NpcFactory.createSceneObj({
id: c
});
break;

case 3:
for (var p = r.RoleBaseInfo.finishTaskObj, h = i.getItem(t.name, "npc").order, u = !1, f = 0; f < h.length; f++) {
var d = h[f], g = i.getItem(d, "action");
if (p.hasOwnProperty(d) && g) {
for (var m = g.atcion, y = g.npc, v = g.modle, _ = 0; _ < y.length; _++) if (t.name == y[_].toString()) {
if (2 == m[_]) {
o = s.NpcFactory.createSceneObj({
id: v[_]
});
e._moveNpcInfo[v[_]] = {
npc: o,
taskId: -1,
image: ""
};
t.name = v[_];
} else m[_];
u = !0;
break;
}
break;
}
}
u || (o = this.genNormalNpc(t, e));
break;

default:
o = this.genNormalNpc(t, e);
} else o = this.genNormalNpc(t, e);
return o;
};
e.prototype.genNormalNpc = function(t, e) {
if (t.hasOwnProperty("properties") && t.properties.hasOwnProperty("subtype")) {
if ("boss" == t.properties.subtype) {
e.bossData = t;
return null;
}
if ("normal" == t.properties.subtype) {
e.numNormalNpc++;
var o = s.NpcFactory.createSceneObj({
id: t.name
}), i = o.getComponent("Npc");
if (h.InstDungeonModel.killedNpcTmp[i.getNpcID()]) {
i.setDead();
i.isBoss || e.numNormalNpc--;
}
return o;
}
return s.NpcFactory.createSceneObj({
id: t.name
});
}
return s.NpcFactory.createSceneObj({
id: t.name
});
};
e.prototype.addTrigger = function(t, e) {
var o = a.MapUtils.mapGameCoorConvert(t.x, t.y);
if (i.getItem(e.id, "map").exit && ("portal" == t.properties.subtype || "rogueb" == t.properties.subtype || "portalAdventure" == t.properties.subtype)) {
var n = o.x + t.width / 2, r = o.y - 5, s = new cc.Node();
s.setPosition(n, r);
s.groupIndex = C.LayerMask.map;
E.MadUtilsTS.changeLayerFor(s, C.LayerMask.map);
e.ceilinglayer.addChild(s);
s.addComponent(cc.Sprite).spriteFrame = T.ResMgr.commonAtlas.getSpriteFrame("down_arrow");
var c = cc.tween().by(.5, {
position: cc.v3(0, 10, 0)
}), p = cc.tween().by(.5, {
position: cc.v3(0, -10, 0)
});
cc.tween(s).sequence(c, p).repeatForever().start();
}
var h = l.EventTriggerFactory.createTrigger(o.x, o.y - t.height, t);
if (h) {
if ("boss" == t.properties.type) {
h.enabled = !1;
e.portal = h;
} else h.enabled = !0;
e._eTriggerQuadTree.insert(h);
e._eventTriggers[h.id] = h;
}
if (h && "portal" == h.subtype) {
var u = h._name.split(":");
if (v.TaskModel.taskGuideJudge(parseInt(e.id), parseInt(u[0]))) {
n = o.x + t.width / 2 + 10, r = o.y + 45;
var f = v.TaskModel.task_Guide_tip();
f.setPosition(cc.v3(n, r));
f.groupIndex = C.LayerMask.map;
d.default.common.load("ui/task/taskguide", cc.SpriteFrame, function(t, e) {
if (t) cc.log(t); else {
e.addRef();
cc.isValid(f, !0) ? f.getComponent(cc.Sprite).spriteFrame = e : e.decRef();
}
});
e.ceilinglayer.addChild(f);
}
}
};
e.prototype.createBrushNpc = function(t) {
var e = new cc.Node();
e.groupIndex = C.LayerMask.map;
e.addComponent("BrushNpc").setNpcID(t);
return e;
};
e.prototype.createBoss = function(t) {
if (!E.MadUtilsTS.isNullObj(t.bossData)) {
var e = s.NpcFactory.createSceneObj({
id: t.bossData.name
});
e.setScale(1, 1, 1);
t.add2Scene(e);
e.getComponent("HumanNpc").isBoss = !0;
var o = a.MapUtils.mapGameCoorConvert(t.bossData.x, t.bossData.y);
e.setPosition(cc.v3(o.x, o.y));
t._currentSceneNpc[t.bossData.name] = e;
}
};
e.prototype.createDart = function(t) {
d.default.prefabs.load("Monster", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.groupIndex = C.LayerMask.map;
E.MadUtilsTS.changeLayerFor(i, C.LayerMask.map);
i.addComponent("Monster");
i.setPosition(cc.v3(p.DartModel.getBirthPox().x, p.DartModel.getBirthPox().y));
t.add2Scene(i);
t.dartCard = i;
});
};
e.prototype.createWelcomePlayer = function(t) {
d.default.prefabs.load("marrySystem/welcomeAct", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.groupIndex = C.LayerMask.map;
E.MadUtilsTS.changeLayerFor(i, C.LayerMask.map);
i.addComponent("WelcomePlayer");
i.addComponent("Runner");
var n = y.TeamModel.getMovePosition().x, r = y.TeamModel.getMovePosition().y;
i.setPosition(cc.v3(n, r));
t.add2Scene(i);
t.welcomeTeam = i;
_.MessageCenter.dispatch(S.EvName.MOVE_WELCOME_TEAM);
});
};
e.prototype.createPartnerNpc = function(t, e, o) {
var i = new cc.Node(), n = i.addComponent("PartnerNpc");
E.MadUtilsTS.changeLayerFor(i, C.LayerMask.map);
n.mapIndex = e;
n.partnerId = o;
n.setMount(t.player.getComponent("MountPlayer"));
t.partnerNpcs[e] = n;
t.add2Scene(i);
};
e.prototype.createPartnerAvatar = function(t, e, o) {
return w.UserModel.getPartnerNode(o).then(function(o) {
t.add2Scene(o);
E.MadUtilsTS.changeLayerFor(o, C.LayerMask.map);
var i = o.getComponent("PartnerAvatar");
i.mapIndex = e;
t.partnerNpcs[e] = i;
});
};
e.prototype.checkButlerNpc = function(e, o) {
var i = this;
f.MarryModel.houseMap.hasOwnProperty(e.id) && Promise.resolve().then(function() {
return t("../../../scripts3/mgrs3/DelegateMgr");
}).then(function(n) {
var r = n.DelegateMgr;
r.updateWorkData();
!r.isWorking && r.isBackPot && Promise.resolve().then(function() {
return t("../../../scripts3/model3/DelegateModel");
}).then(function(t) {
!r.isAward && t.DelegateModel.isAward() ? t.DelegateModel.checkCurScene(e.id) && i.createButlerNpc(e, o) : i.createButlerNpc(e, o);
});
});
};
e.prototype.createButlerNpc = function(e, o) {
Promise.resolve().then(function() {
return t("../../../scripts3/mgrs3/DelegateMgr");
}).then(function(t) {
var i = t.DelegateMgr, n = i.getButlerNode();
n.name = "Butler";
var r = a.MapUtils.mapGameCoorConvert(o.x, o.y);
n.setPosition(r.x, r.y);
i.butlerStartPos = n.getPosition();
e.add2Scene(n);
var s = n.getComponent("Butler");
n.getComponent("Runner").stop();
i.isAward ? s.changeState("stop") : s.changeState("end");
});
};
e.prototype.createGoodEvilTarget = function() {
Promise.resolve().then(function() {
return t("../../../scripts3/mgrs3/GoodEvilMgr");
}).then(function(t) {
t.GoodEvilMgr.createTarget();
});
};
return e;
}();
o.ObjParseHelper = new F();
cc._RF.pop();
}, {
"../../../scripts3/mgrs3/DelegateMgr": void 0,
"../../../scripts3/mgrs3/GoodEvilMgr": void 0,
"../../../scripts3/model3/BaguaModel": void 0,
"../../../scripts3/model3/DelegateModel": void 0,
"../../../scripts3/model3/ExploreBoxModel": void 0,
"../../../scripts3/model3/MapBoxModel": void 0,
"../../../scripts3/model3/RogueModel": void 0,
"../../../scripts3/model3/StatueModel": void 0,
"../../core/events/MessageCenter": "MessageCenter",
"../../core/resmgr/ResMgr": "ResMgr",
"../../gameconfigs/CFMgr": "CFMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/LocalStorageMgr": "LocalStorageMgr",
"../../models/ActiveModel": "ActiveModel",
"../../models/BrushNpcModel": "BrushNpcModel",
"../../models/CopyCollectModel": "CopyCollectModel",
"../../models/CopyFightModel": "CopyFightModel",
"../../models/DartModel": "DartModel",
"../../models/ExploreEventModel": "ExploreEventModel",
"../../models/GuestModel": "GuestModel",
"../../models/HalloweenModel": "HalloweenModel",
"../../models/HouseAdventModel": "HouseAdventModel",
"../../models/InnManageModel": "InnManageModel",
"../../models/InstDungeonModel": "InstDungeonModel",
"../../models/MarryModel": "MarryModel",
"../../models/PartnerModel": "PartnerModel",
"../../models/RoleOtherInfo": "RoleOtherInfo",
"../../models/SchoolSquareModel": "SchoolSquareModel",
"../../models/SnowManModel": "SnowManModel",
"../../models/TaskModel": "TaskModel",
"../../models/TeamModel": "TeamModel",
"../../models/TianJiWuXingModel": "TianJiWuXingModel",
"../../models/TowerModel": "TowerModel",
"../../models/UserModel": "UserModel",
"../../models/WedHouseModel": "WedHouseModel",
"../../models/WorldBossModel": "WorldBossModel",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../utils/EvName": "EvName",
"../../utils/LayerMask": "LayerMask",
"../../utils/MadUtilsTS": "MadUtilsTS",
"../../utils/SpineUtils": "SpineUtils",
"../eventtriggers/EventTriggerFactory": "EventTriggerFactory",
"../maputils/MapUtils": "MapUtils",
"./NpcFactory": "NpcFactory"
} ],