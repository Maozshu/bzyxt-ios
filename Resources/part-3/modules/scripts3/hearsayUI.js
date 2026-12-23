hearsayUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "337c2oUT4BMJoPx1zQBhJAU", "hearsayUI");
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
o.hearsayUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/RumorModel"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../model3/DelegateModel"), l = t("../../../scripts/core/events/MessageCenter"), h = t("../../../scripts/utils/EvName"), u = cc._decorator, d = u.ccclass, g = (u.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabMap = {
bd: "delegateBundle",
prefab: "prefabs/hearsayUI"
};
e.titleNode = null;
e.lastBtn = null;
e.nextBtn = null;
e.taskNum = null;
e.taskIndex = 0;
e.taskType = 0;
e.hideButtonSate = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.titleNode = this.getPathByNode("bg/title");
this.lastBtn = this.getPathByNode("bg/lastButton");
this.addButtonListen(this.lastBtn, this, this.onClickChangeBtn, 1);
this.nextBtn = this.getPathByNode("bg/nextButton");
this.addButtonListen(this.nextBtn, this, this.onClickChangeBtn, 2);
this.taskNum = this.getPathByNode("taskNum");
};
e.prototype.start = function() {
this.showUI();
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(h.EvName.DELEGATE_HIDE_HEARSAY_BUTTON, this.changeHideState, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(h.EvName.DELEGATE_HIDE_HEARSAY_BUTTON, this.changeHideState, this);
};
e.prototype.setData = function(t, e, o) {
this.data = t;
this.taskIndex = e;
this.hideButtonSate = o;
this.taskIndex < 0 && (this.taskIndex = 0);
};
e.prototype.changeHideState = function(t, e) {
this.hideButtonSate = e;
this.lastBtn.active = !this.hideButtonSate;
this.nextBtn.active = !this.hideButtonSate;
};
e.prototype.showUI = function() {
var t = this.showTaskLabel();
this.titleNode.getComponent(cc.Label).string = t;
this.taskNum.getComponent(cc.Label).string = this.taskIndex + 1 + "/" + this.data.length;
p.DelegateModel.noticeLabel = t;
this.lastBtn.active = !this.hideButtonSate;
this.nextBtn.active = !this.hideButtonSate;
};
e.prototype.showTaskLabel = function() {
this.taskType = this.data[this.taskIndex];
var t, e = this.checkBoxNum();
switch (this.taskType) {
case 1:
var o = a.RumorModel.eventDes1[e[this.taskIndex]];
t = c.getText(o);
break;

case 3:
t = c.getText("903");
break;

case 5:
t = c.getText("1001");
break;

case 6:
t = c.getText("1011");
}
return t;
};
e.prototype.onClickChangeBtn = function(t) {
if (1 == t.node.tag1) {
if (0 == this.taskIndex) return;
this.taskIndex--;
p.DelegateModel.reqReceiveNotice(this.taskIndex);
this.showUI();
} else {
if (this.taskIndex == this.data.length - 1) return;
this.taskIndex++;
p.DelegateModel.reqReceiveNotice(this.taskIndex);
this.showUI();
}
};
e.prototype.checkBoxNum = function() {
for (var t = 0, e = 0; e < 2; e++) 1 == this.data[e] && t++;
return 1 == t ? [ 2 ] : [ 1, 2 ];
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
p.DelegateModel.noticePrefab = !1;
};
return n([ d ], e);
}(r.UIComponent));
o.hearsayUI = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/RumorModel": void 0,
"../../../scripts/utils/EvName": void 0,
"../../model3/DelegateModel": "DelegateModel"
} ],