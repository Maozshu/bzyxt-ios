TreasureSO: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2b11bgG/lNIuoLtmSncZuka", "TreasureSO");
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
o.TreasureSO = void 0;
var a = t("./Npc"), s = t("../maputils/MapUtils"), l = t("../../models/RumorModel"), c = cc._decorator.ccclass, p = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.cdState = !0;
e.npcScale = 1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.spriteNode && this.spriteNode.setPosition(cc.v3(this.spriteNode.position.x, .5 * -s.MapUtils.tileHeight));
};
e.prototype.getImagePng = function(t) {
void 0 === t && (t = "");
return "npcs/2027";
};
e.prototype.reaction = function() {
l.RumorModel.reqActiveGetReward(1e3);
};
return r([ c ], e);
}(a.Npc);
o.TreasureSO = p;
cc._RF.pop();
}, {
"../../models/RumorModel": "RumorModel",
"../maputils/MapUtils": "MapUtils",
"./Npc": "Npc"
} ],