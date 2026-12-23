StaticLayerPool: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6835eyj9vxPtqtSyvUGe4OP", "StaticLayerPool");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.staticLayerPool = void 0;
var i = t("./StaticLayer"), n = function() {
function t() {
this.layers = [];
this.max = 5;
}
t.prototype.get = function() {
if (this.layers.length <= 0) {
var t = new cc.Node();
t.addComponent(i.StaticLayer);
return t;
}
return this.layers.pop();
};
t.prototype.put = function(t) {
if (this.layers.length !== this.max) {
t.getComponent(i.StaticLayer).reset();
this.layers.push(t);
} else t.destroy();
};
t.prototype.shrink = function() {
for (var t = 0; t < this.layers.length; ++t) {
var e = this.layers[t].getComponent(i.StaticLayer);
e.recycleNodes();
e.destroy();
}
this.layers.length = 0;
};
return t;
}();
o.staticLayerPool = new n();
cc._RF.pop();
}, {
"./StaticLayer": "StaticLayer"
} ],