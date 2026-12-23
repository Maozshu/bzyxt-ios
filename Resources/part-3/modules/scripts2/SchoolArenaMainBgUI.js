SchoolArenaMainBgUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "fec04AHbXFCo41pBXcp4TYK", "SchoolArenaMainBgUI");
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
o.SchoolArenaMainBgUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/models/SchoolModel"), p = t("../../../scripts/models/wSocket/WebSocketFactory"), h = t("../../../scripts/utils/EvName"), d = t("../../../scripts/gui/uiComSCript/ComBgUI"), u = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.node.flag = 1;
};
e.prototype.addEventListeners = function() {
t.prototype.addEventListeners.call(this);
r.MessageCenter.on(h.EvName.CLOSE_SCHOOL_ARENAL_MAIN_BG_UI, this.closeSelf, this);
};
e.prototype.removeEventListeners = function() {
t.prototype.removeEventListeners.call(this);
r.MessageCenter.off(h.EvName.CLOSE_SCHOOL_ARENAL_MAIN_BG_UI, this.closeSelf, this);
};
e.prototype.start = function() {
var e = this;
t.prototype.start.call(this);
c.default.prefabs.load("menpai/leitai", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
e.midleNode.addChild(i);
i.addComponent("SchoolArenaMainUI").setData(e.data);
});
};
e.prototype.onBack = function() {
r.MessageCenter.dispatch(h.EvName.CLOSE_SCHOOL_ARENAL_MAIN_BG_UI_HOOK);
};
e.prototype.closeSelf = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
l.SchoolModel.removeSchoolMainPag();
l.SchoolModel.queueCount = -1;
l.SchoolModel.signData = null;
l.SchoolModel.schoolStatusNotifyData = null;
p.WebSocketFactory.closeSocket();
};
return n([ u ], e);
}(d.ComBgUI);
o.SchoolArenaMainBgUI = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uiComSCript/ComBgUI": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/SchoolModel": void 0,
"../../../scripts/models/wSocket/WebSocketFactory": void 0,
"../../../scripts/utils/EvName": void 0
} ],