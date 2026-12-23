JumpPoint: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d7f40RbXYNHEr5QZtggfj7W", "JumpPoint");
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
var a = t("../../gameconfigs/CFMgr"), s = t("./TouchableObj"), l = t("../../core/events/MessageCenter"), c = t("../../utils/EvName"), p = t("../../models/vos/RoleBaseInfo"), h = cc._decorator, u = h.ccclass, f = (h.property, 
function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.spriteNode = null;
e._rect = null;
e.jumpId = 0;
e.sceneJumpId = 0;
e.sceneIndexId = 0;
return e;
}
e.prototype.onLoad = function() {};
e.prototype.seRect = function(t, e, o, i) {
this._rect = cc.rect(t, e, o, i);
};
e.prototype.testMethod = function(t) {
var e = this.node.parent.convertToNodeSpaceAR(t, this.out);
this.outV2.x = e.x;
this.outV2.y = e.y;
return this._rect.contains(this.outV2);
};
e.prototype.getPointHeight = function() {
return this._rect.height;
};
e.prototype.isShow = function() {
var t = a.getItem(this.jumpId, "JumpType");
if (t && t.hasOwnProperty("task")) {
var e = t.task;
if (0 == e.length) return !0;
if (1 == e[0] && p.RoleBaseInfo.requireTaskObj && p.RoleBaseInfo.requireTaskObj.hasOwnProperty(e[1])) return !0;
if (2 == e[0] && p.RoleBaseInfo.finishTaskObj && p.RoleBaseInfo.finishTaskObj.hasOwnProperty(e[1])) return !0;
}
return !1;
};
e.prototype.start = function() {};
e.prototype.reaction = function() {
this.isShow() && l.MessageCenter.dispatch(c.EvName.SHOW_JUMP_BTN, {
jumpId: this.jumpId,
sceneIndexId: this.sceneIndexId,
sceneJumpId: this.sceneJumpId
});
};
return r([ u ], e);
}(s.TouchableObj));
o.default = f;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../gameconfigs/CFMgr": "CFMgr",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../utils/EvName": "EvName",
"./TouchableObj": "TouchableObj"
} ],