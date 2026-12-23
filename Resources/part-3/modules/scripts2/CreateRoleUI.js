CreateRoleUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "43da3X9T4NJDbg5++SO86O3", "CreateRoleUI");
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
o.CreateRoleUI = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/mgrs/BundleMgr"), l = t("../../../../scripts/mgrs/LayerMgr"), p = t("../../../../scripts/core/events/MessageCenter"), h = t("../../../../scripts/utils/EvName"), d = t("../../../../scripts/models/ChangeBirthModel"), u = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "Login/CreateRoleUI";
return e;
}
e.prototype.addEventListeners = function() {
p.MessageCenter.on(h.EvName.RECEIVE_CREATE_INFO, this.onReceiveCreateInfo, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(h.EvName.RECEIVE_CREATE_INFO, this.onReceiveCreateInfo, this);
};
e.prototype.onReceiveCreateInfo = function() {
r.PopUpMgr.removePopUp(this.node);
c.default.prefabs.load("Login/BirthPlaceUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
r.PopUpMgr.addPopUp(o, l.LayerMgr.topLayer, 0);
});
};
e.prototype.onEnterEvent = function() {
d.ChangeBirthModel.getCreateInfo();
};
return n([ u ], e);
}(a.UIComponent);
o.CreateRoleUI = g;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/models/ChangeBirthModel": void 0,
"../../../../scripts/utils/EvName": void 0
} ],