NPC94: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "72790ZWVjpIc4SAkswfK+SN", "NPC94");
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
o.NPC94 = void 0;
var a = t("../../gameconfigs/CFMgr"), s = t("../../models/CopyFightModel"), l = t("../../models/TianJiWuXingModel"), c = t("./NormalNpc"), p = cc._decorator, h = p.ccclass, u = (p.property, 
function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.origritNpcId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
};
e.prototype.start = function() {};
e.prototype.setNpcID = function(e) {
this.origritNpcId = e;
var o = a.getItem(this.origritNpcId, "gear");
if (l.TianJiWuXingModel.getTianJiStatus(this.origritNpcId)) {
var i = s.CopyFightModel.getReplaceNpcState(o.replace);
t.prototype.setNpcID.call(this, i);
} else t.prototype.setNpcID.call(this, e);
};
e.prototype.changeNpcModel = function() {
this._npcID = s.CopyFightModel.getReplaceNpcState(this._npcID);
var t = a.getItem(this._npcID, "npc");
this.changeRprsntn(t.ModelID);
};
e.prototype.resetNpcModel = function() {
this._npcID = this.origritNpcId;
var t = a.getItem(this._npcID, "npc");
this.changeRprsntn(t.ModelID);
};
e.prototype.reaction = function() {
l.TianJiWuXingModel.OpenTianJiUI(this.origritNpcId);
};
return r([ h ], e);
}(c.NormalNpc));
o.NPC94 = u;
cc._RF.pop();
}, {
"../../gameconfigs/CFMgr": "CFMgr",
"../../models/CopyFightModel": "CopyFightModel",
"../../models/TianJiWuXingModel": "TianJiWuXingModel",
"./NormalNpc": "NormalNpc"
} ],