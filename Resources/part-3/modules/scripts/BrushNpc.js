BrushNpc: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c0808RAjUVEOZoEQMdJe3Yq", "BrushNpc");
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
o.BrushNpc = void 0;
var a = t("../../gameconfigs/CFMgr"), s = t("../../models/TaskModel"), l = t("./NormalNpc"), c = t("../../utils/MadUtilsTS"), p = t("../../utils/LayerMask"), h = t("../../models/NpcDeadModel"), u = cc._decorator.ccclass, f = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.evtcount = 0;
return e;
}
e.prototype.addEvtCount = function(t) {
this.evtcount += t;
};
e.prototype.getEvtCount = function() {
return this.evtcount;
};
e.prototype.reaction = function() {
h.NpcDeadModel.showNpcDeadUI(this._npcID) || t.prototype.reaction.call(this);
};
e.prototype.openTaskTip = function() {
if (null == this.taskNode) {
if (s.TaskModel.getMapNpcTaskState(this._npcID)) {
this.taskNode = s.TaskModel.task_Guide_tip();
c.MadUtilsTS.changeLayerFor(this.taskNode, p.LayerMask.map);
this.setSpriteFrame(this.taskNode, "ui/task/taskguide");
this.taskNode.setPosition(cc.v3(0, 195));
this.taskNode.setScale(cc.v3(this.npcScale, this.npcScale, this.npcScale));
this.node.addChild(this.taskNode);
}
} else this.showTaskTip();
};
e.prototype.changeNpcModel = function() {
var t = a.getItem(this.getNpcID(), "npc"), e = "2015";
t.hasOwnProperty("sex") && 1 == t.sex && (e = "2015_1");
this.changeRprsntn(e);
};
e.prototype.resetNpcModel = function() {
var t = a.getItem(this.getNpcID(), "npc").ModelID;
this.changeRprsntn(t);
};
return r([ u ], e);
}(l.NormalNpc);
o.BrushNpc = f;
cc._RF.pop();
}, {
"../../gameconfigs/CFMgr": "CFMgr",
"../../models/NpcDeadModel": "NpcDeadModel",
"../../models/TaskModel": "TaskModel",
"../../utils/LayerMask": "LayerMask",
"../../utils/MadUtilsTS": "MadUtilsTS",
"./NormalNpc": "NormalNpc"
} ],