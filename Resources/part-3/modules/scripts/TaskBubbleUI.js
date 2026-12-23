TaskBubbleUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "15613KbGp1HTKrCmeL7KJUJ", "TaskBubbleUI");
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
o.TaskBubbleUI = void 0;
var a = t("../../gameconfigs/LangMgr"), s = t("../../core/ui/mgrs/PopUpMgr"), l = t("./UIComponent"), c = t("../../models/TaskSystemMgr"), p = t("../../models/TaskModel"), h = t("../../mgrs/LayerMgr"), u = t("../../core/events/MessageCenter"), f = t("../../utils/EvName"), d = cc._decorator.ccclass, g = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.message = null;
e.currentTaskObj = null;
e.taskStateId = 0;
e.isComplete = !1;
e.currentShowStr = "";
e.timeIdAy = null;
e.wordIndex = 0;
e.backFun = null;
e.touchNode = null;
e.lineNum = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.message = this.getPathByNode("Label");
this.touchNode = new cc.Node();
this.touchNode.setContentSize(cc.view.getVisibleSize());
s.PopUpMgr.addPopUp(this.touchNode, h.LayerMgr.popUpLayer, 0);
this.message.getComponent(cc.Label).string = "";
};
e.prototype.start = function() {
var t = this;
this.timeIdAy = [];
this.wordIndex = 0;
this.setSpriteFrame(this.node, "ui/home/textframe", !0, function() {
t.touchNode.on(cc.Node.EventType.TOUCH_END, function(e) {
e.stopPropagation();
t.onClick();
}, t);
t.checkNpcTaskInfo();
});
};
e.prototype.addEventListeners = function() {
u.MessageCenter.on(f.EvName.CLEAR_POPS, this.clearSelf, this);
};
e.prototype.removeEventListeners = function() {
u.MessageCenter.off(f.EvName.CLEAR_POPS, this.clearSelf, this);
};
e.prototype.clearSelf = function() {
this.node.removeFromParent();
};
e.prototype.onClick = function() {
var t = this.message.getComponent(cc.Label).string;
if (this.isComplete) {
this.isComplete = !1;
this.taskClickEvent();
s.PopUpMgr.removePopUp(this.node);
} else if (t.length > 0 && t.length < this.currentShowStr.length) {
this.message.getComponent(cc.Label).string = this.currentShowStr;
this.backFun();
}
};
e.prototype.checkNpcTaskInfo = function() {
var t = c.default.judgeTaskState(this.data.NpcID);
this.currentTaskObj = t;
this.taskStateId = t.npcState;
if (0 == this.taskStateId) {
var e = t.npcInfo.Dialog, o = Math.floor(Math.random() * e.length);
this.setShowBubbleUI(a.getText(e[o]));
} else 1 == this.taskStateId ? this.setShowBubbleUI(a.getText(t.taskObj.FinishDialog)) : 2 == this.taskStateId ? this.setShowBubbleUI(a.getText(t.taskObj.ReceiveDialog)) : 3 == this.taskStateId && this.setShowBubbleUI(a.getText(t.taskObj.UnfinishDialog));
};
e.prototype.setShowBubbleUI = function(t) {
this.currentShowStr = t;
var e = this;
this.backFun = function() {
e.isComplete = !0;
for (var t = e.currentShowStr.split("").length, o = 0; o < t; o++) clearTimeout(e.timeIdAy[o]);
e.wordIndex = 0;
e.timeIdAy = [];
};
this.typerEffect(this.currentShowStr, 50, this.backFun);
};
e.prototype.typerEffect = function(t, e, o) {
for (var i = this, n = t.split(""), r = n.length, a = 0; a < r; ++a) {
var s = setTimeout(function() {
var t = i.message.getComponent(cc.Label).string;
i.message.getComponent(cc.Label).string = t + n[i.wordIndex++];
i.wordIndex > r - 1 && null != o && o();
}.bind(this), e * a);
this.timeIdAy.push(s);
}
};
e.prototype.taskClickEvent = function() {
1 == this.taskStateId ? p.TaskModel.reqFinishTaskMsg(this.currentTaskObj, 0) : 2 == this.taskStateId && p.TaskModel.reqGetTask(this.currentTaskObj, 1, this.data.NpcID);
};
e.prototype.getHeight = function() {
var t = c.default.judgeTaskState(this.data.NpcID), e = t.npcState, o = "";
if (0 == e) {
var i = t.npcInfo.Dialog, n = Math.floor(Math.random() * i.length);
o = a.getText(i[n]);
} else 1 == e ? o = a.getText(t.taskObj.FinishDialog) : 2 == e ? o = a.getText(t.taskObj.ReceiveDialog) : 3 == e && (o = a.getText(t.taskObj.UnfinishDialog));
var r = this.node.width, s = new cc.Node();
s.width = r;
var l = s.addComponent(cc.Label);
l.overflow = cc.Label.Overflow.RESIZE_HEIGHT;
l.string = o;
l._forceUpdateRenderData(!0);
return s.height;
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.touchNode && s.PopUpMgr.removePopUp(this.touchNode);
this.touchNode = null;
for (var e = 0; e < this.timeIdAy.length; e++) clearTimeout(this.timeIdAy[e]);
this.timeIdAy = [];
};
return r([ d ], e);
}(l.UIComponent);
o.TaskBubbleUI = g;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"../../models/TaskModel": "TaskModel",
"../../models/TaskSystemMgr": "TaskSystemMgr",
"../../utils/EvName": "EvName",
"./UIComponent": "UIComponent"
} ],