EquipSplitBgUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6afca8fPdNIoZvleFRFGvcM", "EquipSplitBgUI");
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
o.EquipSplitBgUI = void 0;
var r = t("../../../../scripts/mgrs/BundleMgr"), a = t("../../../../scripts/gui/uiComSCript/HDShopBgUI"), c = t("../../../../scripts/core/events/MessageCenter"), p = t("../../../../scripts/utils/EvName"), l = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), h = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
r.default.prefabs.load("shopUI/EquipSplitUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
i.getComponent("EquipSplitUI").setData(e.data);
e.middleNode.addChild(i);
});
};
e.prototype.onSplitFinish = function() {
l.PopUpMgr.removePopUp(this.node);
};
e.prototype.addEventListeners = function() {
t.prototype.addEventListeners.call(this);
c.MessageCenter.on(p.EvName.EQUIP_SPLIT_FINISH, this.onSplitFinish, this);
};
e.prototype.removeEventListeners = function() {
t.prototype.removeEventListeners.call(this);
c.MessageCenter.off(p.EvName.EQUIP_SPLIT_FINISH, this.onSplitFinish, this);
};
return n([ h ], e);
}(a.HDShopBgUI);
o.EquipSplitBgUI = u;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gui/uiComSCript/HDShopBgUI": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/utils/EvName": void 0
} ],