DoubleBreakList: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9e7ea/aValMGKZw6e75RFbK", "DoubleBreakList");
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
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gui/uicomponents/UISuperLayout"), p = t("../../../model3/ChatModelEx"), l = t("../../../utils3/EvName3"), h = t("../../../../scripts/gameconfigs/LangMgr"), u = t("../../../../scripts/gui/uicomponents/Alert"), d = t("../../../../scripts/models/HangUpModel"), g = t("../../../../scripts/models/CrossServiceModel"), m = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), f = cc._decorator.ccclass, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.sLayout = null;
e.itemTemplate = null;
e.btnTitle = null;
e.timer = null;
e.dataList = null;
e.prefabName = "comUI/DoubleBreakList";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.sLayout = this.getPathByNode("scrollview/view/content").getComponent(c.default);
this.itemTemplate = this.getPathByNode("box/item");
this.sLayout.prefab = this.itemTemplate;
var e = new cc.Component.EventHandler();
e.target = this.node;
e.component = "DoubleBreakList";
e.handler = "onRefreshEvt";
this.sLayout.refreshItemEvents.push(e);
var o = this.getPathByNode("btn");
this.addButtonListen(o, this, this.onClickSend);
this.btnTitle = this.getPathByNode("btnTitle").getComponent(cc.Label);
this.timer = this.getPathByNode("timer").getComponent(cc.Label);
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(l.EvName3.CHAT_DOUBLE_IGNORE_SUCCESS, this.onDoubleIgnore, this);
r.MessageCenter.on(l.EvName3.DOUBLE_MSG_SENT_EVENT, this.onDoubleMsgSent, this);
r.MessageCenter.on(l.EvName3.CHAT_DOUBLE_ACCEPT_SUCCESS, this.onAcceptSuccess, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(l.EvName3.CHAT_DOUBLE_IGNORE_SUCCESS, this.onDoubleIgnore, this);
r.MessageCenter.off(l.EvName3.DOUBLE_MSG_SENT_EVENT, this.onDoubleMsgSent, this);
r.MessageCenter.off(l.EvName3.CHAT_DOUBLE_ACCEPT_SUCCESS, this.onAcceptSuccess, this);
};
e.prototype.update = function() {
if (this.btnTitle) {
var t = "", e = p.ChatModelEx.getCdT();
if (e > 0) {
var o = Math.floor(e / 6e4), i = Math.floor((e - 6e4 * o) / 1e3);
t = o + ":" + (i >= 10 ? i : "0" + i);
}
this.btnTitle.node.active = t.length <= 0;
this.timer.string = t;
}
};
e.prototype.setData = function(t) {
this.dataList = t;
this.sLayout.total(t.length);
};
e.prototype.onAcceptSuccess = function() {
m.PopUpMgr.removePopUp(this.node);
};
e.prototype.onDoubleIgnore = function(t, e) {
for (var o = this.dataList.length - 1; o >= 0; o--) this.dataList[o].ApplyUniqueId == e && this.dataList.splice(o, 1);
this.sLayout.total(this.dataList.length);
};
e.prototype.onDoubleMsgSent = function() {};
e.prototype.onRefreshEvt = function(t, e) {
var o = t.getComponent("DoubleBreakItem");
o || (o = t.addComponent("DoubleBreakItem"));
o.dataCh(this.dataList[e]);
};
e.prototype.onClickSend = function() {
d.HangUpModel.isBreaking ? p.ChatModelEx.getCdT() <= 0 && g.CrossServiceModel.needLocalUrlAndPort(function() {
p.ChatModelEx.reqSendHookMsg();
}) : u.default.show(h.getText(6015411));
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
p.ChatModelEx.cleanBreakListPage();
};
return n([ f ], e);
}(a.UIComponent);
o.default = y;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../../scripts/models/CrossServiceModel": void 0,
"../../../../scripts/models/HangUpModel": void 0,
"../../../model3/ChatModelEx": "ChatModelEx",
"../../../utils3/EvName3": "EvName3"
} ],