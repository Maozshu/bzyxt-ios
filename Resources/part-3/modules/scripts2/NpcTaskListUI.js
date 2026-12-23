NpcTaskListUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c97daOWhc9CrJOTu9hunE/B", "NpcTaskListUI");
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
o.NpcTaskListUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/models/TaskModel"), p = t("../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../scripts/core/events/MessageCenter"), d = t("../../../scripts/utils/EvName"), u = t("../../../scripts/mgrs/BundleMgr"), g = t("../../../scripts/mgrs/BattleMgr"), f = t("../../../scripts/mgrs/LayerMgr"), m = t("../../../scripts/models/NpcDeadModel"), v = t("../../../scripts/gameconfigs/CFMgr"), y = t("../../../scripts/models/TaskSystemMgr"), I = cc._decorator, b = I.ccclass, C = I.property, _ = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "taskUI/MissonUI";
e.item = null;
e.content = null;
e.npcID = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.content = this.getPathByNode("sprite/scrollview/view/content");
this.item = this.getPathByNode("item");
var e = this.getPathByNode("sprite/button");
this.addButtonListen(e, this, this.onTapClose);
};
e.prototype.start = function() {
this.showBaseUI(this.data);
};
e.prototype.setData = function(t, e) {
void 0 === e && (e = 0);
this.data = t;
this.npcID = e;
};
e.prototype.onTapClose = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.showBaseUI = function(t) {
this.content.destroyAllChildren();
for (var e = 0; e < t.length; e++) {
var o = cc.instantiate(this.item);
o.active = !0;
this.content.addChild(o);
o.addComponent("NpcTaskRender").setName(t[e]);
}
};
e.prototype.checkTaskStateCall = function(t, e) {
var o = e;
a.PopUpMgr.removePopUp(this.node);
if (this.npcID > 0 && m.NpcDeadModel.judgeNpcIntimacy(this.npcID)) {
var i = v.getItem(this.npcID, "npc"), s = r.getText("835").replace(/1/, r.getText(i.NpcName));
this.showTalkContent(s);
} else if (1 == o.npcState) {
if (5 == o.taskObj.Type) {
this.showTaskInfo(r.getText(o.taskObj.FinishDialog), 5, o);
return;
}
this.checkTaskPlay(o, 1);
} else if (2 == o.npcState) {
var n = o.taskObj;
5 == n.Type || 6 == n.Type || 7 == n.Type || 8 == n.Type ? l.TaskModel.reqCircleGetTaskData(n.TaskID) : 9 == n.Type || 10 == n.Type || 11 == n.Type || 12 == n.Type || 13 == n.Type ? l.TaskModel.reqCircleGetTaskData(n.TaskID) : this.checkTaskPlay(o, 0);
} else if (3 == o.npcState) {
var c = o.taskObj;
if (3 == c.Type && c.Fight > 0 && c.Fight == parseInt(c.SpRequire)) {
var h = o.taskObj.Fight;
e = {
npcSceneID: 0,
npcID: h,
npcData: p.RoleBaseInfo.setCurrentNpcData(h),
showbubble: !1
};
g.BattleMgr.startNpcFight(e);
p.RoleBaseInfo.autoFightTaskId = c.TaskID;
return;
}
var d = r.getText(o.taskObj.UnfinishDialog);
if (5 == o.taskObj.Type || 6 == o.taskObj.Type || 7 == o.taskObj.Type || 8 == o.taskObj.Type) {
var u = p.RoleBaseInfo.requireTaskObj, f = u[o.taskObj.TaskID].circleTaskObj;
d = 8 == o.taskObj.Type ? d.replace(/1/, f.collectName) : (d = d.replace(/1/, f.visitMap)).replace(/2/, f.visitName);
u[o.taskObj.TaskID];
}
this.showTalkContent(d);
}
};
e.prototype.showTalkContent = function(t) {
u.default.prefabs.load("checkNpc/ChatOrCheckNpc", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
a.PopUpMgr.addPopUp(i, f.LayerMgr.popUpLayer, 2, !0, 1);
i.addComponent("ChatOrCheckNpc").setShowStringFun(t);
});
};
e.prototype.showTaskInfo = function(t, e, o) {
u.default.prefabs.load("checkNpc/ChatOrCheckNpc", cc.Prefab, function(i, s) {
var n = cc.instantiate(s);
a.PopUpMgr.addPopUp(n, f.LayerMgr.popUpLayer, 2, !0, 1);
n.addComponent("ChatOrCheckNpc").setShowStringFun(t, e, o);
});
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(d.EvName.TASK_OPEN_EVENT, this.checkTaskStateCall, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(d.EvName.TASK_OPEN_EVENT, this.checkTaskStateCall, this);
};
e.prototype.checkTaskPlay = function(t, e) {
0 == e ? y.default.reqTaskCheckUI(t) : 1 == e && y.default.finishTaskCheckUI(t);
};
n([ C ], e.prototype, "prefabName", void 0);
return n([ b ], e);
}(c.UIComponent);
o.NpcTaskListUI = _;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BattleMgr": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/NpcDeadModel": void 0,
"../../../scripts/models/TaskModel": void 0,
"../../../scripts/models/TaskSystemMgr": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],