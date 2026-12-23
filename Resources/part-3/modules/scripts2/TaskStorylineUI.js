TaskStorylineUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "65c4cf3xhdBDIzRBz7leLzA", "TaskStorylineUI");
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
o.TaskStorylineUI = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = cc._decorator.ccclass, p = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "taskUI/TaskIgnoredUI";
e.container = null;
e.title = null;
e.closeBtn = null;
e.obj = {};
e.cellArray = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.container = this.getPathByNode("scrollview/view/content");
this.title = this.getPathByNode("richtext");
this.closeBtn = this.getPathByNode("button0");
this.cellArray.push(this.getPathByNode("DialogueRightCellRender"));
this.cellArray.push(this.getPathByNode("DialogueLeftCellRender1"));
this.cellArray.push(this.getPathByNode("DialogueSelectBtn"));
this.setColorSpriteFrame(this.getPathByNode("DialogueRightCellRender/person"), "npcs/1001", null);
this.setColorSpriteFrame(this.getPathByNode("DialogueLeftCellRender1/person"), "npcs/1001", null);
};
e.prototype.start = function() {
this.title.getComponent(cc.Label).string = a.getText("4281");
this.addButtonListen(this.closeBtn, this, this.onClickClose);
};
e.prototype.onClickClose = function() {
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.setData = function(t) {
for (var e = t.Dialog.split("|"), o = 0; o < e.length; o++) {
var i = e[o].split(","), s = null;
(s = 0 == i[0] || 2 == i[0] ? cc.instantiate(this.cellArray[0]) : cc.instantiate(this.cellArray[1])).active = !0;
var n = s.addComponent("DialogueCellRender");
this.container.addChild(s);
n.setData(i);
if (o == e.length - 1 && t.Choose.length > 1) {
var r = cc.instantiate(this.cellArray[2]);
r.active = !0;
var a = r.addComponent("TaskSelectBtnUI");
this.container.addChild(r);
a.setDataInfo(t.Choose);
}
}
};
return n([ l ], e);
}(c.UIComponent);
o.TaskStorylineUI = p;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0
} ],