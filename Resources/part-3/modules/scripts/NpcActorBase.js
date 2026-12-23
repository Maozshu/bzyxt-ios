NpcActorBase: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8fd2fVTdCJO07cLGx+DlDyU", "NpcActorBase");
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
o.NpcActorBase = void 0;
var a = t("./MpActor"), s = t("../../../gameconfigs/CFMgr"), l = cc._decorator.ccclass, c = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.npcID = 0;
return e;
}
e.prototype.start = function() {
var t = null;
switch (this.sex) {
case 1:
t = "2015_1";
break;

case 4:
t = "13066_4";
break;

case 5:
t = "13011_5";
break;

case 6:
t = "13011_6";
break;

case 7:
t = "13066_7";
break;

case 8:
t = "13066_8";
break;

case 9:
var e = s.getItem(this.npcID, "npc");
t = e.ModelID > 0 ? e.ModelID + "_9" : "2015";
break;

default:
t = "2015";
}
var o = cc.assetManager.getBundle("colorRes").get("npcs/" + t, cc.SpriteFrame);
o.addRef();
this.deadSprite.spriteFrame = o;
this.deadSf = o;
};
return r([ l ], e);
}(a.MpActor);
o.NpcActorBase = c;
cc._RF.pop();
}, {
"../../../gameconfigs/CFMgr": "CFMgr",
"./MpActor": "MpActor"
} ],