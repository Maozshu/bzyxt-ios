TaskIgnoreUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "43225qaqNFIsaIfavRL31TC", "TaskIgnoreUI");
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
o.TaskIgnoreUI = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/models/RoleOtherInfo"), p = t("../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../scripts/gui/uicomponents/UIComponent"), d = t("../../../scripts/models/TaskSystemMgr"), u = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "taskUI/TaskIgnoredUI";
e.sv = null;
e.title = null;
e.closeBtn = null;
e.container = null;
e.taskItem = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.sv = this.getPathByNode("scrollview");
this.title = this.getPathByNode("richtext");
this.closeBtn = this.getPathByNode("button0");
this.container = this.getPathByNode("scrollview/view/content");
this.taskItem = this.getPathByNode("item");
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
e.prototype.start = function() {
this.title.getComponent(cc.Label).string = c.getText("1617");
this.addButtonListen(this.closeBtn, this, this.onClickClose);
this.addTaskList();
};
e.prototype.onClickClose = function() {
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.addTaskList = function() {
var t = l.RoleOtherInfo.hTaskArr, e = p.RoleBaseInfo.requireTaskObj, o = p.RoleBaseInfo.finishTaskObj;
this.container.removeAllChildren();
for (var i in t) if (e.hasOwnProperty(i)) {
var s = a.getTask(i);
if (!d.default.judgeBranchId(s.branchid)) continue;
var n = "";
n = 5 == s.Type || 6 == s.Type || 7 == s.Type ? (n = c.getText(s.Requiretips).replace(/1/, e[i].circleTaskObj.visitMap)).replace(/2/, e[i].circleTaskObj.visitName) : 8 == s.Type ? c.getText(s.Requiretips).replace(/1/, e[i].circleTaskObj.collectName) : c.getText(s.Requiretips);
if (0 == parseInt(n) || "" == n) continue;
(u = cc.instantiate(this.taskItem)).active = !0;
var r = u.addComponent("TaskIgnoreCellRender");
this.container.addChild(u);
r.setData({
taskId: i,
taskDes: n
});
} else if (o.hasOwnProperty(i)) {
var h = a.getTask(i);
if (!d.default.judgeBranchId(h.branchid)) continue;
var u, g = h.Completetips.split("|");
if (0 == g[0]) continue;
(u = cc.instantiate(this.taskItem)).active = !0;
r = u.addComponent("TaskIgnoreCellRender");
this.container.addChild(u);
r.setData({
taskId: i,
taskDes: c.getText(g[0])
});
}
this.sv.getComponent(cc.ScrollView).scrollToBottom();
};
return n([ u ], e);
}(h.UIComponent);
o.TaskIgnoreUI = g;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/TaskSystemMgr": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],