WarehouseBgUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e4ab7FiqgZNJLwcuaihmTNj", "WarehouseBgUI");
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
o.WarehouseBgUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/utils/EvName"), p = t("../../../scripts/gui/uiComSCript/ComBgUI"), h = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
this.showChildLayerUI();
c.default.prefabs.load("shopUI/ItemstabqiUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
e.downNode.addChild(i);
i.addComponent("WarehouseBtn").setData({
tag: 0,
tag1: 1
});
});
};
e.prototype.addEventListeners = function() {
t.prototype.addEventListeners.call(this);
r.MessageCenter.on(l.EvName.CLOSE_MAIN_MENU, this.closeSelf, this);
};
e.prototype.removeEventListeners = function() {
t.prototype.removeEventListeners.call(this);
r.MessageCenter.off(l.EvName.CLOSE_MAIN_MENU, this.closeSelf, this);
};
e.prototype.closeSelf = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.showChildLayerUI = function() {
var t = this;
c.default.prefabs.load("warehouse/WarehouseUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
t.midleNode.addChild(i);
i.getComponent("WarehouseUI").setData({
tag: 0,
tag1: 1
});
});
};
return n([ h ], e);
}(p.ComBgUI);
o.WarehouseBgUI = d;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uiComSCript/ComBgUI": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/utils/EvName": void 0
} ],