SchoolFirstTryBgUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f11f7EhwhNB3ZPOv0QpBCIP", "SchoolFirstTryBgUI");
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
o.SchoolFirstTryBgUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/utils/EvName"), p = t("../../../scripts/gui/uiComSCript/ComBgUI"), h = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.backBtn.active = !1;
};
e.prototype.addEventListeners = function() {
t.prototype.addEventListeners.call(this);
r.MessageCenter.on(l.EvName.CLOSE_SCHOOL_FIRST_BG_UI, this.closeSelf, this);
};
e.prototype.removeEventListeners = function() {
t.prototype.removeEventListeners.call(this);
r.MessageCenter.off(l.EvName.CLOSE_SCHOOL_FIRST_BG_UI, this.closeSelf, this);
};
e.prototype.start = function() {
var e = this;
t.prototype.start.call(this);
c.default.prefabs.load("menpai/chushi", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
e.midleNode.addChild(i);
i.addComponent("SchoolFirstTryUI").setData(e.data);
});
};
e.prototype.closeSelf = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
return n([ h ], e);
}(p.ComBgUI);
o.SchoolFirstTryBgUI = d;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uiComSCript/ComBgUI": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/utils/EvName": void 0
} ],