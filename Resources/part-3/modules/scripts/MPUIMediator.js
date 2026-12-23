MPUIMediator: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3b85fyAXWVPrZkIlwcQ9VS9", "MPUIMediator");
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
o.MPUIMediator = void 0;
var a = t("../../gamescenes/maputils/Tileset"), s = t("../../gamescenes/maputils/TilesetGroup"), l = t("../../mgrs/GSceneMgr"), c = t("../../mgrs/SoundMgr"), p = t("../../utils/EvName"), h = t("../../utils/LayerMask"), u = t("../battle/btcomps/BattleNumber"), f = t("../uicomponents/UIComponent"), d = t("../../utils/SpineUtils"), g = cc._decorator, m = g.ccclass, y = g.property, v = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.outerContainer = null;
e.bg = null;
e.playerContainer = null;
e.lineContainer = null;
e.selectIcon = null;
e.effectLayer = null;
e.touchLayer = null;
e.roundTxt = null;
e.btnArr = [];
e.mask = null;
e.nlLabel = null;
e.gridLayer = null;
e.gridShowLayer = null;
e.line = null;
e.statBtn = null;
e.countDownTxt = null;
e.mpBubbleBtn = null;
e.fullscreenEffectLayer = null;
e.bottomfullscreenEffectLayer = null;
e.interactable = !0;
e._tilesetGroup = null;
e._data = null;
e._disabledBtns = [];
e.deadOnlyBtnIDs = [ 4, 6, 7 ];
e.roomID = null;
e.battleID = null;
e.isbtnTrigger = !1;
e.attackMpCost = -1;
e.atkSkillID = 0;
e.dataArr = [];
e.lineActors = [];
e.lines = [];
e.lineActorNum = 3;
e.lineEffType = 204;
e.fightEffectNode = null;
return e;
}
e.prototype.setLine = function(t, e, o) {
var i, n, r = this.lineActors[t].node, a = this.lineActors[e].node, s = this.lineContainer.children[o];
if (r.x < a.x) {
i = r;
n = a;
} else {
i = a;
n = r;
}
s.setPosition(i.getPosition());
var l = Math.abs(r.x - a.x), c = Math.abs(r.y - a.y), p = Math.sqrt(Math.pow(l, 2) + Math.pow(c, 2));
s.width = p;
if (r.y != a.y) {
var h = Math.atan(c / l);
s.angle = 180 * h / Math.PI;
i.y > n.y && (s.angle = -s.angle);
} else s.angle = 0;
};
e.prototype.setLines = function() {
if (2 == this.lineActors.length) for (var t = [ [ 0, 1 ] ], e = 0; e < t.length; e++) this.setLine(t[e][0], t[e][1], e); else if (3 == this.lineActors.length) for (t = [ [ 0, 1 ], [ 0, 2 ], [ 1, 2 ] ], 
e = 0; e < t.length; e++) this.setLine(t[e][0], t[e][1], e);
};
e.prototype.addLines = function(t) {
this.lineActors = [];
var e = [];
for (var o in t) o.includes("npc") || t[o].triangleType >= 0 && this.lineActors.push(t[o]);
this.lineContainer.removeAllChildren();
if (0 == this.lineContainer.children.length) {
var i = -1;
if (2 == this.lineActors.length) for (var n = 0; n < this.lineActors.length - 1; n++) {
var r = cc.instantiate(this.line);
this.lineContainer.addChild(r);
i = 0;
} else if (3 == this.lineActors.length) {
for (n = 0; n < this.lineActors.length; n++) {
r = cc.instantiate(this.line);
this.lineContainer.addChild(r);
e.push(this.lineActors[n].triangleType);
}
e.sort(function(t, e) {
return e - t;
});
i = e[0];
}
if (this.lineContainer.children.length > 0) {
var a = [ "s_line_st", "a_line_st", "r_line_st", "o_line_st" ];
for (n = 0; n < this.lineContainer.children.length; n++) i >= 0 && this.setSpriteFrameName(this.lineContainer.children[n], "ui/spbattle/battlepanel", a[i]);
}
}
};
e.prototype.update = function() {
this.lineContainer.children.length >= 1 && this.setLines();
};
e.prototype.setRound = function(t) {
this.roundTxt.setNumber(t);
};
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.line.removeFromParent(!1);
l.GSceneMgr.hideScene();
c.SoundMgr.stopMusic();
for (var e = c.SoundMgr.lastMusicUrl; ;) {
var o = "battle" + (1 + Math.floor(2 * Math.random()));
if (e != o) {
e = o;
break;
}
}
c.SoundMgr.playBgMusic(e, !0, !1, !1);
this.mpBubbleBtn.active = !1;
};
e.prototype.setMapData = function(t, e) {
void 0 === e && (e = {});
this._data = t;
var o = cc.assetManager.getBundle("colorRes"), i = this._data.width * this._data.tilewidth, n = this._data.height * this._data.tileheight, r = this.bg.getPosition();
r.x = .5 * -i;
r.y = .5 * -n;
this.bg.setPosition(r);
this._tilesetGroup ? this._tilesetGroup.dispose() : this._tilesetGroup = new s.TilesetGroup();
for (var l = this._data.tilesets, c = 0; c < l.length; ++c) {
var p = l[c];
if (p.hasOwnProperty("image")) {
var u = new a.Tileset();
u.name = p.name;
u.columns = p.columns;
u.margin = p.margin;
u.spacing = p.spacing;
u.tilewidth = p.tilewidth;
u.tileheight = p.tileheight;
u.imagewidth = p.imagewidth;
u.imageheight = p.imageheight;
u.tilecount = p.tilecount;
u.firstgid = p.firstgid;
p.image = p.image.replace(/[ ]/g, "");
var f = p.image.indexOf("ziyuan"), d = p.image.lastIndexOf("."), g = p.image.substring(f, d);
if (!o.getInfoWithPath(g)) continue;
u.texture = o.get(g);
this._tilesetGroup.addTileset(u);
} else for (var m in p.tiles) {
var y = p.tiles[m], v = new a.Tileset();
v.name = p.name;
v.columns = p.columns;
v.margin = p.margin;
v.spacing = p.spacing;
v.tilewidth = p.tilewidth;
v.tileheight = p.tileheight;
v.imagewidth = y.imagewidth;
v.imageheight = y.imageheight;
v.tilecount = 1;
v.firstgid = p.firstgid + parseInt(m);
y.image = y.image.replace(/[ ]/g, "");
f = y.image.indexOf("ziyuan"), d = y.image.lastIndexOf("."), g = y.image.substring(f, d);
if (o.getInfoWithPath(g)) {
v.texture = o.get(g);
this._tilesetGroup.addTileset(v);
}
}
}
this._tilesetGroup.createTexureFrames();
var _ = this._data.layers;
for (c = 0; c < _.length; ++c) {
var S = _[c];
S.type;
if ("pengzhuang" != S.name) if ("jianzhu" == S.name) ; else if (1 == S.visible) {
var M = S.data, I = this._data.height * this._data.tileheight, E = new cc.Node();
E.groupIndex = h.LayerMask.default;
this.bg.addChild(E);
for (var T = 0, b = 0; b < this._data.height; ++b) for (var C = 0; C < this._data.width; ++C) {
if (0 != M[T]) {
var A = this._tilesetGroup.getSpriteByGID(M[T]);
A.active = !0;
if (A) {
A.getPosition(r);
r.x = C * this._data.tilewidth;
r.y = I - b * this._data.tileheight;
A.setPosition(r);
E.addChild(A);
}
}
++T;
}
}
}
this.addFightEffect(e);
};
e.prototype.addFightEffect = function(t) {
if (t && t.hasOwnProperty("fight_effect") && "0" != t.fight_effect) {
var e = this;
this.fightEffectNode = d.SpineUtils.addSpineNode("ui/uiSpine/mapanimation/" + t.fight_effect, function() {
d.SpineUtils.setRandomAni(e.fightEffectNode.getComponent(sp.Skeleton));
}, null, !0);
var o = this._data.width * this._data.tilewidth, i = this._data.height * this._data.tileheight;
this.fightEffectNode.x = .5 * o;
this.fightEffectNode.y = .5 * i;
this.bg.addChild(this.fightEffectNode);
}
};
e.prototype.onStatBtnClick = function() {
this.node.emit(p.EvName.ON_STAT_BTN_CLICK);
};
e.prototype.onBtnClick = function(t, e) {
this.node.emit(p.EvName.BATTLE_BTN_CLICK, e);
};
e.prototype.onMpBubbleClick = function() {
this.node.emit(p.EvName.DOUBLE_PLAY_SPEED_BUBBLE);
};
e.prototype.enableBtns = function(t, e) {
void 0 === e && (e = !1);
for (var o = 1; o < this.btnArr.length; ++o) this._disabledBtns.indexOf(o) >= 0 || e && this.deadOnlyBtnIDs.indexOf(o) < 0 || (this.btnArr[o].interactable = t);
this.selectIcon.active = this.interactable = t;
t && this.getMpultsklls();
};
e.prototype.addDisabledBtn = function(t) {
if (this.btnArr[t]) {
if (this._disabledBtns.indexOf(t) >= 0) return;
this._disabledBtns.push(t);
this.btnArr[t].interactable = !1;
}
};
e.prototype.removeDisabledBtn = function(t) {
if (this.btnArr[t]) {
var e = this._disabledBtns.indexOf(t), o = this.btnArr[t].node.active;
e >= 0 && o && this._disabledBtns.splice(e, 1);
}
};
e.prototype.setRoomId = function(t) {
this.roomID = t;
};
e.prototype.setBattleID = function(t) {
this.battleID = t;
};
e.prototype.getMpultsklls = function() {
this.checkUniqueskillRelease(this.dataArr);
};
e.prototype.changButtonLabelColor = function(t, e) {
this.btnArr[t].getComponentInChildren(cc.Label).node.color = e;
};
e.prototype.checkUniqueskillRelease = function(t) {
var e = !0, o = [];
if (t && t.length > 0) {
for (var i = 0, n = 0; n < t.length; ++n) {
var r = t[n];
if (!([ 1921, 1922, 1923, 1992, 1988, 2082, 2124, 2165 ].indexOf(r.id) >= 0)) {
if (r.s > 1) {
i++;
r.enable && i--;
}
o.push(r);
}
}
0 != o.length && i == o.length && (e = !1);
} else e = !1;
this.changButtonLabelColor(2, e ? cc.color(0, 0, 0, 255) : cc.color(150, 150, 150, 255));
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.line.destroy();
this.node.targetOff(this);
this._tilesetGroup.dispose();
l.GSceneMgr.showScene();
if (this.fightEffectNode) {
d.SpineUtils.clearSkeletonData(this.fightEffectNode);
this.fightEffectNode = null;
}
};
r([ y(cc.Node) ], e.prototype, "outerContainer", void 0);
r([ y(cc.Node) ], e.prototype, "bg", void 0);
r([ y(cc.Node) ], e.prototype, "playerContainer", void 0);
r([ y(cc.Node) ], e.prototype, "lineContainer", void 0);
r([ y(cc.Node) ], e.prototype, "selectIcon", void 0);
r([ y(cc.Node) ], e.prototype, "effectLayer", void 0);
r([ y(cc.Node) ], e.prototype, "touchLayer", void 0);
r([ y(u.BattleNumber) ], e.prototype, "roundTxt", void 0);
r([ y(cc.Button) ], e.prototype, "btnArr", void 0);
r([ y(cc.Node) ], e.prototype, "mask", void 0);
r([ y(cc.Label) ], e.prototype, "nlLabel", void 0);
r([ y(cc.Node) ], e.prototype, "gridLayer", void 0);
r([ y(cc.Node) ], e.prototype, "gridShowLayer", void 0);
r([ y(cc.Node) ], e.prototype, "line", void 0);
r([ y(cc.Button) ], e.prototype, "statBtn", void 0);
r([ y(cc.Label) ], e.prototype, "countDownTxt", void 0);
r([ y(cc.Node) ], e.prototype, "mpBubbleBtn", void 0);
r([ y(cc.Node) ], e.prototype, "fullscreenEffectLayer", void 0);
r([ y(cc.Node) ], e.prototype, "bottomfullscreenEffectLayer", void 0);
return r([ m ], e);
}(f.UIComponent);
o.MPUIMediator = v;
cc._RF.pop();
}, {
"../../gamescenes/maputils/Tileset": "Tileset",
"../../gamescenes/maputils/TilesetGroup": "TilesetGroup",
"../../mgrs/GSceneMgr": "GSceneMgr",
"../../mgrs/SoundMgr": "SoundMgr",
"../../utils/EvName": "EvName",
"../../utils/LayerMask": "LayerMask",
"../../utils/SpineUtils": "SpineUtils",
"../battle/btcomps/BattleNumber": "BattleNumber",
"../uicomponents/UIComponent": "UIComponent"
} ],