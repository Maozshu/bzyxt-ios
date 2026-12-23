Firecracker: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c5da6LgMxBK95JTHfDWni0C", "Firecracker");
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
o.Firecracker = void 0;
var r = t("../../../scripts/models/SnowManModel"), a = t("../../../scripts/models/ColorVerModel"), c = t("../../../scripts/gamescenes/objects/TouchableObj"), p = t("../../../scripts/utils/MadConst"), l = t("../../../scripts/utils/LayerMask"), h = t("../../../scripts/core/events/MessageCenter"), u = t("../../../scripts/utils/EvName"), d = t("../../../scripts/utils/MadUtilsTS"), g = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.curNpcId = 0;
e.tipSpr = null;
e.spriteF1 = null;
e.actKey = null;
e.spineNode = null;
e.spriteNode = null;
e.spriteList = null;
e.npcScale = p.madConst.NPC_SCALE;
e.spriteFrame = null;
e._npcID = 0;
e.state = !1;
e.spriteId = null;
e.animState = null;
return e;
}
e.prototype.onLoad = function() {
this.npcScale = 1;
this.spriteNode = new cc.Node();
this.spriteNode.groupIndex = l.LayerMask.map;
var t = this.spriteNode.getScale(this.out);
t.x = t.y = this.npcScale;
this.spriteNode.setAnchorPoint(.5, .5);
this.spriteNode.addComponent(cc.Sprite);
this.node.addChild(this.spriteNode);
this.changeNpcModel();
};
e.prototype.setNpcID = function(t) {
this._npcID = t;
};
e.prototype.reaction = function() {
r.SnowManModel.reqSnowActive(1);
};
e.prototype.setNpcSize = function() {
this.changeNpcModel();
};
e.prototype.changeNpcModel = function() {
var t = r.SnowManModel.getFirecrackerInfo().type;
this.changeRprsntn(t);
};
e.prototype.changeRprsntn = function(t) {
var e = this;
a.ColorVerModel.getCurrentRes().load("npcs/" + t, cc.SpriteFrame, function(o, i) {
if (o) cc.log(o); else {
e.state = !0;
e.spriteId = t;
e.setImg(i);
}
});
};
e.prototype.setImg = function(t) {
t.addRef();
if (cc.isValid(this.spriteNode, !0)) {
var e = this.spriteNode.getComponent(cc.Sprite);
e.trim = !1;
e.type = cc.Sprite.Type.SIMPLE;
e.sizeMode = cc.Sprite.SizeMode.RAW;
e.spriteFrame = t;
this.spriteFrame && this.spriteFrame.decRef();
this.spriteFrame = t;
this.node.width = this.spriteNode.width;
this.node.height = this.spriteNode.height;
} else t.decRef();
};
e.prototype.testMethod = function(t) {
var e = this.spriteNode.convertToNodeSpaceAR(t, this.out), o = this.spriteNode.getBoundingBox();
this.outV2.x = e.x;
this.outV2.y = e.y;
return o.contains(this.outV2);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
cc.assetManager.getBundle("active").release("zuoye/zhuniankuaile", sp.SkeletonData);
};
e.prototype.showPlayAction = function() {
var t = this;
r.SnowManModel.acting = !0;
this.spineNode = new cc.Node();
d.MadUtilsTS.changeLayerFor(this.spineNode, l.LayerMask.map);
this.spineNode.setAnchorPoint(.5, .5);
var e = this.spineNode.addComponent(sp.Skeleton);
e.premultipliedAlpha = !1;
this.node.addChild(this.spineNode);
cc.assetManager.getBundle("active").load("zuoye/zhuniankuaile", sp.SkeletonData, function(o, i) {
e.skeletonData = i;
t.spriteNode.active = !1;
e.setAnimation(0, "cook_d", !0);
t.scheduleOnce(t.onMovementCallback, 2);
});
};
e.prototype.onMovementCallback = function() {
h.MessageCenter.dispatch(u.EvName.FIRECRACK_ACTIVE_END_EVENT);
this.node.active = !1;
r.SnowManModel.acting = !1;
};
return n([ g ], e);
}(c.TouchableObj);
o.Firecracker = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gamescenes/objects/TouchableObj": void 0,
"../../../scripts/models/ColorVerModel": void 0,
"../../../scripts/models/SnowManModel": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/LayerMask": void 0,
"../../../scripts/utils/MadConst": void 0,
"../../../scripts/utils/MadUtilsTS": void 0
} ],