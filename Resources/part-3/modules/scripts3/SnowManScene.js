SnowManScene: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "84a50OUQ+xAZ7wuhOeu25pJ", "SnowManScene");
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
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/models/SnowManModel"), p = t("../../../scripts/utils/EvName"), l = t("../../../scripts/gamescenes/maputils/MapUtils"), h = t("../../../scripts/gamescenes/helpers/NpcFactory"), u = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.scene = null;
e.touchHelper = null;
e._grid = null;
e._sceneObjDic = new Map();
e._astar = null;
e.firecracker = null;
e.snowNpc = null;
e.treasureBox = {};
return e;
}
e.prototype.onLoad = function() {
this.scene = this.getComponent("GSceneMap");
if (this.scene) {
this.touchHelper = this.getComponent("TouchHelper");
this._grid = this.scene.grid;
this._astar = this.touchHelper._astar;
this._sceneObjDic = this.scene._sceneObjDic;
this.firecracker = this.scene.firecracker;
}
this.addEventListeners();
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(p.EvName.REFRESH_FIRECRACK_EVENT, this.refreshFirecrackerNpc, this);
a.MessageCenter.on(p.EvName.REMOVE_SNOWBOX_EVENT, this.removeClearTreasure, this);
a.MessageCenter.on(p.EvName.FIRECRACK_PO_EVENT, this.getFirecrackerActive, this);
a.MessageCenter.on(p.EvName.FIRECRACK_ACTIVE_END_EVENT, this.endFirecrackerActive, this);
a.MessageCenter.on(p.EvName.DELETE_FIRECRACK_BOX_EVENT, this.clearFirecrackerBox, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(p.EvName.REFRESH_FIRECRACK_EVENT, this.refreshFirecrackerNpc, this);
a.MessageCenter.off(p.EvName.REMOVE_SNOWBOX_EVENT, this.removeClearTreasure, this);
a.MessageCenter.off(p.EvName.FIRECRACK_PO_EVENT, this.getFirecrackerActive, this);
a.MessageCenter.off(p.EvName.FIRECRACK_ACTIVE_END_EVENT, this.endFirecrackerActive, this);
a.MessageCenter.off(p.EvName.DELETE_FIRECRACK_BOX_EVENT, this.clearFirecrackerBox, this);
};
e.prototype.removeClearTreasure = function(t, e) {
this.treasureBox.hasOwnProperty(e) && this.scene.removeFromScene(this.treasureBox[e]);
};
e.prototype.refreshFirecrackerNpc = function() {
this.firecracker && this.firecracker.getComponent("Firecracker").setNpcSize();
};
e.prototype.getFirecrackerActive = function() {
var t = r.getItem(2, "activetime");
0 == parseInt(t.position) ? this.firecracker.getComponent("Firecracker").showPlayAction() : this.firecracker && this.scene.removeFromScene(this.firecracker);
};
e.prototype.endFirecrackerActive = function() {
this.produceFirecrackerBox();
};
e.prototype.produceFirecrackerBox = function() {
for (var t = c.SnowManModel.getCurBox(), e = 0; e < t; e++) {
var o = h.NpcFactory.createFirecrackerBoxNpc(e), i = l.MapUtils.mapGameCoorConvert(this.firecracker.x, this.firecracker.y), s = i.x + 20 * Math.random(), n = i.y - 20 * Math.random(), r = l.MapUtils.mapGameCoorConvert(s, n);
o.setPosition(r);
this.scene.add2Scene(o);
this.treasureBox[e] = o;
var a = l.MapUtils.gameCoor2Grid(o.x, o.y), p = this.scene._grid.getNode(a.x, a.y);
p && (p.walkable = !1);
}
};
e.prototype.clearFirecrackerBox = function(t, e) {
this.treasureBox.hasOwnProperty(e) && this.scene.removeFromScene(this.treasureBox[e]);
};
e.prototype.onDestroy = function() {
this.removeEventListeners();
};
return n([ u ], e);
}(cc.Component);
o.default = d;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gamescenes/helpers/NpcFactory": void 0,
"../../../scripts/gamescenes/maputils/MapUtils": void 0,
"../../../scripts/models/SnowManModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],