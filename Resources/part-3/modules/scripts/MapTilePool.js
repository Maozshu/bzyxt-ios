MapTilePool: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "884573bHoxI6qBH3IBfxoM9", "MapTilePool");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.mapTilePool = void 0;
var i = t("./MapTile"), n = function() {
function t() {
this.tiles = [];
}
t.prototype.get = function() {
return this.tiles.length <= 0 ? new i.MapTile() : this.tiles.pop();
};
t.prototype.put = function(t) {
t.reset();
this.tiles.push(t);
};
return t;
}();
o.mapTilePool = new n();
cc._RF.pop();
}, {
"./MapTile": "MapTile"
} ],