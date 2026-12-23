TaskMenuUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f6c84zlz+ZDSahkPVbvEaMe", "TaskMenuUI");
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
o.TaskMenuUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/mgrs/BundleMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/utils/EvName"), p = cc._decorator, h = p.ccclass, d = (p.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "taskUI/TaskChooseUI";
e.taskToggle = null;
e.dailyToggle = null;
e.button = null;
e.container = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.taskToggle = this.getPathByNode("toggleContainer/toggle1");
this.dailyToggle = this.getPathByNode("toggleContainer/toggle2");
this.button = this.getPathByNode("button");
this.container = this.getPathByNode("container");
this.addButtonListen(this.taskToggle, this, this.onClickTaskRecord);
this.addButtonListen(this.dailyToggle, this, this.onClickDailyRecord);
this.addButtonListen(this.button, this, this.onBakCallBack);
};
e.prototype.start = function() {};
e.prototype.onBakCallBack = function() {
r.MessageCenter.dispatch(l.EvName.BACK_TASK_UI_EVENT, {});
};
e.prototype.onEnable = function() {
this.onClickTaskRecord({});
};
e.prototype.onClickTaskRecord = function() {
var t = this, e = "taskUI/MissonNoteUI";
a.default.prefabs.load(e, cc.Prefab, function(o, i) {
if (t.node && cc.isValid(t.node, !0)) {
t.container.destroyAllChildren();
var s = cc.instantiate(i);
s.addComponent("TaskListUI").prefabName = e;
t.container.addChild(s);
} else a.default.prefabs.release(e, cc.Prefab);
});
};
e.prototype.onClickDailyRecord = function() {
var t = this, e = "taskUI/MissonNoteUI1";
a.default.prefabs.load(e, cc.Prefab, function(o, i) {
if (t.node && cc.isValid(t.node, !0)) {
t.container.destroyAllChildren();
var s = cc.instantiate(i);
s.addComponent("DailyListUI").prefabName = e;
t.container.addChild(s);
} else a.default.prefabs.release(e, cc.Prefab);
});
};
return n([ h ], e);
}(c.UIComponent));
o.TaskMenuUI = d;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/utils/EvName": void 0
} ],