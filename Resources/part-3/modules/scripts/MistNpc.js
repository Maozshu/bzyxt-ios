MistNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e96c3/hq6tNjYByMpePUP0Z", "MistNpc");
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
var a = t("./TouchableObj"), s = t("../../core/events/MessageCenter"), l = t("../../utils/EvName"), c = t("../../utils/LayerMask"), p = t("../../utils/MadUtilsTS"), h = t("../../models/vos/RoleBaseInfo"), u = cc._decorator.ccclass, f = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.spriteNode = null;
e._rect = null;
e._npcID = 0;
e.npcScale = 1;
e.taskId = 0;
e.isDel = !1;
e.type = 0;
e.gridNodes = [];
return e;
}
e.prototype.onLoad = function() {};
e.prototype.getTypeName = function() {
return 0 == this.type ? "ui/uiSpine/mapExplore/mapmist_small" : "ui/uiSpine/mapExplore/mapmist_big";
};
e.prototype.testMethod = function(t) {
var e = this.node.parent.convertToNodeSpaceAR(t, this.out);
this.outV2.x = e.x;
this.outV2.y = e.y;
return this._rect.contains(this.outV2);
};
e.prototype.setTaskId = function(t, e) {
this.taskId = t;
this.type = e;
this.spriteNode = new cc.Node();
this.spriteNode.groupIndex = c.LayerMask.map;
var o = this.spriteNode.getScale(this.out);
o.x = o.y = this.npcScale;
this.spriteNode.setScale(o);
this.spriteNode.setAnchorPoint(.5, 0);
this.spriteNode.addComponent(sp.Skeleton);
this.node.addChild(this.spriteNode);
var i = this;
this.addSpineAction(this.spriteNode, this.getTypeName(), this.npcScale, "birth", function() {
i.spriteNode.getComponent(sp.Skeleton).setAnimation(0, "stand", !0);
});
p.MadUtilsTS.changeLayerFor(this.spriteNode, c.LayerMask.map);
this.isFloating = !0;
};
e.prototype.start = function() {};
e.prototype.touchEnd = function() {
return !0;
};
e.prototype.seRect = function(t, e, o, i) {
this._rect = cc.rect(t, e, o, i);
};
e.prototype.isTaskMist = function() {
if (!this.isDel && h.RoleBaseInfo.finishTaskObj && h.RoleBaseInfo.finishTaskObj.hasOwnProperty(this.taskId)) {
for (var t = 0; t < this.gridNodes.length; ++t) this.gridNodes[t].walkable = !0;
this.taskId = 0;
return !0;
}
return 0 == this.taskId;
};
e.prototype.testMethod1 = function(t) {
if (!this.isDel && 0 == this.taskId && this._rect.contains(t)) {
this.isDel = !0;
s.MessageCenter.dispatch(l.EvName.DELETE_MIST, this.sceneID);
}
};
e.prototype.checkTaskId = function(t) {
if (this.taskId == t && h.RoleBaseInfo.finishTaskObj && h.RoleBaseInfo.finishTaskObj.hasOwnProperty(this.taskId)) {
this.isDel = !0;
for (var e = 0; e < this.gridNodes.length; ++e) this.gridNodes[e].walkable = !0;
s.MessageCenter.dispatch(l.EvName.DELETE_MIST, this.sceneID);
}
};
e.prototype.deleteMist = function(t) {
this.addSpineAction(this.spriteNode, this.getTypeName(), this.npcScale, "clear", function() {
t();
});
};
e.prototype.reaction = function() {};
return r([ u ], e);
}(a.TouchableObj);
o.default = f;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../utils/EvName": "EvName",
"../../utils/LayerMask": "LayerMask",
"../../utils/MadUtilsTS": "MadUtilsTS",
"./TouchableObj": "TouchableObj"
} ],