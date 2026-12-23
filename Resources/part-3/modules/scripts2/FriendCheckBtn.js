FriendCheckBtn: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9633e3xs91FB7nwbz+jcaW/", "FriendCheckBtn");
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
o.FriendCheckBtn = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/mgrs/BundleMgr"), p = t("../../../scripts/mgrs/LayerMgr"), h = t("../../../scripts/models/SwornModel"), d = t("../../../scripts/utils/EvName"), u = cc._decorator, g = u.ccclass, f = u.property, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "chats/FriendCheckBtn";
e.edit = null;
e.btn = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.edit = this.getPathByNode("edt");
this.btn = this.getPathByNode("bt2");
this.addButtonListen(this.btn, this, this.onCheckCallBack);
};
e.prototype.onCheckCallBack = function() {
var t = this.edit.getComponent(cc.EditBox).string;
if (t.length) {
h.SwornModel.reqFriendFind(t);
this.edit.getComponent(cc.EditBox).string = "";
}
};
e.prototype.findPlayerCallBack = function(t, e) {
l.default.prefabs.load("comUI/RoleInfoUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
a.PopUpMgr.addPopUp(i, p.LayerMgr.popUpLayer, 1, !0);
i.addComponent("ShowSearchInfo").setBtns(e);
});
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(d.EvName.USER_FIND_FRIEND, this.findPlayerCallBack, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(d.EvName.USER_FIND_FRIEND, this.findPlayerCallBack, this);
};
n([ f ], e.prototype, "prefabName", void 0);
return n([ g ], e);
}(c.UIComponent);
o.FriendCheckBtn = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/SwornModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],