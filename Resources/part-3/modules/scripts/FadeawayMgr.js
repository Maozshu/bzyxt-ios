FadeawayMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d23c2L+EDpMzJQhRQ6L5sbE", "FadeawayMgr");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.FadeawayMgr = void 0;
var i = t("./SnapshotMgr"), n = function() {
function t() {
this.layer = null;
this.textures = [];
this.pool = [];
this.p1 = cc.v3();
}
t.prototype.createFadeaway = function(t, e, o) {
void 0 === o && (o = .5);
var n = this.getSpriteNode(), r = n.getComponent(cc.Sprite);
e.y += 80;
this.p1.x = t.x + e.x;
this.p1.y = t.y + e.y;
i.SnapshotMgr.takeSnapshot(r.spriteFrame.getTexture(), t, e.x, e.y);
var a = t.parent.convertToWorldSpaceAR(this.p1);
this.layer.convertToNodeSpaceAR(a, this.p1);
n.x = this.p1.x;
n.y = this.p1.y;
n.opacity = 255;
this.layer.addChild(n);
var s = this;
(0, cc.tween)(n).to(o, {
opacity: 0
}).call(function() {
n.parent = null;
s.push2Pool(n);
}).start();
};
t.prototype.getSpriteNode = function() {
if (this.pool.length <= 0) {
var t = new cc.RenderTexture();
t.initWithSize(500, 500);
var e = new cc.Node(), o = e.addComponent(cc.Sprite), i = new cc.SpriteFrame();
i.setTexture(t);
o.spriteFrame = i;
e.scaleY = -1;
e.zIndex = 0;
this.textures.push(t);
return e;
}
return this.pool.pop();
};
t.prototype.push2Pool = function(t) {
this.pool.push(t);
};
t.prototype.onDestroy = function() {
for (var t = 0; t < this.textures.length; ++t) this.textures[t].destroy();
this.textures = null;
this.pool = null;
};
return t;
}();
o.FadeawayMgr = n;
cc._RF.pop();
}, {
"./SnapshotMgr": "SnapshotMgr"
} ],