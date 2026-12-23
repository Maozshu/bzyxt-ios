SaveAIPanel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d77f8fl4GRLzq4RCXPRwbNE", "SaveAIPanel");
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
o.SaveAIPanel = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/utils/EvName"), l = t("../../../scripts/mgrs/LogOutMgr"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = cc._decorator, d = h.ccclass, u = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.toggle1 = null;
e.toggle2 = null;
e.toggle3 = null;
e.curIndex = 0;
e.prefabName = "chats/AIBattleSettingSave";
e.flagData = {};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
l.default.log("------2-----");
};
e.prototype.start = function() {};
e.prototype.setData = function(t) {
l.default.log("---------1--");
this.flagData = t;
this.toggle1.isChecked = t.chatPkAiStatus;
this.toggle2.isChecked = t.rankStatus;
this.toggle3.isChecked = t.singleStatus;
};
e.prototype.selectTagCallBackFun = function() {};
e.prototype.saveCallBack = function() {
this.flagData.chatPkAiStatus = this.toggle1.isChecked;
this.flagData.rankStatus = this.toggle2.isChecked;
this.flagData.singleStatus = this.toggle3.isChecked;
a.MessageCenter.dispatch(c.EvName.SAVE_AI_SET_DATA, this.flagData);
p.PopUpMgr.removePopUp(this.node);
};
n([ u(cc.Toggle) ], e.prototype, "toggle1", void 0);
n([ u(cc.Toggle) ], e.prototype, "toggle2", void 0);
n([ u(cc.Toggle) ], e.prototype, "toggle3", void 0);
return n([ d ], e);
}(r.UIComponent);
o.SaveAIPanel = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/LogOutMgr": void 0,
"../../../scripts/utils/EvName": void 0
} ],