NPC96: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1cb6dzFFgBLj7MiXHJRhRuw", "NPC96");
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
o.NPC96 = void 0;
var a = t("../../models/ColorVerModel"), s = t("../../models/TianJiWuXingModel"), l = t("./NormalNpc"), c = cc._decorator, p = c.ccclass, h = (c.property, 
function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.isSelect = !1;
e.status = 0;
e.spriteFrames = [];
return e;
}
e.prototype.onLoad = function() {
this.npcScale = 1;
t.prototype.onLoad.call(this);
this.isSelect = !1;
this.spriteFrames = [];
this.status = s.TianJiWuXingModel.getWuXingGear(this._npcID);
this.loadSpriteFrame(0);
this.loadSpriteFrame(1);
this.loadSpriteFrame(2);
};
e.prototype.start = function() {};
e.prototype.reaction = function() {};
e.prototype.testMethod = function() {
return !1;
};
e.prototype.loadSpriteFrame = function(t) {
var e = this, o = "npcs/" + this._npcID + "_" + t;
a.ColorVerModel.getCurrentRes().load(o, cc.SpriteFrame, function(o, i) {
if (o) cc.log(o); else if (cc.isValid(e.node, !0)) {
i.addRef();
e.spriteFrames[t] = i;
e.status == t && e.setImg(e.spriteFrames[e.status]);
}
});
};
e.prototype.changeRprsntn = function() {
this.setImg(this.spriteFrames[this.status]);
};
e.prototype.testMethod1 = function(t) {
var e = s.TianJiWuXingModel.getWuXingGear(this._npcID);
if (this.status != e) {
this.status = e;
this.changeRprsntn(this._npcID);
}
if (0 != this.status) {
var o = t, i = (this.node.x - o.x) * (this.node.x - o.x), n = (this.node.y + 100 - o.y) * (this.node.y + 100 - o.y), r = Math.floor(Math.sqrt(i + n));
if (!this.isSelect && r <= 100) {
s.TianJiWuXingModel.GearStatusSetReq(this._npcID, 2);
this.isSelect = !0;
} else if (this.isSelect && r > 100) {
s.TianJiWuXingModel.GearStatusSetReq(this._npcID, 1);
this.isSelect = !1;
}
} else this.isSelect = !1;
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
for (var e = 0; e < this.spriteFrames.length; e++) this.spriteFrames[e] && this.spriteFrames[e].decRef();
this.spriteFrames = null;
};
return r([ p ], e);
}(l.NormalNpc));
o.NPC96 = h;
cc._RF.pop();
}, {
"../../models/ColorVerModel": "ColorVerModel",
"../../models/TianJiWuXingModel": "TianJiWuXingModel",
"./NormalNpc": "NormalNpc"
} ],