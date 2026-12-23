MiniMapScene: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4154enQjHpCpqsGNy2kx7vs", "MiniMapScene");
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
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MiniMapScene = void 0;
var a = t("../../gameconfigs/CFMgr"), s = t("../../mgrs/GSceneMgr"), l = t("../../gamescenes/maputils/TilesetGroup"), c = t("../../gamescenes/maputils/Tileset"), p = t("./MiniMapMgr"), h = t("../../gamescenes/objects/ObjectBase"), u = t("../../models/GameStates"), f = t("../../models/WorldBossModel"), d = t("../../models/ActiveModel"), g = t("../../core/pathfinding/Grid"), m = t("../../gamescenes/objects/Npc"), y = t("../../models/ColorVerModel"), v = t("../guidUI/GuideMgr"), _ = t("../../models/RoleOtherInfo"), S = t("../../utils/LayerMask"), M = t("../../gamescenes/helpers/NpcFactory"), I = t("../../gamescenes/objects/components/Runner"), E = t("../uicomponents/UIComponent"), T = cc._decorator, b = T.ccclass, C = T.property, A = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.surfacelayer = null;
e.pathlayer = null;
e.ceilinglayer = null;
e.objectlayer = null;
e.sceneContainer = null;
e.touchLayer = null;
e.img = null;
e.out = cc.v3();
e.out2 = cc.v3();
e.rect = cc.rect();
e.lasttlx = 0;
e.lasttly = 0;
e.lastbrx = 0;
e.lastbry = 0;
e._staticLayerGrp = [];
e._sceneIDIncr = 0;
e._sceneObjDic = new Map();
e._data = null;
e.spawnPos = cc.v3();
e._tiyunzhEnabled = !1;
e._tilesetGroup = null;
e.id = 0;
e.endScale = 1;
e.from = 0;
e.player = null;
e.firstNp = null;
e._displayList = [];
e._currentSceneNpc = {};
e._eventTriggers = {};
e._grid = null;
e._moveNpcInfo = {};
e.mgr = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.mgr = new p.MiniMapMgr();
};
e.prototype.setMapData = function(t) {
this._data = t;
s.GSceneMgr.miniMapID = this.id;
this.surfacelayer.destroyAllChildren();
this.objectlayer.destroyAllChildren();
this.ceilinglayer.destroyAllChildren();
this.cleanNode();
var e = cc.view.getDesignResolutionSize(), o = this._data.height * this._data.tileheight, i = this._data.width * this._data.tilewidth, n = this.sceneContainer, r = cc.size(.95 * e.width, n.getContentSize().height), p = .9 * r.height, g = .756 * r.height, m = .756 * r.width / i, E = o * m;
this.endScale = 1;
this.endScale = E <= g ? g / o : E > g && E < p ? m : p / o;
this.touchLayer.setContentSize(cc.size(this.endScale * i, this.endScale * o));
this.touchLayer.setPosition(cc.v3(0, 0));
var T = i * this.endScale;
this.endScale;
T > r.width ? n.width = r.width / .9 + (T - .9 * r.width) : n.width = .95 * e.width;
this.sceneContainer.setPosition(0, 0);
this.objectlayer.setScale(this.endScale, this.endScale);
this.objectlayer.setPosition(-i * this.endScale / 2, -o * this.endScale / 2);
this.surfacelayer.setScale(this.endScale, this.endScale);
this.surfacelayer.setPosition(-i * this.endScale / 2, -o * this.endScale / 2);
this.ceilinglayer.setScale(this.endScale, this.endScale);
this.ceilinglayer.setPosition(-i * this.endScale / 2, -o * this.endScale / 2);
this.pathlayer.setScale(this.endScale, this.endScale);
this.pathlayer.setPosition(-i * this.endScale / 2, -o * this.endScale / 2);
var b = a.getItem(this.id, "map");
this._tiyunzhEnabled = b.fly;
var C = !1;
this._tilesetGroup = new l.TilesetGroup();
for (var A = this._data.tilesets, k = y.ColorVerModel.getCurrentRes(), N = 0; N < A.length; ++N) {
var R = A[N];
if (R.hasOwnProperty("image")) {
R.image = R.image.replace(/[ ]/g, "");
var D = R.image.indexOf("ziyuan"), P = R.image.lastIndexOf("."), O = R.image.substring(D, P);
if (L = k.get(O, cc.Texture2D)) {
var B = new c.Tileset();
B.name = R.name;
B.columns = R.columns;
B.margin = R.margin;
B.spacing = R.spacing;
B.tilewidth = R.tilewidth;
B.tileheight = R.tileheight;
B.imagewidth = R.imagewidth;
B.imageheight = R.imageheight;
B.tilecount = R.tilecount;
B.firstgid = R.firstgid;
B.texture = L;
this._tilesetGroup.addTileset(B);
}
} else for (var w in R.tiles) {
var L, U = R.tiles[w];
U.image = U.image.replace(/[ ]/g, "");
D = U.image.indexOf("ziyuan"), P = U.image.lastIndexOf("."), O = U.image.substring(D, P);
if (L = k.get(O, cc.Texture2D)) {
var x = new c.Tileset();
x.name = R.name;
x.columns = R.columns;
x.margin = R.margin;
x.spacing = R.spacing;
x.tilewidth = R.tilewidth;
x.tileheight = R.tileheight;
x.imagewidth = U.imagewidth;
x.imageheight = U.imageheight;
x.tilecount = 1;
x.firstgid = R.firstgid + parseInt(w);
x.texture = L;
this._tilesetGroup.addTileset(x);
}
}
}
this._tilesetGroup.createTexureFrames();
var F = [], H = this._data.layers;
for (N = 0; N < H.length; ++N) {
var j = H[N];
switch (j.type) {
case "objectgroup":
for (var G = 0; G < j.objects.length; ++G) {
var q = j.objects[G];
"spawn" === q.type ? F.push(q) : this.mgr.parseObj(this, q, this.endScale);
}
break;

default:
if ("pengzhuang" != j.name) {
if ("jianzhu" == j.name) {
C = !0;
for (var V = j.data, W = this._data.height * this._data.tileheight, K = 0, Y = 0; Y < this._data.height; ++Y) for (var Q = 0; Q < this._data.width; ++Q) {
if (0 != V[K]) {
(z = new cc.Node()).addComponent(h.ObjectBase);
(X = this._tilesetGroup.getSpriteByGID(V[K], 1)).active = !0;
if (X) {
z.addChild(X);
z.setPosition(cc.v3(Q * this._data.tilewidth, W - (Y + 1) * this._data.tileheight));
this.add2Scene(z);
}
}
++K;
}
} else if ("minishow" == j.name) {
var J = this.surfacelayer;
C && (J = this.ceilinglayer);
for (V = j.data, W = this._data.height * this._data.tileheight, K = 0, Y = 0; Y < this._data.height; ++Y) for (Q = 0; Q < this._data.width; ++Q) {
if (0 != V[K]) {
var z, X;
(z = new cc.Node()).addComponent(h.ObjectBase);
(X = this._tilesetGroup.getSpriteByGID(V[K], 1)).active = !0;
if (X) {
z.addChild(X);
z.setPosition(cc.v3(Q * this._data.tilewidth, W - (Y + 1) * this._data.tileheight));
J.addChild(z);
}
}
++K;
}
}
} else this.createGrid(j);
}
}
var Z = u.GameStates.getLastMapID();
if (this.id == Z) {
this.player = new cc.Node();
var $ = this.player.addComponent("MiniPlayer"), tt = this.player.addComponent(I.Runner);
this.player.addComponent("PStater");
t = _.RoleOtherInfo.getRoleCoatBaseData();
$.refreshLook(t);
var et = s.GSceneMgr.getPlayer();
tt.speed = et.getComponent(I.Runner).speed;
if (et.position.x) {
var ot = et.getPosition();
this.player.setPosition(ot);
} else this.spawnPos && this.player.setPosition(this.spawnPos);
this.player.setScale(.5 / this.endScale, .5 / this.endScale);
this.add2Scene(this.player);
} else if (this.player) {
this.removeFromScene(this.player);
this.getComponent("PathDrawer").stop();
this.player.destroy();
this.player = null;
}
var it = a.getChiefDiscipleData(this.id);
if (it) {
var nt = a.getItem(it.id, "chiefdisciple");
if (nt) {
this.firstNp = new cc.Node();
this.firstNp.addComponent("MiniNpc").setNpcID(1023);
this.firstNp.setScale(.5 / this.endScale, .5 / this.endScale);
this.firstNp.setPosition(nt.pox[0], nt.pox[1]);
this.add2Scene(this.firstNp);
var rt = this.gameCoor2Grid(nt.pox[0], nt.pox[1] - 160), at = this._grid.getNode(rt.x, rt.y);
at && (at.walkable = !1);
}
}
this.objectlayer.setPosition(-i * this.endScale / 2, -o * this.endScale / 2);
v.GuideMgr.addGuidePage(this, this.name);
v.GuideMgr.mapLoading = !1;
f.WorldBossModel.genBossIfNeeded(this, 1, S.LayerMask.default, !0);
var st = d.ActiveModel.getRandomBeggarInfo();
if (st && st.hasOwnProperty("map") && st.map == this.id) {
var lt = M.NpcFactory.createSpecialMiniNPC({
id: 10163
});
lt.setPosition(cc.v3(st.coordinate[0], st.coordinate[1]));
lt.setScale(.3 / this.endScale, .3 / this.endScale);
var ct = new cc.Node();
ct.setScale(1.5, 1.5);
var pt = ct.addComponent(cc.Sprite);
ct.setPosition(0, 80);
pt.spriteFrame = this.img;
lt.addChild(ct);
this.add2Scene(lt);
}
var ht = this;
this._displayList.sort(function(t, e) {
var o = t.getComponent("ObjectBase"), i = e.getComponent("ObjectBase");
t.getPosition(ht.out);
e.getPosition(ht.out2);
return t.y > e.y ? -1 : t.y < e.y ? 1 : o.sceneID < i.sceneID ? -1 : 1;
});
for (N = 0; N < this._displayList.length; ++N) this._displayList[N].setSiblingIndex(N);
var ut = this.mgr.changeMap();
this.mapBrushNpc(ut);
};
e.prototype.mapBrushNpc = function(t) {
for (var e in t) {
var o = t[e].taskId, i = t[e].evt;
t[e].count;
if (1 == parseInt(i[2]) || 3 == parseInt(i[2])) if (this.mgr.checkNpcId(i[1], i[3], o)) this.mgr.getBrushNpcSceneID(i[1], i[3], o); else {
var n = this.mgr.createEasyNpc(i[3]), r = this.mgr.getMapBrushNpcPos(i[1]);
if (!r) return;
var a = this.mgr.getBrushNpcNum(i[1], i[3], o);
if (0 == a) {
n.setPosition(r);
var s = this.gameCoor2Grid(r.x, r.y);
(f = this._grid.getNode(s.x, s.y)) && (f.walkable = !1);
} else {
var l = this.gameCoor2Grid(r.x, r.y), c = this.grid2GameCoor(l.x, l.y);
n.setPosition(cc.v2(c.x + (a - 1) % 2 * 80, c.y + this._data.height - Math.floor((a - 1) / 2) % 3 * 40));
}
this.add2Scene(n);
(u = n.getComponent("ObjectBase")).sceneID;
} else if (4 == parseInt(i[2])) {
if (h = this.getNpcById(i[3])) {
(u = h.getComponent("MiniNpc")) || (u = h.getComponent("MiniNPCSpecial"));
u.showNpc();
var p = this.gameCoor2Grid(h.position.x, h.position.y);
(f = this._grid.getNode(p.x, p.y)) && (f.walkable = !1);
}
} else if (5 == parseInt(i[2])) {
var h;
if (h = this.getNpcById(i[3])) {
var u, f;
(u = h.getComponent("MiniNpc")) || (u = h.getComponent("MiniNPCSpecial"));
u.hideNpc();
p = this.gameCoor2Grid(h.position.x, h.position.y);
(f = this._grid.getNode(p.x, p.y)) && (f.walkable = !0);
}
}
}
};
e.prototype.createGrid = function(t) {
var e = this._data.width, o = this._data.height;
this._grid = new g.Grid(e, o);
for (var i = t.data, n = 0, r = 0; r < o; ++r) for (var a = 0; a < e; ++a) {
this._grid.getNode(a, r).walkable = 0 == i[n];
++n;
}
};
e.prototype.add2Scene = function(t) {
var e = t.getComponent(h.ObjectBase);
t.groupIndex = S.LayerMask.default;
e.sceneID = ++this._sceneIDIncr;
this._sceneObjDic.set(e.sceneID, t);
this._displayList.push(t);
this.objectlayer.addChild(t);
};
e.prototype.getNpcById = function(t) {
return this._currentSceneNpc[t] ? this._currentSceneNpc[t] : null;
};
e.prototype.removeFromScene = function(t, e) {
void 0 === e && (e = !0);
var o = t.getComponent(h.ObjectBase), i = this._displayList.indexOf(t);
i >= 0 && this._displayList.splice(i, 1);
this._sceneObjDic.delete(o.sceneID);
var n = t.getComponent(m.Npc);
n && delete this._currentSceneNpc[n.getNpcID()];
this.objectlayer.removeChild(t, e);
e && t.destroy();
};
e.prototype.removeBrushNpcFromScene = function(t, e) {
void 0 === e && (e = !0);
var o = t.getComponent("ObjectBase"), i = this._displayList.indexOf(t);
i >= 0 && this._displayList.splice(i, 1);
this._sceneObjDic.delete(o.sceneID);
this.objectlayer.removeChild(t, e);
e && t.destroy();
};
e.prototype.grid2GCenterCoor = function(t, e, o) {
var i = this.grid2pixcenter(t, e, o);
return this.mapGameCoorConvert(i.x, i.y, o);
};
e.prototype.grid2pixcenter = function(t, e, o) {
var i;
(i = o || cc.v3()).x = (t + .5) * this._data.tilewidth;
i.y = (e + .5) * this._data.tileheight;
return i;
};
e.prototype.gameCoor2Grid = function(t, e, o) {
var i = this.mapGameCoorConvert(t, e, o);
return this.pixel2Grid(i.x, i.y, o);
};
e.prototype.grid2Pixel = function(t, e, o) {
var i;
(i = o || cc.v3()).x = t * this._data.tilewidth;
i.y = e * this._data.tileheight;
return i;
};
e.prototype.pixel2Grid = function(t, e, o) {
var i;
(i = o || cc.v3()).x = Math.floor(t / this._data.tilewidth);
i.y = Math.floor(e / this._data.tileheight);
return i;
};
e.prototype.grid2GameCoor = function(t, e, o) {
var i = this.grid2Pixel(t, e, o);
return this.mapGameCoorConvert(i.x, i.y, o);
};
e.prototype.mapGameCoorConvert = function(t, e, o) {
o || (o = cc.v3());
o.x = t;
o.y = this._data.height * this._data.tileheight - e;
return o;
};
Object.defineProperty(e.prototype, "grid", {
get: function() {
return this._grid;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "sceneObjDic", {
get: function() {
return this._sceneObjDic;
},
enumerable: !1,
configurable: !0
});
e.prototype.update = function() {};
e.prototype.cleanNode = function() {
this._displayList = [];
this._staticLayerGrp = [];
this._eventTriggers = {};
this.lasttlx = 0;
this.lasttly = 0;
this.lastbrx = 0;
this.lastbry = 0;
this._sceneObjDic = new Map();
this._tilesetGroup && this._tilesetGroup.dispose();
v.GuideMgr.deleteGuidePage(this.name);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.cleanNode();
};
r([ C(cc.Node) ], e.prototype, "surfacelayer", void 0);
r([ C(cc.Node) ], e.prototype, "pathlayer", void 0);
r([ C(cc.Node) ], e.prototype, "ceilinglayer", void 0);
r([ C(cc.Node) ], e.prototype, "objectlayer", void 0);
r([ C(cc.Node) ], e.prototype, "sceneContainer", void 0);
r([ C(cc.Node) ], e.prototype, "touchLayer", void 0);
r([ C(cc.SpriteFrame) ], e.prototype, "img", void 0);
return r([ b ], e);
}(E.UIComponent);
o.MiniMapScene = A;
cc._RF.pop();
}, {
"../../core/pathfinding/Grid": "Grid",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gamescenes/helpers/NpcFactory": "NpcFactory",
"../../gamescenes/maputils/Tileset": "Tileset",
"../../gamescenes/maputils/TilesetGroup": "TilesetGroup",
"../../gamescenes/objects/Npc": "Npc",
"../../gamescenes/objects/ObjectBase": "ObjectBase",
"../../gamescenes/objects/components/Runner": "Runner",
"../../mgrs/GSceneMgr": "GSceneMgr",
"../../models/ActiveModel": "ActiveModel",
"../../models/ColorVerModel": "ColorVerModel",
"../../models/GameStates": "GameStates",
"../../models/RoleOtherInfo": "RoleOtherInfo",
"../../models/WorldBossModel": "WorldBossModel",
"../../utils/LayerMask": "LayerMask",
"../guidUI/GuideMgr": "GuideMgr",
"../uicomponents/UIComponent": "UIComponent",
"./MiniMapMgr": "MiniMapMgr"
} ],