StaticLayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "87085qKiM1IWI4/qgsEzhNr", "StaticLayer");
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
o.StaticLayer = void 0;
var a = t("../utils/LayerMask"), s = t("./MapTilePool"), l = t("./maputils/MapUtils"), c = cc._decorator.ccclass, p = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.gids = null;
e.tsGroup = null;
e._tiles = {};
e.visibleTiles = {};
e.usableTiles = {};
e.emptyTiles = {};
return e;
}
e.prototype.onLoad = function() {};
e.prototype.updateDisplay = function(t, e) {
e || (e = l.MapUtils.mapWidth);
for (var o in this.visibleTiles) delete this.visibleTiles[o];
for (var i = t.x; i <= t.width; ++i) for (var n = t.y; n <= t.height; ++n) {
var r = i + n * e;
this.gids[r] && (this.visibleTiles[r] = !0);
}
for (var a in this._tiles) if (!this.visibleTiles[a]) {
this.usableTiles[a] = this._tiles[a];
delete this._tiles[a];
}
for (var s in this.visibleTiles) this._tiles[s] || (this.emptyTiles[s] = !0);
for (var c in this.emptyTiles) {
this.setupTile(Number(c));
delete this.emptyTiles[c];
}
for (var o in this.usableTiles) this.usableTiles[o].active = !1;
};
e.prototype.setupTile = function(t) {
var e = this.gids[t], o = this.tsGroup.getSfByGID(e);
if (o) {
var i = this.usableTiles[t];
if (i) delete this.usableTiles[t]; else for (var n in this.usableTiles) {
i = this.usableTiles[n];
delete this.usableTiles[n];
break;
}
if (!i) {
(i = s.mapTilePool.get()).setGroupIndex(a.LayerMask.map);
this.node.addChild(i);
}
i.active || (i.active = !0);
i.set(e, o, 0);
var r = t % l.MapUtils.mapWidth, c = Math.floor(t / l.MapUtils.mapWidth), p = l.MapUtils.grid2GameCoor(r, c);
i.setPosition(p);
i.active = !0;
this._tiles[t] = i;
}
};
e.prototype.recycleNodes = function() {
for (var t in this._tiles) s.mapTilePool.put(this._tiles[t]);
this.node.removeAllChildren(!1);
};
e.prototype.reset = function() {
for (var t in this._tiles) {
var e = this._tiles[t];
this.usableTiles[t] = e;
}
this._tiles = {};
for (var o in this.usableTiles) this.usableTiles[o].reset();
};
return r([ c ], e);
}(cc.Component);
o.StaticLayer = p;
cc._RF.pop();
}, {
"../utils/LayerMask": "LayerMask",
"./MapTilePool": "MapTilePool",
"./maputils/MapUtils": "MapUtils"
} ],