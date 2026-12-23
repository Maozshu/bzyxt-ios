TaskIgnoreCellRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2ce5bqN90RJnZ1FRh3rQ5Rh", "TaskIgnoreCellRender");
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
o.TaskIgnoreCellRender = void 0;
var r = t("../../../scripts/models/TaskModel"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = cc._decorator.ccclass, l = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.showCheck = null;
e.showUncheck = null;
e.taskText1 = null;
e.taskText2 = null;
e.cancelBtn = null;
e.obj = {};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.taskText1 = this.getPathByNode("taskText");
this.cancelBtn = this.getPathByNode("taskText/ignoreBtn");
};
e.prototype.onEnable = function() {};
e.prototype.start = function() {
this.addButtonListen(this.cancelBtn, this, this.onClickCancelIgnore);
this.addButtonListen(this.taskText1, this, this.onClickSelf);
};
e.prototype.setData = function(t) {
this.obj = t;
this.taskText1.getComponent(cc.Label).string = this.obj.taskDes;
};
e.prototype.onClickCancelIgnore = function() {
r.TaskModel.reqHideTask(2, [ this.obj.taskId ]);
this.node.destroy();
};
e.prototype.onClickSelf = function() {
var t = this;
if (this.node.getComponent(cc.Button).interactable) {
this.node.getComponent(cc.Button).interactable = !1;
this.cancelBtn.active = !0;
} else {
this.node.getComponent(cc.Button).interactable = !0;
this.cancelBtn.active = !1;
}
this.node.parent.children.forEach(function(e) {
if (e != t.node) {
var o = e.getComponent("TaskIgnoreCellRender");
if (o && 0 == o.node.getComponent(cc.Button).interactable) {
o.node.getComponent(cc.Button).interactable = !0;
o.cancelBtn.active = !1;
}
}
});
};
return n([ c ], e);
}(a.UIComponent);
o.TaskIgnoreCellRender = l;
cc._RF.pop();
}, {
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/TaskModel": void 0
} ],