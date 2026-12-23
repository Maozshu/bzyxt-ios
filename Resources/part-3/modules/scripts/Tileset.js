Tileset: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "54b7bSr2MFHRqIM/PxyMU6e", "Tileset");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.Tileset = void 0;
var i = function() {
function t() {
this.name = null;
this.tilewidth = 0;
this.tileheight = 0;
this.imagewidth = 0;
this.imageheight = 0;
this.spacing = 0;
this.margin = 0;
this.tilecount = 0;
this.columns = 0;
this.firstgid = 0;
this.texture = null;
}
t.prototype.retain = function() {
this.texture && this.texture.addRef();
};
t.prototype.dispose = function() {
this.texture && this.texture.decRef();
this.texture = null;
};
return t;
}();
o.Tileset = i;
cc._RF.pop();
}, {} ],