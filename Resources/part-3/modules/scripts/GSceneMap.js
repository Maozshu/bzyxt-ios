GSceneMap: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d16cdCMx1dNzorc3hWcXQgk", "GSceneMap");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
}, a = this && this.__awaiter || function(t, e, o, i) {
return new (o || (o = Promise))(function(n, r) {
function a(t) {
try {
l(i.next(t));
} catch (t) {
r(t);
}
}
function s(t) {
try {
l(i.throw(t));
} catch (t) {
r(t);
}
}
function l(t) {
t.done ? n(t.value) : (e = t.value, e instanceof o ? e : new o(function(t) {
t(e);
})).then(a, s);
var e;
}
l((i = i.apply(t, e || [])).next());
});
}, s = this && this.__generator || function(t, e) {
var o, i, n, r, a = {
label: 0,
sent: function() {
if (1 & n[0]) throw n[1];
return n[1];
},
trys: [],
ops: []
};
return r = {
next: s(0),
throw: s(1),
return: s(2)
}, "function" == typeof Symbol && (r[Symbol.iterator] = function() {
return this;
}), r;
function s(t) {
return function(e) {
return l([ t, e ]);
};
}
function l(r) {
if (o) throw new TypeError("Generator is already executing.");
for (;a; ) try {
if (o = 1, i && (n = 2 & r[0] ? i.return : r[0] ? i.throw || ((n = i.return) && n.call(i), 
0) : i.next) && !(n = n.call(i, r[1])).done) return n;
(i = 0, n) && (r = [ 2 & r[0], n.value ]);
switch (r[0]) {
case 0:
case 1:
n = r;
break;

case 4:
a.label++;
return {
value: r[1],
done: !1
};

case 5:
a.label++;
i = r[1];
r = [ 0 ];
continue;

case 7:
r = a.ops.pop();
a.trys.pop();
continue;

default:
if (!(n = a.trys, n = n.length > 0 && n[n.length - 1]) && (6 === r[0] || 2 === r[0])) {
a = 0;
continue;
}
if (3 === r[0] && (!n || r[1] > n[0] && r[1] < n[3])) {
a.label = r[1];
break;
}
if (6 === r[0] && a.label < n[1]) {
a.label = n[1];
n = r;
break;
}
if (n && a.label < n[2]) {
a.label = n[2];
a.ops.push(r);
break;
}
n[2] && a.ops.pop();
a.trys.pop();
continue;
}
r = e.call(t, a);
} catch (t) {
r = [ 6, t ];
i = 0;
} finally {
o = n = 0;
}
if (5 & r[0]) throw r[1];
return {
value: r[0] ? r[1] : void 0,
done: !0
};
}
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.GSceneMap = void 0;
var l = t("../gameconfigs/CFMgr"), c = t("../gameconfigs/AppData"), p = t("./StaticLayer"), h = t("./maputils/MapUtils"), u = t("../core/datastructs/QuadTree"), f = t("./maputils/TilesetGroup"), d = t("./maputils/Tileset"), g = t("./helpers/ObjParseHelper"), m = t("../core/pathfinding/Grid"), y = t("../models/GameStates"), v = t("../models/UserModel"), _ = t("../mgrs/BundleMgr"), S = t("../models/NonBattleBuffModel"), M = t("../models/RoleOtherInfo"), I = t("../models/DriverModel"), E = t("../models/DartModel"), T = t("../models/WorldBossModel"), b = t("../models/ChiefDiscipleModel"), C = t("../models/TeamModel"), A = t("../models/vos/RoleBaseInfo"), k = t("../core/events/MessageCenter"), N = t("../utils/EvName"), R = t("../mgrs/TimeMgr"), D = t("../mgrs/SoundMgr"), P = t("../mgrs/LayerMgr"), O = t("../utils/LayerMask"), B = t("../gui/guidUI/GuideMgr"), w = t("../models/ExploreEventModel"), L = t("../models/PartnerModel"), U = t("../models/BrushNpcModel"), x = t("../models/CopyCollectModel"), F = t("../models/SchoolSquareModel"), H = t("../mgrs/GSceneMgr"), j = t("./StaticLayerPool"), G = t("../models/TaskModel"), q = t("./objects/components/PStater"), V = t("../models/InnManageModel"), W = t("../utils/SpineUtils"), K = t("./eventtriggers/EventTriggerFactory"), Y = t("../models/ColorVerModel"), Q = t("../models/CopyFightModel"), J = t("../models/InstDungeonModel"), z = cc._decorator, X = z.ccclass, Z = z.property, $ = function(e) {
n(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.surfacelayer = null;
t.pathlayer = null;
t.objectdownlayer = null;
t.objectlayer = null;
t.ceilinglayer = null;
t.sceneContainer = null;
t.menuLayer = null;
t.effectLayer = null;
t.weatherLayer = null;
t.maskLight = null;
t.specialButtonLayer = null;
t.id = 0;
t.from = 0;
t.player = null;
t.screenWidth = 0;
t.screenHeight = 0;
t.halfScreenWidth = 0;
t.halfScreenHeight = 0;
t._eventTriggers = {};
t._moveNpcInfo = {};
t._staticLayerGrp = [];
t._sceneIDIncr = 0;
t._sceneObjDic = new Map();
t._displayList = [];
t._tiyunzhEnabled = !1;
t.queryArea = cc.rect();
t.queryMountArea = cc.rect();
t.spawnPos = cc.v3();
t._data = null;
t.pxwidth = 0;
t.pxheight = 0;
t._eTriggerQuadTree = null;
t._tilesetGroup = null;
t._grid = null;
t._currentSceneNpc = {};
t.brushSceneNpc = {};
t.cLeft = 0;
t.cBottom = 0;
t.cRight = 0;
t.cTop = 0;
t.out = cc.v3();
t.out2 = cc.v3();
t.rect = cc.rect();
t.lasttlx = 0;
t.lasttly = 0;
t.lastbrx = 0;
t.lastbry = 0;
t.cameraPos = cc.v3(0, 0);
t.mapCamera = null;
t.cameraDes = null;
t.cameraDesList = [];
t.transNode = null;
t.cameraBall = null;
t._storageNpc = null;
t._bedNpc = null;
t.bossData = {};
t.numNormalNpc = 0;
t._mountNpc = null;
t._transterNpc = null;
t._collectNpc = null;
t.dartCard = null;
t._ballNpc = null;
t.monsterNpc = null;
t.monsterBossNpc = null;
t.checkObject = {};
t.elitSceneNpc = {};
t._jumpSceneData = {};
t._exploreIds = {};
t.maskLayer = null;
t.wuXingGearNpc = [];
t.partnerNpcs = [];
t.mistNpcs = [];
t.boss = null;
t.treasureBox = {};
t.waitCamera = !1;
t.isBlackTrans = !1;
t.cameraMoveEndCall = null;
t.cameraMoveSp = 1;
t.speed = 10;
t.lockCenter = !1;
t.moveTrigger = null;
t.firecracker = null;
t.snowMan = null;
t.mapBoxs = [];
t.rogueGathers = [];
t._npcGroups = {};
t.exploreBoxs = [];
t.statues = new Map();
return t;
}
Object.defineProperty(o.prototype, "exploreIds", {
get: function() {
return this._exploreIds;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(o.prototype, "displayList", {
get: function() {
return this._displayList;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(o.prototype, "sceneObjDic", {
get: function() {
return this._sceneObjDic;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(o.prototype, "jumpSceneData", {
get: function() {
return this._jumpSceneData;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(o.prototype, "grid", {
get: function() {
return this._grid;
},
enumerable: !1,
configurable: !0
});
o.prototype.onLoad = function() {
this.mapCamera = P.LayerMgr.camera.node;
var t = l.getItem(this.id, "map");
this.judgePlayMusic(this.id, t);
k.MessageCenter.on(N.EvName.CHANGE_BGM, this.changeBGM, this);
this.specialButtonLayer.addComponent("SpecialButtonUI").setScene(this);
this.showSceneEffect();
};
o.prototype.isWeatherEffect = function(t) {
var e = l.getTable("weather"), o = !1;
for (var i in e) {
var n = e[i].txname;
if (n == t && "0" != n) {
o = !0;
break;
}
}
return o;
};
o.prototype.isShowWeatherMask = function(t) {
return 1 == {
feng: 0,
leiyutian: 1,
xiaxuetian: 0,
yutian: 1,
liuxingyu: 0,
wutian: 0
}[t];
};
o.prototype.showSceneEffect = function() {
var t = l.getItem(this.id, "map"), e = "ui/uiSpine/mapanimation/";
if (t && t.animation && "0" != t.animation) for (var o = t.animation.split("|"), i = function(t) {
var i = o[t].split(","), r = W.SpineUtils.addSpineNode(e + i[0], function() {
W.SpineUtils.setRandomAni(r.getComponent(sp.Skeleton));
});
r.setPosition(parseInt(i[1]), parseInt(i[2]));
r.groupIndex = O.LayerMask.map;
n.surfacelayer.addChild(r);
}, n = this, r = 0; r < o.length; r++) i(r);
if (t && t.map_effect && "0" != t.map_effect) {
var a = t.map_effect.split(","), s = function(t) {
var o = a[t];
if (c.isWeatherEffect(o)) {
var i = W.SpineUtils.addSpineNode(e + o, function() {
i.getComponent(sp.Skeleton).setAnimation(0, "atk01", !0);
});
c.effectLayer.getChildByName("weather").getChildByName("weathSprite").active = c.isShowWeatherMask(o);
c.effectLayer.getChildByName("weather").addChild(i);
} else {
var n = W.SpineUtils.addSpineNode(e + o, function() {
W.SpineUtils.setRandomAni(n.getComponent(sp.Skeleton));
});
c.effectLayer.addChild(n);
}
}, c = this;
for (r = 0; r < a.length; r++) s(r);
}
};
o.prototype.changeBGM = function() {
this.mapCamera = P.LayerMgr.camera.node;
var t = l.getItem(this.id, "map");
this.judgePlayMusic(this.id, t);
};
o.prototype.judgePlayMusic = function(e, o) {
this.boss ? D.SoundMgr.playMusic("boss") : 1e3 == e ? Promise.resolve().then(function() {
return t("../models/MarryModel");
}).then(function(t) {
t.MarryModel.receiveNpc > 0 ? D.SoundMgr.playMusic("yanzou") : D.SoundMgr.playMusic(o.Bgm);
}) : D.SoundMgr.playMusic(o.Bgm);
};
o.prototype.hide = function() {};
o.prototype.show = function() {};
o.prototype.setPlayersPosition = function(t, e) {
if (this.player && t) {
var o = {
x: t.x,
y: t.y
};
e && (o = h.MapUtils.mapGameCoorConvert(t.x, t.y));
this.player.setPosition(cc.v3(o.x, o.y));
v.UserModel.setPlayerPos(cc.v2(o.x, o.y));
}
if (this._mountNpc && t) {
var i = {
x: t.x,
y: t.y
};
e && (i = h.MapUtils.mapGameCoorConvert(t.x, t.y));
this._mountNpc.setPosition(cc.v3(i.x, i.y));
}
};
o.prototype.setMapDataAndPox = function(t, e, o) {
this.setMapData(t);
if (this.player && e) {
var i = {
x: e.x,
y: e.y
};
o && (i = h.MapUtils.mapGameCoorConvert(e.x, e.y));
this.player.setPosition(cc.v3(i.x, i.y));
v.UserModel.setPlayerPos(cc.v2(i.x, i.y));
}
if (this._mountNpc && e) {
var n = {
x: e.x,
y: e.y
};
o && (n = h.MapUtils.mapGameCoorConvert(e.x, e.y));
this._mountNpc.setPosition(cc.v3(n.x, n.y));
}
};
o.prototype.setMapData = function(e) {
var o = cc.view.getVisibleSize();
this.screenWidth = o.width;
this.screenHeight = o.height;
T.WorldBossModel.bossKillNpc = [];
x.CopyCollectModel.copyCollectNpcMap = {};
this._data = e;
var i = this._data.width * this._data.tilewidth, n = this._data.height * this._data.tileheight;
this.pxwidth = i;
this.pxheight = n;
cc.log(i + ":" + n);
h.MapUtils.mapWidth = this._data.width;
h.MapUtils.mapHeight = this._data.height;
h.MapUtils.tileWidth = this._data.tilewidth;
h.MapUtils.tileHeight = this._data.tileheight;
var r = l.getItem(this.id, "map");
this._tiyunzhEnabled = r.fly;
this.checkMaskLight();
r.hasOwnProperty("explore_on") && (w.ExploreEventModel.isExplore = r.explore_on);
this._eTriggerQuadTree = new u.QuadTree(cc.rect(0, 0, i, n));
var a = !1;
this._tilesetGroup = new f.TilesetGroup();
for (var s = this._data.tilesets, m = _.default.colorBd, y = 0; y < s.length; ++y) {
var S = s[y];
if (S.hasOwnProperty("image")) {
S.image = S.image.replace(/[ ]/g, "");
var M = S.image.indexOf("ziyuan"), I = S.image.lastIndexOf("."), b = S.image.substring(M, I);
c.lang == c.L_EN && m.getInfoWithPath(b + "_en") && (b += "_en");
if (N = m.get(b, cc.Texture2D)) {
var A = new d.Tileset();
A.name = S.name;
A.columns = S.columns;
A.margin = S.margin;
A.spacing = S.spacing;
A.tilewidth = S.tilewidth;
A.tileheight = S.tileheight;
A.imagewidth = S.imagewidth;
A.imageheight = S.imageheight;
A.tilecount = S.tilecount;
A.firstgid = S.firstgid;
A.texture = N;
this._tilesetGroup.addTileset(A);
}
} else for (var k in S.tiles) {
var N, R = S.tiles[k];
R.image = R.image.replace(/[ ]/g, "");
M = R.image.indexOf("ziyuan"), I = R.image.lastIndexOf("."), b = R.image.substring(M, I);
c.lang == c.L_EN && m.getInfoWithPath(b + "_en") && (b += "_en");
if (N = m.get(b, cc.Texture2D)) {
var D = new d.Tileset();
D.name = S.name;
D.columns = S.columns;
D.margin = S.margin;
D.spacing = S.spacing;
D.tilewidth = S.tilewidth;
D.tileheight = S.tileheight;
D.imagewidth = R.imagewidth;
D.imageheight = R.imageheight;
D.tilecount = 1;
D.firstgid = S.firstgid + parseInt(k);
D.texture = N;
this._tilesetGroup.addTileset(D);
}
}
}
this._tilesetGroup.createTexureFrames();
var P = [], B = this._data.layers;
for (y = 0; y < B.length; ++y) if ("pengzhuang" === (F = B[y]).name) this.createGrid(F); else if ("objectgroup" === F.type) for (var L = 0; L < F.objects.length; ++L) {
var U = F.objects[L];
U.x = Number(U.x);
U.y = Number(U.y);
"spawn" === U.type ? P.push(U) : g.ObjParseHelper.parseObj(this, U);
}
for (y = 0; y < B.length; ++y) {
var F;
if ("objectgroup" !== (F = B[y]).type && "pengzhuang" != F.name) if ("jianzhu" == F.name) {
a = !0;
for (var G = F.data, q = this._data.height * this._data.tileheight, V = 0, W = 0; W < this._data.height; ++W) for (var K = 0; K < this._data.width; ++K) {
if (0 != G[V]) {
var Y = new cc.Node();
Y.groupIndex = O.LayerMask.map;
Y.addComponent("ObjectBase");
var Q = this._tilesetGroup.getSpriteByGID(G[V], 1, O.LayerMask.map);
Q.active = !0;
if (Q) {
Y.addChild(Q);
Y.setPosition(cc.v3(K * h.MapUtils.tileWidth, q - (W + 1) * h.MapUtils.tileHeight));
this.add2Scene(Y);
}
}
++V;
}
} else if (1 == F.visible) {
G = F.data;
var J = j.staticLayerPool.get();
J.groupIndex = O.LayerMask.map;
a ? this.ceilinglayer.addChild(J) : this.surfacelayer.addChild(J);
var z = J.getComponent(p.StaticLayer);
z.gids = G;
z.tsGroup = this._tilesetGroup;
this._staticLayerGrp.push(z);
}
}
this.getStartPos(P);
v.UserModel.setPlayerPos(this.spawnPos);
this.showPlayerAc();
this.bossData && this.numNormalNpc <= 0 && g.ObjParseHelper.createBoss(this);
T.WorldBossModel.genBossIfNeeded(this);
1e3 == this.id && (E.DartModel.getDartCardPathId() ? g.ObjParseHelper.createDart(this) : C.TeamModel.getTeamState() && g.ObjParseHelper.createWelcomePlayer(this));
g.ObjParseHelper.createGoodEvilTarget();
Promise.resolve().then(function() {
return t("../../scripts3/mgrs3/GoodEvilMgr");
}).then(function(t) {
t.GoodEvilMgr.alertCheck();
});
H.GSceneMgr.mode == H.GSceneMgr.modeMap.rogue && Promise.resolve().then(function() {
return t("../../scripts3/mgrs3/RogueMgr");
}).then(function(t) {
t.RogueMgr.showGather();
});
};
o.prototype.isSatisfy = function(t, e) {
var o = !1;
1 == t ? A.RoleBaseInfo.finishTaskObj && A.RoleBaseInfo.finishTaskObj.hasOwnProperty(e) && (o = !0) : 2 == t && Q.CopyFightModel.levelMap.indexOf(parseInt(e)) > 0 && (o = !0);
return o;
};
o.prototype.checkMaskLight = function() {
var t = l.getItem(this.id, "map");
if (t.hasOwnProperty("initial_visual") && "0" != t.initial_visual) {
for (var e = t.initial_visual.split("|"), o = parseInt(e[1]), i = 2; i < e.length; i++) {
var n = e[i].split(",");
this.isSatisfy(e[0], n[0]) && (o += parseInt(n[1]));
}
this.maskLight.opacity = Math.max(Math.floor(255 * o / 100), 0);
} else this.maskLight.opacity = 0;
};
o.prototype.changMaskLight = function() {
this.checkMaskLight();
};
o.prototype.getStartPos = function(t) {
this.spawnPos.x = y.GameStates.spawnX;
this.spawnPos.y = y.GameStates.spawnY;
var e = !1;
if (this.from) for (var o = 0; o < t.length; ++o) {
var i = t[o];
if (this.from && this.from !== this.id && i.name == this.from) {
h.MapUtils.mapGameCoorConvert(i.x, i.y, this.spawnPos);
e = !0;
break;
}
}
if (!e) for (o = 0; o < t.length; ++o) if ("chusheng" == (i = t[o]).name) {
h.MapUtils.mapGameCoorConvert(i.x, i.y, this.spawnPos);
e = !0;
break;
}
var n = cc.v2();
for (o = 0; o < t.length; ++o) {
i = t[o];
h.MapUtils.mapGameCoorConvert(i.x, i.y, n);
if (n.x === this.spawnPos.x && n.y === this.spawnPos.y) return;
}
if (t.length > 0) {
i = t[0];
h.MapUtils.mapGameCoorConvert(i.x, i.y, this.spawnPos);
}
};
o.prototype.createGrid = function(t) {
var e = this._data.width, o = this._data.height;
this._grid = new m.Grid(e, o);
for (var i = t.data, n = 0, r = 0; r < o; ++r) for (var a = 0; a < e; ++a) {
this._grid.getNode(a, r).walkable = 0 == i[n];
++n;
}
};
o.prototype.add2Scene = function(t) {
var e = t.getComponent("ObjectBase");
e.sceneID = ++this._sceneIDIncr;
this._sceneObjDic.set(e.sceneID, t);
this._displayList.push(t);
this.objectlayer.addChild(t);
};
o.prototype.getNpcGroupByType = function(t) {
return this._npcGroups.hasOwnProperty(t) ? this._npcGroups[t] : null;
};
o.prototype.addNpc2Group = function(t, e, o) {
var i = this._npcGroups[e];
i || (this._npcGroups[e] = i = {});
i[o] = t;
};
o.prototype.getNpcById = function(t) {
return this._currentSceneNpc[t] ? this._currentSceneNpc[t] : null;
};
o.prototype.eachNpcCall = function(t) {
for (var e in this._currentSceneNpc) {
var o = this._currentSceneNpc[e];
cc.isValid(o, !0) && o.active && t(o);
}
};
o.prototype.getAllNPCById = function(t) {
for (var e = 0; e < this._displayList.length; e++) {
var o = this._displayList[e].getComponent("Npc");
if (o && o.getNpcID() == t) return this._displayList[e];
}
return null;
};
o.prototype.removeBrushNpcFromScene = function(t, e) {
void 0 === e && (e = !0);
var o = t.getComponent("ObjectBase"), i = this._displayList.indexOf(t);
i >= 0 && this._displayList.splice(i, 1);
this._sceneObjDic.delete(o.sceneID);
var n = t.getComponent("BrushNpc");
n && delete this.brushSceneNpc[n.getNpcID()];
this.objectlayer.removeChild(t, e);
e && t.destroy();
};
o.prototype.removeFromScene = function(t, e) {
void 0 === e && (e = !0);
var o = t.getComponent("ObjectBase"), i = this._displayList.indexOf(t);
i >= 0 && this._displayList.splice(i, 1);
this._sceneObjDic.delete(o.sceneID);
var n = t.getComponent("Npc");
n && delete this._currentSceneNpc[n.getNpcID()];
this.objectlayer.removeChild(t, e);
e && t.destroy();
};
o.prototype.cleanScene = function() {
for (var t = 0; t < this._displayList.length; t++) {
var e = this._displayList[t].getComponent("Npc");
if (e && e.getNpcID() && 1 == H.GSceneMgr.mode && J.InstDungeonModel.killedNpc && J.InstDungeonModel.killedNpc[e.getNpcID()]) {
J.InstDungeonModel.killedNpcTmp[e.getNpcID()]--;
J.InstDungeonModel.killedNpcTmp[e.getNpcID()] <= 0 && delete J.InstDungeonModel.killedNpcTmp[e.getNpcID()];
}
}
};
o.prototype.showPlayerAc = function(t) {
void 0 === t && (t = null);
this.setPlayer();
this.setPlayerPos(t);
this.add2Scene(this.player);
var e = this.player.getComponent("Runner");
I.DriverModel.isCanUseMount() && I.DriverModel.getLocationMountState() ? e.running = 1 : e.running = v.UserModel.moveMode;
0 == F.SchoolSquareModel.intoSchool && this.addMountNpc();
};
o.prototype.setPlayerPos = function(t) {
void 0 === t && (t = null);
this.player && (t ? this.player.setPosition(cc.v3(t.x, t.y)) : this.spawnPos && this.player.setPosition(cc.v3(this.spawnPos.x, this.spawnPos.y)));
};
o.prototype.checkWuXingGearNpc = function() {
var t;
if (40042 == this.id && this.player) for (var e = null === (t = this.player) || void 0 === t ? void 0 : t.getPosition(), o = 0; o < this.wuXingGearNpc.length; ++o) this.wuXingGearNpc[o] && this.wuXingGearNpc[o].getComponent("NPC96").testMethod1(e);
};
o.prototype.checkMistNpc = function(t) {
for (var e = 0; e < this.mistNpcs.length; ++e) this.mistNpcs[e] && this.mistNpcs[e].getComponent("MistNpc").testMethod1(t);
};
o.prototype.deleteMistNpc = function(t) {
if (this.mistNpcs) for (var e = 0; e < this.mistNpcs.length; ++e) this.mistNpcs[e] && this.mistNpcs[e].getComponent("MistNpc").checkTaskId(t);
};
o.prototype.setPartnerNpcEvent = function() {};
o.prototype.removePartnerNpcs = function() {};
o.prototype.getPartnerRandomPos = function(t, e, o) {
if (L.PartnerModel.randomCount > 30) return null;
var i = cc.v2(t.x + Math.floor(-e + 2 * e * Math.random()), t.y + Math.floor(-e + 2 * e * Math.random())), n = h.MapUtils.gameCoor2Grid(i.x, i.y), r = this._grid.getNode(n.x, n.y);
r && r.walkable && !L.PartnerModel.checkPanrnerPos(r.x, r.y) || (r = this.getPartnerRandomPos(t, e, o));
r && (L.PartnerModel.mapPartnerNpcPos[o] = cc.v2(r.x, r.y));
return r;
};
o.prototype.getMountPos = function(t, e, o, i) {
for (var n = [], r = cc.v2(t.x - e, t.y + e), a = 0; a < i; a++) {
var s = r.x;
s += o * a;
for (var l = 0; l < i; l++) {
var c = r.y;
c -= o * l;
s == t.x && c == t.y || n.push(cc.v2(s, c));
}
}
n.sort(function() {
return .5 - Math.random();
});
for (var p = 0; p < n.length; p++) {
var u = n[p], f = h.MapUtils.gameCoor2Grid(u.x, u.y), d = this._grid.getNode(f.x, f.y), g = h.MapUtils.grid2GCenterCoor(f.x, f.y), m = this.getMountDot(g);
if (d && d.walkable && 0 == m.length) return u;
}
};
o.prototype.getMountDot = function(t) {
this.queryMountArea.x = t.x;
this.queryMountArea.y = t.y;
this.queryMountArea.width = 1;
this.queryMountArea.height = 1;
return this._eTriggerQuadTree.query(this.queryMountArea);
};
o.prototype.hidMountNpc = function() {
this._mountNpc && this._mountNpc.active && (this._mountNpc.active = !1);
};
o.prototype.showMountNpc = function() {
var t = this.player.getComponent("Runner");
I.DriverModel.isCanUseMount() && I.DriverModel.getLocationMountState() ? t.running = 1 : t.running = v.UserModel.moveMode;
this.spawnPos && this.player.setPosition(cc.v3(this.spawnPos.x, this.spawnPos.y));
this._mountNpc ? this._mountNpc && !this._mountNpc.active && (this._mountNpc.active = !0) : this.addMountNpc();
};
o.prototype.removeMountNpc = function() {
if (this._mountNpc) {
this.removeFromScene(this._mountNpc);
this._mountNpc = null;
}
};
o.prototype.addMountNpc = function(t) {
void 0 === t && (t = null);
if (this._mountNpc) {
this.removeFromScene(this._mountNpc);
this._mountNpc = null;
}
if (I.DriverModel.isCanUseMount() && !I.DriverModel.getLocationMountState()) {
this._mountNpc = v.UserModel.getMountAction();
this._mountNpc.setPosition(cc.v3(v.UserModel.playerPos.x, v.UserModel.playerPos.y));
this._mountNpc.getComponent("Runner").running = v.UserModel.moveMode;
this.add2Scene(this._mountNpc);
}
};
o.prototype.setPlayer = function() {
this.player = v.UserModel.getPlayer();
this.player.active = !0;
};
o.prototype.start = function() {
var t = this._data.width * this._data.tilewidth, e = this._data.height * this._data.tileheight, o = .5 * this.screenWidth, i = .5 * this.screenHeight;
this.halfScreenWidth = o;
this.halfScreenHeight = i;
this.cLeft = o;
this.cRight = t >= o ? t - o : o;
this.cBottom = i;
this.cTop = e >= i ? e - i : i;
k.MessageCenter.dispatch(N.EvName.ADD_MAIN_MENU_EVENT);
this.updateCamera();
b.ChiefDiscipleModel.reqChiefNpc(this.id);
if (A.RoleBaseInfo.transterFlag) {
A.RoleBaseInfo.transterFlag = !1;
k.MessageCenter.dispatch(N.EvName.HORSW_PLAYER_SHOW_DIALOG, 48012);
}
U.BrushNpcModel.changeMap();
H.GSceneMgr.mode;
this.dutyWorkAffectNpc();
};
o.prototype.setCameraSequence = function(t, e, o, i) {
var n = this;
void 0 === o && (o = null);
void 0 === i && (i = 1);
this.cameraDesList = t;
this.cameraDesList.push(cc.v2(this.cameraPos.x, this.cameraPos.y));
this.cameraDes = t[0];
this.cameraMoveEndCall = o;
this.isBlackTrans = e;
this.cameraMoveSp = i;
_.default.prefabs.load("TransUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
cc.director.getScene().getChildByName("Canvas").addChild(o);
o.opacity = 0;
n.transNode && n.transNode.destroy();
n.transNode = o;
o.on(cc.Node.EventType.TOUCH_START, function(t) {
t.stopPropagationImmediate();
});
});
};
o.prototype.cameraApproach = function() {
var t = this;
if (!this.waitCamera && (this.cameraPos.x !== this.cameraDes.x || this.cameraPos.y !== this.cameraDes.y)) {
this.mapCamera.getPosition(this.cameraPos);
var e = cc.v2(this.cameraDes.x, this.cameraDes.y).subtract(cc.v2(this.cameraPos.x, this.cameraPos.y)), o = this.cameraMoveSp;
if (e.len() > o) {
var i = null == e ? void 0 : e.normalize().multiply(cc.v2(o, o));
this.cameraPos.x += i.x;
this.cameraPos.y += i.y;
} else {
this.cameraPos.x = this.cameraDes.x;
this.cameraPos.y = this.cameraDes.y;
this.cameraDesList.shift();
if (this.cameraDesList.length > 1) this.cameraDes = this.cameraDesList[0]; else if (1 == this.cameraDesList.length) {
this.cameraDes = this.cameraDesList[0];
if (this.isBlackTrans) {
this.isBlackTrans = !1;
this.waitCamera = !0;
cc.tween(this.transNode).to(1, {
opacity: 255
}).call(function() {
t.cameraPos.x = t.cameraDes.x;
t.cameraPos.y = t.cameraDes.y;
t.cameraDes = null;
t.waitCamera = !1;
}).to(1, {
opacity: 0
}).call(function() {
t.cameraMoveEndCall && t.cameraMoveEndCall();
t.cameraMoveEndCall = null;
t.transNode.destroy();
}).start();
} else {
this.cameraPos.x = this.cameraDes.x;
this.cameraPos.y = this.cameraDes.y;
this.cameraDes = null;
this.cameraMoveEndCall && this.cameraMoveEndCall();
this.cameraMoveEndCall = null;
this.transNode.destroy();
}
}
}
this.mapCamera.setPosition(this.cameraPos);
}
};
o.prototype.getTriggerByMapId = function(t) {
for (var e in this._eventTriggers) if ("portal" == this._eventTriggers[e].subtype && this._eventTriggers[e]._name.indexOf(t) >= 0) return this._eventTriggers[e];
};
o.prototype.getProtalTriggers = function() {
var t = [];
for (var e in this._eventTriggers) "portal" == this._eventTriggers[e].subtype && t.push(this._eventTriggers[e]);
return t;
};
o.prototype.moveBallCamera = function() {
if (this.cameraBall) {
var t = this.cameraBall.x, e = this.cameraBall.y, o = this.cameraPos.x + t, i = this.cameraPos.y + e;
if (o === this.cameraPos.x && i === this.cameraPos.y) return;
o < this.cLeft && (o = this.cLeft);
o > this.cRight && (o = this.cRight);
i < this.cBottom && (i = this.cBottom);
i > this.cTop && (i = this.cTop);
this.pxwidth < this.screenWidth && (o = .5 * this.pxwidth);
this.pxheight < this.screenHeight && (i = .5 * this.pxheight);
this.mapCamera.getPosition(this.cameraPos);
this.cameraPos.x = o;
this.cameraPos.y = i;
this.mapCamera.setPosition(this.cameraPos);
}
};
o.prototype.updateCamera = function() {
if (this.cameraBall) this.moveBallCamera(); else if (this.cameraDes) this.cameraApproach(); else if (this.player) {
this.player.getPosition(this.out);
B.GuideMgr.catching && B.GuideMgr.getNpcPosition(this.out);
var t = this.out.x, e = this.out.y;
if (t === this.cameraPos.x && e === this.cameraPos.y) return;
t < this.cLeft && (t = this.cLeft);
t > this.cRight && (t = this.cRight);
e < this.cBottom && (e = this.cBottom);
e > this.cTop && (e = this.cTop);
this.pxwidth < this.screenWidth && (t = .5 * this.pxwidth);
this.pxheight < this.screenHeight && (e = .5 * this.pxheight);
this.mapCamera.getPosition(this.cameraPos);
this.cameraPos.x = t;
this.cameraPos.y = e;
this.mapCamera.setPosition(this.cameraPos);
} else if (8 == H.GSceneMgr.mode) {
this.mapCamera.getPosition(this.cameraPos);
this.cameraPos.x = this._data.width * this._data.tilewidth / 2;
this.cameraPos.y = this._data.height * this._data.tileheight / 2;
this.mapCamera.setPosition(this.cameraPos);
}
};
o.prototype.setCameraCenter = function() {
this.player && this.player.setPosition(this._data.width * this._data.tilewidth / 2, this._data.height * this._data.tileheight / 2);
};
o.prototype.update = function(t) {
var e;
if (cc.isValid(this.node, !0)) {
S.NonBattleBuffModel.update(t);
0 != new Date(R.TimeMgr.getSTimestamp()).getDay() && (M.RoleOtherInfo.isUntie = !1);
if (this.player) {
var o = this;
this._displayList.sort(function(t, e) {
var i = t.getComponent("ObjectBase"), n = e.getComponent("ObjectBase");
if (o._tiyunzhEnabled) {
if (i.isFloating && !n.isFloating) return 1;
if (!i.isFloating && n.isFloating) return -1;
}
t.getPosition(o.out);
e.getPosition(o.out2);
return t.y > e.y ? -1 : t.y < e.y ? 1 : t == o.player ? 1 : e == o.player ? -1 : t == o._ballNpc ? 1 : e == o._ballNpc ? -1 : i.sceneID < n.sceneID ? -1 : 1;
});
for (var i = 0; i < this._displayList.length; ++i) this._displayList[i].setSiblingIndex(i);
this._ballNpc && this._ballNpc.setSiblingIndex(100);
this.updateCamera();
var n = this.cameraPos, r = h.MapUtils.gameCoor2Grid(n.x - .5 * this.screenWidth, n.y + .5 * this.screenHeight), a = h.MapUtils.gameCoor2Grid(n.x + .5 * this.screenWidth, n.y - .5 * this.screenHeight);
a.x >= h.MapUtils.mapWidth && (a.x = h.MapUtils.mapWidth - 1);
a.y >= h.MapUtils.mapHeight && (a.y = h.MapUtils.mapHeight - 1);
if (this.lasttlx != r.x || this.lasttly != r.y || this.lastbrx != a.x || this.lastbry != a.y) {
this.lasttlx = r.x;
this.lasttly = r.y;
this.lastbrx = a.x;
this.lastbry = a.y;
this.rect.x = this.lasttlx;
this.rect.y = this.lasttly;
this.rect.width = this.lastbrx;
this.rect.height = this.lastbry;
for (var s = 0; s < this._staticLayerGrp.length; ++s) this._staticLayerGrp[s].updateDisplay(this.rect);
}
null === (e = this.player) || void 0 === e || e.getPosition(this.out);
v.UserModel.setPlayerPos(new cc.Vec3(this.out.x, this.out.y));
this.checkMistNpc(this.out);
this.queryArea.x = this.out.x;
this.queryArea.y = this.out.y;
this.queryArea.width = 1;
this.queryArea.height = 1;
var l = this.player.getComponent("Runner");
if (this.maskLight.active) {
var c = cc.v3();
this.mapCamera.getComponent(cc.Camera).getWorldToScreenPoint(this.out, c);
this.maskLight.getComponent("MaskLight").setPointLight(cc.v3(c.x, c.y + 62.5, 0));
}
if (!(l.isJump || V.InnManageModel.opening || G.TaskModel.showFrameWork || this.moveTrigger)) {
var p = this._eTriggerQuadTree.query(this.queryArea);
do {
var u = p.length;
if (u > 0) {
for (var f = 0; f < u; ++f) p[f].trigger();
for (f = l.lastTrigger.length - 1; f >= 0; --f) p.indexOf(l.lastTrigger[f]) < 0 && l.lastTrigger[f].renew();
l.lastTrigger = p;
break;
}
if (l.lastTrigger.length > 0) {
for (f = l.lastTrigger.length - 1; f >= 0; --f) l.lastTrigger[f].renew();
l.lastTrigger = [];
}
} while (0);
}
}
}
};
o.prototype.checkSceneExploreId = function(t, e) {
return !!w.ExploreEventModel.checkMapComplete(this.id) || 0 === this._exploreIds[t + "_" + e];
};
o.prototype.setSceneExploreId = function(t, e, o) {
this._exploreIds[e + "_" + o] = t;
};
o.prototype.getSceneExploreId = function(t, e) {
return this._exploreIds[t + "_" + e] ? this._exploreIds[t + "_" + e] : 0;
};
o.prototype.addMaskLayer = function() {
if (!this.maskLayer) {
this.maskLayer = new cc.Node();
this.maskLayer.width = this.node.width;
this.maskLayer.height = this.node.height;
this.maskLayer.on(cc.Node.EventType.TOUCH_END, function(t) {
t.stopPropagation();
}, this);
this.node.addChild(this.maskLayer);
}
};
o.prototype.removeMaskLayer = function() {
if (this.maskLayer) {
this.node.removeChild(this.maskLayer);
this.maskLayer.destroy();
this.maskLayer = null;
}
};
o.prototype.addExploreActive = function(t) {
var e;
this.addMaskLayer();
null === (e = this.player) || void 0 === e || e.getPosition(this.out);
var o = cc.v3();
this.mapCamera.getComponent(cc.Camera).getWorldToScreenPoint(this.out, o);
var i = new cc.Node();
i.setAnchorPoint(.5, 0);
i.addComponent(sp.Skeleton);
i.setPosition(cc.v3(o.x - 30, o.y + 125 + 30));
this.node.addChild(i);
var n = i.getComponent(sp.Skeleton);
n.premultipliedAlpha = !1;
var r = this, a = Y.ColorVerModel.colorState > 0 ? "black" : "color";
_.default.common.load("ui/uiSpine/mapExplore/" + a + "/event_active", sp.SkeletonData, function(e, o) {
e && cc.log(e);
o.addRef();
if (cc.isValid(i, !0)) {
n.skeletonData = o;
n.setAnimation(0, "stand", !0);
n.setCompleteListener(function() {
t && t();
r.removeMaskLayer();
i.destroy();
});
} else o.decRef();
});
};
o.prototype.mapBrushNpc = function(t) {
var e, o;
for (var i in t) {
var n = t[i].taskId, r = t[i].evt, a = t[i].count, s = 0;
if (1 == parseInt(r[2]) || 3 == parseInt(r[2])) {
if (U.BrushNpcModel.checkNpcId(r[1], r[3], n)) s = U.BrushNpcModel.getBrushNpcSceneID(r[1], r[3], n); else {
var l = g.ObjParseHelper.createBrushNpc(r[3]);
if (!(y = U.BrushNpcModel.getMapBrushNpcPos(r[1]))) continue;
if (0 == (m = U.BrushNpcModel.getBrushNpcNum(r[1], r[3], n))) {
l.setPosition(y);
var c = h.MapUtils.gameCoor2Grid(y.x, y.y);
(S = this._grid.getNode(c.x, c.y)) && (S.walkable = !1);
} else {
var p = h.MapUtils.gameCoor2Grid(y.x, y.y), u = h.MapUtils.grid2GameCoor(p.x, p.y);
l.setPosition(cc.v2(u.x + (m - 1) % 2 * 80, u.y + h.MapUtils.mapHeight - Math.floor((m - 1) / 2) % 3 * 40));
}
this._currentSceneNpc[r[3]] = l;
this.add2Scene(l);
var f = l.getComponent("ObjectBase");
s = f.sceneID;
U.BrushNpcModel.addBrushNpc(r[1], f.sceneID, r[3]);
this.brushSceneNpc[r[3]] = l;
}
(_ = null === (e = this.sceneObjDic.get(s)) || void 0 === e ? void 0 : e.getComponent("BrushNpc")).addEvtCount(a);
} else if (2 == parseInt(r[2])) {
s = U.BrushNpcModel.getBrushNpcSceneID(r[1], r[3], n);
if (_ = null === (o = this.sceneObjDic.get(s)) || void 0 === o ? void 0 : o.getComponent("BrushNpc")) {
_.addEvtCount(-a);
if (_.getEvtCount() <= 0) {
var d = U.BrushNpcModel.getBrushNpcBrushID(r[1], r[3], n), m = U.BrushNpcModel.getBrushNpcNum(r[1], r[3], n);
U.BrushNpcModel.removeBrushNpc(r[1], r[3], n);
if (d && m <= 1) {
var y;
if (!(y = U.BrushNpcModel.getMapBrushNpcPos(d))) continue;
h.MapUtils.gameCoor2Grid(y.x, y.y);
c = h.MapUtils.gameCoor2Grid(y.x, y.y);
(S = this._grid.getNode(c.x, c.y)) && (S.walkable = !0);
}
this.removeBrushNpcFromScene(_.node);
}
}
} else if (4 == parseInt(r[2])) {
if (_ = this.getNpcById(r[3])) {
_.getComponent("Npc").showNpc();
var v = h.MapUtils.gameCoor2Grid(_.position.x, _.position.y);
(S = this._grid.getNode(v.x, v.y)) && (S.walkable = !1);
}
} else if (5 == parseInt(r[2])) {
var _;
if (_ = this.getNpcById(r[3])) {
_.getComponent("Npc").hideNpc();
var S;
v = h.MapUtils.gameCoor2Grid(_.position.x, _.position.y);
(S = this._grid.getNode(v.x, v.y)) && (S.walkable = !0);
}
}
}
};
o.prototype.floatLabel = function(t, e) {
void 0 === e && (e = new cc.Color(0, 0, 0, 255));
var o = new cc.Node();
o.setPosition(0, -280);
var i = o.addComponent(cc.Label);
o.color = e;
i.fontSize = 24;
i.string = t;
var n = o.addComponent(cc.LabelOutline);
n.color = new cc.Color(255, 255, 255, 255);
n.width = 2;
(0, cc.tween)(o).by(1.2, {
position: cc.v3(0, 100)
}).call(function() {
o.destroy();
}).start();
this.node.addChild(o);
};
o.prototype.recycleStaticLayers = function() {
if (this._staticLayerGrp) for (var t = this._staticLayerGrp.length - 1; t >= 0; --t) {
var e = this._staticLayerGrp[t].node;
e.removeFromParent(!1);
j.staticLayerPool.put(e);
}
};
o.prototype.clearPlayer = function() {
if (this.player) {
this.player.getComponent("PStater").state = q.State.STATE_IDLE;
var t = this.player.getComponent("Runner");
t.coe = 1;
t.speed = 200;
t.running = 0;
t.runState = !1;
t.stop();
this.player.getComponent("DirectionIndicator").stopDirecting();
var e = this.player.getComponent("Player");
null == e && (e = this.player.getComponent("MountPlayer"));
if (e) {
e.ballAct && (e.ballAct.active = !1);
e.cleanPlayer();
}
this.removeFromScene(this.player, !1);
this.player = null;
this.removeMountNpc();
}
};
o.prototype.addCostumEventTrigger = function(t, e, o) {
return a(this, void 0, void 0, function() {
var i, n, r;
return s(this, function(a) {
switch (a.label) {
case 0:
i = this._data.width * this._data.tilewidth;
n = this._data.height * this._data.tileheight;
if (t < 1) {
o.width -= 1 - t;
t = 1;
}
if (e < 1) {
o.height -= 1 - e;
e = 1;
}
o.width + t > i && (o.width = i - 1 - t);
o.height + e > n && (o.height = n - 1 - e);
return [ 4, K.EventTriggerFactory.createCustomTrigger(t, e, o) ];

case 1:
if (r = a.sent()) {
r.enabled = !0;
this._eTriggerQuadTree.insert(r);
this._eventTriggers[r.id] = r;
}
return [ 2 ];
}
});
});
};
o.prototype.dutyWorkAffectNpc = function() {
var e = this;
Promise.resolve().then(function() {
return t("../../scripts3/model3/AdvancedTaskModel");
}).then(function(t) {
var o = t.AdvancedTaskModel.getDuty2NpcData();
for (var i in o) {
var n = e.getNpcById(parseInt(i));
if (n) {
var r = n.getComponent("Npc");
if (o[i].hasOwnProperty("1")) {
var a = 1 == o[i][1];
a ? r.showNpc() : r.hideNpc();
var s = h.MapUtils.gameCoor2Grid(n.position.x, n.position.y), l = e._grid.getNode(s.x, s.y);
l && (l.walkable = !a);
} else o[i].hasOwnProperty("2") && r.changeRprsntn(o[i][2]);
}
}
});
};
o.prototype.onDestroy = function() {
this._displayList = [];
this._staticLayerGrp = [];
this._eventTriggers = {};
this._tilesetGroup.dispose();
k.MessageCenter.off(N.EvName.CHANGE_BGM, this.changeBGM, this);
};
r([ Z(cc.Node) ], o.prototype, "surfacelayer", void 0);
r([ Z(cc.Node) ], o.prototype, "pathlayer", void 0);
r([ Z(cc.Node) ], o.prototype, "objectdownlayer", void 0);
r([ Z(cc.Node) ], o.prototype, "objectlayer", void 0);
r([ Z(cc.Node) ], o.prototype, "ceilinglayer", void 0);
r([ Z(cc.Node) ], o.prototype, "sceneContainer", void 0);
r([ Z(cc.Node) ], o.prototype, "menuLayer", void 0);
r([ Z(cc.Node) ], o.prototype, "effectLayer", void 0);
r([ Z(cc.Node) ], o.prototype, "weatherLayer", void 0);
r([ Z(cc.Node) ], o.prototype, "maskLight", void 0);
r([ Z(cc.Node) ], o.prototype, "specialButtonLayer", void 0);
return r([ X ], o);
}(cc.Component);
o.GSceneMap = $;
cc._RF.pop();
}, {
"../../scripts3/mgrs3/GoodEvilMgr": void 0,
"../../scripts3/mgrs3/RogueMgr": void 0,
"../../scripts3/model3/AdvancedTaskModel": void 0,
"../core/datastructs/QuadTree": "QuadTree",
"../core/events/MessageCenter": "MessageCenter",
"../core/pathfinding/Grid": "Grid",
"../gameconfigs/AppData": "AppData",
"../gameconfigs/CFMgr": "CFMgr",
"../gui/guidUI/GuideMgr": "GuideMgr",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/GSceneMgr": "GSceneMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/SoundMgr": "SoundMgr",
"../mgrs/TimeMgr": "TimeMgr",
"../models/BrushNpcModel": "BrushNpcModel",
"../models/ChiefDiscipleModel": "ChiefDiscipleModel",
"../models/ColorVerModel": "ColorVerModel",
"../models/CopyCollectModel": "CopyCollectModel",
"../models/CopyFightModel": "CopyFightModel",
"../models/DartModel": "DartModel",
"../models/DriverModel": "DriverModel",
"../models/ExploreEventModel": "ExploreEventModel",
"../models/GameStates": "GameStates",
"../models/InnManageModel": "InnManageModel",
"../models/InstDungeonModel": "InstDungeonModel",
"../models/MarryModel": "MarryModel",
"../models/NonBattleBuffModel": "NonBattleBuffModel",
"../models/PartnerModel": "PartnerModel",
"../models/RoleOtherInfo": "RoleOtherInfo",
"../models/SchoolSquareModel": "SchoolSquareModel",
"../models/TaskModel": "TaskModel",
"../models/TeamModel": "TeamModel",
"../models/UserModel": "UserModel",
"../models/WorldBossModel": "WorldBossModel",
"../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../utils/EvName": "EvName",
"../utils/LayerMask": "LayerMask",
"../utils/SpineUtils": "SpineUtils",
"./StaticLayer": "StaticLayer",
"./StaticLayerPool": "StaticLayerPool",
"./eventtriggers/EventTriggerFactory": "EventTriggerFactory",
"./helpers/ObjParseHelper": "ObjParseHelper",
"./maputils/MapUtils": "MapUtils",
"./maputils/Tileset": "Tileset",
"./maputils/TilesetGroup": "TilesetGroup",
"./objects/components/PStater": "PStater"
} ],