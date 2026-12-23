CopyGearNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "54b76+yxbJJbZ0xgr/ugw8G", "CopyGearNpc");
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
o.CopyGearNpc = void 0;
var a = t("./Npc"), s = cc._decorator.ccclass, l = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.npcScale = 1;
e.picKey = "";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.spriteNode && this.spriteNode.setAnchorPoint(0, 0);
};
e.prototype.setPicData = function(t) {
this.picKey = t;
};
e.prototype.getImagePng = function() {
return "npcs/" + this.picKey;
};
e.prototype.reaction = function() {};
return r([ s ], e);
}(a.Npc);
o.CopyGearNpc = l;
cc._RF.pop();
}, {
"./Npc": "Npc"
} ],