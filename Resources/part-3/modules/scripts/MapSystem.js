MapSystem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "121a6lgvGxFyZK8lzcwskic", "MapSystem");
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
o.MapSystem = void 0;
var a = t("../../core/events/MessageCenter"), s = t("../../mgrs/BundleMgr"), l = t("../../mgrs/GSceneMgr"), c = t("../../models/MultiPlayerModel"), p = t("../../utils/EvName"), h = t("../../gui/uicomponents/UIComponent"), u = t("../../gameconfigs/CFMgr"), f = t("../../gameconfigs/LangMgr"), d = t("../../core/ui/mgrs/PopUpMgr"), g = t("../../core/resmgr/ResMgr"), m = t("../../models/ColorVerModel"), y = t("./MiniMapScene"), v = t("../guidUI/GuideMgr"), _ = cc._decorator, S = _.ccclass, M = _.property, I = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.smallMapContainer = null;
e.smallMapBtn = null;
e.smallMap = null;
e.smallLabel = null;
e.middleMapContainer = null;
e.middleMapBtn = null;
e.middleMap = null;
e.middleLabel = null;
e.bigLabel = null;
e.bigMapNode = null;
e.mapNode = null;
e.backBtn = null;
e.loadingNode = null;
e.sprites = [];
e.mapId = -1;
e.typeId = -1;
e.mSize = null;
e.curSceneID = -1;
e.endScale = 1;
e.curMiddleMapId = 0;
e.prefabName = "map/minimapUI";
return e;
}
e.prototype.start = function() {
v.GuideMgr.addGuidePage(this);
this.bigLabel = this.getPathByNode("MapTable/BottomNode/BigMap/Background/Label").getComponent(cc.Label);
this.middleLabel = this.getPathByNode("MapTable/BottomNode/MiddleMap/Label").getComponent(cc.Label);
this.smallLabel = this.getPathByNode("MapTable/BottomNode/SmallMap/Background/Label").getComponent(cc.Label);
this.loadingNode.active = !1;
var t = this.middleMap.getContentSize();
this.mSize = cc.size(t.width, t.height);
if (1e3 != this.mapId && 5e3 != this.mapId) {
var e = u.getItem(this.mapId, "map");
this.typeId = e.Type;
this.bigLabel.string = f.getText(4637);
this.middleLabel.string = f.getText(this.typeId);
this.smallLabel.string = f.getText(e.Name);
this.showSmallMap(this.mapId);
} else {
this.showBigMap();
this.mapNode.active = !1;
}
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(p.EvName.OPEN_SMALL_MAP, this.onOpenSmallMap, this);
a.MessageCenter.on(p.EvName.OPEN_MIDDLE_MAP, this.onOpenMiddleMap, this);
a.MessageCenter.on(p.EvName.STOP_PLAYER, this.onStopEvent, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(p.EvName.OPEN_SMALL_MAP, this.onOpenSmallMap, this);
a.MessageCenter.off(p.EvName.OPEN_MIDDLE_MAP, this.onOpenMiddleMap, this);
a.MessageCenter.off(p.EvName.STOP_PLAYER, this.onStopEvent, this);
};
e.prototype.onStopEvent = function() {
var t, e = null === (t = this.smallMap.getComponent(y.MiniMapScene)) || void 0 === t ? void 0 : t.player;
e && e.getComponent("MiniPlayer").stop();
this.onCloseBtn();
};
e.prototype.onCloseBtn = function() {
v.GuideMgr.deleteGuidePage(this.node.name);
d.PopUpMgr.removePopUp(this.node);
l.GSceneMgr.showingMiniMap = !1;
};
e.prototype.showSmallMap = function(t) {
var e = this, o = this;
function i() {
var e = u.getItem(t, "map");
v.GuideMgr.mapLoading = !0;
o.smallLabel.string = f.getText(e.Name);
o.smallMapBtn.node.active = !0;
o.smallMap.active = !0;
o.smallMapContainer.active = !0;
o.typeId = e.Type;
o.middleLabel.string = f.getText(e.Type);
o.middleMapBtn.node.active = !0;
o.middleMapBtn.interactable = !0;
o.middleMapBtn.getComponent(cc.Sprite).spriteFrame = o.sprites[0];
o.middleMap.active = !1;
o.middleMapContainer.active = !1;
o.bigMapNode.destroyAllChildren();
o.backBtn.active = t != o.mapId;
}
if (this.curSceneID != t) {
this.loadingNode.active = !0;
var n = o.smallMap.getComponent("MiniMapScene");
return new Promise(function(e, o) {
var i = cc.assetManager.getBundle("maps"), n = "newmaps/" + t;
if (!i.getInfoWithPath(n)) {
n = "coloredmaps/" + t;
1 == m.ColorVerModel.colorState && (n = "graymaps/" + t);
}
i.load(n, function(t, r) {
if (t) o(t.stack); else {
i.release(n);
e(r._nativeAsset.data);
}
});
}).then(function(r) {
var a = r.tilesets.length, l = [];
l.push({
path: "map/shuntianfu",
bundle: s.default.prefabs,
type: cc.Prefab
});
for (var c = m.ColorVerModel.getCurrentRes(), p = 0; p < a; ++p) {
var h = r.tilesets[p];
if (h.hasOwnProperty("image")) {
var u = o.getImgPath(h.image);
c.getInfoWithPath(u) && l.push({
path: u,
bundle: c,
type: cc.Texture2D
});
} else for (var f in h.tiles) {
var d = o.getImgPath(h.tiles[f].image);
c.getInfoWithPath(d) && l.push({
path: d,
bundle: c,
type: cc.Texture2D
});
}
}
return new Promise(function(a) {
g.ResMgr.loadGroup(l, function(t, e) {
o.loadingNode.getChildByName("Loading").getComponent(cc.Label).string = "loading..." + Math.floor(t / e * 100) + "%";
}, function() {
i();
n.id = t;
n.from = o.curSceneID;
e.curSceneID = t;
n.setMapData(r);
a();
e.loadingNode.active = !1;
});
});
});
}
i();
};
e.prototype.showMiddleMap = function(t) {
this.smallMapBtn.node.active = !1;
this.smallMap.active = !1;
this.smallMapContainer.active = !1;
this.middleMapContainer.active = !0;
this.middleMapBtn.interactable = !1;
this.middleMapBtn.getComponent(cc.Sprite).spriteFrame = this.sprites[1];
this.backBtn.active = !0;
if (t != this.curMiddleMapId) {
this.curMiddleMapId = t;
this.middleMap.destroyAllChildren();
var e = this;
s.default.prefabs.load("map/minimap" + t, cc.Prefab, function(o, i) {
var n = cc.instantiate(i);
n.setPosition(0, 0);
var r = n.getContentSize(), a = n.addComponent("MapNavigator");
a.prefabName = "map/minimap" + t;
a.nowMapId = e.mapId;
var s = cc.size(.9 * e.mSize.width, e.middleMap.height), l = .9 * s.height, c = .756 * s.height, p = .756 * s.width / r.width, h = r.height * p;
e.endScale = 1;
e.endScale = h <= c ? 1 : h > c && h < l ? p : l / r.height;
n.setScale(e.endScale, e.endScale);
var u = r.width * e.endScale, f = (r.height, e.endScale, e.middleMap);
if (u > s.width) f.width = r.width / .9 + (u - .9 * r.width); else {
f.setContentSize(e.mSize.width, f.height);
f.width = e.mSize.width;
}
e.middleMap.active = !0;
e.middleMap.setPosition(0, 0);
e.middleMap.addChild(n);
});
} else {
this.middleMap.active = !0;
this.middleMap.setPosition(0, 0);
}
};
e.prototype.showBigMap = function() {
var t = this;
if (!(c.MultiPlayerModel.selectChannelId > 0)) {
this.smallMapBtn.node.active = !1;
this.middleMapBtn.node.active = !1;
this.smallMap.active = !1;
this.middleMap.active = !1;
var e = this;
s.default.prefabs.load("map/WorldMap", cc.Prefab, function(o, i) {
var n = cc.instantiate(i), r = n.getComponent("MiniMap");
r.backMapId = e.mapId;
5e3 == e.mapId ? r.type = 1 : r.type = 0;
t.bigMapNode.addChild(n);
});
}
};
e.prototype.getImgPath = function(t) {
var e = (t = t.replace(/[ ]/g, "")).indexOf("ziyuan"), o = t.lastIndexOf(".");
return t.substring(e, o);
};
e.prototype.onOpenSmallMap = function(t, e) {
if (0 != u.getItem(e, "map").Type) if (1e3 != e && 5e3 != e) this.showSmallMap(e); else {
d.PopUpMgr.removePopUp(this.node);
l.GSceneMgr.showingMiniMap = !1;
v.GuideMgr.deleteGuidePage(this.node.name);
}
};
e.prototype.onOpenMiddleMap = function(t, e) {
if (e && 0 != parseInt(e)) {
this.mapNode.active = !0;
this.typeId = parseInt(e);
this.bigMapNode.destroyAllChildren();
this.middleMapBtn.node.active = !0;
this.middleLabel.string = f.getText(e);
this.showMiddleMap(parseInt(e));
}
};
e.prototype.onBigMapBtn = function() {
this.showBigMap();
};
e.prototype.onMiddleMapBtn = function() {
this.showMiddleMap(this.typeId);
};
e.prototype.onBackBtn = function() {
if (1e3 != this.mapId && 5e3 != this.mapId) {
var t = u.getItem(this.mapId, "map");
this.typeId = t.Type;
this.showSmallMap(this.mapId);
this.middleLabel.string = f.getText(this.typeId);
} else {
this.showBigMap();
this.mapNode.active = !1;
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
a.MessageCenter.dispatch(p.EvName.HIDE_DART_CAR, !1);
s.default.prefabs.release("map/WorldMap", cc.Prefab);
v.GuideMgr.deleteGuidePage(this.node.name);
};
r([ M(cc.Node) ], e.prototype, "smallMapContainer", void 0);
r([ M(cc.Button) ], e.prototype, "smallMapBtn", void 0);
r([ M(cc.Node) ], e.prototype, "smallMap", void 0);
r([ M(cc.Label) ], e.prototype, "smallLabel", void 0);
r([ M(cc.Node) ], e.prototype, "middleMapContainer", void 0);
r([ M(cc.Button) ], e.prototype, "middleMapBtn", void 0);
r([ M(cc.Node) ], e.prototype, "middleMap", void 0);
r([ M(cc.Label) ], e.prototype, "middleLabel", void 0);
r([ M(cc.Label) ], e.prototype, "bigLabel", void 0);
r([ M(cc.Node) ], e.prototype, "bigMapNode", void 0);
r([ M(cc.Node) ], e.prototype, "mapNode", void 0);
r([ M(cc.Node) ], e.prototype, "backBtn", void 0);
r([ M(cc.Node) ], e.prototype, "loadingNode", void 0);
r([ M([ cc.SpriteFrame ]) ], e.prototype, "sprites", void 0);
return r([ S ], e);
}(h.UIComponent);
o.MapSystem = I;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../core/resmgr/ResMgr": "ResMgr",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/uicomponents/UIComponent": "UIComponent",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/GSceneMgr": "GSceneMgr",
"../../models/ColorVerModel": "ColorVerModel",
"../../models/MultiPlayerModel": "MultiPlayerModel",
"../../utils/EvName": "EvName",
"../guidUI/GuideMgr": "GuideMgr",
"./MiniMapScene": "MiniMapScene"
} ],