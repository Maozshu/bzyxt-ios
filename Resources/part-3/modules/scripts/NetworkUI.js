NetworkUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "784cfp6HwBH75Yz+QwtSBnK", "NetworkUI");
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
o.NetworkUI = void 0;
var a = t("../../core/events/MessageCenter"), s = t("../../core/ui/mgrs/PopUpMgr"), l = t("../../mgrs/BundleMgr"), c = t("../../mgrs/GSceneMgr"), p = t("../../utils/EvName"), h = t("../uiComSCript/ComBgUI"), u = cc._decorator.ccclass, f = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.isRogue = !1;
return e;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
c.GSceneMgr.hideScene();
l.default.prefabs.load("network/NetworkBtnList", cc.Prefab, function(t, o) {
var i = cc.instantiate(o), n = i.addComponent("NetWorkBtnList");
e.downNode.addChild(i);
e.isRogue && n.showRogue();
});
this.setHideTop();
this.setHideBack();
};
e.prototype.addEventListeners = function() {
t.prototype.addEventListeners.call(this);
a.MessageCenter.on(p.EvName.CHANGE_NETWORK_PAGE, this.setShowUI, this);
a.MessageCenter.on(p.EvName.NETWORK_CLOSE, this.onClose, this);
};
e.prototype.removeEventListeners = function() {
t.prototype.removeEventListeners.call(this);
a.MessageCenter.off(p.EvName.CHANGE_NETWORK_PAGE, this.setShowUI, this);
a.MessageCenter.off(p.EvName.NETWORK_CLOSE, this.onClose, this);
};
e.prototype.setShowUI = function(t, e) {
var o = this, i = this;
"back" != e ? l.default.prefabs.load("network/" + e, cc.Prefab, function(t, n) {
var r = cc.instantiate(n);
o.midleNode.destroyAllChildren();
i.midleNode.addChild(r);
if (o.isRogue) {
var a = r.getComponent(e);
a.showRogue && a.showRogue();
}
}) : s.PopUpMgr.removePopUp(this.node);
};
e.prototype.showRogue = function() {
this.isRogue = !0;
};
e.prototype.onClose = function() {
s.PopUpMgr.removePopUp(this.node);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
c.GSceneMgr.showScene();
};
return r([ u ], e);
}(h.ComBgUI);
o.NetworkUI = f;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/GSceneMgr": "GSceneMgr",
"../../utils/EvName": "EvName",
"../uiComSCript/ComBgUI": "ComBgUI"
} ],