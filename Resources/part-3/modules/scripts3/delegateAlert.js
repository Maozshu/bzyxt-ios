delegateAlert: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c39c0NOWqNKk41tOd5ekp60", "delegateAlert");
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
o.delegateAlert = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/mgrs/TimeMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../model3/DelegateModel"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../scripts/gui/uicomponents/Alert"), u = t("../../../scripts/core/events/MessageCenter"), d = t("../../../scripts/utils/EvName"), g = cc._decorator, m = g.ccclass, f = (g.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.msg = null;
e.bubbleLabel = null;
e.buttonNode = null;
e.evaluateBtn = null;
e.closeBtn = null;
e.helperId = 0;
e.tipsLabel = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.msg = this.getPathByNode("Bg/msg");
this.bubbleLabel = this.getPathByNode("Bg/ButtonNode/confirmBtn/bubble/Label");
this.evaluateBtn = this.getPathByNode("Bg/ButtonNode/confirmBtn");
this.buttonNode = this.getPathByNode("Bg/ButtonNode");
this.addButtonListen(this.evaluateBtn, this, this.onEvaluateBtn);
this.closeBtn = this.getPathByNode("Bg/ButtonNode/closeBtn");
this.addButtonListen(this.closeBtn, this, this.onCloseBtn);
this.tipsLabel = this.getPathByNode("Bg/tipsLabel");
};
e.prototype.start = function() {
var t = a.TimeMgr.getSTimestamp(), e = (p.DelegateModel.dueTime - t) / 1e3, o = Math.floor(e / 86400), i = Math.floor((e - 86400 * o) / 3600), s = c.getText(6000417).replace(/\[1\]/, o);
s = s.replace(/\[2\]/, i);
this.msg.getComponent(cc.Label).string = s;
this.helperId = p.DelegateModel.helperId;
this.bubbleLabel.getComponent(cc.Label).string = c.getText("6000418").replace(/\[1\]/, this.data.evaluateData[this.helperId]);
this.buttonNode.active = 1 == p.DelegateModel.evaluateType;
this.tipsLabel.active = 2 == p.DelegateModel.evaluateType;
};
e.prototype.addEventListeners = function() {
u.MessageCenter.on(d.EvName.DELEGATE_AUTO_CLEAN_UI, this.delegateCleanNode, this);
};
e.prototype.removeEventListeners = function() {
u.MessageCenter.off(d.EvName.DELEGATE_AUTO_CLEAN_UI, this.delegateCleanNode, this);
};
e.prototype.setData = function(t) {
for (var e = [], o = 1; o < arguments.length; o++) e[o - 1] = arguments[o];
this.data = t;
};
e.prototype.delegateCleanNode = function() {
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.onEvaluateBtn = function() {
1 == p.DelegateModel.evaluateType ? p.DelegateModel.reqPushEvaluate(this.helperId, 1) : h.default.show(c.getText("6000420"));
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.onCloseBtn = function() {
1 == p.DelegateModel.evaluateType && p.DelegateModel.reqPushEvaluate(this.helperId, 2);
l.PopUpMgr.removePopUp(this.node);
};
return n([ m ], e);
}(r.UIComponent));
o.delegateAlert = f;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/utils/EvName": void 0,
"../../model3/DelegateModel": "DelegateModel"
} ],