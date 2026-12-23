MiniNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "eceb1w9ejFBMYI1E+TLSWuV", "MiniNpc");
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
o.MiniNpc = void 0;
var a = t("../../gameconfigs/CFMgr"), s = t("../../gui/uicomponents/Alert"), l = t("../../mgrs/BundleMgr"), c = t("./TouchableObj"), p = t("../../gameconfigs/LangMgr"), h = t("../../gameconfigs/CFMgr"), u = cc._decorator.ccclass, f = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e._npcData = {
isRmd: !1
};
e._npcID = null;
e.spriteNode = null;
e.atlas = null;
return e;
}
e.prototype.testMethod = function(t) {
var e = this.spriteNode.convertToNodeSpaceAR(t, this.out), o = this.spriteNode.getBoundingBox();
this.outV2.x = 1.5 * e.x;
this.outV2.y = 1.5 * e.y;
return o.contains(this.outV2);
};
e.prototype.touchEnd = function() {
var t = h.getItem(this.getNpcID(), "npc");
t.Description && 57 != t.Type && s.default.show(p.getText(t.Description), null, null, p.getText(t.NpcName));
return !0;
};
e.prototype.setNpcID = function(t) {
this._npcID = t;
var e = a.getItem(this._npcID, "npc");
for (var o in e) this._npcData[o] = e[o];
};
e.prototype.setNpcData = function(t) {
for (var e in t) this._npcData[e] = t[e];
};
e.prototype.getNpcID = function() {
return this._npcID;
};
e.prototype.setImg = function() {};
e.prototype.getImagePng = function() {
var t = a.getItem(this._npcID, "npc"), e = "NPC";
if (1e3 == t.ModelID) return "hide";
for (var o in d) for (var i = d[o], n = 0; n < i.length; n++) i[n] == t.Type && (e = o);
return e;
};
e.prototype.onLoad = function() {
var t = this;
this.spriteNode = new cc.Node();
this.spriteNode.setAnchorPoint(.5, 0);
this.node.addChild(this.spriteNode);
this.spriteNode.addComponent(cc.Sprite);
l.default.common.load("ui/other/MAPicon", cc.SpriteAtlas, function(e, o) {
if (!e) {
o.addRef();
var i = o.getSpriteFrame(t.getImagePng());
if (i && cc.isValid(t.spriteNode, !0)) {
t.atlas = o;
var n = t.spriteNode.getComponent(cc.Sprite);
n.trim = !0;
n.spriteFrame = i;
} else {
o.decRef();
t.node.active = !1;
}
}
});
this.setChildNode();
};
e.prototype.showNpc = function() {
this.node.active = !0;
};
e.prototype.hideNpc = function() {
this.node.active = !1;
};
e.prototype.setChildNode = function() {};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
if (this.atlas) {
this.atlas.decRef();
this.atlas = null;
}
this._npcData = null;
};
e.prototype.setNpcScale = function(t) {
this.spriteNode && this.spriteNode.setScale(t, t);
};
return r([ u ], e);
}(c.TouchableObj);
o.MiniNpc = f;
var d = {
activity: [ 37, 58, 53, 74, 71, 72 ],
study: [ 4, 12 ],
shop: [ 2, 3, 20, 26, 28, 27, 30, 31, 33, 35, 36, 38, 41, 42, 51, 70, 52, 55 ],
NPC: [ 1, 22, 32, 34, 44, 46, 59, 64, 67, 21, 39 ],
fish: [ 8 ],
die: [ 9 ],
friend: [ 13 ],
trivial: [ 15 ],
exercise: [ 17 ],
worldBOSS: [ 19 ],
love: [ 40 ],
build: [ 43 ],
battle: [ 54 ],
reward: [ 50 ],
hide: [ 7, 14, 16, 25, 29, 45, 61, 60, 62, 65, 47, 69, 18, 5, 6 ],
daily: [ 57, 23, 10 ],
zones: [ 56, 24, 63, 75, 73 ]
};
cc._RF.pop();
}, {
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/uicomponents/Alert": "Alert",
"../../mgrs/BundleMgr": "BundleMgr",
"./TouchableObj": "TouchableObj"
} ],