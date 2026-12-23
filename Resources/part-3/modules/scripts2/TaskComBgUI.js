TaskComBgUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e4f26Yxt/NB452X05SdVtjo", "TaskComBgUI");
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
o.TaskComBgUI = void 0;
var r = t("../../../scripts/gui/uiComSCript/ComBgUI"), a = t("../../../scripts/mgrs/BundleMgr"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/core/events/MessageCenter"), p = t("../../../scripts/utils/EvName"), h = t("../../../scripts/mgrs/GSceneMgr"), d = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
this.topMenu.active = !1;
this.setHideBack();
h.GSceneMgr.hideScene();
a.default.prefabs.load("taskUI/TaskChooseUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
i.addComponent("TaskMenuUI");
e.midleNode.addChild(i);
});
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(p.EvName.BACK_TASK_UI_EVENT, this.onBackCallBack, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(p.EvName.BACK_TASK_UI_EVENT, this.onBackCallBack, this);
};
e.prototype.onBackCallBack = function() {
c.PopUpMgr.removePopUp(this.node);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
h.GSceneMgr.showScene();
};
return n([ d ], e);
}(r.ComBgUI);
o.TaskComBgUI = u;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uiComSCript/ComBgUI": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/utils/EvName": void 0
} ],