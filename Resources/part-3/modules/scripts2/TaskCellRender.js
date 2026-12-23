TaskCellRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d3b64U1HItIWbawCoN7g8lE", "TaskCellRender");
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
o.TaskCellRender = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/mgrs/LayerMgr"), p = t("../../../scripts/models/TaskModel"), h = t("../../../scripts/gui/uicomponents/Alert"), d = t("../../../scripts/gui/uicomponents/UIComponent"), u = t("../../../scripts/gameconfigs/CFMgr"), g = t("../../../scripts/models/vos/RoleBaseInfo"), f = t("../../../scripts/mgrs/LogOutMgr"), m = cc._decorator, v = m.ccclass, y = (m.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.showCheck = null;
e.showUncheck = null;
e.taskText1 = null;
e.taskText2 = null;
e.checkBtn = null;
e.trackBtn = null;
e.ignoreBtn = null;
e.potNode = null;
e.obj = {};
e.index = 0;
e.remove = null;
e.tempTaskId = null;
e.redMark = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.taskText1 = this.node.getChildByName("taskText");
this.checkBtn = this.taskText1.getChildByName("checkBtn");
this.ignoreBtn = this.taskText1.getChildByName("ignoreBtn");
this.trackBtn = this.taskText1.getChildByName("trackBtn");
this.trackBtn.active = !1;
this.potNode = this.taskText1.getChildByName("pot");
this.redMark = this.taskText1.getChildByName("TipIcon");
this.node.show = this.show.bind(this);
};
e.prototype.start = function() {
this.addButtonListen(this.checkBtn, this, this.onClickCheck);
this.addButtonListen(this.ignoreBtn, this, this.onClickIgnore);
this.addButtonListen(this.trackBtn, this, this.onClickTrack);
this.addButtonListen(this.node, this, this.onClickSelf);
};
e.prototype.onRemove = function() {
this.remove && this.remove(this.index);
};
e.prototype.show = function(t, e, o) {
this.obj = t;
this.index = e;
this.remove = o;
this.taskText1.getComponent(cc.Label).string = this.obj.taskDes;
this.node.getComponent(cc.Button).interactable = !0;
this.ignoreBtn.active = !1;
this.isCheckTaskInfo(!1);
this.taskText1.getComponent(cc.Label)._forceUpdateRenderData();
this.node.getComponent(cc.Layout).updateLayout();
this.redMark.active = this.obj.newTag >= 0;
};
e.prototype.setData = function(e, o, i, s, n) {
void 0 === s && (s = 0);
void 0 === n && (n = !1);
t.prototype.setData.call(this, e, o, i, s, n);
this.obj = e;
this.taskText1.getComponent(cc.Label).string = this.obj.taskDes;
this.node.getComponent(cc.Button).interactable = !0;
this.ignoreBtn.active = !1;
this.isCheckTaskInfo(!1);
};
e.prototype.onClickSelf = function() {
var t = this;
if (this.node.getComponent(cc.Button).interactable) {
this.node.getComponent(cc.Button).interactable = !1;
this.ignoreBtn.active = !0;
this.isCheckTaskInfo(!0);
} else {
this.node.getComponent(cc.Button).interactable = !0;
this.ignoreBtn.active = !1;
this.isCheckTaskInfo(!1);
}
this.redMark.active = !1;
this.node.parent.children.forEach(function(e) {
if (e != t.node) {
var o = e.getComponent("TaskCellRender");
if (o && 0 == o.node.getComponent(cc.Button).interactable) {
o.node.getComponent(cc.Button).interactable = !0;
o.ignoreBtn.active = !1;
o.checkBtn.active = !1;
o.trackBtn.active = !1;
o.potNode.color = new cc.Color(255, 255, 255);
}
}
});
};
e.prototype.isCheckTaskInfo = function(t) {
if (this.obj.hasOwnProperty("taskId")) {
var e = u.getItem(this.obj.taskId, "tasknew");
5 != e.Type && 6 != e.Type && 7 != e.Type && 8 != e.Type ? this.checkBtn.active = t : this.checkBtn.active = !1;
if (t) {
this.tempTaskId = p.TaskModel.checkTask(this.obj.taskId);
f.default.log("-----------当前选中的任务ID--------" + this.tempTaskId);
this.tempTaskId != this.obj.taskId && (e = u.getItem(this.tempTaskId, "tasknew"));
if (e && 3 != e.track) {
this.trackBtn.active = !0;
this.trackBtn.active && (this.trackBtn.getChildByName("Background").getChildByName("Label").getComponent(cc.Label).string = p.TaskModel.trackTaskId == this.tempTaskId ? a.getText(8128) : a.getText(8127));
}
} else this.trackBtn.active = !1;
} else this.checkBtn.active = !1;
this.potNode.color = this.checkBtn.active ? new cc.Color(200, 144, 36) : new cc.Color(255, 255, 255);
};
e.prototype.onClickCheck = function() {
var t = this.obj.taskId, e = this.obj.taskState;
if (t > 0) {
var o = u.getTask(t), i = g.RoleBaseInfo.sexId, s = 0, n = e > 0 ? o.FinishDialog : o.ReceiveDialog;
if (1 == n.length) s = n[0]; else {
if (2 != n.length) {
h.default.show(a.getText(o.Requiretips));
return !1;
}
s = n[1 == i ? 1 : 0];
}
var p = u.getItem(s, "dialog");
p ? c.default.prefabs.load("taskUI/TaskIgnoredUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
r.PopUpMgr.addPopUp(o, l.LayerMgr.popUpLayer);
o.addComponent("TaskStorylineUI").setData(p);
}) : h.default.show(a.getText(s));
}
};
e.prototype.onClickIgnore = function() {
this.node.getComponent(cc.Button).interactable = !0;
this.ignoreBtn.active = !1;
this.isCheckTaskInfo(!1);
var t = this.obj.taskId;
p.TaskModel.reqHideTask(1, [ t ]);
};
e.prototype.onClickTrack = function() {
if (p.TaskModel.trackTaskId == this.tempTaskId) {
p.TaskModel.stopTrack();
this.trackBtn.getChildByName("Background").getChildByName("Label").getComponent(cc.Label).string = a.getText(8127);
} else p.TaskModel.taskTrack(this.tempTaskId) && (this.trackBtn.getChildByName("Background").getChildByName("Label").getComponent(cc.Label).string = a.getText(8128));
};
return n([ v ], e);
}(d.UIComponent));
o.TaskCellRender = y;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/LogOutMgr": void 0,
"../../../scripts/models/TaskModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],