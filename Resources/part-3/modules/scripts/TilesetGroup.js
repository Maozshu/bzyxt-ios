TilesetGroup: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "00b7aRjqh5Gbbrueywbwaky", "TilesetGroup");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.TilesetGroup = void 0;
var i = t("../../utils/LayerMask"), n = t("../MapTilePool"), r = function() {
function t() {
this._tilesets = [];
this._gid2TexFrame = {};
}
t.prototype.addTileset = function(t) {
t.retain();
this._tilesets.push(t);
};
t.prototype.createTexureFrames = function() {
for (var t = this._tilesets.length, e = 0; e < t; ++e) {
var o = this._tilesets[e], i = Math.floor((o.imagewidth - o.margin - o.tilewidth) / (o.tilewidth + o.spacing)) + 1;
i <= 0 && (i = 1);
for (var n = 0; n < o.tilecount; ++n) {
var r = n % i, a = Math.floor(n / i), s = o.firstgid + n, l = o.margin + r * (o.tilewidth + o.spacing), c = o.margin + a * (o.tileheight + o.spacing), p = o.texture, h = Math.min(o.tilewidth, o.imagewidth), u = Math.min(o.tileheight, o.imageheight), f = p ? new cc.SpriteFrame() : null;
if (f) {
f.setTexture(p);
f.setRect(cc.rect(l, c, h, u));
this._gid2TexFrame[s] = f;
} else cc.log(o.name);
}
}
};
t.prototype.getTexFrame = function(t) {
return this._gid2TexFrame.hasOwnProperty(t) ? this._gid2TexFrame[t] : null;
};
t.prototype.getSpriteByGID = function(t, e, o) {
void 0 === e && (e = 0);
void 0 === o && (o = i.LayerMask.default);
var r = this.getSfByGID(t), a = n.mapTilePool.get();
a.setGroupIndex(o);
a.set(t, r, e);
return a;
};
t.prototype.getSfByGID = function(t) {
var e = cc.TiledMap.TileFlag, o = t & ~(e.HORIZONTAL | e.VERTICAL | e.DIAGONAL);
return this.getTexFrame(o);
};
t.prototype.dispose = function() {
for (var t in this._gid2TexFrame) this._gid2TexFrame[t].destroy();
for (var e = 0; e < this._tilesets.length; ++e) this._tilesets[e].dispose();
};
return t;
}();
o.TilesetGroup = r;
cc._RF.pop();
}, {
"../../utils/LayerMask": "LayerMask",
"../MapTilePool": "MapTilePool"
} ],