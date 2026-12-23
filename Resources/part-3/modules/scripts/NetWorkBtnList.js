NetWorkBtnList: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6c200t+MrpCN46uwdhxlzVe", "NetWorkBtnList");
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
o.NetWorkBtnList = void 0;
var a = t("../../core/events/MessageCenter"), s = t("../../models/SchoolModel"), l = t("../../net/HttpConst"), c = t("../../utils/EvName"), p = t("../uicomponents/UIComponent"), h = cc._decorator, u = h.ccclass, f = (h.property, 
function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.mark = null;
e.btns = [];
e.curTag = -1;
e.spFlag = null;
e._out = cc.v2();
e.prefabName = "network/NetWorkBtnList";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.mark = this.getPathByNode("layout/mark");
for (var e = 0; e < 5; e++) {
var o = this.getPathByNode("layout/btn_" + e);
this.btns.push(o);
this.addButtonListen(o, this, this.onClickBtn, e);
}
this.spFlag = this.getPathByNode("layout/btn_2/spFlag");
this.spFlag.active = !1;
s.SchoolModel.reqGetRemoveRedDot();
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(l.HttpConst.GET_REMOVE_RED_DOT, this.onGetRemoveRedDot, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(l.HttpConst.GET_REMOVE_RED_DOT, this.onGetRemoveRedDot, this);
};
e.prototype.start = function() {
this.changePage(1);
};
e.prototype.onClickBtn = function(t) {
var e = t.node.tag1;
this.curTag != e && this.changePage(e);
};
e.prototype.changePage = function(t) {
if (!(this.btns.length <= 0 || t >= this.btns.length)) {
var e;
switch (t) {
case 0:
e = "RankMainUI";
break;

case 1:
e = "SettingUI";
break;

case 2:
e = "SwornUI";
this.spFlag.active = !1;
break;

default:
e = "back";
}
a.MessageCenter.dispatch(c.EvName.CHANGE_NETWORK_PAGE, e);
this.curTag = t;
if ("back" != e) {
this.btns[t].getPosition(this._out);
this.mark.setPosition(this._out);
}
}
};
e.prototype.onGetRemoveRedDot = function(t, e) {
if (1 == e.eRet && e.hasOwnProperty("removeNotice")) {
s.SchoolModel.removeNotice = e.removeNotice;
1 == s.SchoolModel.removeNotice && (this.spFlag.active = !0);
}
};
e.prototype.showRogue = function() {
if (!(this.btns.length <= 0)) {
for (var t = 0; t < 3; t++) this.btns[t].active = !1;
this.mark.active = !1;
}
};
return r([ u ], e);
}(p.UIComponent));
o.NetWorkBtnList = f;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../models/SchoolModel": "SchoolModel",
"../../net/HttpConst": "HttpConst",
"../../utils/EvName": "EvName",
"../uicomponents/UIComponent": "UIComponent"
} ],