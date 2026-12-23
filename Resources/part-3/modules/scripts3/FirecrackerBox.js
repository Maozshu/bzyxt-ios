FirecrackerBox: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "dc0e28njZ1F2Jz+T/SMwyAY", "FirecrackerBox");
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
o.FirecrackerBox = void 0;
var r = t("../../../scripts/gamescenes/objects/TouchableObj"), a = t("../../../scripts/models/ColorVerModel"), c = t("../../../scripts/models/SnowManModel"), p = t("../../../scripts/utils/LayerMask"), l = t("../../../scripts/utils/MadConst"), h = cc._decorator, u = h.ccclass, d = (h.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.npcScale = l.madConst.NPC_SCALE;
e.spriteNode = null;
e._npcID = 0;
e.itemId = 0;
e.spriteFrame = null;
return e;
}
e.prototype.onLoad = function() {
var t = this;
this.npcScale = .75;
this.spriteNode = new cc.Node();
this.spriteNode.groupIndex = p.LayerMask.map;
this.spriteNode.addComponent(cc.Sprite);
var e = this.spriteNode.getScale(this.out);
e.x = e.y = this.npcScale;
this.spriteNode.setAnchorPoint(.5, .5);
a.ColorVerModel.getCurrentRes().load("npcs/boxspring", cc.SpriteFrame, function(e, o) {
e ? cc.log(e) : t.setImg(o);
});
this.node.addChild(this.spriteNode);
};
e.prototype.setData = function(t) {
this.itemId = t;
};
e.prototype.reaction = function() {
c.SnowManModel.reqSnowReward(this.itemId);
};
e.prototype.setNpcID = function(t) {
this._npcID = t;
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
return n([ u ], e);
}(r.TouchableObj));
o.FirecrackerBox = d;
cc._RF.pop();
}, {
"../../../scripts/gamescenes/objects/TouchableObj": void 0,
"../../../scripts/models/ColorVerModel": void 0,
"../../../scripts/models/SnowManModel": void 0,
"../../../scripts/utils/LayerMask": void 0,
"../../../scripts/utils/MadConst": void 0
} ],