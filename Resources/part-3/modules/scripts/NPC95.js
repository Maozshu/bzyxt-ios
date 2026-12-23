NPC95: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "83eadNYx5VIf5LPGR5YUJ5T", "NPC95");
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
o.NPC95 = void 0;
var a = t("../../models/TianJiWuXingModel"), s = t("./NormalNpc"), l = cc._decorator, c = l.ccclass, p = (l.property, 
function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.aniNode = null;
return e;
}
e.prototype.onLoad = function() {
this.npcScale = 1;
t.prototype.onLoad.call(this);
this.aniNode = new cc.Node();
this.node.addChild(this.aniNode);
this.aniNode.addComponent(sp.Skeleton);
this.spriteNode.setAnchorPoint(.5, .5);
};
e.prototype.start = function() {};
e.prototype.changePos = function(t) {
var e = a.TianJiWuXingModel.getObstaclePos(this.getNpcID());
if (e) this.node.setPosition(e); else {
this.node.setPosition(t);
this.node.active = !1;
}
return t;
};
e.prototype.reaction = function() {};
e.prototype.getAniName = function() {
return 13068 == this.getNpcID() ? "yezhu" : 13069 == this.getNpcID() ? "jushi" : 13070 == this.getNpcID() ? "hdui" : 13071 == this.getNpcID() ? "jingji" : 13072 == this.getNpcID() ? "shuiken" : void 0;
};
e.prototype.appearArmaturePlay = function() {
this.node.active = !0;
this.aniNode && (this.aniNode.active = !1);
this.spriteNode && (this.spriteNode.active = !0);
};
e.prototype.clearArmaturePlay = function() {
var t = this;
this.addSpineAction(this.aniNode, "ui/uiSpine/Dragon/zhanaiwu/zhanaiwu", 1, this.getAniName(), function() {
t.aniNode.active = !1;
t.node.active = !1;
});
this.aniNode.active = !0;
this.spriteNode && (this.spriteNode.active = !1);
};
return r([ c ], e);
}(s.NormalNpc));
o.NPC95 = p;
cc._RF.pop();
}, {
"../../models/TianJiWuXingModel": "TianJiWuXingModel",
"./NormalNpc": "NormalNpc"
} ],