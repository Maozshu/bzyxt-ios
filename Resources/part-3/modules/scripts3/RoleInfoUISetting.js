RoleInfoUISetting: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "20b02YD4WxN9KUnLajySlGP", "RoleInfoUISetting");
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
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/models/CrossServiceModel"), l = t("../../../scripts/net/NetMgr"), h = t("../../net3/HttpConst3"), u = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.toggle = null;
e.parent = null;
e.state = 0;
e._initState = 0;
e.prefabName = "comUI/RoleInfoUISetting";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.toggle = this.getPathByNode("toggleLay/toggle");
this.addButtonListen(this.toggle, this, this.onClickToggle);
var e = this.getPathByNode("btn");
this.addButtonListen(e, this, this.onClickBtn);
};
e.prototype.setData = function(t, e) {
this.state = t;
this._initState = t;
this.toggle.getComponent(cc.Toggle).isChecked = t > 0;
this.parent = e;
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(h.HttpConst3.SET_PLAYER_CARD_MASTER, this.onSetMasterState, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(h.HttpConst3.SET_PLAYER_CARD_MASTER, this.onSetMasterState, this);
};
e.prototype.onSetMasterState = function(t, e) {
if (1 == e.eRet) {
this.parent && cc.isValid(this.parent, !0) && this.parent.refreshInfo(this.state);
a.PopUpMgr.removePopUp(this.node);
}
};
e.prototype.onClickToggle = function() {
var t = this.toggle.getComponent(cc.Toggle);
this.state = t.isChecked ? 0 : 1;
};
e.prototype.onClickBtn = function() {
this.state != this._initState ? p.CrossServiceModel.needLocalUrlAndPort(function() {
l.NetMgr.http.sendReqWithMask(h.HttpConst3.SET_PLAYER_CARD_MASTER, {});
}) : a.PopUpMgr.removePopUp(this.node);
};
return n([ u ], e);
}(c.UIComponent);
o.default = d;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/CrossServiceModel": void 0,
"../../../scripts/net/NetMgr": void 0,
"../../net3/HttpConst3": "HttpConst3"
} ],