TowerScene: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0eca5vUGPRKdLamDv/KoDLj", "TowerScene");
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
o.TowerScene = void 0;
var a = t("../../core/events/MessageCenter"), s = t("../../mgrs/BundleMgr"), l = t("../../utils/EvName"), c = t("../../utils/LayerMask"), p = t("../maputils/MapUtils"), h = cc._decorator.ccclass, u = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.scene = null;
e.monsterNpc = null;
e.monsterBossNpc = null;
e.player = null;
e.floorNpc = null;
e.eventNpc = null;
e.collectNpc = null;
e._grid = null;
return e;
}
e.prototype.onLoad = function() {
this.retsNode();
this.addEventListeners();
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(l.EvName.SHOW_ADVENTURE_NPC_EVENT, this.onShowAdventureNpc, this);
a.MessageCenter.on(l.EvName.TOWER_DELETE_NPC_EVENT, this.onClearNpcEvent, this);
a.MessageCenter.on(l.EvName.TOWER_AUTO_FIGHT_EVENT, this.onAutoFightEvent, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(l.EvName.SHOW_ADVENTURE_NPC_EVENT, this.onShowAdventureNpc, this);
a.MessageCenter.off(l.EvName.TOWER_DELETE_NPC_EVENT, this.onClearNpcEvent, this);
a.MessageCenter.off(l.EvName.TOWER_AUTO_FIGHT_EVENT, this.onAutoFightEvent, this);
};
e.prototype.onShowAdventureNpc = function() {
this.retsNode();
if (this.floorNpc) {
var t = p.MapUtils.gameCoor2Grid(this.floorNpc.position.x, this.floorNpc.position.y), e = this._grid.getNode(t.x, t.y);
e && (e.walkable = !1);
this.floorNpc.active = !0;
}
if (this.monsterNpc) {
var o = p.MapUtils.gameCoor2Grid(this.monsterNpc.position.x, this.monsterNpc.position.y);
(i = this._grid.getNode(o.x, o.y)) && (i.walkable = !0);
this.scene.removeFromScene(this.monsterNpc);
this.monsterNpc = null;
this.player.active = !0;
}
if (this.monsterBossNpc) {
var i;
o = p.MapUtils.gameCoor2Grid(this.monsterBossNpc.position.x, this.monsterBossNpc.position.y);
(i = this._grid.getNode(o.x, o.y)) && (i.walkable = !0);
this.scene.removeFromScene(this.monsterBossNpc);
this.monsterBossNpc = null;
this.player.active = !0;
}
};
e.prototype.onClearNpcEvent = function() {
this.retsNode();
if (this.eventNpc) {
var t = p.MapUtils.gameCoor2Grid(this.eventNpc.position.x, this.eventNpc.position.y);
(e = this._grid.getNode(t.x, t.y)) && (e.walkable = !0);
this.scene.removeFromScene(this.eventNpc);
this.eventNpc = null;
}
if (this.collectNpc) {
var e;
t = p.MapUtils.gameCoor2Grid(this.collectNpc.position.x, this.collectNpc.position.y);
(e = this._grid.getNode(t.x, t.y)) && (e.walkable = !0);
this.scene.removeFromScene(this.collectNpc);
this.collectNpc = null;
}
};
e.prototype.onAutoFightEvent = function() {
var t = this;
this.retsNode();
if (this.eventNpc) {
var e = this.eventNpc.x, o = this.eventNpc.y;
this.eventNpc.active = !1;
s.default.common.load("ui/uiSpine/lhyanwu", sp.SkeletonData, function(i, n) {
if (n) {
var r = new cc.Node();
r.groupIndex = c.LayerMask.map;
r.addComponent("ObjectBase");
r.x = e;
r.y = o;
t.scene.add2Scene(r);
var a = r.addComponent(sp.Skeleton);
a.premultipliedAlpha = !1;
a.skeletonData = n;
a.setAnimation(0, "lhyanwu", !1);
a.setEventListener(function(t, e) {
e.data.name.indexOf("sfx_");
});
a.setCompleteListener(function() {
t.scene.removeFromScene(r);
t.eventNpc.active = !0;
t.eventNpc.getComponent("EventNpc").setNewEventIcon();
});
}
});
}
};
e.prototype.retsNode = function() {
this.scene = this.getComponent("GSceneMap");
if (this.scene) {
this.monsterNpc = this.scene.monsterNpc;
this.monsterBossNpc = this.scene.monsterBossNpc;
this.player = this.scene.player;
this.floorNpc = this.scene.floorNpc;
this.eventNpc = this.scene.eventNpc;
this.collectNpc = this.scene._collectNpc;
this._grid = this.scene._grid;
}
};
e.prototype.onDestroy = function() {
this.removeEventListeners();
s.default.common.release("ui/uiSpine/lhyanwu", sp.SkeletonData);
this.scene = null;
this.monsterNpc = null;
this.monsterBossNpc = null;
this.player = null;
this.floorNpc = null;
this.eventNpc = null;
this.collectNpc = null;
this._grid = null;
};
return r([ h ], e);
}(cc.Component);
o.TowerScene = u;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../mgrs/BundleMgr": "BundleMgr",
"../../utils/EvName": "EvName",
"../../utils/LayerMask": "LayerMask",
"../maputils/MapUtils": "MapUtils"
} ],