MiniMapMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1b9d3mMzeBDD5XgAKSpgHFT", "MiniMapMgr");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MiniMapMgr = void 0;
var i = t("../../gameconfigs/LangMgr"), n = t("../../gamescenes/helpers/NpcFactory"), r = t("../../models/WorldBossModel"), a = t("../../models/InstDungeonModel"), s = t("../../models/TowerModel"), l = t("../../models/vos/RoleBaseInfo"), c = t("../../models/MarryModel"), p = t("../../mgrs/GSceneMgr"), h = t("../../models/MarryHouseModel"), u = t("../../mgrs/BundleMgr"), f = t("../../gamescenes/maputils/MapUtils"), d = t("../../core/events/MessageCenter"), g = t("../../utils/EvName"), m = t("../../models/WedHouseModel"), y = t("../../models/HouseAdventModel"), v = t("../../utils/LayerMask"), _ = t("../../models/CopyFightModel"), S = t("../../mgrs/LoginMgr"), M = t("../../models/BrushNpcModel"), I = t("../../gameconfigs/AppData"), E = t("../../gameconfigs/CFMgr"), T = t("../../mgrs/TimeMgr"), b = t("../../models/ActiveModel"), C = t("../../models/MultiPlayerModel"), A = t("../../models/RoleOtherInfo"), k = t("../../models/PartnerModel"), N = function() {
function t() {
this.mapBrushNpcData = {};
this.nowMapId = 0;
this.endScale = 0;
this.hidedTrigger = [ "1010:1100", "1154:1151", "1156:1155", "1167:1162", "1175:1076", "1177:1176", "1178:1176", "1095:1030", "2025:1030", "2038:2036", "2097:2096", "2098:2097", "2133:1166", "2134:1166", "1176:1175", "2141:2140" ];
}
t.prototype.parseObj = function(t, e, o) {
this.endScale = o;
switch (e.type) {
case "boss":
r.WorldBossModel.bossPos = t.mapGameCoorConvert(e.x, e.y);
break;

case "snowman":
case "dartCar":
break;

case "npc":
var i = this.setRandNpcData(e, t);
if (i) {
f.MapUtils.saveSpecialNpcData(e, i, t._moveNpcInfo);
i.setScale(.5 / this.endScale, .5 / this.endScale);
var l = t.mapGameCoorConvert(e.x, e.y);
i.setPosition(cc.v3(l.x, l.y));
t.add2Scene(i);
var p = t.gameCoor2Grid(i.position.x, i.position.y), h = t._grid.getNode(p.x, p.y);
h && (h.walkable = !1);
var u = E.getItem(e.name, "npc");
if (u && 47 == u.Type) {
var d = e.properties.map;
a.InstDungeonModel.completeMap[d] && i.getComponent("Npc").changeRprsntn(e.properties.change);
} else if (u && 64 == u.Type) {
var g = E.getItem(e.name, "elite_npc"), S = _.CopyFightModel.killMasterNpc;
parseInt(g.front) > 0 && S.indexOf(parseInt(g.front)) < 0 ? i.active = !1 : i.active = !0;
}
u && 1e3 == Math.ceil(u.ModelID) && (h.walkable = !0);
2024 == e.name && (t._transterNpc = i);
var M = i.getComponent("Npc");
M ? t._currentSceneNpc[M.getNpcID()] = i : t._currentSceneNpc[e.name] = i;
u && 64 == u.Type && (t.elitSceneNpc[e.name] = i);
}
break;

case "trigger":
-1 == this.hidedTrigger.indexOf(e.name) && this.addTrigger(e, t, o);
break;

case "spawn":
break;

case "leaderboard":
var I = n.NpcFactory.createSchoolLeaderBoardObj(e);
if (I) {
var T = t.mapGameCoorConvert(e.x, e.y);
I.setPosition(T);
t.add2Scene(I);
var b = t.gameCoor2Grid(T.x, T.y), C = t._grid.getNode(b.x, b.y);
C && (C.walkable = !1);
}
break;

case "cangku":
var A = n.NpcFactory.createWareHouseNpcObj(e.name);
if (A) {
t._storageNpc = A;
var N = t.mapGameCoorConvert(e.x, e.y);
A.setPosition(N);
t.add2Scene(A);
var R = t.gameCoor2Grid(N.x, N.y), D = t._grid.getNode(R.x, R.y);
D && (D.walkable = !1);
}
break;

case "chuang":
var P = n.NpcFactory.createBedNpcObj(), O = t.mapGameCoorConvert(e.x, e.y);
P.setPosition(O.x, O.y);
t.add2Scene(P);
t._bedNpc = P;
var B = t.gameCoor2Grid(P.position.x, P.position.y), w = t._grid.getNode(B.x, B.y);
w && (w.walkable = !1);
break;

case "spouse":
if (c.MarryModel.getMarryNpcId() > 0 && k.PartnerModel.checkMarryPartner()) {
var L = n.NpcFactory.createHouseWifeNpc(e.name);
if (L) {
var U = t.mapGameCoorConvert(e.x, e.y);
L.setPosition(U);
t.add2Scene(L);
var x = t.gameCoor2Grid(U.x, U.y), F = t._grid.getNode(x.x, x.y);
F && (F.walkable = !1);
m.WedHouseModel.setWifeNpc(L);
if (1 == y.HouseAdventModel.getEventTypeId()) {
L.active = !1;
F.walkable = !0;
} else {
L.active = !0;
F.walkable = !1;
}
}
}
break;

case "house":
var H = n.NpcFactory.createHouseNpcObj();
if (H) {
var j = t.mapGameCoorConvert(e.x, e.y);
H.setPosition(j.x, j.y);
t.add2Scene(H);
var G = t.gameCoor2Grid(H.position.x, H.position.y), q = t._grid.getNode(G.x, G.y);
q && (q.walkable = !1);
}
break;

case "monster":
var V = s.TowerModel.getCurMonsterObj();
if (V && 0 == V.s) {
var W = V.id, K = [ s.TowerModel.attriType, V.l ];
if (parseInt(W) > 0 && (Z = n.NpcFactory.createTowerMstNpcObj(W, K))) {
var Y = t.mapGameCoorConvert(e.x, e.y);
Z.setPosition(Y.x, Y.y);
t.add2Scene(Z);
var Q = t.gameCoor2Grid(Y.x, Y.y), J = t._grid.getNode(Q.x, Q.y);
J && (J.walkable = !1);
t.monsterNpc = Z;
}
}
break;

case "elitemonster":
var z = s.TowerModel.elitMasterData;
if (z.length > 0) {
var X = z[0];
if (parseInt(X) > 0) {
var Z = n.NpcFactory.createTowerColorMstNpcObj(X), $ = t.mapGameCoorConvert(e.x, e.y);
Z.setPosition($);
t.add2Scene(Z);
var tt = t.gameCoor2Grid($.x, $.y), et = t._grid.getNode(tt.x, tt.y);
et && (et.walkable = !1);
t.monsterNpc = Z;
}
}
break;

case "eventnpc":
if (s.TowerModel.randomEventId > 0) {
var ot = E.getItem(s.TowerModel.randomEventId, "lh_event");
if (11 == parseInt(e.name) && 11 == parseInt(ot.type)) {
var it = n.NpcFactory.createTowerEventNpcObj(), nt = t.mapGameCoorConvert(e.x, e.y);
it.setPosition(nt);
t.add2Scene(it);
var rt = t.gameCoor2Grid(nt.x, nt.y), at = t._grid.getNode(rt.x, rt.y);
at && (at.walkable = !1);
t.eventNpc = it;
} else if (11 != parseInt(e.name) && 11 != parseInt(ot.type)) {
it = n.NpcFactory.createTowerEventNpcObj();
var st = t.mapGameCoorConvert(e.x, e.y);
it.setPosition(st);
t.add2Scene(it);
var lt = t.gameCoor2Grid(st.x, st.y), ct = t._grid.getNode(lt.x, lt.y);
ct && (ct.walkable = !1);
t.eventNpc = it;
}
} else if (4 == parseInt(e.name) && 0 == s.TowerModel.randomEventId && s.TowerModel.canActivateStatus) {
it = n.NpcFactory.createTowerEventNpcObj();
var pt = t.mapGameCoorConvert(e.x, e.y);
it.setPosition(pt);
t.add2Scene(it);
var ht = t.gameCoor2Grid(pt.x, pt.y), ut = t._grid.getNode(ht.x, ht.y);
ut && (ut.walkable = !1);
t.eventNpc = it;
}
break;

case "nextfloor":
var ft = s.TowerModel.getCurMonsterObj(), dt = n.NpcFactory.createTowerFloorNpcObj(0), gt = t.mapGameCoorConvert(e.x, e.y);
dt.setPosition(gt);
ft && 0 == ft.s ? dt.active = !1 : dt.active = !0;
t.add2Scene(dt);
var mt = t.gameCoor2Grid(gt.x, gt.y), yt = t._grid.getNode(mt.x, mt.y);
yt && (yt.walkable = !0);
t.floorNpc = dt;
break;

case "nextfloor2":
var vt = n.NpcFactory.createTowerFloorNpcObj(1), _t = t.mapGameCoorConvert(e.x, e.y);
vt.setPosition(_t);
t.add2Scene(vt);
var St = t.gameCoor2Grid(_t.x, _t.y), Mt = t._grid.getNode(St.x, St.y);
Mt && (Mt.walkable = !1);
break;

case "garden":
var It = n.NpcFactory.createGardenNpcObj();
if (It) {
It.groupIndex = v.LayerMask.default;
var Et = t.mapGameCoorConvert(e.x, e.y);
It.setPosition(Et);
t.add2Scene(It);
var Tt = t.gameCoor2Grid(Et.x, Et.y), bt = t._grid.getNode(Tt.x, Tt.y);
bt && (bt.walkable = !1);
}
break;

case "admonster":
break;

case "BrushNpc":
O = t.mapGameCoorConvert(e.x, e.y);
this.addMapBrushNpcPos(t.id, e.name, cc.v2(O.x, O.y));
}
};
t.prototype.setRandNpcData = function(t, e) {
var o = null;
if (0 == t.name) {
var i = l.RoleBaseInfo.visitorTaskData;
if (i.hasOwnProperty(e.id)) {
var r = {
id: i[e.id].npcId,
mapID: e.id
};
o = this.createMiniNPC(r);
e._randomNpc = o;
}
} else if (t.hasOwnProperty("properties")) switch (parseInt(t.properties.subtype)) {
case 2:
var a = t.name;
a = cc.sys.localStorage.getItem("Legacy" + l.RoleBaseInfo.roleID) ? t.properties.image : t.name;
o = this.createMiniNPC({
id: a
});
break;

case 3:
for (var s = l.RoleBaseInfo.finishTaskObj, c = E.getItem(t.name, "npc"), p = c.order, h = !1, u = 0; u < p.length; u++) {
var f = p[u], d = E.getItem(f, "action");
if (s.hasOwnProperty(f) && d) {
for (var g = d.atcion, m = d.npc, y = d.modle, v = 0; v < m.length; v++) if (t.name == m[v]) {
if (2 == g[v]) {
if (2015 == E.getItem(y[v], "npc").ModelID) o = n.NpcFactory.createSpecialMiniNPC({
id: y[v]
}); else {
o = this.createMiniNPC({
id: y[v]
});
e._moveNpcInfo[y[v]] = {
npc: o,
taskId: -1,
image: ""
};
}
t.name = y[v];
} else g[v];
h = !0;
break;
}
break;
}
}
h || (16 == c.Type ? (o = n.NpcFactory.createSpecialMiniNPC({
id: t.name
})).getComponent("MiniNPCSpecial").setNpcScale(.63) : o = this.genNormalNpc(t, e));
break;

default:
o = this.genNormalNpc(t, e);
} else o = this.genNormalNpc(t, e);
return o;
};
t.prototype.genNormalNpc = function(t, e) {
if (t.hasOwnProperty("properties") && t.properties.hasOwnProperty("subtype")) {
if ("boss" == t.properties.subtype) {
e.bossData = t;
return null;
}
if ("normal" == t.properties.subtype) {
e.numNormalNpc++;
return this.createMiniNPC({
id: t.name
});
}
return this.createMiniNPC({
id: t.name
});
}
return this.createMiniNPC({
id: t.name
});
};
t.prototype.addTrigger = function(t, e, o) {
var n = e.mapGameCoorConvert(t.x, t.y), r = t.name.split(":")[0], a = E.getItem(r, "map");
if (a) {
if (S.LoginMgr.judgeLangEn()) {
var s = u.default.prefabs.get("map/shuntianfu"), l = cc.instantiate(s);
e.ceilinglayer.addChild(l);
l.setPosition(n.x + t.width / 2 + 50, n.y - 80);
l.setScale(1.2 / o, .9 / o);
l.addComponent("Shuntianfu").setData(i.getText(a.Name));
} else {
var c = new cc.Node();
c.setPosition(n.x + t.width / 2 + 50, n.y - 80);
u.default.common.load("ui/other/mapnbg", cc.SpriteFrame, function(t, e) {
c.addComponent(cc.Sprite).spriteFrame = e;
});
c.setAnchorPoint(.5, .5);
c.setScale(1.2 / o, .9 / o);
e.ceilinglayer.addChild(c);
var p = new cc.Node();
p.setAnchorPoint(.5, .5);
p.setPosition(n.x + t.width / 2, n.y - 80 - 25);
p.setScale(1 / o, 1 / o);
e.ceilinglayer.addChild(p);
var h = new cc.Node(), f = h.addComponent(cc.Label);
f.string = i.getText(a.Name);
f.fontSize = 22;
p.addChild(h);
}
if (1e3 != r && 5e3 != r) {
var m = new cc.Node();
m.tag1 = r;
m.setPosition(n.x + t.width / 2 + 30, n.y - 80);
m.setAnchorPoint(.5, .5);
m.setContentSize(425 / 3, 66.5);
m.setScale(.5 / o, .4 / o);
m.on(cc.Node.EventType.TOUCH_END, function(t) {
t.stopPropagation();
var e = t.currentTarget.tag1;
d.MessageCenter.dispatch(g.EvName.OPEN_SMALL_MAP, e);
});
e.ceilinglayer.addChild(m);
}
}
};
t.prototype.toNextMap = function(t, e) {
d.MessageCenter.dispatch(g.EvName.OPEN_SMALL_MAP, e);
};
t.prototype.createEasyNpc = function(t) {
var e = new cc.Node();
e.setScale(.5 / this.endScale, .5 / this.endScale);
e.addComponent("MiniNpc").setNpcID(t);
return e;
};
t.prototype.createBoss = function(t) {
if (t.bossData) {
var e = this.createMiniNPC({
id: t.bossData.name
});
if (e) {
e.setScale(1, 1);
t.add2Scene(e);
e.getComponent("HumanNpc").isBoss = !0;
var o = t.mapGameCoorConvert(t.bossData.x, t.bossData.y);
e.setPosition(o.x, o.y);
t._currentSceneNpc[t.bossData.name] = e;
}
}
};
t.prototype.createMiniNPC = function(t) {
var e = new cc.Node(), o = null;
e.setScale(.5 / this.endScale, .5 / this.endScale);
var i = E.getItem(t.id, "npc");
if (15 == parseInt(i.Type)) {
var n = p.GSceneMgr.getCurSceneID(), r = c.MarryModel.houseMap;
h.MarryHouseModel.judgeHouseBuildMap(n) ? r.hasOwnProperty(n) && 1 == r[n] && (o = e.addComponent("MiniNpc")) : o = e.addComponent("MiniNpc");
} else if (17 == parseInt(i.Type)) {
var a = p.GSceneMgr.getCurSceneID(), s = c.MarryModel.houseMap;
h.MarryHouseModel.judgeHouseBuildMap(a) ? s.hasOwnProperty(a) && 1 == s[a] && (o = e.addComponent("MiniNpc")) : o = e.addComponent("MiniNpc");
} else if (101 == parseInt(i.Type) || 103 == parseInt(i.Type)) S.LoginMgr.isMiniIos(3) || (o = e.addComponent("MiniNpc")); else if (105 == parseInt(i.Type)) A.RoleOtherInfo.activityList && A.RoleOtherInfo.activityList.includes(46) && (o = e.addComponent("MiniNpc")); else if (112 == parseInt(i.Type)) C.MultiPlayerModel.wulinMgr && 2 == C.MultiPlayerModel.wulinMgr.matchType && (o = e.addComponent("MiniNpc")); else if (80 == parseInt(i.Type)) A.RoleOtherInfo.activityList.indexOf(25) >= 0 && (o = e.addComponent("MiniNpc")).setNpcScale(1e3 / 667); else if (82 == parseInt(i.Type)) A.RoleOtherInfo.activityList.indexOf(1025) >= 0 && (o = e.addComponent("MiniNpc")); else if (114 == parseInt(i.Type)) (A.RoleOtherInfo.activityList.includes(62) || A.RoleOtherInfo.activityList.includes(68)) && (o = e.addComponent("MiniNpc")); else if (12508 == parseInt(t.id) || 12569 == parseInt(t.id)) A.RoleOtherInfo.activityList.includes(69) && (o = e.addComponent("MiniNpc")); else if (125 == parseInt(i.Type)) b.ActiveModel.checkActive(73) && (o = e.addComponent("MiniNpc")); else if (126 == parseInt(i.Type)) T.TimeMgr.getSTimestamp() < 1e3 * A.RoleOtherInfo.mEndTime && (o = e.addComponent("MiniNpc")); else if (127 == parseInt(i.Type)) {
if (("meple1402" == I.platfStr || "meple1401" == I.platfStr) && b.ActiveModel.checkActive(76) && l.RoleBaseInfo.exp < 15e4) {
var u = l.RoleBaseInfo.finishTaskObj;
u.hasOwnProperty(100950) || u.hasOwnProperty(102790) || (o = e.addComponent("NormalNpc"));
}
} else o = e.addComponent("MiniNpc");
if (o) {
o.setNpcID(t.id);
e && (e.groupIndex = v.LayerMask.default);
return e;
}
return null;
};
t.prototype.changeMap = function() {
if (this.nowMapId != p.GSceneMgr.getCurSceneID()) {
this.mapBrushNpcData = {};
this.nowMapId = p.GSceneMgr.getCurSceneID();
}
return M.BrushNpcModel.getEvts(this.nowMapId);
};
t.prototype.checkNpcId = function(t, e) {
for (var o in this.mapBrushNpcData) {
var i = this.mapBrushNpcData[o].npcData;
if (i) for (var n = 0; n < i.length; ++n) if (i[n].npcId == e) return !0;
}
return !1;
};
t.prototype.addBrushNpc = function(t, e, o) {
this.mapBrushNpcData[t] && this.mapBrushNpcData[t].npcData.push({
sceneID: e,
npcId: o
});
};
t.prototype.getBrushNpcNum = function(t, e) {
var o = null;
for (var i in this.mapBrushNpcData) {
var n = this.mapBrushNpcData[i].npcData;
if (n) for (var r = 0; r < n.length; ++r) if (n[r].npcId == e) {
o = i;
break;
}
}
return this.mapBrushNpcData[o ? t : o] ? this.mapBrushNpcData[o ? t : o].npcData.length : 0;
};
t.prototype.getBrushNpcBrushID = function(t, e) {
for (var o in this.mapBrushNpcData) {
var i = this.mapBrushNpcData[o].npcData;
if (i) for (var n = 0; n < i.length; ++n) if (i[n].npcId == e) return o;
}
return null;
};
t.prototype.getBrushNpcSceneID = function(t, e) {
for (var o in this.mapBrushNpcData) {
var i = this.mapBrushNpcData[o].npcData;
if (i) for (var n = 0; n < i.length; ++n) if (i[n].npcId == e) return i[n].sceneID;
}
return -1;
};
t.prototype.getMapBrushNpcPos = function(t) {
return this.mapBrushNpcData.hasOwnProperty(t) ? this.mapBrushNpcData[t].pos : null;
};
t.prototype.addMapBrushNpcPos = function(t, e, o) {
if (this.nowMapId != t) {
this.mapBrushNpcData = {};
this.nowMapId = t;
}
this.mapBrushNpcData[e] = {
pos: o,
npcData: []
};
};
return t;
}();
o.MiniMapMgr = N;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../gameconfigs/AppData": "AppData",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../gamescenes/helpers/NpcFactory": "NpcFactory",
"../../gamescenes/maputils/MapUtils": "MapUtils",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/GSceneMgr": "GSceneMgr",
"../../mgrs/LoginMgr": "LoginMgr",
"../../mgrs/TimeMgr": "TimeMgr",
"../../models/ActiveModel": "ActiveModel",
"../../models/BrushNpcModel": "BrushNpcModel",
"../../models/CopyFightModel": "CopyFightModel",
"../../models/HouseAdventModel": "HouseAdventModel",
"../../models/InstDungeonModel": "InstDungeonModel",
"../../models/MarryHouseModel": "MarryHouseModel",
"../../models/MarryModel": "MarryModel",
"../../models/MultiPlayerModel": "MultiPlayerModel",
"../../models/PartnerModel": "PartnerModel",
"../../models/RoleOtherInfo": "RoleOtherInfo",
"../../models/TowerModel": "TowerModel",
"../../models/WedHouseModel": "WedHouseModel",
"../../models/WorldBossModel": "WorldBossModel",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../utils/EvName": "EvName",
"../../utils/LayerMask": "LayerMask"
} ],