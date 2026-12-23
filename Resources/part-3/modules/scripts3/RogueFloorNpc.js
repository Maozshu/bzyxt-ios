RogueFloorNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bd27fiywoNDrILrQOELLxT4", "RogueFloorNpc");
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
o.RogueFloorNpc = void 0;
var r = t("../../../scripts/gamescenes/objects/Npc"), a = t("../../model3/RogueModel"), c = cc._decorator.ccclass, p = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.cdState = !0;
e.npcType = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.node.active = a.RogueModel.nextState;
};
e.prototype.setNpcID = function(t) {
this.npcType = t;
a.RogueModel.floorNpc = this;
};
e.prototype.getImagePng = function() {
return "npcs/rogueEx";
};
e.prototype.reaction = function() {
var t = this;
if (this.cdState) {
this.cdState = !1;
this.scheduleOnce(function() {
t.cdState = !0;
}, .1);
a.RogueModel.toNextFloor();
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
a.RogueModel.floorNpc = null;
};
return n([ c ], e);
}(r.Npc);
o.RogueFloorNpc = p;
cc._RF.pop();
}, {
"../../../scripts/gamescenes/objects/Npc": void 0,
"../../model3/RogueModel": "RogueModel"
} ],