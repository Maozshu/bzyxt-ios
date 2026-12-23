MovNpcActor: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "cb1acVsfFZFsYpZHUsjoE0L", "MovNpcActor");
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
o.MovNpcActor = void 0;
var a = t("../../../gameconfigs/CFMgr"), s = t("./NpcActorBase"), l = cc._decorator.ccclass, c = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.isHuman = !1;
this.type = 2;
var e = cc.v3();
this.skeleton.node.getScale(e);
this.scaleConst = e.x = e.y = .6;
this.skeleton.node.setScale(e);
this.setFront(this.front);
};
e.prototype.setNpcID = function(t) {
this.npcID = t;
var e = a.getItem(t, "npc");
if (e.speciallook) {
var o = e.speciallook.split("|");
if (o.length > 1) for (var i = 0; i < o.length; i++) {
var n = o[i].split(",");
if (n && n.length > 1 && 4 == n[0]) {
this.mediator.node.scaleX = n[1];
this.mediator.node.scaleY = n[1];
this.bubblePanel.scale = 1 / parseInt(n[1]);
}
}
}
this.sex = e.sex;
var r = "S_npc_" + e.ModelID;
this.defaultSkData = this.bundle.get(r + "/" + r, sp.SkeletonData);
};
e.prototype.getHitName = function() {
return "hit";
};
e.prototype.onDestroy = function() {
this.deadSf && this.deadSf.decRef();
};
return r([ l ], e);
}(s.NpcActorBase);
o.MovNpcActor = c;
cc._RF.pop();
}, {
"../../../gameconfigs/CFMgr": "CFMgr",
"./NpcActorBase": "NpcActorBase"
} ],