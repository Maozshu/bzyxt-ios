CollectNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d3f78MRXFBHqqPGpYF/xlGW", "CollectNpc");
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
o.CollectNpc = void 0;
var a = t("../../gameconfigs/CFMgr"), s = t("./TouchableObj"), l = t("../../models/CollectItemModel"), c = t("../../models/CopyCollectModel"), p = t("../../utils/LayerMask"), h = cc._decorator.ccclass, u = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.npcScale = .75;
e.spriteNode = null;
e.itemId = 0;
e.index = -1;
e.stateMsg = !1;
e.itemData = null;
return e;
}
e.prototype.onLoad = function() {
this.spriteNode = new cc.Node();
this.spriteNode.groupIndex = p.LayerMask.map;
var t = this.spriteNode.getScale(this.out);
t.x = t.y = this.npcScale;
this.spriteNode.setAnchorPoint(.5, 0);
this.spriteNode.addComponent(sp.Skeleton);
this.node.addChild(this.spriteNode);
var e = a.getItem(this.itemId, "plantmodel");
e && e.hasOwnProperty("modelid") && this.addSpineAction(this.spriteNode, e.modelid + "/" + e.modelid, this.npcScale, "atk", null, cc.assetManager.getBundle("plants"));
};
e.prototype.setData = function(t, e) {
void 0 === e && (e = -1);
this.itemId = t.ItemID;
this.index = e;
this.itemData = t;
};
e.prototype.reaction = function() {
var t = this;
if (-1 == this.index) l.CollectItemModel.reqCollectItem(); else {
if (this.stateMsg) return;
this.stateMsg = !0;
this.scheduleOnce(function() {
c.CopyCollectModel.reqCopyCollectReward(t.itemData.CollectionId, t.index);
t.stateMsg = !1;
}, .01);
}
};
e.prototype.testMethod = function(t) {
var e = this.spriteNode.convertToNodeSpaceAR(t, this.out), o = this.spriteNode.getBoundingBox();
this.outV2.x = e.x;
this.outV2.y = e.y;
return o.contains(this.outV2);
};
return r([ h ], e);
}(s.TouchableObj);
o.CollectNpc = u;
cc._RF.pop();
}, {
"../../gameconfigs/CFMgr": "CFMgr",
"../../models/CollectItemModel": "CollectItemModel",
"../../models/CopyCollectModel": "CopyCollectModel",
"../../utils/LayerMask": "LayerMask",
"./TouchableObj": "TouchableObj"
} ],