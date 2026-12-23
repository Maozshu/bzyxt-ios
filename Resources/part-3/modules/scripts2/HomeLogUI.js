HomeLogUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ef0a2twroNH4r+t0htbiw/5", "HomeLogUI");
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
o.HomeLogUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/models/HomePlantModel"), l = t("../../../scripts/utils/EvName"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/mgrs/LoginMgr"), d = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "cultivationUI/HomeLogUI";
e.backBtn = null;
e.content = null;
e.toggle1 = null;
e.toggle2 = null;
e.HomeLogRender = null;
e.sv = null;
e._itemDataList = [];
e.curIndex = 0;
e.curLastIndex = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.curIndex = 0;
this.backBtn = this.getPathByNode("UINode/button");
this.addButtonListen(this.backBtn, this, this.onClick);
this.toggle1 = this.getPathByNode("toggleContainer/toggle1");
this.addButtonListen(this.toggle1, this, this.onToggle, 1);
this.toggle2 = this.getPathByNode("toggleContainer/toggle2");
this.addButtonListen(this.toggle2, this, this.onToggle, 2);
this.sv = this.getPathByNode("frame1/scrollview");
this.content = this.getPathByNode("frame1/scrollview/view/content");
this.HomeLogRender = this.getPathByNode("HomeLogRender");
this.HomeLogRender.removeFromParent(!1);
(h.LoginMgr.checkMiniGame() || h.LoginMgr.checkMiniH5()) && (this.backBtn.getComponent(cc.Widget).top = -16);
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(l.EvName.HOME_LOG_EVENT, this.onShowLogListData, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(l.EvName.HOME_LOG_EVENT, this.onShowLogListData, this);
};
e.prototype.start = function() {
this.showListUI(1);
};
e.prototype.onClick = function() {
a.PopUpMgr.removePopUp(this.node);
c.HomePlantModel.homeLogUI = null;
};
e.prototype.onToggle = function(t) {
var e = t.node.tag1;
if (this.curIndex != e) {
this.curLastIndex = 0;
this.curIndex = e;
this.showListUI(e);
}
};
e.prototype.showListUI = function(t) {
c.HomePlantModel.reqLookDogLog(t);
};
e.prototype.onShowLogListData = function(t, e) {
this._itemDataList = e;
this.load_recode(this.curLastIndex);
};
e.prototype.load_recode = function() {
this.content.getComponent("UISuperLayout").total(this._itemDataList.length);
};
e.prototype.onRefreshEvent = function(t, e) {
if (this._itemDataList[e]) {
t.active = !0;
var o = t.getComponent("HomeLogRender");
if (o) {
o.setData(this._itemDataList[e]);
o.start();
} else (o = t.addComponent("HomeLogRender")).setData(this._itemDataList[e]);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.HomeLogRender.destroy();
};
return n([ d ], e);
}(p.UIComponent);
o.HomeLogUI = u;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/LoginMgr": void 0,
"../../../scripts/models/HomePlantModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],