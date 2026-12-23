TaskCartoonUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0c5cb09kxVGdYcQyeLdyRwG", "TaskCartoonUI");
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
o.TaskCartoonUI = void 0;
var r = t("../../../../scripts/gui/uiComSCript/PlayCartoonUI"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/models/TaskModel"), l = t("../../../../scripts/models/TaskSystemMgr"), p = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.taskObj = {};
e.taskType = 0;
e.selectId = 0;
e.resKeyAy = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
};
e.prototype.nextCallBack = function() {
this.currentIndex++;
if (this.currentIndex < this.resKeyAy.length) {
var t = this.resKeyAy[this.currentIndex];
this.showSprite(t);
} else this.taskCheckPlay();
};
e.prototype.closeTaskCartoon = function() {
var t = this.taskObj.taskObj["Pre-Picture"], e = this.taskObj.taskObj.Picture;
0 == this.taskType && 1 == t[0] ? c.TaskModel.showTaskDialogUI(this.taskObj) : 0 == this.taskType && 2 == t[0] ? c.TaskModel.reqGetTask(this.taskObj, 0, this.selectId) : 1 == this.taskType && 1 == e[0] ? c.TaskModel.showTaskDialogUI(this.taskObj) : 1 == this.taskType && 2 == e[0] && c.TaskModel.reqFinishTaskMsg(this.taskObj, this.selectId);
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.setShowDatas = function(t, e, o) {
void 0 === o && (o = 0);
this.taskObj = t;
this.taskType = e;
this.selectId = o;
for (var i = t.taskObj["Pre-Picture"], s = t.taskObj.Picture, n = 0 == e ? i : s, r = 1; r < n.length; r++) this.resKeyAy.push(n[r]);
};
e.prototype.taskCheckPlay = function() {
var t = this.taskObj.taskObj.receive_action, e = this.taskObj.taskObj.finish_action;
if (0 == this.taskType && t.length > 0 && 2 == t[0]) {
l.default.afterFinishTaskAction(t[1], this.taskObj, this.selectId, 0);
a.PopUpMgr.removePopUp(this.node);
} else if (1 == this.taskType && e.length > 0 && 2 == e[0]) {
l.default.afterFinishTaskAction(t[1], this.taskObj, this.selectId, 1);
a.PopUpMgr.removePopUp(this.node);
} else this.closeTaskCartoon();
};
return n([ p ], e);
}(r.PlayCartoonUI);
o.TaskCartoonUI = h;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gui/uiComSCript/PlayCartoonUI": void 0,
"../../../../scripts/models/TaskModel": void 0,
"../../../../scripts/models/TaskSystemMgr": void 0
} ],