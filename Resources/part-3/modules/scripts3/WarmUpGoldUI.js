WarmUpGoldUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "144b5XqKQFCs5043wEqpm8i", "WarmUpGoldUI");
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
o.WarmUpGoldUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../model3/WarmUpModel"), h = cc._decorator, u = h.ccclass, d = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/warmUp/WarmUpGoldUI";
e.title = null;
e.btnSubmit = null;
e.goldNum = null;
e.btnCancel = null;
e.taskId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.title = this.getPathByNode("bg/title").getComponent(cc.Label);
this.goldNum = this.getPathByNode("bg/btnSubmit/Background/goldNum").getComponent(cc.Label);
this.addButtonListen(this.btnSubmit, this, this.onClickSubmit);
this.addButtonListen(this.btnCancel, this, this.onClickCancel);
var e = p.getItem(this.taskId, "prepare_task").task_type[1];
this.title.string = a.getText(6001070).replace(/\[1\]/g, e.toString());
this.goldNum.string = e.toString();
};
e.prototype.setMyData = function(t, e) {
this.taskId = t;
this.item = e;
};
e.prototype.onClickSubmit = function() {
l.WarmUpModel.completeTask(this.taskId, this.item);
c.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickCancel = function() {
c.PopUpMgr.removePopUp(this.node);
};
n([ d(cc.Node) ], e.prototype, "btnSubmit", void 0);
n([ d(cc.Node) ], e.prototype, "btnCancel", void 0);
return n([ u ], e);
}(r.UIComponent);
o.WarmUpGoldUI = g;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../model3/WarmUpModel": "WarmUpModel"
} ],